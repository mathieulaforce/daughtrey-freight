import { stageCoachStatuses } from "@/shared/constants/stage-coach-status";
import { getLabel } from "@/shared/utils/labels";
import styles from "./stage-coach-status-badge.module.css";

type StageCoachStatusBadgeProps = {
  status: string;
};

export function StageCoachStatusBadge({ status }: StageCoachStatusBadgeProps) {
  return (
    <span className={styles.badge} data-status={status}>
      {getLabel(stageCoachStatuses, status)}
    </span>
  );
}
