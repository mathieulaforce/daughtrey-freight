import {
  SortableHeader,
  type SortDirection,
} from "@/shared/components/sortable-header";
import type { StageCoachListItem } from "../../api/stage-coaches-query";
import type {
  SortField,
  StageCoachListParams,
} from "../../hooks/use-stage-coach-list-params";
import { StageCoachRow } from "./stage-coach-row";
import styles from "./stage-coach-table.module.css";

type Sort = Pick<StageCoachListParams, "sortField" | "sortDirection">;

type StageCoachTableProps = {
  stageCoaches: StageCoachListItem[];
  params: Sort;
  onSortChange: (sort: Sort) => void;
};

export function StageCoachTable({
  stageCoaches,
  params,
  onSortChange,
}: StageCoachTableProps) {
  function sortBy(sortField: SortField) {
    return {
      direction:
        params.sortField === sortField ? params.sortDirection : undefined,
      onSort: (sortDirection: SortDirection) =>
        onSortChange({ sortField, sortDirection }),
    };
  }

  return (
    <div
      className={styles.wrapper}
      role="region"
      aria-label="Stage coaches"
      tabIndex={0}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            <SortableHeader label="Name" {...sortBy("name")} />
            <th scope="col">Status</th>
            <SortableHeader label="Max weight" {...sortBy("maxWeightKg")} />
            <th scope="col">Routes</th>
          </tr>
        </thead>
        <tbody>
          {stageCoaches.map((stageCoach) => (
            <StageCoachRow key={stageCoach.id} stageCoach={stageCoach} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
