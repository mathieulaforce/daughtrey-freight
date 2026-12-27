import { useEffect, useState } from "react";

/** Keeps typing local and reports the text once the user pauses. */
export function useDebouncedInput(
  value: string,
  onChange: (value: string) => void,
  delayMs = 300,
) {
  const [text, setText] = useState(value);
  const [previousValue, setPreviousValue] = useState(value);

  // Follow changes from outside, such as the back button or a menu link.
  if (value !== previousValue) {
    setPreviousValue(value);
    setText(value);
  }

  useEffect(() => {
    if (text === value) return;
    const timeout = setTimeout(() => onChange(text), delayMs);
    return () => clearTimeout(timeout);
  }, [text, value, onChange, delayMs]);

  return [text, setText] as const;
}
