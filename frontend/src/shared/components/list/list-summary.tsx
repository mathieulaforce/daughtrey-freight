import styles from "./list-summary.module.css";

type ListSummaryProps = {
  totalCount: number;
};

export function ListSummary({ totalCount }: ListSummaryProps) {
  return (
    <p role="status" className={styles.summary}>
      {totalCount} {totalCount === 1 ? "result" : "results"}
    </p>
  );
}
