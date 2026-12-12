import type { ApiError, ApiErrorDetail } from '@habit-tracker/core/api';
import { getUserErrorMessage } from '@habit-tracker/core/api';

export type FormErrors<Field extends string>
  = Partial<Record<Field | 'body', string[]>>;

interface FormErrorParserConfig<Field extends string> {
  validationMessages: Record<Field | 'body', string>;
  fieldByCode?: Partial<Record<string, Field>>;
  errorMessages?: Partial<Record<string, string>>;
}

export const createFormErrorParser = <Field extends string>({
  validationMessages,
  fieldByCode = {},
  errorMessages = {},
}: FormErrorParserConfig<Field>) => {
  const isField = (value: string | undefined): value is Field =>
    value !== undefined
    && value !== 'body'
    && Object.hasOwn(validationMessages, value);

  const getErrorKey = (path: string): Field | 'body' => {
    const [location, field] = path.split('/');
    if (location === 'body' && isField(field)) {
      return field;
    }
    return 'body';
  };

  const single = (
    key: Field | 'body',
    message: string,
  ): FormErrors<Field> => {
    const result: FormErrors<Field> = {};
    // oxlint-disable-next-line unicorn/no-immediate-mutation
    result[key] = [message];
    return result;
  };

  const parseValidationDetails = (
    details: readonly ApiErrorDetail[],
  ): FormErrors<Field> => {
    const keys = new Set(details.map((detail) => getErrorKey(detail.path)));
    const result: FormErrors<Field> = {};
    for (const key of keys) {
      result[key] = [validationMessages[key]];
    }
    return result;
  };

  return (error: ApiError): FormErrors<Field> => {
    if (error.code === 'VALIDATION_ERROR') {
      const result = parseValidationDetails(error.details ?? []);
      if (Object.keys(result).length > 0) {
        return result;
      }
      return single('body', validationMessages.body);
    }
    return single(
      fieldByCode[error.code] ?? 'body',
      getUserErrorMessage(errorMessages, error),
    );
  };
};
