import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { selectIsAuthenticated } from '@/entities/user';
import { Button } from '@/shared/ui/button';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { Card } from '@/shared/ui/card';

const NotFoundPage = (): JSX.Element => {
  const { t } = useTranslation();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <main className="auth-page">
      <Card className="auth-page__card">
        <h1>404</h1>
        <p>{t('common.notFound')}</p>
        <Link to={isAuthenticated ? '/' : '/login'}>
          <Button fullWidth>{isAuthenticated ? t('common.backToDashboard') : t('nav.login')}</Button>
        </Link>
      </Card>
    </main>
  );
};

export default NotFoundPage;
