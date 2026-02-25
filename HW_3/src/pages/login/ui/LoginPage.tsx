import { useTranslation } from 'react-i18next';
import { LoginForm } from '@/features/auth/login-form';
import { Card } from '@/shared/ui/card';
import './login-page.css';

const LoginPage = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <main className="auth-page">
      <Card className="auth-page__card">
        <h1>{t('auth.title')}</h1>
        <p>{t('auth.subtitle')}</p>
        <LoginForm />
      </Card>
    </main>
  );
};

export default LoginPage;
