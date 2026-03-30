import { Request, Response } from 'express';
import { authService } from '@services';
import { CreateUserDto, SigninDto } from '@dtos';
import { setAuthCookies, clearAuthCookies } from '@utils';
import { NotFoundException } from '@exceptions';

export async function createUser(_req: Request, res: Response) {
  const dto = res.locals.validatedDto as CreateUserDto;
  const { savedUser } = await authService.createUser(dto);

  res.status(201).json({
    message: 'User created successfully',
    data: {
      email: savedUser.email,
      firstName: savedUser.firstName,
      lastName: savedUser.lastName,
    },
  });
}

export async function signin(_req: Request, res: Response) {
  const dto = res.locals.validatedDto as SigninDto;
  const { user, accessToken, refreshToken } = await authService.signin(dto);

  setAuthCookies(res, accessToken, refreshToken);

  res.status(200).json({
    message: 'Signed in successfully',
    data: {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    },
  });
}

export async function logout(req: Request, res: Response) {
  const refreshToken: string | undefined = req.cookies?.refreshToken;

  if (refreshToken) {
    await authService.logout(refreshToken);
  }

  clearAuthCookies(res);

  res.status(200).json({ message: 'Logged out successfully' });
}

export async function getMe(_req: Request, res: Response) {
  const userId = res.locals.userId;

  const user = await authService.getMe(userId!);

  if (!user) {
    throw new NotFoundException('User not found', 'USER_NOT_FOUND');
  }

  const { passwordHash: _a, ...sanitized } = user;

  res.status(200).json({ data: sanitized });
}
