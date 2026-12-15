export const getErrorData = (error: unknown) =>
  isNuxtError(error) ? error.data : error;
