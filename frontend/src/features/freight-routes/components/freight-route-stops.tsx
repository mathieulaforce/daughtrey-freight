import { EmptyState } from "@/shared/components/empty-state";
import { StopList } from "@/shared/components/stop-list";
import type { FreightRouteDetail } from "../api/freight-route-query";

type FreightRouteStopsProps = {
  stops: FreightRouteDetail["stops"];
};

export function FreightRouteStops({ stops }: FreightRouteStopsProps) {
  return (
    <section>
      <h2>Stops</h2>
      {stops.length > 0 ? (
        <StopList stops={stops} />
      ) : (
        <EmptyState message="This route has no stops." />
      )}
    </section>
  );
}
