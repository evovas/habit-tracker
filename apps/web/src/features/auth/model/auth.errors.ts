const authErrorMessages = {
  AUTH_INVALID_CREDENTIALS: 'Invalid email or password.',
  USERS_EMAIL_TAKEN: 'User with this email already exists.',
};

export const authErrorMessageVocabulary: Partial<Record<string, string>>
  = authErrorMessages;
