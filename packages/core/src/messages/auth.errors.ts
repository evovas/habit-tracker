import type { AuthErrorCode } from '../error-codes/auth.codes.ts';
import { AUTH_ERROR_CODES } from '../error-codes/auth.codes.ts';
import type { UserErrorCode } from '../error-codes/user.codes.ts';
import { USER_ERROR_CODES } from '../error-codes/user.codes.ts';

export const authErrorMessages = {
  [AUTH_ERROR_CODES.INVALID_CREDENTIALS]: 'Invalid email or password.',
  [USER_ERROR_CODES.EMAIL_TAKEN]: 'User with this email already exists.',
} satisfies Record<AuthErrorCode | UserErrorCode, string>;
