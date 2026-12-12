import type { CheckinErrorCode } from '../error-codes/checkin.codes.ts';
import { CHECKIN_ERROR_CODES } from '../error-codes/checkin.codes.ts';

export const checkinErrorMessages = {
  [CHECKIN_ERROR_CODES.NOT_FOUND]: 'This check-in no longer exists. Refresh the page and try again.',
  [CHECKIN_ERROR_CODES.ALREADY_EXISTS]: 'This habit is already checked in for that day.',
  [CHECKIN_ERROR_CODES.INACTIVE_DAY]: 'This habit isn’t scheduled for that day.',
  [CHECKIN_ERROR_CODES.FUTURE_DATE]: 'You can’t check in for a future date.',
  [CHECKIN_ERROR_CODES.INVALID_DATE_RANGE]: 'The selected date range is invalid. Please choose another period.',
} satisfies Record<CheckinErrorCode, string>;
