import { CHECKIN_ERROR_CODES, HABIT_ERROR_CODES } from '@habit-tracker/core/error-codes';

import { dayjs, formatToISODate, getISOWeekDay } from '../../shared/dates.ts';
import { NotFoundError, UnprocessableError, ValidationError } from '../../shared/errors.ts';
import type { DateRange, IsoDate } from '../../shared/types.ts';
import type { HabitsRepository } from '../habits/habits.repository.ts';
import type { Habit } from '../habits/habits.types.ts';
import type { User } from '../users/users.types.ts';
import type { CheckinsRepository } from './checkins.repository.ts';
import { getDaysStreakForHabit, getWeeksStreakForHabit } from './checkins.streaks.ts';
import type { CheckinSingleEntry, CheckinStatistics } from './checkins.types.ts';

export const getMaximumAllowableDate = (): IsoDate =>
  formatToISODate(dayjs.utc().add(1, 'day'));

export class CheckinsService {
  constructor(
    private readonly checkins: CheckinsRepository,
    private readonly habits: HabitsRepository,
  ) {}

  private async getHabitOrThrow(habitId: Habit['id'], userId: User['id']): Promise<Habit> {
    const habit = await this.habits.findById(habitId, userId);
    if (!habit) {
      throw new NotFoundError(`Habit with given id does not exist`, HABIT_ERROR_CODES.NOT_FOUND);
    }
    return habit;
  }

  private assertDateNotInFuture(
    date: IsoDate,
  ) {
    if (date > getMaximumAllowableDate()) {
      throw new ValidationError(
        'It is not possible to perform a transaction with a future date',
        CHECKIN_ERROR_CODES.FUTURE_DATE,
      );
    }
  }

  async createCheckin(habitId: Habit['id'], userId: User['id'], date: IsoDate): Promise<CheckinSingleEntry> {
    const habit = await this.getHabitOrThrow(habitId, userId);
    this.assertDateNotInFuture(date);

    if (!habit.activeDays.includes(getISOWeekDay(date))) {
      throw new UnprocessableError(
        'Can not create checkin for habit\'s inactive day',
        CHECKIN_ERROR_CODES.INACTIVE_DAY,
      );
    }

    await this.checkins.create(habitId, date);
    return { habitId, date };
  }

  async deleteCheckin(habitId: Habit['id'], userId: User['id'], date: IsoDate): Promise<void> {
    await this.getHabitOrThrow(habitId, userId);
    const isDeleted = await this.checkins.delete(habitId, date);

    if (!isDeleted) {
      throw new NotFoundError(
        `Checkin with habitId ${habitId} and given date not found`,
        CHECKIN_ERROR_CODES.NOT_FOUND,
      );
    }
  }

  async getCheckinsByDateRange(
    userId: User['id'],
    range: DateRange,
  ): Promise<CheckinSingleEntry[]> {
    if (range.to && range.to < range.from) {
      throw new ValidationError(
        'End date of range can\'t be less than start date',
        CHECKIN_ERROR_CODES.INVALID_DATE_RANGE,
      );
    }

    return await this.checkins.findAll(userId, {
      from: range.from,
      to: range.to ?? getMaximumAllowableDate(),
    });
  }

  async getStatistics(
    userId: User['id'],
    today: IsoDate,
  ): Promise<CheckinStatistics> {
    const habits = await this.habits.findAll(userId);
    return Promise.all(habits.map(async (habit) => {
      const checkins
        = new Set(await this.checkins.findByHabitId(habit.id));
      return {
        habitId: habit.id,
        dayStreak: getDaysStreakForHabit(habit, checkins, today),
        weekStreak: getWeeksStreakForHabit(habit, checkins, today),
      };
    }));
  }
}
