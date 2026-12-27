import { StageCoachLink } from "@/shared/components/stage-coach-link";
import { StatusBadge } from "@/shared/components/status-badge";
import { stageCoachStatuses } from "@/shared/constants/stage-coach-status";
import type { StageCoachListItem } from "../../api/stage-coaches-query";
import { formatWeight } from "../../format-weight";
import { RouteLinks } from "./route-links";

type StageCoachRowProps = {
  stageCoach: StageCoachListItem;
};

export function StageCoachRow({ stageCoach }: StageCoachRowProps) {
  const { status, maxWeightKg, routes } = stageCoach;

  return (
    <tr>
      <th scope="row">
        <StageCoachLink stageCoach={stageCoach} />
      </th>
      <td>
        <StatusBadge statuses={stageCoachStatuses} status={status} />
      </td>
      <td>{formatWeight(maxWeightKg)}</td>
      <td>
        <RouteLinks routes={routes} />
      </td>
    </tr>
  );
}
