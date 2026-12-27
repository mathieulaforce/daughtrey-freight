import { DataTable } from "@/shared/components/list/data-table";
import {
  SortableHeader,
  type SortProps,
} from "@/shared/components/list/sortable-header";
import type { StageCoachListItem } from "../../api/stage-coaches-query";
import type { StageCoachSortField } from "../../hooks/use-stage-coaches";
import { StageCoachRow } from "./stage-coach-row";

type StageCoachTableProps = SortProps<StageCoachSortField> & {
  stageCoaches: StageCoachListItem[];
};

export function StageCoachTable({
  stageCoaches,
  ...sortProps
}: StageCoachTableProps) {
  return (
    <DataTable
      label="Stage coaches"
      headers={
        <>
          <SortableHeader field="name" label="Name" {...sortProps} />
          <th scope="col">Status</th>
          <SortableHeader
            field="maxWeightKg"
            label="Max weight"
            {...sortProps}
          />
          <th scope="col">Routes</th>
        </>
      }
    >
      {stageCoaches.map((stageCoach) => (
        <StageCoachRow key={stageCoach.id} stageCoach={stageCoach} />
      ))}
    </DataTable>
  );
}
