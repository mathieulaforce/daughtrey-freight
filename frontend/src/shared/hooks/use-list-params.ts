import { useSearchParams } from "react-router";
import { isKeyOf } from "../utils/labels";

export type SortDirection = "ASC" | "DESC";

export type Sort<TSortField extends string> = {
  sortField: TSortField;
  sortDirection: SortDirection;
};

export type ListParams<
  TSortField extends string,
  TStatus extends string = never,
> = Sort<TSortField> & {
  search: string;
  status: TStatus | "";
  page: number;
};

type ListOptions<TSortField extends string, TStatus extends string> = {
  /** The first field is the default sort. */
  sortFields: readonly [TSortField, ...TSortField[]];
  statuses?: Readonly<Record<TStatus, string>>;
};

export function useListParams<
  TSortField extends string,
  TStatus extends string = never,
>({ sortFields, statuses }: ListOptions<TSortField, TStatus>) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [defaultSortField] = sortFields;

  const sort = searchParams.get("sort");
  const status = searchParams.get("status") ?? "";
  const page = Number(searchParams.get("page"));

  const params: ListParams<TSortField, TStatus> = {
    search: searchParams.get("search") ?? "",
    status: statuses && isKeyOf(statuses, status) ? status : "",
    sortField: sortFields.find((field) => field === sort) ?? defaultSortField,
    sortDirection: searchParams.get("direction") === "DESC" ? "DESC" : "ASC",
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };

  function updateParams(changes: Partial<ListParams<TSortField, TStatus>>) {
    const next = { ...params, page: 1, ...changes };
    const nextSearchParams = new URLSearchParams();
    if (next.search) nextSearchParams.set("search", next.search);
    if (next.status) nextSearchParams.set("status", next.status);
    if (next.sortField !== defaultSortField) {
      nextSearchParams.set("sort", next.sortField);
    }
    if (next.sortDirection === "DESC")
      nextSearchParams.set("direction", "DESC");
    if (next.page > 1) nextSearchParams.set("page", String(next.page));

    setSearchParams(nextSearchParams, {
      replace: changes.page === undefined,
      flushSync: true,
    });
  }

  return { params, updateParams };
}
