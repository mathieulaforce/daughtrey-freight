import { generatePath, Link } from "react-router";
import { paths } from "@/shared/constants/paths";

type StageCoachLinkProps = {
  stageCoach: { id: string; name: string };
};

export function StageCoachLink({ stageCoach }: StageCoachLinkProps) {
  return (
    <Link to={generatePath(paths.stageCoachDetail, { id: stageCoach.id })}>
      {stageCoach.name}
    </Link>
  );
}
