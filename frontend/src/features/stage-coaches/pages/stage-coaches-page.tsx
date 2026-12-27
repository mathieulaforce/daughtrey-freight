import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";

export function StageCoachesPage() {
  return (
    <>
      <PageHeader title="Stage coaches" />
      <EmptyState message="Stage coaches will be listed here." />
    </>
  );
}
