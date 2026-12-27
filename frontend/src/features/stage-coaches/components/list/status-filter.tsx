import { SelectField } from "@/shared/components/select-field";
import {
  stageCoachStatuses,
  type StageCoachStatus,
} from "@/shared/constants/stage-coach-status";

type StatusFilterProps = {
  value: StageCoachStatus | "";
  onChange: (value: StageCoachStatus | "") => void;
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <SelectField
      label="Status"
      name="status"
      options={stageCoachStatuses}
      emptyLabel="All statuses"
      value={value}
      onChange={onChange}
    />
  );
}
