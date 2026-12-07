import { Type } from 'typebox';

export const RegisterBodySchema = Type.Object(
  {
    email: Type.String({ format: 'email' }),
    password: Type.String({ minLength: 8, maxLength: 128 }),
  },
  { additionalProperties: false },
);

export const LoginBodySchema = Type.Object(
  {
    email: RegisterBodySchema.properties.email,
    password: Type.String({ minLength: 1, maxLength: 128 }),
  },
  { additionalProperties: false },
);
