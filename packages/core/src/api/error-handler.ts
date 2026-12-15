import type { ZodError } from 'zod';
import { z } from 'zod';
import type { ZodStandardJSONSchemaPayload } from 'zod/v4/core';

import { API_ERROR_CODES } from '../error-codes/api.codes.ts';
import {
  apiErrorMessages,
  clientErrorMessages,
} from '../messages/default.errors.ts';

export interface ZodValidationMeta<T> {
  received: T;
  schema: ZodStandardJSONSchemaPayload<T>;
  humanReadString: string;
}

const zDetail = z.object({
  message: z.string(),
  path: z.string(),
});

const zApiError = z.object({
  message: z.string(),
  code: z.string(),
  details: z.optional(z.array(zDetail)),
});

export type ApiErrorDetail = z.infer<typeof zDetail>;

export type AppErrorKind = 'api' | 'network' | 'responseValidation' | 'unexpected';

export abstract class AppError extends Error {
  public abstract readonly kind: AppErrorKind;
  constructor(
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'AppError';
  }
}

export class ApiError extends AppError {
  public readonly kind = 'api';
  public readonly status: number;
  public readonly code: string;
  public readonly serverMessage: string;
  public readonly details: ApiErrorDetail[] | undefined;
  constructor(
    status: number,
    code: string,
    serverMessage: string,
    cause: unknown,
    details: ApiErrorDetail[] | undefined,
  ) {
    super(serverMessage, { cause });
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.serverMessage = serverMessage;
    this.details = details;
  }
}

export class ZodValidationError extends AppError {
  public readonly kind = 'responseValidation';
  public readonly meta: ZodValidationMeta<unknown> | undefined;
  constructor(
    cause?: ZodError,
    meta?: ZodValidationMeta<unknown>,
  ) {
    super('Response validation failed', { cause });
    this.name = 'ZodValidationError';
    this.meta = meta;
  }
}

export class NetworkError extends AppError {
  public readonly kind = 'network';
  constructor(cause?: unknown) {
    super('Network request failed', { cause });
    this.name = 'NetworkError';
  }
}

export class UnexpectedError extends AppError {
  public readonly kind = 'unexpected';
  constructor(cause?: unknown) {
    super('Unexpected error occurred', { cause });
    this.name = 'UnexpectedError';
  }
}

export type KnownAppError =
  | ApiError
  | ZodValidationError
  | NetworkError
  | UnexpectedError;

const isKnownAppError = (error: unknown): error is KnownAppError =>
  error instanceof ApiError
  || error instanceof ZodValidationError
  || error instanceof NetworkError
  || error instanceof UnexpectedError;

const apiMessageByCode: Partial<Record<string, string>> = apiErrorMessages;

export const getUserErrorMessage = (
  vocabulary: Partial<Record<string, string>>,
  error: AppError,
): string => {
  if (error instanceof ApiError) {
    const code = error.code;
    return vocabulary[code]
      ?? apiMessageByCode[code]
      ?? clientErrorMessages.unknown;
  }
  if (error instanceof ZodValidationError) {
    return clientErrorMessages.responseValidation;
  }
  if (error instanceof NetworkError) {
    return clientErrorMessages.network;
  }
  return clientErrorMessages.unknown;
};

export type TransportErrorInfo =
  | { kind: 'network' }
  | { kind: 'response'; status: number; data: unknown };

export const ensureAppError = (error: unknown): KnownAppError => {
  if (isKnownAppError(error)) {
    return error;
  }
  return new UnexpectedError(error);
};

export const toAppError = (
  info: TransportErrorInfo,
  cause: unknown,
): KnownAppError => {
  if (info.kind === 'network') {
    return new NetworkError(cause);
  }
  const body = zApiError.safeParse(info.data);
  if (!body.success) {
    return new UnexpectedError(cause);
  }
  return new ApiError(
    info.status,
    body.data.code,
    body.data.message,
    cause,
    body.data.details,
  );
};

export const createErrorParser = <TransportError>(
  isTransportError: (error: unknown) => error is TransportError,
  getErrorInfo: (error: TransportError) => TransportErrorInfo,
) => (error: unknown): KnownAppError => {
  if (!isTransportError(error)) {
    return ensureAppError(error);
  }
  return toAppError(getErrorInfo(error), error);
};

export const isUnauthorized = (error: unknown): boolean =>
  error instanceof ApiError
  && error.code === API_ERROR_CODES.UNAUTHORIZED;
