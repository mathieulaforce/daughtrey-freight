import { EmptyState } from "@/shared/components/empty-state";
import type { RouteUnderWay } from "../api/dashboard-query";
import { Card } from "./card";
import { RouteProgress } from "./route-progress";

type RoutesUnderWayProps = {
  routes: RouteUnderWay[];
};

export function RoutesUnderWay({ routes }: RoutesUnderWayProps) {
  return (
    <Card title="Routes under way" wide>
      {routes.map((route) => (
        <RouteProgress key={route.id} route={route} />
      ))}
      {routes.length === 0 && <EmptyState message="No routes are under way." />}
    </Card>
  );
}
