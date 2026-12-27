import { formatDateTime } from "@/shared/utils/format-date-time";
import styles from "./stop-timeline.module.css";

type StopTimelineProps = {
  stops: {
    id: string;
    location: string;
    plannedEta: string;
    isDue: boolean;
  }[];
};

export function StopTimeline({ stops }: StopTimelineProps) {
  return (
    <div className={styles.container}>
      <ol className={styles.timeline}>
        {stops.map(({ id, location, plannedEta, isDue }) => (
          <li key={id} className={styles.stop} data-due={isDue}>
            {location}
            <time dateTime={plannedEta} className={styles.eta}>
              {formatDateTime(plannedEta)}
            </time>
          </li>
        ))}
      </ol>
    </div>
  );
}
