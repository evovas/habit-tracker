import { dayjs } from '@habit-tracker/core/lib/date';
import { Outlet } from 'react-router';

import { logo } from '@/shared/ui';

import illustration from './auth-illustration.svg';
import s from './AuthLayout.module.scss';

const year = dayjs().year();

export const AuthLayout = () => (
  <div className={s.authPage}>
    <main className={s.authMain}>
      <img
        src={logo}
        alt="Daymark logo"
        width="128"
        height="34"
      />
      <div className={s.authWrapper}>
        <Outlet />
      </div>
      <span className={s.copyright}>© {year} Daymark</span>
    </main>
    <aside className={s.authAside}>
      <div className={s.asideTextWrapper}>
        <p className={s.asideQuote}>Consistency isn’t perfection.<br />It’s returning to what matters.</p>
        <span className={s.asideAuthor}>The Daymark method</span>
      </div>
      <img
        src={illustration}
        className={s.authIllustration}
        alt="Screen with day's habits"
        width="520"
        height="408"
      />
    </aside>
  </div>
);
