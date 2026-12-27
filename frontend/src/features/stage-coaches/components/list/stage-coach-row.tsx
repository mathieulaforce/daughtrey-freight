import { Link } from "react-router";
import type { StageCoachListItem } from "../../api/stage-coaches-query";
import { formatWeight } from "../../format-weight";
import { StageCoachStatusBadge } from "../stage-coach-status-badge";

type StageCoachRowProps = {
  stageCoach: StageCoachListItem;
};

export function StageCoachRow({ stageCoach }: StageCoachRowProps) {
  const { id, name, status, maxWeightKg, routes } = stageCoach;

  return (
    <tr>
      <th scope="row">
        <Link to={id}>{name}</Link>
      </th>
      <td>
        <StageCoachStatusBadge status={status} />
      </td>
      <td>{formatWeight(maxWeightKg)}</td>
      <td>{routes.map((route) => route.code).join(", ") || "None"}</td>
    </tr>
  );
}
