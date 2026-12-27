import { DataTable } from "@/shared/components/list/data-table";
import {
  SortableHeader,
  type SortProps,
} from "@/shared/components/list/sortable-header";
import type { StopListItem } from "../api/stops-query";
import type { StopSortField } from "../hooks/use-stops";
import { StopRow } from "./stop-row";

type StopTableProps = SortProps<StopSortField> & {
  stops: StopListItem[];
};

export function StopTable({ stops, ...sortProps }: StopTableProps) {
  return (
    <DataTable
      label="Stops"
      headers={
        <>
          <th scope="col">Location</th>
          <th scope="col">Route</th>
          <SortableHeader field="sequence" label="Stop" {...sortProps} />
          <SortableHeader field="plannedEta" label="Planned" {...sortProps} />
          <th scope="col">Actual</th>
        </>
      }
    >
      {stops.map((stop) => (
        <StopRow key={stop.id} stop={stop} />
      ))}
    </DataTable>
  );
}
