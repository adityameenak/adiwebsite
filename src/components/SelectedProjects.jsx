import HomeSection from './HomeSection';
import { ProjectIndex } from './ProjectsChapter';

export default function SelectedProjects() {
  return (
    <HomeSection id="projects" title="Selected projects" link={{ label: 'All projects', to: '/projects' }}>
      <ProjectIndex selected titleAs="h3" />
    </HomeSection>
  );
}
