import { RouteLink } from "@/shared/components/route-link";
import { StatusBadge } from "@/shared/components/status-badge";
import { StopList } from "@/shared/components/stop-list";
import { routeStatuses } from "@/shared/constants/route-status";
import type { StageCoachRoute } from "../../api/stage-coach-query";
import styles from "./route-card.module.css";

type RouteCardProps = {
  route: StageCoachRoute;
};

export function RouteCard({ route }: RouteCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>
        <RouteLink route={route} />
      </h3>
      <p className={styles.status}>
        <StatusBadge statuses={routeStatuses} status={route.status} />
      </p>
      <StopList stops={route.stops} />
    </article>
  );
}
