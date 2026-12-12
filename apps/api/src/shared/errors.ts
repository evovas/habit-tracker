import {
  API_ERROR_CODES,
  type ApiErrorCode,
  type AuthErrorCode,
  type CheckinErrorCode,
  type HabitErrorCode,
  type UserErrorCode,
} from '@habit-tracker/core/error-codes';

export type ErrorCode
  = ApiErrorCode
    | AuthErrorCode
    | CheckinErrorCode
    | HabitErrorCode
    | UserErrorCode;

export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly code: ErrorCode,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Request Validation Error', code: ErrorCode = API_ERROR_CODES.VALIDATION_ERROR) {
    super(message, 400, code);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized', code: ErrorCode = API_ERROR_CODES.UNAUTHORIZED) {
    super(message, 401, code);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found', code: ErrorCode = API_ERROR_CODES.NOT_FOUND) {
    super(message, 404, code);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict', code: ErrorCode = API_ERROR_CODES.CONFLICT) {
    super(message, 409, code);
  }
}

export class UnprocessableError extends AppError {
  constructor(message = 'Unprocessable Content Error', code: ErrorCode = API_ERROR_CODES.UNPROCESSABLE) {
    super(message, 422, code);
  }
}

export class TooManyRequestsError extends AppError {
  constructor(message = 'Too many requests', code: ErrorCode = API_ERROR_CODES.RATE_LIMITED) {
    super(message, 429, code);
  }
}
