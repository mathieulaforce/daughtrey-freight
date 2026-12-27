import { routeStatuses } from "@/shared/constants/route-status";
import { getLabel } from "@/shared/utils/labels";
import type { StageCoachRoute } from "../../api/stage-coach-query";
import styles from "./route-card.module.css";
import { StopList } from "./stop-list";

type RouteCardProps = {
  route: StageCoachRoute;
};

export function RouteCard({ route }: RouteCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{route.code}</h3>
      <p className={styles.status}>{getLabel(routeStatuses, route.status)}</p>
      <StopList stops={route.stops} />
    </article>
  );
}
