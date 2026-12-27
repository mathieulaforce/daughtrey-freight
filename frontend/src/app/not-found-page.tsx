import { Link } from "react-router";
import { PageHeader } from "@/shared/components/page-header";
import { paths } from "@/shared/constants/paths";

export function NotFoundPage() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="This page does not exist."
      />
      <Link to={paths.stageCoaches}>Go to stage coaches</Link>
    </>
  );
}
