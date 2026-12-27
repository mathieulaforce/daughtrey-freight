export const routeStatuses = {
  PLANNED: "Planned",
  ACTIVE: "Active",
  DELAYED: "Delayed",
  COMPLETED: "Completed",
} as const;

export type RouteStatus = keyof typeof routeStatuses;
