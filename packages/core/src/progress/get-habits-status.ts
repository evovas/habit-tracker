import { checkIsExistsCheckin } from '../checkin/check-is-exists-checkin.ts';
import type { CheckinEntry } from '../checkin/checkin.types.ts';
import type { Habit } from '../habit/habit.types.ts';

export const getStatusForHabits = (
  habits: Habit[],
  checkins: CheckinEntry[],
  date: string,
): Record<Habit['id'], boolean> =>
  habits.reduce<Record<Habit['id'], boolean>>((acc, habit) => {
    acc[habit.id] = checkIsExistsCheckin(checkins, habit.id, date);
    return acc;
  }, {});
