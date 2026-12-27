import styles from "./status-bar.module.css";

type StatusBarProps = {
  items: { status: string; label: string; count: number }[];
};

export function StatusBar({ items }: StatusBarProps) {
  return (
    <div className={styles.bar} aria-hidden="true">
      {items
        .filter(({ count }) => count > 0)
        .map(({ status, label, count }) => (
          <span
            key={status}
            className={styles.segment}
            data-status={status}
            style={{ flexGrow: count }}
            title={`${label}: ${count}`}
          />
        ))}
    </div>
  );
}
