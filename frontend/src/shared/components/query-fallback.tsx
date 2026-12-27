import { ErrorState } from "./error-state";
import { LoadingState } from "./loading-state";

type QueryFallbackProps = {
  error?: Error;
  message: string;
  onRetry: () => void;
};

export function QueryFallback({ error, message, onRetry }: QueryFallbackProps) {
  return error ? (
    <ErrorState message={message} onRetry={onRetry} />
  ) : (
    <LoadingState />
  );
}
