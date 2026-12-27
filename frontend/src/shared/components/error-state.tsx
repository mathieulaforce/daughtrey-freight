import styles from "./error-state.module.css";

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className={styles.error}>
      <p className={styles.message}>{message}</p>
      <button type="button" onClick={() => onRetry()}>
        Try again
      </button>
    </div>
  );
}
