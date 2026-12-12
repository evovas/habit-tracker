import type { DefaultError } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { userQueryOptions } from '@/entities/user';
import { Route } from '@/shared/config';

import { authApi } from '../api/auth.api.ts';

interface UseLogOutUserResult {
  logout: (
    variables?: undefined,
    options?: {
      onSuccess?: () => void;
      onError?: (error: DefaultError) => void;
    },
  ) => void;
  isPending: boolean;
}

export const useLogOutUser = (): UseLogOutUserResult => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const {
    mutate: logout,
    isPending,
  } = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.setQueryData(userQueryOptions.profile().queryKey, null);
      void navigate(Route.LOGIN, { replace: true });
    },
  });
  return { logout, isPending };
};
