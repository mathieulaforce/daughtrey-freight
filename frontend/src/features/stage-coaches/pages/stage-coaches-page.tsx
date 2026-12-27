import { PageHeader } from "@/shared/components/page-header";
import { StageCoachFilters } from "../components/list/stage-coach-filters";
import { StageCoachList } from "../components/list/stage-coach-list";
import { useStageCoachListParams } from "../hooks/use-stage-coach-list-params";

export function StageCoachesPage() {
  const { params, updateParams } = useStageCoachListParams();

  return (
    <>
      <PageHeader title="Stage coaches" />
      <StageCoachFilters params={params} onChange={updateParams} />
      <StageCoachList params={params} onChange={updateParams} />
    </>
  );
}
