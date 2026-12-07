import type { DateRangeOptional, DateRangeStrict, IsoDate } from '../../shared/types.ts';
import type { Habit } from '../habits/habits.types.ts';
import type { User } from '../users/users.types.ts';
import type { CheckinSingleEntry } from './checkins.types.ts';

export interface CheckinsRepository {
  findAll(userId: User['id'], range: DateRangeStrict): Promise<CheckinSingleEntry[]>;
  findByHabitId(habitId: Habit['id'], range?: DateRangeOptional): Promise<IsoDate[]>;
  /** @throws {ConflictError} if checkin for the given date already exists */
  create(habitId: Habit['id'], date: IsoDate): Promise<IsoDate>;
  delete(habitId: Habit['id'], date: IsoDate): Promise<boolean>;
}
