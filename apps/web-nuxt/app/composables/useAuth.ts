import { isUnauthorized } from '@habit-tracker/core/api';
import type { AuthFormSchema, User } from '@habit-tracker/core/user';

import { authApi } from '~/api/auth.api.ts';

export const useAuth = () => {
  const user = useState<User | null | undefined>('user');

  const getProfile = async () => {
    try {
      user.value = await authApi.getProfile();
    } catch (error) {
      // const a = parseError(error);
      // console.log(a.name);
      if (isUnauthorized(error)) {
        user.value = null;
      } else {
        throw error;
      }
    }
  };
  const login = async (data: AuthFormSchema) => {
    user.value = await authApi.login(data);
  };
  const register = async (data: AuthFormSchema) => {
    user.value = await authApi.register(data);
  };
  const logout = async () => {
    await authApi.logout();
    user.value = null;
    await navigateTo('/login');
    clearNuxtData();
    clearNuxtState((key) => key !== 'user');
  };

  return {
    user: readonly(user),
    getProfile,
    login,
    register,
    logout,
  };
};
