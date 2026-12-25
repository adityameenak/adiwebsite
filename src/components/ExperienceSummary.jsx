import { experience } from '../data/content';
import HomeSection from './HomeSection';
import RoleEntry from './RoleEntry';

const industry = experience.filter((job) => job.kind !== 'research');

/** Home-page experience: one row per industry role. The case studies live on /experience. */
export default function ExperienceSummary() {
  return (
    <HomeSection id="experience" title="Experience" link={{ label: 'Case studies', to: '/experience' }}>
      <ul className="roles">{industry.map((job) => <RoleEntry key={job.id} job={job} />)}</ul>
    </HomeSection>
  );
}
