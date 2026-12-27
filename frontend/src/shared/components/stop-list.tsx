import { formatDateTime } from "../utils/format-date-time";
import styles from "./stop-list.module.css";

type StopListProps = {
  stops: {
    id: string;
    sequence: number;
    location: string;
    plannedEta: string;
  }[];
};

export function StopList({ stops }: StopListProps) {
  return (
    <ol className={styles.stops}>
      {stops.map(({ id, sequence, location, plannedEta }) => (
        <li key={id} value={sequence}>
          {location}{" "}
          <time dateTime={plannedEta} className={styles.eta}>
            {formatDateTime(plannedEta)}
          </time>
        </li>
      ))}
    </ol>
  );
}
