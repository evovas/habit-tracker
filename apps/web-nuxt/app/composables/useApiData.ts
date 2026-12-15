import type { KnownAppError } from '@habit-tracker/core/api';
import { ensureAppError } from '@habit-tracker/core/api';
import { assertNever } from '@habit-tracker/core/lib';

const getStatus = (error: KnownAppError) => {
  switch (error.kind) {
    case 'api':
      return error.status;
    case 'network':
      return 503;
    case 'responseValidation':
      return 502;
    case 'unexpected':
      return 500;
    default:
      return assertNever(error);
  }
};

const getAppError = (error: unknown): KnownAppError | undefined => {
  if (error === undefined) {
    return undefined;
  }

  return ensureAppError(getErrorData(error));
};

const apiDataAddon = defineUseAsyncDataAddon({
  setup: () => (asyncData) => ({
    appError: computed(() => getAppError(asyncData.error.value)),
  }),
});

export const useApiData = createUseAsyncData({
  addons: [apiDataAddon],
  middleware: [
    async (next) => {
      try {
        return await next();
      } catch (error) {
        const appError = ensureAppError(getErrorData(error));
        throw createError({ status: getStatus(appError), data: appError });
      }
    },
  ],
});
