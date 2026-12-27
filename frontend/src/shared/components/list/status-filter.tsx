import { SelectField } from "../select-field";

type StatusFilterProps<TStatus extends string> = {
  statuses: Readonly<Record<TStatus, string>>;
  value: TStatus | "";
  onChange: (status: TStatus | "") => void;
};

export function StatusFilter<TStatus extends string>({
  statuses,
  value,
  onChange,
}: StatusFilterProps<TStatus>) {
  return (
    <SelectField
      label="Status"
      name="status"
      options={statuses}
      emptyLabel="All statuses"
      value={value}
      onChange={onChange}
    />
  );
}
