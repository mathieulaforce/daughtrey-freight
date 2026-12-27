import { useQuery } from "@apollo/client/react";
import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";
import { QueryFallback } from "@/shared/components/query-fallback";
import { FREIGHT_ROUTE_QUERY } from "../api/freight-route-query";
import { FreightRouteFacts } from "./freight-route-facts";
import { FreightRouteStops } from "./freight-route-stops";

type FreightRouteDetailsProps = {
  id: string;
};

export function FreightRouteDetails({ id }: FreightRouteDetailsProps) {
  const { data, error, refetch } = useQuery(FREIGHT_ROUTE_QUERY, {
    variables: { id },
  });

  if (!data) {
    return (
      <QueryFallback
        error={error}
        message="Could not load this route."
        onRetry={refetch}
      />
    );
  }
  if (!data.route) {
    return <EmptyState message="This route does not exist." />;
  }

  return (
    <>
      <PageHeader title={data.route.code} />
      <FreightRouteFacts route={data.route} />
      <FreightRouteStops stops={data.route.stops} />
    </>
  );
}
