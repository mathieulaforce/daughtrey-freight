import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  DashboardQuery,
  DashboardQueryVariables,
} from "@/shared/api/graphql.generated";

export type RouteUnderWay = DashboardQuery["underWay"]["results"][number];

// The aliases match the status keys, so the result can be used as counts per status.
export const DASHBOARD_QUERY: TypedDocumentNode<
  DashboardQuery,
  DashboardQueryVariables
> = gql`
  query Dashboard {
    AVAILABLE: stageCoaches(filters: { status: { exact: "AVAILABLE" } }) {
      totalCount
    }
    IN_TRANSIT: stageCoaches(filters: { status: { exact: "IN_TRANSIT" } }) {
      totalCount
    }
    MAINTENANCE: stageCoaches(filters: { status: { exact: "MAINTENANCE" } }) {
      totalCount
    }
    PLANNED: routes(filters: { status: { exact: "PLANNED" } }) {
      totalCount
    }
    ACTIVE: routes(filters: { status: { exact: "ACTIVE" } }) {
      totalCount
    }
    DELAYED: routes(filters: { status: { exact: "DELAYED" } }) {
      totalCount
    }
    COMPLETED: routes(filters: { status: { exact: "COMPLETED" } }) {
      totalCount
    }
    underWay: routes(
      filters: { status: { inList: ["ACTIVE", "DELAYED"] } }
      pagination: { limit: 5 }
    ) {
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
          location
          plannedEta
        }
      }
    }
  }
`;
