import { ListFilters } from "@/shared/components/list/list-filters";
import { ListResults } from "@/shared/components/list/list-results";
import { PageHeader } from "@/shared/components/page-header";
import { SearchField } from "@/shared/components/search-field";
import { useListParams } from "@/shared/hooks/use-list-params";
import { StopTable } from "../components/stop-table";
import { stopSortFields, useStops } from "../hooks/use-stops";

export function StopsPage() {
  const { params, updateParams } = useListParams({
    sortFields: stopSortFields,
  });
  const list = useStops(params);

  return (
    <>
      <PageHeader title="Stops" />
      <ListFilters>
        <SearchField
          label="Location"
          value={params.search}
          onChange={(search) => updateParams({ search })}
        />
      </ListFilters>
      <ListResults
        name="stops"
        list={list}
        page={params.page}
        onPageChange={(page) => updateParams({ page })}
      >
        {(stops) => (
          <StopTable stops={stops} sort={params} onSortChange={updateParams} />
        )}
      </ListResults>
    </>
  );
}
