import { toAppError } from '@habit-tracker/core/api';

export default defineNuxtPlugin(() => {
  const api = $fetch.create({
    baseURL: '/api',
    headers: import.meta.server ? useRequestHeaders(['cookie']) : undefined,
    retry: false,
    onRequestError: ({ error }) => {
      throw toAppError({ kind: 'network' }, error);
    },
    onResponseError: ({ response }) => {
      throw toAppError(
        // oxlint-disable-next-line no-underscore-dangle
        { kind: 'response', status: response.status, data: response._data },
        response,
      );
    },
  });

  return { provide: { api } };
});
