import { generatePath, Link } from "react-router";
import { paths } from "@/shared/constants/paths";

type RouteLinkProps = {
  route: { id: string; code: string };
};

export function RouteLink({ route }: RouteLinkProps) {
  return (
    <Link to={generatePath(paths.routeDetail, { id: route.id })}>
      {route.code}
    </Link>
  );
}
