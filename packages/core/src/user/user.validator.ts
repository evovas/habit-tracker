import { z } from 'zod';

export const zAuthForm = z.object({
  email: z.email('Enter a valid email'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password must be at most 128 characters long'),
});

export const zUser = z.object({
  id: z.uuid(),
  email: z.email(),
});
