import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "./layouts/app-layout";
import { NotFoundPage } from "./not-found-page";
import { paths } from "@/shared/constants/paths";

export const router = createBrowserRouter([
  {
    Component: AppLayout,
    HydrateFallback: () => null,
    children: [
      { index: true, element: <Navigate to={paths.dashboard} replace /> },
      {
        path: paths.dashboard,
        lazy: async () => {
          const { DashboardPage } = await import("@/features/dashboard");
          return { Component: DashboardPage };
        },
      },
      {
        path: paths.stageCoaches,
        lazy: async () => {
          const { StageCoachesPage } = await import("@/features/stage-coaches");
          return { Component: StageCoachesPage };
        },
      },
      {
        path: paths.stageCoachDetail,
        lazy: async () => {
          const { StageCoachDetailPage } =
            await import("@/features/stage-coaches");
          return { Component: StageCoachDetailPage };
        },
      },
      {
        path: paths.routes,
        lazy: async () => {
          const { FreightRoutesPage } =
            await import("@/features/freight-routes");
          return { Component: FreightRoutesPage };
        },
      },
      {
        path: paths.routeDetail,
        lazy: async () => {
          const { FreightRouteDetailPage } =
            await import("@/features/freight-routes");
          return { Component: FreightRouteDetailPage };
        },
      },
      {
        path: paths.stops,
        lazy: async () => {
          const { StopsPage } = await import("@/features/stops");
          return { Component: StopsPage };
        },
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
