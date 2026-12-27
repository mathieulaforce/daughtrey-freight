const weightFormat = new Intl.NumberFormat("en", {
  style: "unit",
  unit: "kilogram",
});

export function formatWeight(weightKg: number) {
  return weightFormat.format(weightKg);
}
