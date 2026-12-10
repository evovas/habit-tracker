import { queryOptions } from '@tanstack/react-query';

import { userApi } from '../api/user.api.ts';

export const USER_QUERY_KEYS = {
  root: ['user'] as const,
  profile: () => [...USER_QUERY_KEYS.root, 'profile'] as const,
};

export const userQueryOptions = {
  profile: () => queryOptions({
    queryKey: USER_QUERY_KEYS.profile(),
    queryFn: () => userApi.getProfile(),
  }),
};
