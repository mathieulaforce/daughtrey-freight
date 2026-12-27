import type { Sort } from "../../hooks/use-list-params";
import styles from "./sortable-header.module.css";

export type SortProps<TSortField extends string> = {
  sort: Sort<TSortField>;
  onSortChange: (sort: Sort<TSortField>) => void;
};

type SortableHeaderProps<TSortField extends string> = SortProps<TSortField> & {
  field: TSortField;
  label: string;
};

const sortStates = {
  ASC: { ariaSort: "ascending", icon: "↑", next: "DESC" },
  DESC: { ariaSort: "descending", icon: "↓", next: "ASC" },
  NONE: { ariaSort: undefined, icon: "↕", next: "ASC" },
} as const;

export function SortableHeader<TSortField extends string>({
  field,
  label,
  sort,
  onSortChange,
}: SortableHeaderProps<TSortField>) {
  const { ariaSort, icon, next } =
    sortStates[sort.sortField === field ? sort.sortDirection : "NONE"];

  return (
    <th scope="col" aria-sort={ariaSort}>
      <button
        type="button"
        className={styles.button}
        onClick={() => onSortChange({ sortField: field, sortDirection: next })}
      >
        {label} <span aria-hidden="true">{icon}</span>
      </button>
    </th>
  );
}
