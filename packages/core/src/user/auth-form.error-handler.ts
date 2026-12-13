import { createFormErrorParser } from '../api/parse-form-error.ts';
import { authErrorMessages } from '../messages/auth.errors.ts';
import type { AuthFormSchema } from './user.types.ts';

export const parseAuthFormError
  = createFormErrorParser<keyof AuthFormSchema>({
    validationMessages: {
      email: 'Enter a valid email',
      password: 'Password must be at least 8 and at most 128 characters long',
      body: 'Some of the entered data is invalid.\nPlease check the fields and try again.',
    },
    fieldByCode: {
      USERS_EMAIL_TAKEN: 'email',
    },
    errorMessages: authErrorMessages,
  });
