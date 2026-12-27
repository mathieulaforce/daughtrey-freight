import { useDebouncedInput } from "../hooks/use-debounced-input";
import { Field } from "./field";

type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function SearchField({ label, value, onChange }: SearchFieldProps) {
  const [text, setText] = useDebouncedInput(value, onChange);

  return (
    <Field label={label}>
      <input
        type="search"
        name="search"
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </Field>
  );
}
