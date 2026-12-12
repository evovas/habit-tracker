export const AUTH_ERROR_CODES = {
  INVALID_CREDENTIALS: 'AUTH_INVALID_CREDENTIALS',
} as const;

export type AuthErrorCode
  = (typeof AUTH_ERROR_CODES)[keyof typeof AUTH_ERROR_CODES];
