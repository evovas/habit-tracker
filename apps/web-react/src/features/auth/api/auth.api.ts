import { validateData } from '@habit-tracker/core/api';
import { zUser } from '@habit-tracker/core/user';

import { apiClient } from '@/shared/api';

import type { AuthFormSchema } from '../model/auth-form.types.ts';

const AUTH_API_PATH = '/auth';

export const authApi = {
  register: async (data: AuthFormSchema) => validateData(
    zUser,
    (await apiClient.post(`${AUTH_API_PATH}/register`, data)).data,
  ),
  login: async (data: AuthFormSchema) => validateData(
    zUser,
    (await apiClient.post(`${AUTH_API_PATH}/login`, data)).data,
  ),
  logout: (): Promise<void> => apiClient.post(`${AUTH_API_PATH}/logout`),
};
