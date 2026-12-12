import type { zAuthForm } from '@habit-tracker/core/user';
import type { z } from 'zod';

export type AuthFormSchema = z.infer<typeof zAuthForm>;
export type AuthFormErrorState = Record<keyof AuthFormSchema | 'body', string[]>;
