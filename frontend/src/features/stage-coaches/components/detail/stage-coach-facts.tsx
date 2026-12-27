import { Fact } from "@/shared/components/fact";
import { FactList } from "@/shared/components/fact-list";
import { StatusBadge } from "@/shared/components/status-badge";
import { stageCoachStatuses } from "@/shared/constants/stage-coach-status";
import type { StageCoachDetail } from "../../api/stage-coach-query";
import { formatWeight } from "../../format-weight";

type StageCoachFactsProps = {
  stageCoach: StageCoachDetail;
};

export function StageCoachFacts({ stageCoach }: StageCoachFactsProps) {
  return (
    <FactList>
      <Fact label="Status">
        <StatusBadge statuses={stageCoachStatuses} status={stageCoach.status} />
      </Fact>
      <Fact label="Max weight">{formatWeight(stageCoach.maxWeightKg)}</Fact>
    </FactList>
  );
}
