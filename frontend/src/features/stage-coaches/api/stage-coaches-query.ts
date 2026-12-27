import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  StageCoachesQuery,
  StageCoachesQueryVariables,
} from "@/shared/api/graphql.generated";

export type StageCoachListItem =
  StageCoachesQuery["stageCoaches"]["results"][number];

export const STAGE_COACHES_QUERY: TypedDocumentNode<
  StageCoachesQuery,
  StageCoachesQueryVariables
> = gql`
  query StageCoaches(
    $pagination: OffsetPaginationInput
    $filters: StageCoachFilter
    $order: StageCoachOrder
  ) {
    stageCoaches(pagination: $pagination, filters: $filters, order: $order) {
      totalCount
      results {
        id
        name
        maxWeightKg
        status
        routes {
          id
          code
        }
      }
    }
  }
`;
