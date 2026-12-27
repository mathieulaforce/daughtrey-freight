import type { ReactNode } from "react";
import type { ListQueryResult } from "../../hooks/use-list-query";
import { EmptyState } from "../empty-state";
import { QueryFallback } from "../query-fallback";
import { ListSummary } from "./list-summary";
import { Pagination } from "./pagination";

type ListResultsProps<TItem> = {
  /** Plural, lowercase: "stage coaches". */
  name: string;
  list: ListQueryResult<TItem>;
  page: number;
  onPageChange: (page: number) => void;
  children: (items: TItem[]) => ReactNode;
};

export function ListResults<TItem>({
  name,
  list,
  page,
  onPageChange,
  children,
}: ListResultsProps<TItem>) {
  const { items, totalCount, pageCount, error, refetch } = list;

  if (!items) {
    return (
      <QueryFallback
        error={error}
        message={`Could not load the ${name}.`}
        onRetry={refetch}
      />
    );
  }

  return (
    <>
      <ListSummary totalCount={totalCount} />
      {items.length > 0 ? (
        children(items)
      ) : (
        <EmptyState message={`No ${name} found.`} />
      )}
      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={onPageChange}
      />
    </>
  );
}
