import { fastifyCookie } from '@fastify/cookie';
import { fastifyCors } from '@fastify/cors';
import { fastifyRateLimit } from '@fastify/rate-limit';
import Fastify from 'fastify';

import type { Config } from './config/env.ts';
import { createDb } from './db/client.ts';
import { authGuardPlugin } from './modules/auth/auth.plugin.ts';
import { PostgresSessionsRepository } from './modules/auth/auth.repository.pg.ts';
import { authMeRoutes, authRoutes } from './modules/auth/auth.routes.ts';
import { AuthService } from './modules/auth/auth.service.ts';
import { PostgresCheckinsRepository } from './modules/checkins/checkins.repository.pg.ts';
import { checkinsRoutes, habitCheckinsRoutes } from './modules/checkins/checkins.routes.ts';
import { CheckinsService } from './modules/checkins/checkins.service.ts';
import { PostgresHabitsRepository } from './modules/habits/habits.repository.pg.ts';
import { habitsRoutes } from './modules/habits/habits.routes.ts';
import { HabitsService } from './modules/habits/habits.service.ts';
import { healthRoutes } from './modules/health/health.routes.ts';
import { PostgresUsersRepository } from './modules/users/users.repository.pg.ts';
import { errorHandlerPlugin } from './plugins/error-handler.ts';
import { swaggerPlugin } from './plugins/swagger.ts';
import { TooManyRequestsError } from './shared/errors.ts';

const loggerConfigByEnv = {
  development: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
  production: true,
  test: false,
} as const;

export const buildApp = (config: Config) => {
  const fastify = Fastify({
    logger: loggerConfigByEnv[config.NODE_ENV],
  });
  fastify.register(errorHandlerPlugin);

  fastify.register(fastifyRateLimit, {
    global: false,
    errorResponseBuilder: (_request, context) =>
      new TooManyRequestsError(`Rate limit exceeded, retry in ${context.after}`),
  });
  fastify.register(fastifyCors, {
    origin: config.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
  });
  fastify.register(fastifyCookie, {
    parseOptions: {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: config.COOKIE_SECURE,
    },
  });

  const { db, pool } = createDb(config.DATABASE_URL);
  pool.on('error', (err) => {
    fastify.log.error({ err }, 'Unexpected PostgreSQL pool error');
  });
  fastify.addHook('onReady', async () => {
    await pool.query('SELECT 1');
    fastify.log.info('Connected to PostgreSQL');
  });
  fastify.addHook('onClose', async () => {
    await pool.end();
    fastify.log.info('Server closed');
  });

  fastify.register(swaggerPlugin);

  const authRepository = new PostgresSessionsRepository(db);
  const userRepository = new PostgresUsersRepository(db);
  const habitsRepository = new PostgresHabitsRepository(db);
  const checkinsRepository = new PostgresCheckinsRepository(db);

  const authService = new AuthService(
    userRepository,
    authRepository,
    { sessionTtlDays: config.SESSION_TTL_DAYS },
  );
  const habitsService = new HabitsService(habitsRepository, checkinsRepository);
  const checkinsService
    = new CheckinsService(checkinsRepository, habitsRepository);

  fastify.register(healthRoutes);
  fastify.register(authRoutes, {
    prefix: '/auth',
    authService,
    config: { sessionTtlDays: config.SESSION_TTL_DAYS },
  });
  fastify.register(async (protectedScope) => {
    await protectedScope.register(authGuardPlugin, { authService });

    protectedScope.register(authMeRoutes, { prefix: '/auth' });
    protectedScope.register(habitsRoutes, { prefix: '/habits', habitsService });
    protectedScope.register(habitCheckinsRoutes, { prefix: '/habits/:habitId/checkins', checkinsService });
    protectedScope.register(checkinsRoutes, { prefix: '/checkins', checkinsService });
  });

  return fastify;
};
