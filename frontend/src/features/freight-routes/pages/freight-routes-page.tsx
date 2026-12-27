import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";

export function FreightRoutesPage() {
  return (
    <>
      <PageHeader title="Routes" />
      <EmptyState message="Routes will be listed here." />
    </>
  );
}
