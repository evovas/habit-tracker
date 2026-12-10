import { habitErrorMessageVocabulary } from '@/entities/habit';
import { createFormErrorParser } from '@/shared/lib';

import type { HabitFormInput } from '../model/habit-form.types.ts';

export const parseHabitFormError
  = createFormErrorParser<keyof HabitFormInput>({
    validationMessages: {
      name: 'Check the habit name.',
      weekGoal: 'Enter a whole number from 1 to 7.',
      activeDays: 'Check the selected active days.',
      body: 'Some of the entered data is invalid.\nPlease check the fields and try again.',
    },
    fieldByCode: {
      HABIT_GOAL_EXCEEDS_DAYS: 'weekGoal',
      HABIT_NAME_EMPTY: 'name',
      HABIT_DAYS_EMPTY: 'activeDays',
      HABIT_DAYS_NOT_UNIQUE: 'activeDays',
    },
    errorMessages: habitErrorMessageVocabulary,
  });
