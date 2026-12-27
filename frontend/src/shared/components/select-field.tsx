import { isKeyOf } from "../utils/labels";
import { Field } from "./field";

type SelectFieldProps<T extends string> = {
  label: string;
  name: string;
  options: Readonly<Record<T, string>>;
  emptyLabel: string;
  value: T | "";
  onChange: (value: T | "") => void;
};

export function SelectField<T extends string>({
  label,
  name,
  options,
  emptyLabel,
  value,
  onChange,
}: SelectFieldProps<T>) {
  function handleChange(nextValue: string) {
    onChange(isKeyOf(options, nextValue) ? nextValue : "");
  }

  return (
    <Field label={label}>
      <select
        name={name}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
      >
        <option value="">{emptyLabel}</option>
        {Object.entries<string>(options).map(([key, optionLabel]) => (
          <option key={key} value={key}>
            {optionLabel}
          </option>
        ))}
      </select>
    </Field>
  );
}
