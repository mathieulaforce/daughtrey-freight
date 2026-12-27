import { useSearchParams } from "react-router";
import type { SortDirection } from "@/shared/components/sortable-header";
import {
  stageCoachStatuses,
  type StageCoachStatus,
} from "@/shared/constants/stage-coach-status";
import { isKeyOf } from "@/shared/utils/labels";

export type SortField = "name" | "maxWeightKg";

export type StageCoachListParams = {
  search: string;
  status: StageCoachStatus | "";
  sortField: SortField;
  sortDirection: SortDirection;
  page: number;
};

function parseParams(searchParams: URLSearchParams): StageCoachListParams {
  const status = searchParams.get("status") ?? "";
  const page = Number(searchParams.get("page"));
  return {
    search: searchParams.get("search") ?? "",
    status: isKeyOf(stageCoachStatuses, status) ? status : "",
    sortField:
      searchParams.get("sort") === "maxWeightKg" ? "maxWeightKg" : "name",
    sortDirection: searchParams.get("direction") === "DESC" ? "DESC" : "ASC",
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

function toSearchParams(params: StageCoachListParams) {
  const searchParams = new URLSearchParams();
  if (params.search) searchParams.set("search", params.search);
  if (params.status) searchParams.set("status", params.status);
  if (params.sortField !== "name") searchParams.set("sort", params.sortField);
  if (params.sortDirection !== "ASC") {
    searchParams.set("direction", params.sortDirection);
  }
  if (params.page > 1) searchParams.set("page", String(params.page));
  return searchParams;
}

export function useStageCoachListParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = parseParams(searchParams);

  function updateParams(changes: Partial<StageCoachListParams>) {
    setSearchParams(toSearchParams({ ...params, page: 1, ...changes }), {
      replace: changes.page === undefined,
      flushSync: true,
    });
  }

  return { params, updateParams };
}
