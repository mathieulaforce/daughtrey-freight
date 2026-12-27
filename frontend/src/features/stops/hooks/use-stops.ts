import type { ListParams } from "@/shared/hooks/use-list-params";
import { useListQuery } from "@/shared/hooks/use-list-query";
import { STOPS_QUERY } from "../api/stops-query";

export const stopSortFields = ["plannedEta", "sequence"] as const;

export type StopSortField = (typeof stopSortFields)[number];

export function useStops({
  search,
  sortField,
  sortDirection,
  page,
}: ListParams<StopSortField>) {
  return useListQuery(
    STOPS_QUERY,
    page,
    {
      filters: { location: search ? { iContains: search } : undefined },
      order:
        sortField === "plannedEta"
          ? { plannedEta: sortDirection }
          : { sequence: sortDirection },
    },
    (data) => data.stops,
  );
}
