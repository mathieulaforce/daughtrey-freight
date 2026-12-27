import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  FreightRoutesQuery,
  FreightRoutesQueryVariables,
} from "@/shared/api/graphql.generated";

export type FreightRouteListItem =
  FreightRoutesQuery["routes"]["results"][number];

export const FREIGHT_ROUTES_QUERY: TypedDocumentNode<
  FreightRoutesQuery,
  FreightRoutesQueryVariables
> = gql`
  query FreightRoutes(
    $pagination: OffsetPaginationInput
    $filters: RouteFilter
    $order: RouteOrder
  ) {
    routes(pagination: $pagination, filters: $filters, order: $order) {
      totalCount
      results {
        id
        code
        status
        stageCoach {
          id
          name
        }
        stops {
          id
        }
      }
    }
  }
`;
