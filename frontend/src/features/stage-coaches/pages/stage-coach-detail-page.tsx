import { Link, useParams } from "react-router";
import { paths } from "@/shared/constants/paths";
import { StageCoachDetails } from "../components/detail/stage-coach-details";

export function StageCoachDetailPage() {
  const { id = "" } = useParams();

  return (
    <>
      <Link to={paths.stageCoaches}>Back to stage coaches</Link>
      <StageCoachDetails id={id} />
    </>
  );
}
