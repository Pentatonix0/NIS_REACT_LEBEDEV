import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { selectCurrentUser } from '@/entities/user';
import { toFullName } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import './dashboard-page.css';

const DashboardPage = (): JSX.Element => {
  const { t } = useTranslation();
  const user = useAppSelector(selectCurrentUser);
  const displayName = toFullName(user?.firstName, user?.lastName) || user?.username;

  return (
    <section className="dashboard-page">
      <Card className="dashboard-page__hero">
        <h1>{t('dashboard.title')}</h1>
        <h2>
          {t('dashboard.welcome')}
          {displayName ? `, ${displayName}` : ''}
        </h2>
        <p>{t('dashboard.description')}</p>
        <div className="dashboard-page__actions">
          <Link to="/products">
            <Button>{t('dashboard.openProducts')}</Button>
          </Link>
          <Link to="/profile">
            <Button variant="secondary">{t('dashboard.openProfile')}</Button>
          </Link>
        </div>
      </Card>
    </section>
  );
};

export default DashboardPage;
