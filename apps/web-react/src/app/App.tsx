import '@habit-tracker/styles/variables.css';
import './styles/index.css';

import { Toaster } from 'react-hot-toast';
import { createBrowserRouter, matchPath } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import { userQueryOptions } from '@/entities/user';
import { queryClient, setUnauthorizedHandler } from '@/shared/api';
import { Route } from '@/shared/config';

import { routes } from './routes.ts';
import { TanStackQueryProvider } from './TanStackQueryProvider.tsx';

const router = createBrowserRouter(routes);

setUnauthorizedHandler(() => {
  queryClient.setQueryData(userQueryOptions.profile().queryKey, null);
  const isAuthPage = [Route.LOGIN, Route.REGISTER]
    .some((route) => matchPath(route, router.state.location.pathname));
  if (isAuthPage) {
    return;
  }
  void router.navigate(Route.LOGIN, { replace: true });
});

const App = () => (
  <TanStackQueryProvider queryClient={queryClient}>
    <RouterProvider router={router} />
    <Toaster />
  </TanStackQueryProvider>
);

export default App;
