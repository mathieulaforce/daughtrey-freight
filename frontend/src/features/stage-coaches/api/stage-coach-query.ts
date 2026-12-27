import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  StageCoachQuery,
  StageCoachQueryVariables,
} from "@/shared/api/graphql.generated";

export type StageCoachDetail = NonNullable<StageCoachQuery["stageCoach"]>;
export type StageCoachRoute = StageCoachDetail["routes"][number];
export type RouteStop = StageCoachRoute["stops"][number];

export const STAGE_COACH_QUERY: TypedDocumentNode<
  StageCoachQuery,
  StageCoachQueryVariables
> = gql`
  query StageCoach($id: ID!) {
    stageCoach(pk: $id) {
      id
      name
      maxWeightKg
      status
      routes {
        id
        code
        status
        stops {
          id
          sequence
          location
          plannedEta
        }
      }
    }
  }
`;
