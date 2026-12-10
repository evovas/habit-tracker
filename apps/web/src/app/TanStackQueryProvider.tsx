import type { QueryClient } from '@tanstack/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ReactNode } from 'react';

interface TanStackQueryProviderProps {
  children: ReactNode;
  queryClient: QueryClient;
}

export const TanStackQueryProvider = ({
  children,
  queryClient,
}: TanStackQueryProviderProps) => (
  <QueryClientProvider client={queryClient}>
    {children}
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);
