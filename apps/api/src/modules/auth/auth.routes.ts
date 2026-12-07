import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { Type } from 'typebox';

import { daysToSeconds } from '../../shared/dates.ts';
import { UserResponseSchema } from '../users/users.schemas.ts';
import { SESSION_COOKIE } from './auth.constants.ts';
import { requireUser } from './auth.plugin.ts';
import { LoginBodySchema, RegisterBodySchema } from './auth.schemas.ts';
import type { AuthService } from './auth.service.ts';

interface AuthRoutesOptions {
  authService: AuthService;
  config: {
    sessionTtlDays: number;
  };
}

export const authRoutes: FastifyPluginAsyncTypebox<AuthRoutesOptions>
  = async (fastify, { authService, config }) => {
    fastify.post(
      '/register',
      {
        config: {
          rateLimit: {
            max: 10,
            timeWindow: '1 hour',
          },
        },
        schema: {
          tags: ['auth'],
          summary: 'Регистрация нового пользователя',
          body: RegisterBodySchema,
          response: {
            201: Type.Object(
              UserResponseSchema.properties,
              {
                headers: {
                  'Set-Cookie': { type: 'string', description: 'Session cookie (sid), HttpOnly' },
                },
              },
            ),
          },
        },
      },
      async (request, reply) => {
        const { user, token } = await authService.register(request.body);
        void reply
          .setCookie(
            SESSION_COOKIE,
            token,
            { maxAge: daysToSeconds(config.sessionTtlDays) },
          )
          .code(201);
        return user;
      },
    );

    fastify.post(
      '/login',
      {
        config: {
          rateLimit: {
            max: 10,
            timeWindow: '1 minute',
          },
        },
        schema: {
          tags: ['auth'],
          summary: 'Авторизация пользователя',
          body: LoginBodySchema,
          response: {
            200: Type.Object(
              UserResponseSchema.properties,
              {
                headers: {
                  'Set-Cookie': { type: 'string', description: 'Session cookie (sid), HttpOnly' },
                },
              },
            ),
          },
        },
      },
      async (request, reply) => {
        const { user, token } = await authService.login(request.body);
        void reply
          .setCookie(
            SESSION_COOKIE,
            token,
            { maxAge: daysToSeconds(config.sessionTtlDays) },
          );
        return user;
      },
    );

    fastify.post(
      '/logout',
      {
        schema: {
          tags: ['auth'],
          summary: 'Выход пользователя',
          response: { 204: Type.Null({ description: 'Сессия завершена' }) },
        },
      },
      async (request, reply) => {
        const token = request.cookies[SESSION_COOKIE];
        if (token) {
          await authService.logout(token);
        }
        void reply.clearCookie(SESSION_COOKIE).code(204).send(null);
      },
    );
  };

export const authMeRoutes: FastifyPluginAsyncTypebox
  = async (fastify) => {
    fastify.get(
      '/me',
      {
        schema: {
          tags: ['auth'],
          summary: 'Получение данных текущего пользователя',
          security: [{ cookieAuth: [] }],
          response: {
            200: UserResponseSchema,
          },
        },
      },
      (request) => requireUser(request),
    );
  };
