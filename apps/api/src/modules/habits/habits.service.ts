import { randomUUID } from 'node:crypto';

import { HABIT_ERROR_CODES } from '@habit-tracker/core/error-codes';

import { NotFoundError, ValidationError } from '../../shared/errors.ts';
import type { User } from '../users/users.types.ts';
import type { HabitsRepository } from './habits.repository.ts';
import type { CreateHabitInput, Habit, UpdateHabitInput } from './habits.types.ts';

export class HabitsService {
  // private readonly habits: HabitsRepository;
  // constructor(habits: HabitsRepository) {
  //   this.habits = habits;
  // }
  constructor(
    private readonly habits: HabitsRepository,
  ) {}

  private normalizeHabit(habit: Habit): Habit {
    return {
      ...habit,
      activeDays: habit.activeDays.toSorted((a, b) => a - b),
      name: habit.name.trim(),
    };
  }

  private validateHabit(habit: Habit) {
    const { activeDays, weekGoal, name } = habit;

    if (!activeDays.length) {
      throw new ValidationError(
        'activeDays can\'t be empty',
        HABIT_ERROR_CODES.DAYS_EMPTY,
      );
    }

    if (activeDays.length > new Set(activeDays).size) {
      throw new ValidationError(
        'Entries in the activeDays must be unique',
        HABIT_ERROR_CODES.DAYS_NOT_UNIQUE,
      );
    }

    if (weekGoal > activeDays.length) {
      throw new ValidationError(
        'weekGoal can\'t be greater than activeDays count',
        HABIT_ERROR_CODES.GOAL_EXCEEDS_DAYS,
      );
    }

    if (!name) {
      throw new ValidationError(
        'name can\'t be empty',
        HABIT_ERROR_CODES.NAME_EMPTY,
      );
    }
  }

  async getHabitsList(userId: User['id']): Promise<Habit[]> {
    return this.habits.findAll(userId);
  }

  async getHabitById(id: Habit['id'], userId: User['id']): Promise<Habit> {
    const habit = await this.habits.findById(id, userId);

    if (!habit) {
      throw new NotFoundError(
        `Habit with id ${id} not found`,
        HABIT_ERROR_CODES.NOT_FOUND,
      );
    }

    return habit;
  }

  async createHabit(input: CreateHabitInput, userId: User['id']): Promise<Habit> {
    const habit: Habit = this.normalizeHabit({
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      userId,
    });
    this.validateHabit(habit);
    return this.habits.create(habit);
  }

  async updateHabit(id: Habit['id'], input: UpdateHabitInput, userId: User['id']): Promise<Habit> {
    const existing = await this.habits.findById(id, userId);

    if (!existing) {
      throw new NotFoundError(
        `Habit with id ${id} not found`,
        HABIT_ERROR_CODES.NOT_FOUND,
      );
    }

    const updated: Habit = this.normalizeHabit({
      ...existing,
      ...input,
      id: existing.id,
      createdAt: existing.createdAt,
    });
    this.validateHabit(updated);
    return this.habits.update(updated, userId);
  }

  async deleteHabit(id: Habit['id'], userId: User['id']): Promise<void> {
    const isDeleted = await this.habits.delete(id, userId);
    if (!isDeleted) {
      throw new NotFoundError(
        `Habit with id ${id} not found`,
        HABIT_ERROR_CODES.NOT_FOUND,
      );
    }
  }
}
