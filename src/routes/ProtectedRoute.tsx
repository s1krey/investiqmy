import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import Header from '@/components/Header';
import { PATHS } from './paths';

export function ProtectedRoute() {
  const token = useAppSelector((s) => s.auth.token);

  return token ? (
    <>
      <Header />
      <Outlet />
    </>
  ) : (
    <Navigate to={PATHS.login} replace />
  );
}
