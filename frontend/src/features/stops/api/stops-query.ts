import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  StopsQuery,
  StopsQueryVariables,
} from "@/shared/api/graphql.generated";

export type StopListItem = StopsQuery["stops"]["results"][number];

export const STOPS_QUERY: TypedDocumentNode<StopsQuery, StopsQueryVariables> =
  gql`
    query Stops(
      $pagination: OffsetPaginationInput
      $filters: StopFilter
      $order: StopOrder
    ) {
      stops(pagination: $pagination, filters: $filters, order: $order) {
        totalCount
        results {
          id
          sequence
          location
          plannedEta
          actualEta
          route {
            id
            code
          }
        }
      }
    }
  `;
