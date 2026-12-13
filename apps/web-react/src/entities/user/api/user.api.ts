import { validateData } from '@habit-tracker/core/api';
import type { User } from '@habit-tracker/core/user';
import { zUser } from '@habit-tracker/core/user';

import { apiClient } from '@/shared/api';

const AUTH_API_PATH = '/auth';

export const userApi = {
  getProfile: async (): Promise<User | null> => validateData(
    zUser,
    (await apiClient.get(`${AUTH_API_PATH}/me`)).data,
  ),
};
