import type { ReactNode } from "react";
import styles from "./fact-list.module.css";

type FactListProps = {
  children: ReactNode;
};

export function FactList({ children }: FactListProps) {
  return <dl className={styles.facts}>{children}</dl>;
}
