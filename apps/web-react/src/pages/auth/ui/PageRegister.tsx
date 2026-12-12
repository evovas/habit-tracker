import { AuthForm, AuthType } from '@/features/auth';

export const PageRegister = () => (
  <AuthForm type={AuthType.REGISTER} />
);
