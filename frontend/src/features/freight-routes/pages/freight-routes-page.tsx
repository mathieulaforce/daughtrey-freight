import { ListFilters } from "@/shared/components/list/list-filters";
import { ListResults } from "@/shared/components/list/list-results";
import { StatusFilter } from "@/shared/components/list/status-filter";
import { PageHeader } from "@/shared/components/page-header";
import { SearchField } from "@/shared/components/search-field";
import { routeStatuses } from "@/shared/constants/route-status";
import { useListParams } from "@/shared/hooks/use-list-params";
import { FreightRouteTable } from "../components/freight-route-table";
import {
  freightRouteSortFields,
  useFreightRoutes,
} from "../hooks/use-freight-routes";

export function FreightRoutesPage() {
  const { params, updateParams } = useListParams({
    sortFields: freightRouteSortFields,
    statuses: routeStatuses,
  });
  const list = useFreightRoutes(params);

  return (
    <>
      <PageHeader title="Routes" />
      <ListFilters>
        <SearchField
          label="Code"
          value={params.search}
          onChange={(search) => updateParams({ search })}
        />
        <StatusFilter
          statuses={routeStatuses}
          value={params.status}
          onChange={(status) => updateParams({ status })}
        />
      </ListFilters>
      <ListResults
        name="routes"
        list={list}
        page={params.page}
        onPageChange={(page) => updateParams({ page })}
      >
        {(routes) => (
          <FreightRouteTable
            routes={routes}
            sort={params}
            onSortChange={updateParams}
          />
        )}
      </ListResults>
    </>
  );
}
