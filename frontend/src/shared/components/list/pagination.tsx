import styles from "./pagination.module.css";

type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  if (pageCount === 1 && page === 1) return null;

  return (
    <nav aria-label="Pagination" className={styles.pagination}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.min(page - 1, pageCount))}
      >
        Previous
      </button>
      <span>
        Page {page} of {pageCount}
      </span>
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
