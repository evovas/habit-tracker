import type { AuthFormSchema } from '@habit-tracker/core/user';

export type AuthFormErrorState = Record<keyof AuthFormSchema | 'body', string[]>;
