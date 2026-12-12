import { checkIsActiveDay } from './check-is-active-day.ts';
import type { Habit } from './habit.types.ts';

export const filterHabitsForDate = (habits: Habit[], date: string) =>
  habits.filter(
    (habit) => checkIsActiveDay(habit, date),
  );
