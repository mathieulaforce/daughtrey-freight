import type { StageCoachListParams } from "../../hooks/use-stage-coach-list-params";
import styles from "./list-summary.module.css";

type ListSummaryProps = {
  totalCount: number;
  params: StageCoachListParams;
};

export function ListSummary({ totalCount, params }: ListSummaryProps) {
  const noun = totalCount === 1 ? "stage coach" : "stage coaches";
  const field = params.sortField === "name" ? "name" : "max weight";
  const direction = params.sortDirection === "ASC" ? "ascending" : "descending";

  return (
    <p role="status" className={styles.summary}>
      {totalCount} {noun}, sorted by {field}, {direction}
    </p>
  );
}
