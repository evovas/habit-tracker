import type { HabitErrorCode } from '../error-codes/habit.codes.ts';
import { HABIT_ERROR_CODES } from '../error-codes/habit.codes.ts';

export const habitErrorMessages = {
  [HABIT_ERROR_CODES.NOT_FOUND]: 'This habit no longer exists. It may have been deleted.',
  [HABIT_ERROR_CODES.GOAL_EXCEEDS_DAYS]: 'Your weekly goal can’t be greater than the number of active days.',
  [HABIT_ERROR_CODES.NAME_EMPTY]: 'Enter a habit name.',
  [HABIT_ERROR_CODES.DAYS_EMPTY]: 'Select at least one active day.',
  [HABIT_ERROR_CODES.DAYS_NOT_UNIQUE]: 'Each active day can only be selected once.',
} satisfies Record<HabitErrorCode, string>;
