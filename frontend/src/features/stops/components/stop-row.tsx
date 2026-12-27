import { RouteLink } from "@/shared/components/route-link";
import { formatDateTime } from "@/shared/utils/format-date-time";
import type { StopListItem } from "../api/stops-query";

type StopRowProps = {
  stop: StopListItem;
};

export function StopRow({ stop }: StopRowProps) {
  const { location, route, sequence, plannedEta, actualEta } = stop;

  return (
    <tr>
      <th scope="row">{location}</th>
      <td>
        <RouteLink route={route} />
      </td>
      <td>{sequence}</td>
      <td>{formatDateTime(plannedEta)}</td>
      <td>{actualEta ? formatDateTime(actualEta) : "Unknown"}</td>
    </tr>
  );
}
