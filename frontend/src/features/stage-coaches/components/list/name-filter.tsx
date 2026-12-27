import { Field } from "@/shared/components/field";
import { useDebouncedInput } from "@/shared/hooks/use-debounced-input";

type NameFilterProps = {
  value: string;
  onChange: (value: string) => void;
};

export function NameFilter({ value, onChange }: NameFilterProps) {
  const [text, setText] = useDebouncedInput(value, onChange);

  return (
    <Field label="Name">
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
