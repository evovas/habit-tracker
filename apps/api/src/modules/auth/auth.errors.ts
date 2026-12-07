export const AuthErrorCode = {
  INVALID_CREDENTIALS: 'AUTH_INVALID_CREDENTIALS',
  UNAUTHORIZED: 'AUTH_UNAUTHORIZED',
} as const;

type AuthErrorCodeValue = (typeof AuthErrorCode)[keyof typeof AuthErrorCode];

declare module '../../shared/errors.ts' {
  interface ErrorCodeRegistry extends Record<AuthErrorCodeValue, true> {}
}
