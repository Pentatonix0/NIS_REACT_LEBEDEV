import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLogout } from '@/features/auth/logout/model/useLogout';
import { Spinner } from '@/shared/ui/spinner';
import './logout-page.css';

const LogoutPage = (): JSX.Element => {
  const { t } = useTranslation();
  const logout = useLogout();

  useEffect(() => {
    const timer = setTimeout(() => {
      logout();
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, [logout]);

  return (
    <section className="logout-page">
      <Spinner />
      <span className="logout-page__text">{t('logout.description')}</span>
    </section>
  );
};

export default LogoutPage;
