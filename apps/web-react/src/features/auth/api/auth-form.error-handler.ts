import { authErrorMessages } from '@habit-tracker/core/messages';
import type { AuthFormSchema } from '@habit-tracker/core/user';

import { createFormErrorParser } from '@/shared/lib';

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
