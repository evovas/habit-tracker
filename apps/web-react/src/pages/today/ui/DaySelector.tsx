import type { CheckinEntry } from '@habit-tracker/core/checkin';
import type { Habit } from '@habit-tracker/core/habit';
import { dayjs } from '@habit-tracker/core/lib/date';
import { getWeekDayData } from '@habit-tracker/core/progress';
import { clsx } from 'clsx';

import { UICard } from '@/shared/ui';

import s from './DaySelector.module.scss';

interface DaySelectorProps {
  weekStart: string;
  maxDate: string;
  habits: Habit[];
  checkins: CheckinEntry[];
  activeDate: string;
  onDateChange: (date: string) => void;
}

export const DaySelector = ({
  weekStart,
  maxDate,
  habits,
  checkins,
  activeDate,
  onDateChange,
}: DaySelectorProps) => {
  const chosenWeekDates = getWeekDayData(habits, checkins, weekStart);
  return (
    <UICard className={s.daySelector}>
      {chosenWeekDates.map((item) => (
        <button
          key={item.date}
          type="button"
          onClick={() => {
            onDateChange(item.date);
          }}
          disabled={item.date > maxDate}
          className={clsx(
            s.daySelectorButton,
            item.date === activeDate && s.active,
          )}
        >
          <span className={s.daySelectorName}>
            {dayjs(item.date).format('ddd')}
          </span>
          <span className={s.daySelectorNumber}>
            {dayjs(item.date).format('D')}
          </span>
          <span className={clsx(
            s.daySelectorCompletedMark,
            item.status && s.completed,
          )}
          />
        </button>
      ))}
    </UICard>
  );
};
