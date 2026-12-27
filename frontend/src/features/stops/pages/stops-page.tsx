import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";

export function StopsPage() {
  return (
    <>
      <PageHeader title="Stops" />
      <EmptyState message="Stops will be listed here." />
    </>
  );
}
