import { validateData } from '@habit-tracker/core/api';
import type { Habit, HabitDraft } from '@habit-tracker/core/habit';
import { zHabit, zHabitList } from '@habit-tracker/core/habit';

import { apiClient } from '@/shared/api';

const HABIT_API_PATH = '/habits';

export const habitApi = {
  getHabitList: async (): Promise<Habit[]> => validateData(
    zHabitList,
    (await apiClient.get(HABIT_API_PATH)).data,
  ),
  getHabitById: async (id: Habit['id']): Promise<Habit> => validateData(
    zHabit,
    (await apiClient.get(`${HABIT_API_PATH}/${id}`)).data,
  ),
  create: async (data: HabitDraft): Promise<Habit> => validateData(
    zHabit,
    (await apiClient.post(HABIT_API_PATH, data)).data,
  ),
  update: async (id: Habit['id'], data: HabitDraft): Promise<Habit> => validateData(
    zHabit,
    (await apiClient.patch(`${HABIT_API_PATH}/${id}`, data)).data,
  ),
  delete: async (id: Habit['id']): Promise<void> => {
    await apiClient.delete(`${HABIT_API_PATH}/${id}`);
  },
};
