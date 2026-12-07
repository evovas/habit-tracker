import type { FastifyPluginAsync, FastifyRequest } from 'fastify';
import fp from 'fastify-plugin';

import { UnauthorizedError } from '../../shared/errors.ts';
import type { UserResponse } from '../users/users.types.ts';
import { SESSION_COOKIE } from './auth.constants.ts';
import { AuthErrorCode } from './auth.errors.ts';
import type { AuthService } from './auth.service.ts';

declare module 'fastify' {
  interface FastifyRequest {
    user: UserResponse | undefined;
  }
}

interface AuthGuardOptions {
  authService: AuthService;
}

const authGuard: FastifyPluginAsync<AuthGuardOptions>
  = async (fastify, { authService }) => {
    fastify.decorateRequest('user', undefined);

    fastify.addHook('onRequest', async (request) => {
      const token = request.cookies[SESSION_COOKIE];

      if (!token) {
        throw new UnauthorizedError('Authentication required', AuthErrorCode.UNAUTHORIZED);
      }

      request.user = await authService.getUserBySessionToken(token);
    });
  };

export const authGuardPlugin = fp(authGuard, { name: 'auth-guard' });

export const requireUser = (request: FastifyRequest): UserResponse => {
  if (!request.user) {
    throw new UnauthorizedError('Authentication required', AuthErrorCode.UNAUTHORIZED);
  }
  return request.user;
};
