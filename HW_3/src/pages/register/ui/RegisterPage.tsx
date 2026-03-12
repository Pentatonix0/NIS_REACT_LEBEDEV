import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import './register-page.css';

const RegisterPage = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <main className="auth-page">
      <Card className="auth-page__card">
        <h1>{t('auth.registerTitle')}</h1>
        <p>{t('auth.registerDescription')}</p>
        <Link to="/login">
          <Button fullWidth>{t('auth.registerCta')}</Button>
        </Link>
      </Card>
    </main>
  );
};

export default RegisterPage;
