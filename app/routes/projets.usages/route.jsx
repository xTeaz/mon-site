import { ProjectDetailPage } from '~/components/project-detail';
import { getProjectBySlug } from '~/data/projects';
import { baseMeta } from '~/utils/meta';

const project = getProjectBySlug('usages');

export const meta = () =>
  baseMeta({
    title: project.title,
    description: project.description,
  });

export default function ProjetsUsagesRoute() {
  return <ProjectDetailPage project={project} />;
}
