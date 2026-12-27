import styles from "./sortable-header.module.css";

export type SortDirection = "ASC" | "DESC";

type SortableHeaderProps = {
  label: string;
  direction?: SortDirection;
  onSort: (direction: SortDirection) => void;
};

const sortStates = {
  ASC: { ariaSort: "ascending", icon: "↑", next: "DESC" },
  DESC: { ariaSort: "descending", icon: "↓", next: "ASC" },
  NONE: { ariaSort: undefined, icon: "↕", next: "ASC" },
} as const;

export function SortableHeader({
  label,
  direction,
  onSort,
}: SortableHeaderProps) {
  const { ariaSort, icon, next } = sortStates[direction ?? "NONE"];

  return (
    <th scope="col" aria-sort={ariaSort}>
      <button
        type="button"
        className={styles.button}
        onClick={() => onSort(next)}
      >
        {label} <span aria-hidden="true">{icon}</span>
      </button>
    </th>
  );
}
