import { Type } from 'typebox';

export const UserSchema = Type.Object({
  id: Type.String({ format: 'uuid' }),
  email: Type.String({ format: 'email' }),
  passwordHash: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
});

export const UserResponseSchema = Type.Pick(UserSchema, ['id', 'email']);
