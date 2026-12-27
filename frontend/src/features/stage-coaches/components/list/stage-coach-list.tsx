import { EmptyState } from "@/shared/components/empty-state";
import { Pagination } from "@/shared/components/pagination";
import { QueryFallback } from "@/shared/components/query-fallback";
import type { StageCoachListParams } from "../../hooks/use-stage-coach-list-params";
import { useStageCoaches } from "../../hooks/use-stage-coaches";
import { ListSummary } from "./list-summary";
import { StageCoachTable } from "./stage-coach-table";

type StageCoachListProps = {
  params: StageCoachListParams;
  onChange: (changes: Partial<StageCoachListParams>) => void;
};

export function StageCoachList({ params, onChange }: StageCoachListProps) {
  const { stageCoaches, totalCount, pageCount, error, refetch } =
    useStageCoaches(params);

  if (!stageCoaches) {
    return (
      <QueryFallback
        error={error}
        message="Could not load the stage coaches."
        onRetry={refetch}
      />
    );
  }

  return (
    <>
      <ListSummary totalCount={totalCount} params={params} />
      {stageCoaches.length > 0 ? (
        <StageCoachTable
          stageCoaches={stageCoaches}
          params={params}
          onSortChange={onChange}
        />
      ) : (
        <EmptyState message="No stage coaches found." />
      )}
      <Pagination
        page={params.page}
        pageCount={pageCount}
        onPageChange={(page) => onChange({ page })}
      />
    </>
  );
}
