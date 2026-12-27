import type { StageCoachDetail } from "../../api/stage-coach-query";
import { formatWeight } from "../../format-weight";
import { StageCoachStatusBadge } from "../stage-coach-status-badge";
import styles from "./stage-coach-facts.module.css";

type StageCoachFactsProps = {
  stageCoach: StageCoachDetail;
};

export function StageCoachFacts({ stageCoach }: StageCoachFactsProps) {
  return (
    <dl className={styles.facts}>
      <dt>Status</dt>
      <dd>
        <StageCoachStatusBadge status={stageCoach.status} />
      </dd>
      <dt>Max weight</dt>
      <dd>{formatWeight(stageCoach.maxWeightKg)}</dd>
    </dl>
  );
}
