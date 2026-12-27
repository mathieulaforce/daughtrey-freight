import type { RouteStop } from "../../api/stage-coach-query";
import styles from "./stop-list.module.css";

const etaFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

type StopListProps = {
  stops: RouteStop[];
};

export function StopList({ stops }: StopListProps) {
  return (
    <ol className={styles.stops}>
      {stops.map(({ id, sequence, location, plannedEta }) => (
        <li key={id} value={sequence}>
          {location}{" "}
          <time dateTime={plannedEta} className={styles.eta}>
            {etaFormat.format(new Date(plannedEta))}
          </time>
        </li>
      ))}
    </ol>
  );
}
