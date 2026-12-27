import { Card } from "./card";
import { StatusBar } from "./status-bar";
import styles from "./status-card.module.css";
import { StatusCountLink } from "./status-count-link";

type StatusCardProps<TStatus extends string> = {
  title: string;
  statuses: Readonly<Record<TStatus, string>>;
  counts: Record<NoInfer<TStatus>, { totalCount: number }>;
  path: string;
};

export function StatusCard<TStatus extends string>({
  title,
  statuses,
  counts,
  path,
}: StatusCardProps<TStatus>) {
  const items = (Object.keys(statuses) as TStatus[]).map((status) => ({
    status,
    label: statuses[status],
    count: counts[status].totalCount,
  }));
  const total = items.reduce((sum, { count }) => sum + count, 0);

  return (
    <Card title={title}>
      <p className={styles.total}>{total}</p>
      <StatusBar items={items} />
      <ul className={styles.counts}>
        {items.map((item) => (
          <li key={item.status}>
            <StatusCountLink {...item} path={path} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
