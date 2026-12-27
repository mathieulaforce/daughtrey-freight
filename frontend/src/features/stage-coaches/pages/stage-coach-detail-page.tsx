import { Link, useParams } from "react-router";
import { StageCoachDetails } from "../components/detail/stage-coach-details";

export function StageCoachDetailPage() {
  const { id = "" } = useParams();

  return (
    <>
      <Link to=".." relative="path">
        Back to stage coaches
      </Link>
      <StageCoachDetails id={id} />
    </>
  );
}
