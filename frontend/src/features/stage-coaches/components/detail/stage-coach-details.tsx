import { useQuery } from "@apollo/client/react";
import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";
import { QueryFallback } from "@/shared/components/query-fallback";
import { STAGE_COACH_QUERY } from "../../api/stage-coach-query";
import { StageCoachFacts } from "./stage-coach-facts";
import { StageCoachRoutes } from "./stage-coach-routes";

type StageCoachDetailsProps = {
  id: string;
};

export function StageCoachDetails({ id }: StageCoachDetailsProps) {
  const { data, error, refetch } = useQuery(STAGE_COACH_QUERY, {
    variables: { id },
  });

  if (!data) {
    return (
      <QueryFallback
        error={error}
        message="Could not load this stage coach."
        onRetry={refetch}
      />
    );
  }
  if (!data.stageCoach) {
    return <EmptyState message="This stage coach does not exist." />;
  }

  return (
    <>
      <PageHeader title={data.stageCoach.name} />
      <StageCoachFacts stageCoach={data.stageCoach} />
      <StageCoachRoutes routes={data.stageCoach.routes} />
    </>
  );
}
