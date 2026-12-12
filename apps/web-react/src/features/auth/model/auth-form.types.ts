import type { z } from 'zod';

import type { zAuthForm } from './auth-form.schema.ts';

export type AuthFormSchema = z.infer<typeof zAuthForm>;
export type AuthFormErrorState = Record<keyof AuthFormSchema | 'body', string[]>;
