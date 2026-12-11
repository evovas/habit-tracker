import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';

import { DateRangeQuerySchema } from '../../shared/schemas.ts';
import { requireUser } from '../auth/auth.plugin.ts';
import {
  CheckinListResponseSchema,
  CheckinParamsSchema,
  CheckinSingleEntrySchema,
  CheckinStatisticsSchema,
  CreateCheckinBodySchema,
  HabitIdParamsSchema,
  TodayQuerySchema,
} from './checkins.schemas.ts';
import type { CheckinsService } from './checkins.service.ts';

interface CheckinsRoutesOptions {
  checkinsService: CheckinsService;
}

export const habitCheckinsRoutes:
  FastifyPluginAsyncTypebox<CheckinsRoutesOptions>
  = async (
    fastify,
    { checkinsService },
  ) => {
    fastify.post(
      '/',
      {
        schema: {
          tags: ['checkins'],
          summary: 'Отметить привычку выполненной для даты',
          security: [{ cookieAuth: [] }],
          body: CreateCheckinBodySchema,
          params: HabitIdParamsSchema,
          response: {
            201: CheckinSingleEntrySchema,
          },
        },
      },
      async (request, reply) => {
        const checkinEntry = await checkinsService.createCheckin(
          request.params.habitId,
          requireUser(request).id,
          request.body.date,
        );
        void reply.code(201).send(checkinEntry);
      },
    );

    fastify.delete(
      '/:date',
      {
        schema: {
          tags: ['checkins'],
          summary: 'Отметить привычку НЕвыполненной для даты',
          security: [{ cookieAuth: [] }],
          params: CheckinParamsSchema,
        },
      },
      async (request, reply) => {
        await checkinsService.deleteCheckin(
          request.params.habitId,
          requireUser(request).id,
          request.params.date,
        );
        void reply.code(204).send();
      },
    );
  };

export const checkinsRoutes:
  FastifyPluginAsyncTypebox<CheckinsRoutesOptions>
  = async (
    fastify,
    { checkinsService },
  ) => {
    fastify.get(
      '/',
      {
        schema: {
          tags: ['checkins'],
          summary: 'Получить список всех отметок в заданном временном диапазоне',
          security: [{ cookieAuth: [] }],
          querystring: DateRangeQuerySchema,
          response: {
            200: CheckinListResponseSchema,
          },
        },
      },
      async (request) =>
        checkinsService.getCheckinsByDateRange(requireUser(request).id, {
          from: request.query.from,
          to: request.query.to,
        }),
    );

    fastify.get(
      '/statistics',
      {
        schema: {
          tags: ['checkins'],
          summary: 'Получить статистику по привычкам',
          security: [{ cookieAuth: [] }],
          querystring: TodayQuerySchema,
          response: {
            200: CheckinStatisticsSchema,
          },
        },
      },
      async (request) =>
        checkinsService.getStatistics(
          requireUser(request).id,
          request.query.today,
        ),
    );
  };
