import type { StageCoachStatus } from "@/shared/constants/stage-coach-status";
import type { ListParams } from "@/shared/hooks/use-list-params";
import { useListQuery } from "@/shared/hooks/use-list-query";
import { STAGE_COACHES_QUERY } from "../api/stage-coaches-query";

export const stageCoachSortFields = ["name", "maxWeightKg"] as const;

export type StageCoachSortField = (typeof stageCoachSortFields)[number];

export function useStageCoaches({
  search,
  status,
  sortField,
  sortDirection,
  page,
}: ListParams<StageCoachSortField, StageCoachStatus>) {
  return useListQuery(
    STAGE_COACHES_QUERY,
    page,
    {
      filters: {
        name: search ? { iContains: search } : undefined,
        status: status ? { exact: status } : undefined,
      },
      order:
        sortField === "name"
          ? { name: sortDirection }
          : { maxWeightKg: sortDirection },
    },
    (data) => data.stageCoaches,
  );
}
