export const UsersErrorCode = {
  EMAIL_TAKEN: 'USERS_EMAIL_TAKEN',
} as const;

type UsersErrorCodeValue = (typeof UsersErrorCode)[keyof typeof UsersErrorCode];

declare module '../../shared/errors.ts' {
  interface ErrorCodeRegistry extends Record<UsersErrorCodeValue, true> {}
}
