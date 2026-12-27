import type { ReactNode } from "react";
import styles from "./list-filters.module.css";

type ListFiltersProps = {
  children: ReactNode;
};

export function ListFilters({ children }: ListFiltersProps) {
  return <search className={styles.filters}>{children}</search>;
}
