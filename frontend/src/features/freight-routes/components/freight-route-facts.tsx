import { Fact } from "@/shared/components/fact";
import { FactList } from "@/shared/components/fact-list";
import { StageCoachLink } from "@/shared/components/stage-coach-link";
import { StatusBadge } from "@/shared/components/status-badge";
import { routeStatuses } from "@/shared/constants/route-status";
import type { FreightRouteDetail } from "../api/freight-route-query";

type FreightRouteFactsProps = {
  route: FreightRouteDetail;
};

export function FreightRouteFacts({ route }: FreightRouteFactsProps) {
  return (
    <FactList>
      <Fact label="Status">
        <StatusBadge statuses={routeStatuses} status={route.status} />
      </Fact>
      <Fact label="Stage coach">
        <StageCoachLink stageCoach={route.stageCoach} />
      </Fact>
    </FactList>
  );
}
