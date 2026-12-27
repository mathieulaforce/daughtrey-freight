import { EmptyState } from "@/shared/components/empty-state";
import type { StageCoachRoute } from "../../api/stage-coach-query";
import { RouteCard } from "./route-card";

type StageCoachRoutesProps = {
  routes: StageCoachRoute[];
};

export function StageCoachRoutes({ routes }: StageCoachRoutesProps) {
  return (
    <section>
      <h2>Routes</h2>
      {routes.map((route) => (
        <RouteCard key={route.id} route={route} />
      ))}
      {routes.length === 0 && (
        <EmptyState message="This stage coach has no routes." />
      )}
    </section>
  );
}
