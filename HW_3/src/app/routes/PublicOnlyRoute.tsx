import { Navigate, Outlet } from 'react-router-dom';
import { selectIsAuthenticated } from '@/entities/user';
import { useAppSelector } from '@/shared/hooks/useAppSelector';

export const PublicOnlyRoute = (): JSX.Element => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
