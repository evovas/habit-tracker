import { validateData } from '@habit-tracker/core/api';
import type { AuthFormSchema } from '@habit-tracker/core/user';
import { zUser } from '@habit-tracker/core/user';

export const authApi = {
  getProfile: async () => {
    const { $api } = useNuxtApp();
    return validateData(
      zUser,
      await $api('/auth/me'),
    );
  },
  register: async (data: AuthFormSchema) => {
    const { $api } = useNuxtApp();
    return validateData(
      zUser,
      await $api('/auth/register', {
        method: 'POST',
        body: data,
      }),
    );
  },
  login: async (data: AuthFormSchema) => {
    const { $api } = useNuxtApp();
    return validateData(
      zUser,
      await $api('/auth/login', {
        method: 'POST',
        body: data,
      }),
    );
  },
  logout: (): Promise<void> => {
    const { $api } = useNuxtApp();
    return $api('/auth/logout', {
      method: 'POST',
    });
  },
};
