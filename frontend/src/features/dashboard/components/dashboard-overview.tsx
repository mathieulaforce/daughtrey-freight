import { useQuery } from "@apollo/client/react";
import { QueryFallback } from "@/shared/components/query-fallback";
import { paths } from "@/shared/constants/paths";
import { routeStatuses } from "@/shared/constants/route-status";
import { stageCoachStatuses } from "@/shared/constants/stage-coach-status";
import { DASHBOARD_QUERY } from "../api/dashboard-query";
import styles from "./dashboard-overview.module.css";
import { RoutesUnderWay } from "./routes-under-way";
import { StatusCard } from "./status-card";

export function DashboardOverview() {
  const { data, error, refetch } = useQuery(DASHBOARD_QUERY);

  if (!data) {
    return (
      <QueryFallback
        error={error}
        message="Could not load the dashboard."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className={styles.overview}>
      <StatusCard
        title="Stage coaches"
        statuses={stageCoachStatuses}
        counts={data}
        path={paths.stageCoaches}
      />
      <StatusCard
        title="Routes"
        statuses={routeStatuses}
        counts={data}
        path={paths.routes}
      />
      <RoutesUnderWay routes={data.underWay.results} />
    </div>
  );
}
