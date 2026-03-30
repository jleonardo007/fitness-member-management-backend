import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { logger } from '@config/logger';
import { env } from '@config/environment';
import { SessionRevokeReason, UserRoles } from '@appTypes';
import { UnauthorizedException } from '@exceptions';
import { Session } from '@entities';
import { SessionRepository } from '@repositories';
import { setAuthCookies, hashToken, clearAuthCookies } from '@utils';

async function rotateRefreshToken(role: UserRoles, oldSession: Session) {
  // Revoke prev session
  await SessionRepository.update(oldSession.id, {
    isRevoked: true,
    revokedReason: SessionRevokeReason.TIMEOUT,
  });

  return await SessionRepository.createSession({
    user: oldSession.user,
    role,
  });
}

async function revokeAllSessions(userId: string) {
  await SessionRepository.update(
    { userId, isRevoked: false },
    {
      isRevoked: true,
      revokedReason: SessionRevokeReason.SUSPICIOUS,
    }
  );
}

export async function authenticate(req: Request, res: Response, next: NextFunction) {
  const accessToken: string | undefined = req.cookies?.accessToken;
  const refreshToken: string | undefined = req.cookies?.refreshToken;

  if (accessToken) {
    try {
      const payload = jwt.verify(accessToken, env.JWT_SECRET) as jwt.JwtPayload;
      res.locals.userId = payload.sub as string;
      res.locals.role = payload.role as UserRoles;
      return next();
    } catch (err) {
      if (!(err instanceof jwt.TokenExpiredError)) {
        // Invalid signature or other error — do not attempt refresh
        clearAuthCookies(res);
        return next(new UnauthorizedException('Invalid access token'));
      }
    }
  }

  if (!refreshToken) {
    return next(new UnauthorizedException('Invalid authentication'));
  }

  const session = await SessionRepository.findOne({
    where: { refreshTokenHash: hashToken(refreshToken!) },
    relations: { user: true },
  });

  try {
    // Verify refresh token signature
    const payload = jwt.verify(refreshToken!, env.JWT_REFRESH_SECRET) as jwt.JwtPayload;
    const userId = payload.sub as string;
    const role = payload.role as UserRoles;

    // Not found in DB → invalid or forged token
    if (!session) {
      clearAuthCookies(res);
      return next(new UnauthorizedException('Invalid session'));
    }

    if (session.isRevoked) {
      await revokeAllSessions(userId);
      clearAuthCookies(res);
      return next(
        new UnauthorizedException('Suspicious activity detected. All sessions have been closed.')
      );
    }

    // Legitimately expired
    if (session.expiresAt < new Date()) {
      await SessionRepository.update(session.id, {
        isRevoked: true,
        revokedReason: SessionRevokeReason.EXPIRED,
      });
      clearAuthCookies(res);
      return next(new UnauthorizedException('Expired session'));
    }

    // All good → rotate tokens
    const result = await rotateRefreshToken(role, session);

    setAuthCookies(res, result.accessToken, result.refreshToken);

    res.locals.userId = userId;
    res.locals.roles = role;
    return next();
  } catch (error) {
    // Invalid refresh token signature
    await SessionRepository.update(session!.id, {
      isRevoked: true,
      revokedReason:
        error instanceof jwt.TokenExpiredError
          ? SessionRevokeReason.EXPIRED
          : SessionRevokeReason.INVALID,
    });

    logger.error(error);
    clearAuthCookies(res);
    return next(new UnauthorizedException('Invalid session'));
  }
}
