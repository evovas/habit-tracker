export const AuthErrorCode = {
  INVALID_CREDENTIALS: 'AUTH_INVALID_CREDENTIALS',
} as const;

type AuthErrorCodeValue = (typeof AuthErrorCode)[keyof typeof AuthErrorCode];

declare module '../../shared/errors.ts' {
  interface ErrorCodeRegistry extends Record<AuthErrorCodeValue, true> {}
}
