import { AuthForm, AuthType } from '@/features/auth';

export const PageLogin = () => (
  <AuthForm type={AuthType.LOGIN} />
);
