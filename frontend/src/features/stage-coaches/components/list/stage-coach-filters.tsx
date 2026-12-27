import type { StageCoachListParams } from "../../hooks/use-stage-coach-list-params";
import { NameFilter } from "./name-filter";
import styles from "./stage-coach-filters.module.css";
import { StatusFilter } from "./status-filter";

type StageCoachFiltersProps = {
  params: StageCoachListParams;
  onChange: (changes: Partial<StageCoachListParams>) => void;
};

export function StageCoachFilters({
  params,
  onChange,
}: StageCoachFiltersProps) {
  return (
    <search className={styles.filters}>
      <NameFilter
        value={params.search}
        onChange={(search) => onChange({ search })}
      />
      <StatusFilter
        value={params.status}
        onChange={(status) => onChange({ status })}
      />
    </search>
  );
}
