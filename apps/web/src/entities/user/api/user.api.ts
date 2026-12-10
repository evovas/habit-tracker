import { apiClient } from '@/shared/api';
import { validateData } from '@/shared/model';

import type { User } from '../model/user.types.ts';
import { zUser } from '../model/user.validator.ts';

const AUTH_API_PATH = '/auth';

export const userApi = {
  getProfile: async (): Promise<User | null> => validateData(
    zUser,
    await apiClient.get(`${AUTH_API_PATH}/me`),
  ),
};
