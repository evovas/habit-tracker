import type { CheckinEntry } from '../checkin/checkin.types.ts';
import { filterHabitsForDate } from '../habit/filter-habits.ts';
import type { Habit } from '../habit/habit.types.ts';
import { offsetDate } from '../lib/date/iso-date.ts';
import { getStatusForHabits } from './get-habits-status.ts';

interface WeekDayData {
  date: string;
  status: boolean;
}

export const getWeekDayData = (
  habits: Habit[],
  checkins: CheckinEntry[],
  weekStart: string,
): WeekDayData[] =>
  [0, 1, 2, 3, 4, 5, 6].map<WeekDayData>((day) => {
    const date = offsetDate(weekStart, day);
    const filteredHabits = filterHabitsForDate(habits, date);
    const dateStatusForHabits = getStatusForHabits(
      filteredHabits,
      checkins,
      date,
    );
    const isDayCompleted = Object.values(dateStatusForHabits)
      .every(Boolean);
    return {
      date,
      status: Object.values(dateStatusForHabits).length > 0 && isDayCompleted,
    };
  });
