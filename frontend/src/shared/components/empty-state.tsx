import styles from "./empty-state.module.css";

type EmptyStateProps = {
  message: string;
};

export function EmptyState({ message }: EmptyStateProps) {
  return <p className={styles.empty}>{message}</p>;
}
