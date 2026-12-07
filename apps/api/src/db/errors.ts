import { DrizzleQueryError } from 'drizzle-orm';
import { DatabaseError } from 'pg';

const UNIQUE_VIOLATION = '23505';
export const isUniqueViolation = (err: unknown): boolean =>
  err instanceof DrizzleQueryError
  && err.cause instanceof DatabaseError
  && err.cause.code === UNIQUE_VIOLATION;
