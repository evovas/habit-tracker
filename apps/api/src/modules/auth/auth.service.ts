import { randomUUID } from 'node:crypto';

import { daysToMs } from '../../shared/dates.ts';
import { UnauthorizedError } from '../../shared/errors.ts';
import { hashPassword, verifyPassword } from '../../shared/password.ts';
import type { UsersRepository } from '../users/users.repository.ts';
import type { User, UserResponse } from '../users/users.types.ts';
import { generateSessionToken, hashSessionToken } from './auth.crypto.ts';
import { AuthErrorCode } from './auth.errors.ts';
import type { SessionsRepository } from './auth.repository.ts';
import type { LoginInputUser, RegisterInputUser } from './auth.types.ts';

const toUserResponse = (user: User): UserResponse => ({
  id: user.id,
  email: user.email,
});

interface AuthServiceConfig {
  sessionTtlDays: number;
}

interface AuthData {
  user: UserResponse;
  token: string;
}

export class AuthService {
  constructor(
    private readonly users: UsersRepository,
    private readonly sessions: SessionsRepository,
    private readonly config: AuthServiceConfig,
  ) {}

  private normalizeUserInput
    = <T extends LoginInputUser | RegisterInputUser>(data: T): T => ({
      ...data,
      email: data.email.trim().toLowerCase(),
    });

  private async createSession(userId: User['id']) {
    const token = generateSessionToken();
    await this.sessions.create({
      userId,
      id: hashSessionToken(token),
      expiresAt:
        new Date(Date.now() + daysToMs(this.config.sessionTtlDays))
          .toISOString(),
      createdAt: new Date().toISOString(),
    });
    return token;
  }

  async register(data: RegisterInputUser): Promise<AuthData> {
    const normalizedData = this.normalizeUserInput(data);
    const passwordHash = await hashPassword(normalizedData.password);
    const user = await this.users.create({
      email: normalizedData.email,
      passwordHash,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    });
    return {
      user: toUserResponse(user),
      token: await this.createSession(user.id),
    };
  }

  async login(data: LoginInputUser): Promise<AuthData> {
    const normalizedData = this.normalizeUserInput(data);
    const user = await this.users.getByEmail(normalizedData.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password', AuthErrorCode.INVALID_CREDENTIALS);
    }
    const isVerified = await verifyPassword(
      normalizedData.password,
      user.passwordHash,
    );
    if (!isVerified) {
      throw new UnauthorizedError('Invalid email or password', AuthErrorCode.INVALID_CREDENTIALS);
    }
    return {
      user: toUserResponse(user),
      token: await this.createSession(user.id),
    };
  }

  async logout(token: string): Promise<void> {
    await this.sessions.deleteById(hashSessionToken(token));
  }

  async logoutAllDevices(userId: User['id']): Promise<void> {
    await this.sessions.deleteAllByUserId(userId);
  }

  async getUserBySessionToken(token: string): Promise<UserResponse> {
    const session = await this.sessions.getById(hashSessionToken(token));
    if (!session) {
      throw new UnauthorizedError('Invalid session token', AuthErrorCode.UNAUTHORIZED);
    }
    if (session.expiresAt < new Date().toISOString()) {
      await this.sessions.deleteById(session.id);
      throw new UnauthorizedError('Session expired', AuthErrorCode.UNAUTHORIZED);
    }

    const user = await this.users.getById(session.userId);
    if (!user) {
      throw new Error('User not found');
    }
    return toUserResponse(user);
  }
}
