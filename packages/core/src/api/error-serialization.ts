import { assertNever } from '../lib/assert-never.ts';
import type { ApiErrorDetail, KnownAppError } from './error-handler.ts';
import {
  ApiError,
  NetworkError,
  UnexpectedError,
  ZodValidationError,
} from './error-handler.ts';

export type SerializedAppError =
  | {
    kind: 'api';
    status: number;
    code: string;
    message: string;
    details: ApiErrorDetail[] | null;
  }
  | { kind: 'network' }
  | { kind: 'responseValidation' }
  | { kind: 'unexpected' };

export const serializeAppError = (
  error: KnownAppError,
): SerializedAppError => {
  switch (error.kind) {
    case 'api':
      return {
        kind: 'api',
        status: error.status,
        code: error.code,
        message: error.serverMessage,
        details: error.details ?? null,
      };
    case 'network':
    case 'responseValidation':
    case 'unexpected':
      return { kind: error.kind };
    default:
      return assertNever(error);
  }
};

export const deserializeAppError = (
  data: SerializedAppError,
): KnownAppError => {
  switch (data.kind) {
    case 'api':
      return new ApiError(
        data.status,
        data.code,
        data.message,
        undefined,
        data.details ?? undefined,
      );
    case 'network':
      return new NetworkError();
    case 'responseValidation':
      return new ZodValidationError();
    case 'unexpected':
      return new UnexpectedError();
    default:
      return assertNever(data);
  }
};
