import { CHECKIN_ERROR_CODES } from '@habit-tracker/core/error-codes';
import { and, asc, eq, gte, lte } from 'drizzle-orm';

import type { Db } from '../../db/client.ts';
import { isUniqueViolation } from '../../db/errors.ts';
import { ConflictError } from '../../shared/errors.ts';
import type { DateRangeOptional, DateRangeStrict, IsoDate } from '../../shared/types.ts';
import { habitsTable } from '../habits/habits.table.ts';
import type { Habit } from '../habits/habits.types.ts';
import type { User } from '../users/users.types.ts';
import type { CheckinsRepository } from './checkins.repository.ts';
import { checkinsTable } from './checkins.table.ts';

export class PostgresCheckinsRepository implements CheckinsRepository {
  constructor(private readonly db: Db) {}

  async findAll(userId: User['id'], range: DateRangeStrict) {
    return await this.db
      .select({
        habitId: checkinsTable.habitId,
        date: checkinsTable.date,
      })
      .from(checkinsTable)
      .innerJoin(habitsTable, eq(habitsTable.id, checkinsTable.habitId))
      .where(and(
        eq(habitsTable.userId, userId),
        gte(checkinsTable.date, range.from),
        lte(checkinsTable.date, range.to),
      ))
      .orderBy(
        asc(checkinsTable.date),
        asc(checkinsTable.habitId),
      );
  }

  async findByHabitId(habitId: Habit['id'], range?: DateRangeOptional) {
    const rows = await this.db
      .select({ date: checkinsTable.date })
      .from(checkinsTable)
      .where(and(
        eq(checkinsTable.habitId, habitId),
        range?.from ? gte(checkinsTable.date, range.from) : undefined,
        range?.to ? lte(checkinsTable.date, range.to) : undefined,
      ))
      .orderBy(asc(checkinsTable.date));

    return rows.map((row) => row.date);
  }

  async create(habitId: Habit['id'], date: IsoDate) {
    try {
      await this.db
        .insert(checkinsTable)
        .values({ habitId, date });
    } catch (err) {
      if (isUniqueViolation(err)) {
        throw new ConflictError(
          `Checkin with habitId ${habitId} and given date already exists`,
          CHECKIN_ERROR_CODES.ALREADY_EXISTS,
        );
      }
      throw err;
    }
    return date;
  }

  async delete(habitId: Habit['id'], date: IsoDate) {
    const rows = await this.db
      .delete(checkinsTable)
      .where(and(
        eq(checkinsTable.habitId, habitId),
        eq(checkinsTable.date, date),
      ))
      .returning();

    return rows.length > 0;
  }
}
