import { DataTable } from "@/shared/components/list/data-table";
import {
  SortableHeader,
  type SortProps,
} from "@/shared/components/list/sortable-header";
import type { FreightRouteListItem } from "../api/freight-routes-query";
import type { FreightRouteSortField } from "../hooks/use-freight-routes";
import { FreightRouteRow } from "./freight-route-row";

type FreightRouteTableProps = SortProps<FreightRouteSortField> & {
  routes: FreightRouteListItem[];
};

export function FreightRouteTable({
  routes,
  ...sortProps
}: FreightRouteTableProps) {
  return (
    <DataTable
      label="Routes"
      headers={
        <>
          <SortableHeader field="code" label="Code" {...sortProps} />
          <SortableHeader field="status" label="Status" {...sortProps} />
          <th scope="col">Stage coach</th>
          <th scope="col">Stops</th>
        </>
      }
    >
      {routes.map((route) => (
        <FreightRouteRow key={route.id} route={route} />
      ))}
    </DataTable>
  );
}
