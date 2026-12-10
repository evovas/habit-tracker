import { createFormErrorParser } from '@/shared/lib';

import { authErrorMessageVocabulary } from '../model/auth.errors.ts';
import type { AuthForm } from '../model/auth-form.types.ts';

export const parseAuthFormError
  = createFormErrorParser<keyof AuthForm>({
    validationMessages: {
      email: 'Enter a valid email',
      password: 'Password must be at least 8 and at most 128 characters long',
      body: 'Some of the entered data is invalid.\nPlease check the fields and try again.',
    },
    fieldByCode: {
      AUTH_INVALID_CREDENTIALS: 'password',
      USERS_EMAIL_TAKEN: 'email',
    },
    errorMessages: authErrorMessageVocabulary,
  });
