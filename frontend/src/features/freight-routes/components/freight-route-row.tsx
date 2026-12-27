import { RouteLink } from "@/shared/components/route-link";
import { StageCoachLink } from "@/shared/components/stage-coach-link";
import { StatusBadge } from "@/shared/components/status-badge";
import { routeStatuses } from "@/shared/constants/route-status";
import type { FreightRouteListItem } from "../api/freight-routes-query";

type FreightRouteRowProps = {
  route: FreightRouteListItem;
};

export function FreightRouteRow({ route }: FreightRouteRowProps) {
  const { status, stageCoach, stops } = route;

  return (
    <tr>
      <th scope="row">
        <RouteLink route={route} />
      </th>
      <td>
        <StatusBadge statuses={routeStatuses} status={status} />
      </td>
      <td>
        <StageCoachLink stageCoach={stageCoach} />
      </td>
      <td>{stops.length}</td>
    </tr>
  );
}
