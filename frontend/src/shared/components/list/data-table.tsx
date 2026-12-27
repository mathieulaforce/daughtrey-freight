import type { ReactNode } from "react";
import styles from "./data-table.module.css";

type DataTableProps = {
  label: string;
  headers: ReactNode;
  children: ReactNode;
};

export function DataTable({ label, headers, children }: DataTableProps) {
  return (
    <div
      className={styles.wrapper}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className={styles.table}>
        <thead>
          <tr>{headers}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
