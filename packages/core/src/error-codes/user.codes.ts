export const USER_ERROR_CODES = {
  EMAIL_TAKEN: 'USERS_EMAIL_TAKEN',
} as const;

export type UserErrorCode
  = (typeof USER_ERROR_CODES)[keyof typeof USER_ERROR_CODES];
