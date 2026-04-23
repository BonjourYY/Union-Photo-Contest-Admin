import type { RouteObject } from "react-router";
import { HomePage } from "@/features/home/pages/HomePage";
import { WorkReviewPage } from "@/features/work-review/pages/WorkReviewPage";

export const appRoutes: RouteObject[] = [
  {
    index: true,
    element: <HomePage />,
    handle: { label: "首页", navPath: "/" },
  },
  {
    handle: { label: "内容管理", navGroup: true },
    children: [
      {
        path: "work-review",
        element: <WorkReviewPage />,
        handle: { label: "作品审核", navPath: "/work-review" },
      },
    ],
  },
];
