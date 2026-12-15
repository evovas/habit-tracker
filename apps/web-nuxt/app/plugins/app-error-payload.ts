import type { SerializedAppError } from '@habit-tracker/core/api';
import { AppError, deserializeAppError, ensureAppError, serializeAppError } from '@habit-tracker/core/api';

export default definePayloadPlugin(() => {
  definePayloadReducer('known-app-error', (value) =>
    value instanceof AppError && serializeAppError(ensureAppError(value)),
  );

  definePayloadReviver('known-app-error', (value: SerializedAppError) => deserializeAppError(value));
});
