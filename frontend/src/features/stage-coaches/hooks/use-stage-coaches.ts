import { useQuery } from "@apollo/client/react";
import { STAGE_COACHES_QUERY } from "../api/stage-coaches-query";
import type { StageCoachListParams } from "./use-stage-coach-list-params";

const PAGE_SIZE = 10;

export function useStageCoaches(params: StageCoachListParams) {
  const { search, status, sortField, sortDirection, page } = params;

  const { data, previousData, error, refetch } = useQuery(STAGE_COACHES_QUERY, {
    variables: {
      pagination: { offset: (page - 1) * PAGE_SIZE, limit: PAGE_SIZE },
      filters: {
        name: search ? { iContains: search } : undefined,
        status: status ? { exact: status } : undefined,
      },
      order:
        sortField === "name"
          ? { name: sortDirection }
          : { maxWeightKg: sortDirection },
    },
  });

  // Keep the current rows on screen while the next page, sort or filter loads.
  const list = (data ?? (error ? undefined : previousData))?.stageCoaches;
  const totalCount = list?.totalCount ?? 0;

  return {
    stageCoaches: list?.results,
    totalCount,
    pageCount: Math.max(1, Math.ceil(totalCount / PAGE_SIZE)),
    error,
    refetch,
  };
}
