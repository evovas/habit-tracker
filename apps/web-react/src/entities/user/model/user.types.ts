import type { z } from 'zod';

import type { zUser } from './user.validator.ts';

export type User = z.infer<typeof zUser>;
