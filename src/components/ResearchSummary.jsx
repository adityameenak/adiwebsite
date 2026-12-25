import { experience } from '../data/content';
import HomeSection from './HomeSection';
import RoleEntry from './RoleEntry';

const research = experience.filter((job) => job.kind === 'research');

/** Home-page research, in the same rows as Experience. The full stories live on /experience. */
export default function ResearchSummary() {
  return (
    <HomeSection id="research" title="Research">
      <ul className="roles">{research.map((job) => <RoleEntry key={job.id} job={job} />)}</ul>
    </HomeSection>
  );
}
