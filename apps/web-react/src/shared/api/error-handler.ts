import { createErrorParser } from '@habit-tracker/core/api';
import { isAxiosError } from 'axios';

export const parseError = createErrorParser(
  isAxiosError,
  (axiosError) => {
    if (!axiosError.response) {
      return { kind: 'network' };
    }
    return {
      kind: 'response',
      status: axiosError.response.status,
      data: axiosError.response.data,
    };
  },
);
