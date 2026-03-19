import type { RouteObject } from 'react-router';
import { HomePage } from '@/features/home/pages/HomePage';
import { BasePage } from '@/features/base/pages/BasePage';
import { VenueActivityPage } from '@/features/venue-activity/pages/VenueActivityPage';
import { ForumPage } from '@/features/forum/pages/ForumPage';
import { ActivityPage } from '@/features/activity/pages/ActivityPage';
import { NewsPage } from '@/features/news/pages/NewsPage';
import { DataReviewPage } from '@/features/data-review/pages/DataReviewPage';
import { RoutePage } from '@/features/route/pages/RoutePage';

export const appRoutes: RouteObject[] = [
  { index: true, element: <HomePage />, handle: { label: '首页', navPath: '/' } },
  { path: 'base', element: <BasePage />, handle: { label: '基地', navPath: '/base' } },
  { path: 'venue-activity', element: <VenueActivityPage />, handle: { label: '场馆活动', navPath: '/venue-activity' } },
  { path: 'forum', element: <ForumPage />, handle: { label: '议事厅', navPath: '/forum' } },
  { path: 'activity', element: <ActivityPage />, handle: { label: '活动', navPath: '/activity' } },
  {
    handle: { label: '内容管理', navGroup: true },
    children: [
      { path: 'news', element: <NewsPage />, handle: { label: '新闻', navPath: '/news' } },
      { path: 'data-review', element: <DataReviewPage />, handle: { label: '资料审核', navPath: '/data-review' } },
      { path: 'route', element: <RoutePage />, handle: { label: '路线', navPath: '/route' } },
    ],
  },
];
