/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type IntComparisonFilterLookup = {
  /** Exact match. Filter will be skipped on `null` value */
  exact?: number | null | undefined;
  /** Greater than. Filter will be skipped on `null` value */
  gt?: number | null | undefined;
  /** Greater than or equal to. Filter will be skipped on `null` value */
  gte?: number | null | undefined;
  /** Exact match of items in a given list. Filter will be skipped on `null` value */
  inList?: Array<number> | null | undefined;
  /** Assignment test. Filter will be skipped on `null` value */
  isNull?: boolean | null | undefined;
  /** Less than. Filter will be skipped on `null` value */
  lt?: number | null | undefined;
  /** Less than or equal to. Filter will be skipped on `null` value */
  lte?: number | null | undefined;
  /** Inclusive range test (between) */
  range?: IntRangeLookup | null | undefined;
};

export type IntRangeLookup = {
  end?: number | null | undefined;
  start?: number | null | undefined;
};

export type OffsetPaginationInput = {
  limit?: number | null | undefined;
  offset?: number;
};

export type Ordering =
  | 'ASC'
  | 'ASC_NULLS_FIRST'
  | 'ASC_NULLS_LAST'
  | 'DESC'
  | 'DESC_NULLS_FIRST'
  | 'DESC_NULLS_LAST';

export type RouteFilter = {
  AND?: RouteFilter | null | undefined;
  DISTINCT?: boolean | null | undefined;
  NOT?: RouteFilter | null | undefined;
  OR?: RouteFilter | null | undefined;
  code?: StrFilterLookup | null | undefined;
  status?: StrFilterLookup | null | undefined;
};

export type RouteOrder =
  {   code: Ordering; status?: never; }
  |  { code?: never;   status: Ordering; };

export type StageCoachFilter = {
  AND?: StageCoachFilter | null | undefined;
  DISTINCT?: boolean | null | undefined;
  NOT?: StageCoachFilter | null | undefined;
  OR?: StageCoachFilter | null | undefined;
  maxWeightKg?: IntComparisonFilterLookup | null | undefined;
  name?: StrFilterLookup | null | undefined;
  status?: StrFilterLookup | null | undefined;
};

export type StageCoachOrder =
  {   maxWeightKg: Ordering; name?: never; }
  |  { maxWeightKg?: never;   name: Ordering; };

export type StopFilter = {
  AND?: StopFilter | null | undefined;
  DISTINCT?: boolean | null | undefined;
  NOT?: StopFilter | null | undefined;
  OR?: StopFilter | null | undefined;
  location?: StrFilterLookup | null | undefined;
  sequence?: IntComparisonFilterLookup | null | undefined;
};

export type StopOrder =
  {   plannedEta: Ordering; sequence?: never; }
  |  { plannedEta?: never;   sequence: Ordering; };

export type StrFilterLookup = {
  /** Case-sensitive containment test. Filter will be skipped on `null` value */
  contains?: string | null | undefined;
  /** Case-sensitive ends-with. Filter will be skipped on `null` value */
  endsWith?: string | null | undefined;
  /** Exact match. Filter will be skipped on `null` value */
  exact?: string | null | undefined;
  /** Case-insensitive containment test. Filter will be skipped on `null` value */
  iContains?: string | null | undefined;
  /** Case-insensitive ends-with. Filter will be skipped on `null` value */
  iEndsWith?: string | null | undefined;
  /** Case-insensitive exact match. Filter will be skipped on `null` value */
  iExact?: string | null | undefined;
  /** Case-insensitive regular expression match. Filter will be skipped on `null` value */
  iRegex?: string | null | undefined;
  /** Case-insensitive starts-with. Filter will be skipped on `null` value */
  iStartsWith?: string | null | undefined;
  /** Exact match of items in a given list. Filter will be skipped on `null` value */
  inList?: Array<string> | null | undefined;
  /** Assignment test. Filter will be skipped on `null` value */
  isNull?: boolean | null | undefined;
  /** Case-sensitive regular expression match. Filter will be skipped on `null` value */
  regex?: string | null | undefined;
  /** Case-sensitive starts-with. Filter will be skipped on `null` value */
  startsWith?: string | null | undefined;
};

export type DashboardQueryVariables = Exact<{ [key: string]: never; }>;


export type DashboardQuery = { AVAILABLE: { __typename: 'StageCoachOffsetPaginated', totalCount: number }, IN_TRANSIT: { __typename: 'StageCoachOffsetPaginated', totalCount: number }, MAINTENANCE: { __typename: 'StageCoachOffsetPaginated', totalCount: number }, PLANNED: { __typename: 'RouteOffsetPaginated', totalCount: number }, ACTIVE: { __typename: 'RouteOffsetPaginated', totalCount: number }, DELAYED: { __typename: 'RouteOffsetPaginated', totalCount: number }, COMPLETED: { __typename: 'RouteOffsetPaginated', totalCount: number }, underWay: { __typename: 'RouteOffsetPaginated', results: Array<{ __typename: 'Route', id: string, code: string, status: string, stageCoach: { __typename: 'StageCoach', id: string, name: string }, stops: Array<{ __typename: 'Stop', id: string, location: string, plannedEta: string }> }> } };

export type FreightRouteQueryVariables = Exact<{
  id: string | number;
}>;


export type FreightRouteQuery = { route: { __typename: 'Route', id: string, code: string, status: string, stageCoach: { __typename: 'StageCoach', id: string, name: string }, stops: Array<{ __typename: 'Stop', id: string, sequence: number, location: string, plannedEta: string }> } | null };

export type FreightRoutesQueryVariables = Exact<{
  pagination?: OffsetPaginationInput | null | undefined;
  filters?: RouteFilter | null | undefined;
  order?: RouteOrder | null | undefined;
}>;


export type FreightRoutesQuery = { routes: { __typename: 'RouteOffsetPaginated', totalCount: number, results: Array<{ __typename: 'Route', id: string, code: string, status: string, stageCoach: { __typename: 'StageCoach', id: string, name: string }, stops: Array<{ __typename: 'Stop', id: string }> }> } };

export type StageCoachQueryVariables = Exact<{
  id: string | number;
}>;


export type StageCoachQuery = { stageCoach: { __typename: 'StageCoach', id: string, name: string, maxWeightKg: number, status: string, routes: Array<{ __typename: 'Route', id: string, code: string, status: string, stops: Array<{ __typename: 'Stop', id: string, sequence: number, location: string, plannedEta: string }> }> } | null };

export type StageCoachesQueryVariables = Exact<{
  pagination?: OffsetPaginationInput | null | undefined;
  filters?: StageCoachFilter | null | undefined;
  order?: StageCoachOrder | null | undefined;
}>;


export type StageCoachesQuery = { stageCoaches: { __typename: 'StageCoachOffsetPaginated', totalCount: number, results: Array<{ __typename: 'StageCoach', id: string, name: string, maxWeightKg: number, status: string, routes: Array<{ __typename: 'Route', id: string, code: string }> }> } };

export type StopsQueryVariables = Exact<{
  pagination?: OffsetPaginationInput | null | undefined;
  filters?: StopFilter | null | undefined;
  order?: StopOrder | null | undefined;
}>;


export type StopsQuery = { stops: { __typename: 'StopOffsetPaginated', totalCount: number, results: Array<{ __typename: 'Stop', id: string, sequence: number, location: string, plannedEta: string, actualEta: string | null, route: { __typename: 'Route', id: string, code: string } }> } };
