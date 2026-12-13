import type { z } from 'zod';

import type { zAuthForm, zUser } from './user.validator.ts';

export type User = z.infer<typeof zUser>;
export type AuthFormSchema = z.infer<typeof zAuthForm>;
