import { Link } from "react-router";
import styles from "./status-count-link.module.css";

type StatusCountLinkProps = {
  status: string;
  label: string;
  count: number;
  path: string;
};

export function StatusCountLink({
  status,
  label,
  count,
  path,
}: StatusCountLinkProps) {
  return (
    <Link to={`${path}?status=${status}`} className={styles.link}>
      <span className={styles.swatch} data-status={status} aria-hidden="true" />
      {label} <span className={styles.count}>{count}</span>
    </Link>
  );
}
