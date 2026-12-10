import type { z } from 'zod';

import type { zAuthForm } from './auth-form.shema.ts';

export type AuthForm = z.infer<typeof zAuthForm>;
export type HabitFormErrorState = Record<keyof AuthForm | 'body', string[]>;
