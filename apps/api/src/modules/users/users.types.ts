import type { Static } from 'typebox';

import type { UserResponseSchema, UserSchema } from './users.schemas.ts';

export type User = Static<typeof UserSchema>;

export type UserResponse = Static<typeof UserResponseSchema>;
