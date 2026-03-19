import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/Layout';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage';
import { appRoutes } from './app-routes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: appRoutes,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
