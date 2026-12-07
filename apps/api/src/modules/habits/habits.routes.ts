import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { Type } from 'typebox';

import { requireUser } from '../auth/auth.plugin.ts';
import { CreateHabitBodySchema, HabitResponseSchema, IdParamsSchema, UpdateHabitBodySchema } from './habits.schemas.ts';
import type { HabitsService } from './habits.service.ts';

interface HabitsRoutesOptions {
  habitsService: HabitsService;
}

export const habitsRoutes: FastifyPluginAsyncTypebox<HabitsRoutesOptions>
  = async (
    fastify,
    { habitsService },
  ) => {
    fastify.get(
      '/',
      {
        schema: {
          tags: ['habits'],
          summary: 'Получить список всех привычек',
          security: [{ cookieAuth: [] }],
          response: { 200: Type.Array(HabitResponseSchema) },
        },
      },
      async (request) => habitsService.getHabitsList(requireUser(request).id),
    );

    fastify.get(
      '/:id',
      {
        schema: {
          tags: ['habits'],
          summary: 'Получить привычку по id',
          security: [{ cookieAuth: [] }],
          params: IdParamsSchema,
          response: { 200: HabitResponseSchema },
        },
      },
      async (request) =>
        habitsService.getHabitById(request.params.id, requireUser(request).id),
    );

    fastify.post(
      '/',
      {
        schema: {
          tags: ['habits'],
          summary: 'Создать привычку',
          security: [{ cookieAuth: [] }],
          body: CreateHabitBodySchema,
          response: { 201: HabitResponseSchema },
        },
      },
      async (request, reply) => {
        const habit = await habitsService.createHabit(
          request.body,
          requireUser(request).id,
        );
        void reply.code(201);
        return habit;
      },
    );

    fastify.patch(
      '/:id',
      {
        schema: {
          tags: ['habits'],
          summary: 'Изменить привычку',
          security: [{ cookieAuth: [] }],
          params: IdParamsSchema,
          body: UpdateHabitBodySchema,
          response: { 200: HabitResponseSchema },
        },
      },
      async (request) =>
        habitsService.updateHabit(
          request.params.id,
          request.body,
          requireUser(request).id,
        ),
    );

    fastify.delete(
      '/:id',
      {
        schema: {
          tags: ['habits'],
          summary: 'Удалить привычку',
          security: [{ cookieAuth: [] }],
          params: IdParamsSchema,
          response: { 204: Type.Null({ description: 'Удалено' }) },
        },
      },
      async (request, reply) => {
        await habitsService.deleteHabit(
          request.params.id,
          requireUser(request).id,
        );
        void reply.code(204).send(null);
      },
    );
  };
