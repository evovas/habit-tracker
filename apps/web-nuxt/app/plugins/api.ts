import { getUserErrorMessage, isUnauthorized, toAppError } from '@habit-tracker/core/api';

export default defineNuxtPlugin((nuxtApp) => {
  const { user, resetSession } = useAuth();
  const toast = useToast();
  const api = $fetch.create({
    baseURL: '/api',
    headers: import.meta.server ? useRequestHeaders(['cookie']) : undefined,
    retry: false,
    onRequestError: ({ error }) => {
      throw toAppError({ kind: 'network' }, error);
    },
    onResponseError: ({ response }) => {
      const appError = toAppError(
        // oxlint-disable-next-line no-underscore-dangle
        { kind: 'response', status: response.status, data: response._data },
        response,
      );
      if (import.meta.client && isUnauthorized(appError) && user.value) {
        toast.error(getUserErrorMessage(
          {},
          appError,
        ));
        void nuxtApp.runWithContext(() => resetSession());
      }
      throw appError;
    },
  });

  return { provide: { api } };
});
