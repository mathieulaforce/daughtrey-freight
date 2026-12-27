import type { RouteStatus } from "@/shared/constants/route-status";
import type { ListParams } from "@/shared/hooks/use-list-params";
import { useListQuery } from "@/shared/hooks/use-list-query";
import { FREIGHT_ROUTES_QUERY } from "../api/freight-routes-query";

export const freightRouteSortFields = ["code", "status"] as const;

export type FreightRouteSortField = (typeof freightRouteSortFields)[number];

export function useFreightRoutes({
  search,
  status,
  sortField,
  sortDirection,
  page,
}: ListParams<FreightRouteSortField, RouteStatus>) {
  return useListQuery(
    FREIGHT_ROUTES_QUERY,
    page,
    {
      filters: {
        code: search ? { iContains: search } : undefined,
        status: status ? { exact: status } : undefined,
      },
      order:
        sortField === "code"
          ? { code: sortDirection }
          : { status: sortDirection },
    },
    (data) => data.routes,
  );
}
