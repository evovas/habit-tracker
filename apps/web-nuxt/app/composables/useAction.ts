import type { KnownAppError } from '@habit-tracker/core/api';
import { ensureAppError, isUnauthorized } from '@habit-tracker/core/api';

import { getErrorData } from '~/utils/error-data.ts';

interface UseActionOptions<R> {
  vocabulary?: Partial<Record<string, string>>;
  onError?: (error: KnownAppError) => boolean;
  onSuccess?: (result: R) => void | Promise<void>;
}

export const useAction = <A extends unknown[], R>(
  fn: (...args: A) => Promise<R>,
  options?: UseActionOptions<R>,
) => {
  const toast = useToast();
  const isPending = ref(false);

  const execute = async (...args: A): Promise<void> => {
    if (isPending.value) {
      return;
    }
    try {
      isPending.value = true;
      const result = await fn(...args);
      await options?.onSuccess?.(result);
    } catch (error) {
      const appError = ensureAppError(getErrorData(error));
      if (isUnauthorized(appError) || options?.onError?.(appError)) {
        return;
      }
      toast.error('Session expired. Log in again to continue.');
    } finally {
      isPending.value = false;
    }
  };

  return {
    execute,
    isPending: readonly(isPending),
  };
};
