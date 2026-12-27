import { PageHeader } from "@/shared/components/page-header";
import { DashboardOverview } from "../components/dashboard-overview";

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <DashboardOverview />
    </>
  );
}
