import { useLogOutUser } from '@/features/auth';
import { UIButton } from '@/shared/ui';

import s from './PageSettings.module.scss';

export const PageSettings = () => {
  const { logout, isPending } = useLogOutUser();
  return (
    <div className={s.page}>
      <UIButton
        variant="warning"
        text="Log out"
        disabled={isPending}
        className={s.logoutButton}
        onClick={() => {
          logout();
        }}
      />
    </div>
  );
};
