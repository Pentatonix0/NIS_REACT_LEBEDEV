import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';
import { selectCurrentUser } from '@/entities/user';
import { useLogout } from '@/features/auth/logout/model/useLogout';
import { toFullName } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import './profile-page.css';

const ProfilePage = (): JSX.Element => {
  const { t } = useTranslation();
  const logout = useLogout();
  const user = useAppSelector(selectCurrentUser);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="profile-page">
      <h1>{t('profile.title')}</h1>

      <Card className="profile-page__card">
        <dl>
          <div>
            <dt>{t('profile.name')}</dt>
            <dd>{toFullName(user.firstName, user.lastName) || '-'}</dd>
          </div>
          <div>
            <dt>{t('profile.email')}</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>{t('profile.username')}</dt>
            <dd>{user.username}</dd>
          </div>
        </dl>

        <Button variant="danger" onClick={logout}>
          {t('profile.logout')}
        </Button>
      </Card>
    </section>
  );
};

export default ProfilePage;
