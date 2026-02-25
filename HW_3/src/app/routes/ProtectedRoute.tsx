import { Navigate, Outlet } from 'react-router-dom';
import { selectIsAuthenticated } from '@/entities/user';
import { useAppSelector } from '@/shared/hooks/useAppSelector';

export const ProtectedRoute = (): JSX.Element => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
