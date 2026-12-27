import { Link, useParams } from "react-router";
import { paths } from "@/shared/constants/paths";
import { FreightRouteDetails } from "../components/freight-route-details";

export function FreightRouteDetailPage() {
  const { id = "" } = useParams();

  return (
    <>
      <Link to={paths.routes}>Back to routes</Link>
      <FreightRouteDetails id={id} />
    </>
  );
}
