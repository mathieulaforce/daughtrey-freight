import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  FreightRouteQuery,
  FreightRouteQueryVariables,
} from "@/shared/api/graphql.generated";

export type FreightRouteDetail = NonNullable<FreightRouteQuery["route"]>;

export const FREIGHT_ROUTE_QUERY: TypedDocumentNode<
  FreightRouteQuery,
  FreightRouteQueryVariables
> = gql`
  query FreightRoute($id: ID!) {
    route(pk: $id) {
      id
      code
      status
      stageCoach {
        id
        name
      }
      stops {
        id
        sequence
        location
        plannedEta
      }
    }
  }
`;
