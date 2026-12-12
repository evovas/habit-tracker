import { AppError, isUnauthorized } from '@habit-tracker/core/api';
import { replace } from 'react-router';

import { userQueryOptions } from '@/entities/user';
import { queryClient } from '@/shared/api';
import { Route } from '@/shared/config';

const getProfileSafe = async () => {
  try {
    return await queryClient.query(userQueryOptions.profile());
  } catch (error) {
    // 401 is also handled by the global unauthorizedHandler
    if (error instanceof AppError && isUnauthorized(error)) {
      return null;
    }
    throw error;
  }
};

export const requireUserLoader = async () => {
  const user = await getProfileSafe();
  if (!user) {
    return replace(Route.LOGIN);
  }
  return null;
};

export const requireGuestLoader = async () => {
  const user = await getProfileSafe();
  if (user) {
    return replace(Route.TODAY);
  }
  return null;
};
