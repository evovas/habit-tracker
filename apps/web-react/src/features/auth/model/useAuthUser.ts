import { assertNever } from '@habit-tracker/core/lib';
import type { User } from '@habit-tracker/core/user';
import type { DefaultError } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { userQueryOptions } from '@/entities/user';

import { authApi } from '../api/auth.api.ts';
import type { AuthFormSchema } from './auth-form.types.ts';

interface AuthUserVariables {
  type: AuthType;
  data: AuthFormSchema;
}

interface UseAuthUserResult {
  auth: (
    variables: AuthUserVariables,
    options?: {
      onSuccess?: (user: User) => void;
      onError?: (error: DefaultError) => void;
    },
  ) => void;
  isPending: boolean;
  error: DefaultError | null;
}

export enum AuthType {
  LOGIN = 'login',
  REGISTER = 'register',
}

export const useAuthUser = (): UseAuthUserResult => {
  const queryClient = useQueryClient();

  const {
    mutate: auth,
    isPending,
    error,
  } = useMutation({
    mutationFn: ({ type, data }: AuthUserVariables) => {
      switch (type) {
        case AuthType.LOGIN:
          return authApi.login(data);
        case AuthType.REGISTER:
          return authApi.register(data);
        default:
          return assertNever(type);
      }
    },
    onSuccess: (user) => {
      queryClient.removeQueries();
      queryClient.setQueryData(userQueryOptions.profile().queryKey, user);
    },
  });

  return { auth, isPending, error };
};
