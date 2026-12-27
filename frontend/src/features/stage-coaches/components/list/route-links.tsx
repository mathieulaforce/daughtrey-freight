import { Fragment } from "react";
import { RouteLink } from "@/shared/components/route-link";
import type { StageCoachListItem } from "../../api/stage-coaches-query";

type RouteLinksProps = {
  routes: StageCoachListItem["routes"];
};

export function RouteLinks({ routes }: RouteLinksProps) {
  if (routes.length === 0) return "None";

  return routes.map((route, index) => (
    <Fragment key={route.id}>
      {index > 0 && ", "}
      <RouteLink route={route} />
    </Fragment>
  ));
}
