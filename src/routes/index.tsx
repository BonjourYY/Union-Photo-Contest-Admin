import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/features/home/pages/HomePage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage';
import { BasePage } from '@/features/base/pages/BasePage';
import { VenueActivityPage } from '@/features/venue-activity/pages/VenueActivityPage';
import { ForumPage } from '@/features/forum/pages/ForumPage';
import { ActivityPage } from '@/features/activity/pages/ActivityPage';
import { NewsPage } from '@/features/news/pages/NewsPage';
import { DataReviewPage } from '@/features/data-review/pages/DataReviewPage';
import { RoutePage } from '@/features/route/pages/RoutePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'base', element: <BasePage /> },
      { path: 'venue-activity', element: <VenueActivityPage /> },
      { path: 'forum', element: <ForumPage /> },
      { path: 'activity', element: <ActivityPage /> },
      { path: 'news', element: <NewsPage /> },
      { path: 'data-review', element: <DataReviewPage /> },
      { path: 'route', element: <RoutePage /> },
    ],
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
