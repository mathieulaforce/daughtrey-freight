import type { OperationVariables, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const PAGE_SIZE = 10;

type ListPage<TItem> = {
  totalCount: number;
  results: TItem[];
};

export type ListQueryResult<TItem> = {
  items?: TItem[];
  totalCount: number;
  pageCount: number;
  error?: Error;
  refetch: () => void;
};

function toPagination(page: number) {
  return { offset: (page - 1) * PAGE_SIZE, limit: PAGE_SIZE };
}

export function useListQuery<
  TData,
  TVariables extends { pagination?: unknown },
  TItem,
>(
  query: TypedDocumentNode<TData, TVariables>,
  page: number,
  variables: Omit<TVariables, "pagination">,
  selectPage: (data: TData) => ListPage<TItem>,
): ListQueryResult<TItem> {
  const { data, previousData, error, refetch } = useQuery<
    TData,
    OperationVariables
  >(query, {
    variables: { ...variables, pagination: toPagination(page) },
  });

  // Keep the current rows on screen while the next page, sort or filter loads.
  const shownData = data ?? (error ? undefined : previousData);
  const list = shownData && selectPage(shownData);
  const totalCount = list?.totalCount ?? 0;

  return {
    items: list?.results,
    totalCount,
    pageCount: Math.max(1, Math.ceil(totalCount / PAGE_SIZE)),
    error,
    refetch,
  };
}
