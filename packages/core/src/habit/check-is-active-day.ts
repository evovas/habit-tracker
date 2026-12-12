import { getISOWeekDay } from '../lib/date/iso-date.ts';
import type { Habit } from './habit.types.ts';

export const checkIsActiveDay = (habit: Habit, date: string) =>
  habit.activeDays.includes(getISOWeekDay(date));
