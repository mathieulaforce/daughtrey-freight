import { ListFilters } from "@/shared/components/list/list-filters";
import { ListResults } from "@/shared/components/list/list-results";
import { StatusFilter } from "@/shared/components/list/status-filter";
import { PageHeader } from "@/shared/components/page-header";
import { SearchField } from "@/shared/components/search-field";
import { stageCoachStatuses } from "@/shared/constants/stage-coach-status";
import { useListParams } from "@/shared/hooks/use-list-params";
import { StageCoachTable } from "../components/list/stage-coach-table";
import {
  stageCoachSortFields,
  useStageCoaches,
} from "../hooks/use-stage-coaches";

export function StageCoachesPage() {
  const { params, updateParams } = useListParams({
    sortFields: stageCoachSortFields,
    statuses: stageCoachStatuses,
  });
  const list = useStageCoaches(params);

  return (
    <>
      <PageHeader title="Stage coaches" />
      <ListFilters>
        <SearchField
          label="Name"
          value={params.search}
          onChange={(search) => updateParams({ search })}
        />
        <StatusFilter
          statuses={stageCoachStatuses}
          value={params.status}
          onChange={(status) => updateParams({ status })}
        />
      </ListFilters>
      <ListResults
        name="stage coaches"
        list={list}
        page={params.page}
        onPageChange={(page) => updateParams({ page })}
      >
        {(stageCoaches) => (
          <StageCoachTable
            stageCoaches={stageCoaches}
            sort={params}
            onSortChange={updateParams}
          />
        )}
      </ListResults>
    </>
  );
}
