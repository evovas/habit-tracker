import { zUser } from '@/entities/user';
import { apiClient } from '@/shared/api';
import { validateData } from '@/shared/model';

import type { AuthFormSchema } from '../model/auth-form.types.ts';

const AUTH_API_PATH = '/auth';

export const authApi = {
  register: async (data: AuthFormSchema) => validateData(
    zUser,
    await apiClient.post(`${AUTH_API_PATH}/register`, data),
  ),
  login: async (data: AuthFormSchema) => validateData(
    zUser,
    await apiClient.post(`${AUTH_API_PATH}/login`, data),
  ),
  logout: (): Promise<void> => apiClient.post(`${AUTH_API_PATH}/logout`),
};
