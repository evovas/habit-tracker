import { z, ZodError } from 'zod';
import { createErrorMap, fromError } from 'zod-validation-error/v4';

import { UnexpectedError, ZodValidationError } from './error-handler.ts';

z.config({
  customError: createErrorMap(),
});

export function validateData<T extends z.ZodType>(
  zodType: T,
  message: { data: unknown },
  type?: 'decode',
): z.output<T>;
export function validateData<T extends z.ZodType>(
  zodType: T,
  message: { data: z.output<T> },
  type?: 'encode',
): z.input<T>;
// oxlint-disable-next-line typescript/consistent-return
export function validateData<T extends z.ZodType>(
  zodType: T,
  message: { data: unknown } | { data: z.output<T> },
  type: 'encode' | 'decode' = 'decode',
): z.output<T> | z.input<T> {
  try {
    switch (type) {
      case 'encode':
        return z.encode(zodType, message.data as z.output<T>);
      case 'decode':
        return z.parse(zodType, message.data);
    }
  } catch (error) {
    const JSONSchema = z.toJSONSchema(zodType, { unrepresentable: 'any' });
    const validationError = fromError(error);
    if (error instanceof ZodError) {
      throw new ZodValidationError(error, {
        received: message.data,
        schema: JSONSchema,
        humanReadString: validationError.toString(),
      });
    }
    throw new UnexpectedError(error);
  }
}
