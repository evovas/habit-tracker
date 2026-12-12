import type { ApiErrorCode } from '../error-codes/api.codes.ts';
import { API_ERROR_CODES } from '../error-codes/api.codes.ts';

export const apiErrorMessages = {
  [API_ERROR_CODES.NOT_FOUND]: 'We couldn’t find what you were looking for. It may have been deleted.',
  [API_ERROR_CODES.VALIDATION_ERROR]: 'Some of the entered data is invalid. Please check the fields and try again.',
  [API_ERROR_CODES.CONFLICT]: 'This change conflicts with the current data. Refresh the page and try again.',
  [API_ERROR_CODES.UNPROCESSABLE]: 'This action can’t be completed right now. Please check your input and try again.',
  [API_ERROR_CODES.BAD_REQUEST]: 'Something went wrong with the request. Please try again.',
  [API_ERROR_CODES.ROUTE_NOT_FOUND]: 'Something went wrong on our side. Please try again later.',
  [API_ERROR_CODES.INTERNAL_ERROR]: 'Something went wrong on our side. Please try again later.',
  [API_ERROR_CODES.RATE_LIMITED]: 'You have exceeded the rate limit. Please try again later.',
  [API_ERROR_CODES.UNAUTHORIZED]: 'You are not authorized to perform this action. Please log in and try again.',
} satisfies Record<ApiErrorCode, string>;

export const clientErrorMessages = {
  network: 'Can’t reach the server. Check your internet connection and try again.',
  responseValidation: 'Something went wrong on our side. Please try again later.',
  unknown: 'Something went wrong. Please try again.',
};
