import { useQueryClient } from '@tanstack/react-query';
import { redirect } from 'react-router';

import { Route } from '../config/route.ts';

export const useResetApp = () => {
  const queryClient = useQueryClient();
  queryClient.clear();
  redirect(Route.AUTH);
};
