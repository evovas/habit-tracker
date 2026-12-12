import type { Habit } from '@habit-tracker/core/habit';
import { habitErrorMessages } from '@habit-tracker/core/messages';
import { queryOptions } from '@tanstack/react-query';

import { habitApi } from '../api/habit.api.ts';

export const HABIT_QUERY_KEYS = {
  root: ['habit'] as const,
  list: () => [...HABIT_QUERY_KEYS.root, 'list'] as const,
  item: (id: Habit['id']) => [...HABIT_QUERY_KEYS.root, 'item', id] as const,
};

const meta = {
  errorMessages: habitErrorMessages,
};

export const habitQueryOptions = {
  list: () => queryOptions({
    queryKey: HABIT_QUERY_KEYS.list(),
    queryFn: habitApi.getHabitList,
    meta,
  }),
  item: (id: Habit['id']) => queryOptions({
    queryKey: HABIT_QUERY_KEYS.item(id),
    queryFn: () => habitApi.getHabitById(id),
    meta,
  }),
};
