import { useState } from "react";
import { RouteLink } from "@/shared/components/route-link";
import { StageCoachLink } from "@/shared/components/stage-coach-link";
import { StatusBadge } from "@/shared/components/status-badge";
import { routeStatuses } from "@/shared/constants/route-status";
import type { RouteUnderWay } from "../api/dashboard-query";
import styles from "./route-progress.module.css";
import { StopTimeline } from "./stop-timeline";

type RouteProgressProps = {
  route: RouteUnderWay;
};

export function RouteProgress({ route }: RouteProgressProps) {
  const [now] = useState(() => Date.now());
  const stops = route.stops.map((stop) => ({
    ...stop,
    isDue: new Date(stop.plannedEta).getTime() <= now,
  }));
  const dueCount = stops.filter(({ isDue }) => isDue).length;

  return (
    <article className={styles.route}>
      <header className={styles.header}>
        <h3 className={styles.code}>
          <RouteLink route={route} />
        </h3>
        <StatusBadge statuses={routeStatuses} status={route.status} />
        <StageCoachLink stageCoach={route.stageCoach} />
        <span className={styles.summary}>
          {dueCount} of {stops.length} stops due by now
        </span>
      </header>
      <StopTimeline stops={stops} />
    </article>
  );
}
