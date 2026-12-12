import { z } from 'zod';

import { HABIT_ERROR_CODES } from '../error-codes/habit.codes.ts';
import { habitErrorMessages } from '../messages/habit.errors.ts';

const zHabitShape = z.object({
  id: z.uuid(),
  name: z
    .string()
    .trim()
    .min(1, habitErrorMessages[HABIT_ERROR_CODES.NAME_EMPTY])
    .max(120, 'Name must be 120 characters or less.'),
  activeDays: z
    .array(z.int().min(1).max(7))
    .nonempty(habitErrorMessages[HABIT_ERROR_CODES.DAYS_EMPTY])
    .max(7),
  weekGoal: z
    .int('The field must contain only numbers.')
    .min(1, 'Weekly goal should be positive number.')
    .max(7, 'Goal should not exceed the number of days in a week.'),
});

type HabitRulesInput = Pick<
  z.infer<typeof zHabitShape>,
  'name' | 'activeDays' | 'weekGoal'
>;

export const withHabitRules
  = <S extends z.ZodType<HabitRulesInput>>(schema: S) =>
    schema
      .refine((habit) => habit.activeDays.length >= habit.weekGoal,
        {
          error: habitErrorMessages[HABIT_ERROR_CODES.GOAL_EXCEEDS_DAYS],
          path: ['weekGoal'],
        },
      )
      .refine((habit) =>
        new Set(habit.activeDays).size === habit.activeDays.length,
      {
        error: habitErrorMessages[HABIT_ERROR_CODES.DAYS_NOT_UNIQUE],
        path: ['activeDays'],
      });

export const zHabit = withHabitRules(zHabitShape);
export const zHabitDraft = withHabitRules(zHabitShape.omit({ id: true }));
export const zHabitList = z.array(zHabit);
