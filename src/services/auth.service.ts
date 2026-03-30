import bcrypt from 'bcrypt';
import { env } from '@config/environment';
import { SessionRevokeReason } from '@appTypes';
import { CreateUserDto, SigninDto } from '@dtos';
import { ConflictException, NotFoundException, UnauthorizedException } from '@exceptions';
import { UserRepository, SessionRepository } from '@repositories';
import { hashToken } from '@utils';

class AuthService {
  private async hashPassword(password: string) {
    return await bcrypt.hash(password, env.SALT_ROUNDS);
  }

  private async comparePassword(password: string, encryptedPassword: string) {
    return await bcrypt.compare(password, encryptedPassword);
  }

  async createUser(dto: CreateUserDto) {
    const { email, password, role, ...rest } = dto;
    const emailExists = await UserRepository.existsByEmail(email);
    const passwordHash = await this.hashPassword(password);

    if (emailExists) {
      throw new ConflictException('Email already in use');
    }
    const newUser = UserRepository.create({
      email,
      passwordHash,
      role,
      ...rest,
    });

    const savedUser = await UserRepository.save(newUser);
    const { accessToken, refreshToken } = await SessionRepository.createSession({
      user: savedUser,
      role,
    });

    return { savedUser, accessToken, refreshToken };
  }

  async signin(dto: SigninDto) {
    const { email, password } = dto;
    const user = await UserRepository.findOne({ where: { email } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await this.comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const { accessToken, refreshToken } = await SessionRepository.createSession({
      user,
      role: user.role,
    });

    return { user, accessToken, refreshToken };
  }

  async logout(refreshToken: string) {
    const tokenHash = hashToken(refreshToken);

    const session = await SessionRepository.findOne({
      where: { refreshTokenHash: tokenHash },
    });

    if (!session || session.isRevoked) {
      return;
    }

    await SessionRepository.revokeSession(session.id, SessionRevokeReason.LOGOUT);
  }

  async getMe(userId: string) {
    const user = await UserRepository.findOne({
      where: { id: userId },
    });

    return user;
  }
}

export const authService = new AuthService();
