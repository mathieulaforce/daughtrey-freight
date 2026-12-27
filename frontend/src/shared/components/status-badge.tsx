import { getLabel } from "../utils/labels";
import styles from "./status-badge.module.css";

type StatusBadgeProps = {
  statuses: Readonly<Record<string, string>>;
  status: string;
};

export function StatusBadge({ statuses, status }: StatusBadgeProps) {
  return (
    <span className={styles.badge} data-status={status}>
      {getLabel(statuses, status)}
    </span>
  );
}
