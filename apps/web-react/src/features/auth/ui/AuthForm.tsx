import { ApiError } from '@habit-tracker/core/api';
import { assertNever } from '@habit-tracker/core/lib';
import type { AuthFormSchema } from '@habit-tracker/core/user';
import { zAuthForm } from '@habit-tracker/core/user';
import type { SubmitEvent } from 'react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import type { ZodError, ZodSafeParseResult } from 'zod';
import { z } from 'zod';

import { Route } from '@/shared/config';
import { UIButton, UITextInput } from '@/shared/ui';

import { parseAuthFormError } from '../api/auth-form.error-handler.ts';
import type { AuthFormErrorState } from '../model/auth-form.types.ts';
import { AuthType, useAuthUser } from '../model/useAuthUser.ts';
import s from './AuthForm.module.scss';

interface AuthFormProps {
  type: AuthType;
  className?: string;
}

const DEFAULT_ERROR_STATE: AuthFormErrorState = {
  email: [],
  password: [],
  body: [],
};

const getText = (type: AuthType) => {
  switch (type) {
    case AuthType.LOGIN:
      return {
        heading: 'Welcome back',
        paragraph: 'Continue building better days, one check-in at a time.',
        submitButton: 'Log in',
        footnote: 'New to Daymark?',
        footnoteLink: 'Create an account',
        footnoteLinkDestination: Route.REGISTER,
        passwordAutocomplete: 'current-password',
      };
    case AuthType.REGISTER:
      return {
        heading: 'Create your account',
        paragraph: 'Start building routines that make every day count.',
        submitButton: 'Create an account',
        footnote: 'Already have an account?',
        footnoteLink: 'Log in',
        footnoteLinkDestination: Route.LOGIN,
        passwordAutocomplete: 'new-password',
      };
    default:
      return assertNever(type);
  }
};

export const AuthForm = ({
  type,
  className,
}: AuthFormProps) => {
  const formText = getText(type);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validateForm = (): ZodSafeParseResult<AuthFormSchema> =>
    zAuthForm.safeParse({
      email,
      password,
    });

  const flattenError = (error: ZodError | undefined) => {
    if (error) {
      return z.flattenError(error).fieldErrors;
    }
    return {};
  };

  const { auth, isPending } = useAuthUser();
  const [isOnceSubmitted, setIsOnceSubmitted] = useState(false);
  const clientErrors = {
    ...DEFAULT_ERROR_STATE,
    ...(isOnceSubmitted ? flattenError(validateForm().error) : {}),
  };
  const [serverErrors, setServerErrors]
    = useState<Partial<AuthFormErrorState>>({});
  const errors = {
    ...clientErrors,
    ...serverErrors,
  };
  const hasErrors = Object.values(errors).some((error) => error.length > 0);

  const navigate = useNavigate();
  const handleSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setIsOnceSubmitted(true);
    const result = validateForm();
    if (!result.success) {
      return;
    }
    const successData = result.data;
    auth(
      {
        type,
        data: successData,
      },
      {
        onSuccess: () => {
          void navigate(Route.TODAY, { replace: true });
        },
        onError: (error) => {
          if (error instanceof ApiError) {
            setServerErrors(parseAuthFormError(error));
          }
        },
      },
    );
  };

  const handleFormChange = <T,>(value: T, setter: (v: T) => void) => {
    setServerErrors({});
    setter(value);
  };

  return (
    <div className={className}>
      <h1 className={s.title}>{formText.heading}</h1>
      <p className={s.paragraph}>{formText.paragraph}</p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={s.form}
      >
        <div className={s.inputs}>
          <UITextInput
            label="Email"
            required
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
            icon="email"
            value={email}
            errors={errors.email}
            onChange={(value) => {
              handleFormChange(value, setEmail);
            }}
          />
          <UITextInput
            label="Password"
            placeholder="Enter your password"
            required
            minLength={8}
            maxLength={128}
            autoComplete={formText.passwordAutocomplete}
            icon="password"
            type="password"
            value={password}
            errors={errors.password}
            onChange={(value) => {
              handleFormChange(value, setPassword);
            }}
          />
        </div>
        {errors.body.length > 0 && (
          <div role="alert" className={s.errorTextWrapper}>
            {errors.body.map((error) => <p key={error} className={s.errorText}>{error}</p>)}
          </div>
        )}
        {type === AuthType.REGISTER && (
          <p className={s.tnc}>
            By creating an account, you agree to Daymark’s Terms of Service
            and Privacy Policy.
          </p>
        )}
        <UIButton
          type="submit"
          text={formText.submitButton}
          disabled={isPending || hasErrors}
          className={s.submitButton}
        />
      </form>
      <p className={s.footnote}>
        {formText.footnote}{' '}
        <NavLink
          to={formText.footnoteLinkDestination}
        >
          {formText.footnoteLink}
        </NavLink>
      </p>
    </div>
  );
};
