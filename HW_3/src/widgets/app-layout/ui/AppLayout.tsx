import { NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { selectCurrentUser } from '@/entities/user';
import { toFullName } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import './app-layout.css';

const navItems = [
  { to: '/', labelKey: 'nav.dashboard' },
  { to: '/products', labelKey: 'nav.products' },
  { to: '/profile', labelKey: 'nav.profile' },
  { to: '/settings', labelKey: 'nav.settings' },
  { to: '/logout', labelKey: 'nav.logout' },
];

export const AppLayout = (): JSX.Element => {
  const { t } = useTranslation();
  const currentUser = useAppSelector(selectCurrentUser);
  const fullName = toFullName(currentUser?.firstName, currentUser?.lastName);

  return (
    <div className="app-layout">
      <aside className="app-layout__sidebar">
        <div className="app-layout__brand">{t('appTitle')}</div>
        <nav className="app-layout__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                ['app-layout__nav-link', isActive ? 'app-layout__nav-link--active' : ''].join(' ')
              }
              to={item.to}
              end={item.to === '/'}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="app-layout__main">
        <header className="app-layout__header">
          <strong>{fullName || currentUser?.username}</strong>
          {currentUser?.email ? <span>{currentUser.email}</span> : null}
        </header>

        <main className="app-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
