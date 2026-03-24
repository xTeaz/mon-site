import { ProjectDetailPage } from '~/components/project-detail';
import { getProjectBySlug } from '~/data/projects';
import { baseMeta } from '~/utils/meta';

const project = getProjectBySlug('matieres');

export const meta = () =>
  baseMeta({
    title: project.title,
    description: project.description,
  });

export default function ProjetsMatieresRoute() {
  return <ProjectDetailPage project={project} />;
}
