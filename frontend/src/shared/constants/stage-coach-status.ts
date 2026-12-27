export const stageCoachStatuses = {
  AVAILABLE: "Available",
  IN_TRANSIT: "In transit",
  MAINTENANCE: "Maintenance",
} as const;

export type StageCoachStatus = keyof typeof stageCoachStatuses;
