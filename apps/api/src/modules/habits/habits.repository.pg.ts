import { and, asc, eq } from 'drizzle-orm';

import type { Db } from '../../db/client.ts';
import type { User } from '../users/users.types.ts';
import type { HabitsRepository } from './habits.repository.ts';
import { habitsTable } from './habits.table.ts';
import type { Habit } from './habits.types.ts';

type HabitRow = typeof habitsTable.$inferSelect;

const toHabit = (row: HabitRow): Habit => ({
  id: row.id,
  userId: row.userId,
  name: row.name,
  activeDays: row.activeDays,
  weekGoal: row.weekGoal,
  createdAt: row.createdAt.toISOString(),
});

const toRow = (habit: Habit): HabitRow => ({
  ...habit,
  createdAt: new Date(habit.createdAt),
});

export class PostgresHabitsRepository implements HabitsRepository {
  constructor(private readonly db: Db) {}

  async findAll(userId: User['id']) {
    const rows = await this.db
      .select()
      .from(habitsTable)
      .where(eq(habitsTable.userId, userId))
      .orderBy(asc(habitsTable.createdAt));

    return rows.map(toHabit);
  }

  async findById(id: Habit['id'], userId: User['id']) {
    const [row] = await this.db
      .select()
      .from(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, userId)))
      .limit(1);

    return row ? toHabit(row) : undefined;
  }

  async create(data: Habit) {
    const [row] = await this.db
      .insert(habitsTable)
      .values(toRow(data))
      .returning();

    if (!row) {
      throw new Error('Insert returned no rows');
    }

    return toHabit(row);
  }

  async update(data: Habit, userId: User['id']) {
    const { id, ...changes } = toRow(data);

    const [row] = await this.db
      .update(habitsTable)
      .set(changes)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, userId)))
      .returning();

    if (!row) {
      throw new Error(`Habit ${id} disappeared during update`);
    }

    return toHabit(row);
  }

  async delete(id: Habit['id'], userId: User['id']) {
    const deleted = await this.db
      .delete(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, userId)))
      .returning({ id: habitsTable.id });

    return deleted.length > 0;
  }
}
