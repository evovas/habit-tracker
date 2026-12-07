import type { Static } from 'typebox';

import type { LoginBodySchema, RegisterBodySchema } from './auth.schemas.ts';

export type RegisterInputUser = Static<typeof RegisterBodySchema>;
export type LoginInputUser = Static<typeof LoginBodySchema>;

export interface Session {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
}
