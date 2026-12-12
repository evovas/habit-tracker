import { AppError, getUserErrorMessage } from '@habit-tracker/core/api';
import { useRevalidator, useRouteError } from 'react-router';

import { HugeIcon, icons, UIButton } from '@/shared/ui';

import s from './AppErrorBoundary.module.scss';

const getMessage = (error: unknown) => {
  if (error instanceof AppError) {
    return getUserErrorMessage({}, error);
  }
  return 'Something went wrong. Please try again.';
};

export const AppErrorBoundary = () => {
  const error = useRouteError();
  const { revalidate, state } = useRevalidator();

  return (
    <div className={s.page}>
      <div role="alert" className={s.alert}>
        <HugeIcon icon={icons.sad} size={48} />
        <p className={s.message}>{getMessage(error)}</p>
        <UIButton
          text="Try again"
          variant="secondary"
          disabled={state === 'loading'}
          onClick={() => {
            void revalidate();
          }}
        />
      </div>
    </div>
  );
};
