import { getGreeting } from '@habit-tracker/core/messages';
import type { RouteObject } from 'react-router';
import { replace } from 'react-router';

import { requireGuestLoader, requireUserLoader } from '@/features/auth';
import { AuthLayout, PageLogin, PageRegister } from '@/pages/auth';
import { habitDetailsLoader, PageHabitDetails } from '@/pages/habit-details';
import { PageHabits } from '@/pages/habits';
import { PageSettings } from '@/pages/settings';
import { PageToday } from '@/pages/today';
import { PageWeek } from '@/pages/week';
import { Route } from '@/shared/config';

import { AppErrorBoundary } from './AppErrorBoundary.tsx';
import { AppLayout } from './layout/AppLayout.tsx';

export const routes: RouteObject[] = [
  {
    ErrorBoundary: AppErrorBoundary,
    children: [
      {
        path: '*',
        loader: () => replace(Route.TODAY),
      },
      {
        Component: AuthLayout,
        loader: requireGuestLoader,
        children: [
          {
            Component: PageLogin,
            path: Route.LOGIN,
          },
          {
            Component: PageRegister,
            path: Route.REGISTER,
          },
        ],
      },
      {
        Component: AppLayout,
        loader: requireUserLoader,
        children: [
          {
            Component: PageToday,
            path: Route.TODAY,
            handle: {
              title: () => `${getGreeting()}!`,
            },
          },
          {
            Component: PageWeek,
            path: Route.WEEK,
            handle: {
              title: 'Week',
            },
          },
          {
            Component: PageHabits,
            path: Route.HABITS,
            handle: {
              title: 'Habit list',
            },
          },
          {
            Component: PageHabitDetails,
            path: Route.HABIT_DETAILS,
            loader: habitDetailsLoader,
            handle: {
              title: 'Habit details',
            },
          },
          {
            Component: PageSettings,
            path: Route.SETTINGS,
            handle: {
              title: 'Settings',
            },
          },
        ],
      },
    ],
  },
];
