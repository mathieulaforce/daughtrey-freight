export function isKeyOf<T extends object>(
  labels: T,
  value: PropertyKey,
): value is keyof T {
  return Object.hasOwn(labels, value);
}

export function getLabel(
  labels: Readonly<Record<string, string>>,
  value: string,
) {
  return isKeyOf(labels, value) ? labels[value] : value;
}
