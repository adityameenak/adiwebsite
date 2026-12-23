import { Link } from 'react-router-dom';
import { experience } from '../data/content';
import HomeSection from './HomeSection';
import CompanyLogo from './experience/CompanyLogo';
import { splitPeriod } from './experience/period';

const industry = experience.filter((job) => job.kind !== 'research');

/** Home-page experience: one row per industry role. The case studies live on /experience. */
export default function ExperienceSummary() {
  return (
    <HomeSection id="experience" title="Experience" link={{ label: 'Case studies', to: '/experience' }}>
      <ul className="roles">
        {industry.map((job) => {
          const { dates } = splitPeriod(job.period);
          return (
            <li key={job.id} className="role">
              <div>
                <h3 className="role__title">
                  {job.blurb ? <Link to={`/experience#role-${job.slug}`}>{job.role}</Link> : job.role}
                </h3>
                <p className="role__org">{job.org}</p>
                {job.blurb && <p className="role__blurb">{job.blurb}</p>}
              </div>
              <div className="role__side">
                <p className="role__dates">{dates}</p>
                <CompanyLogo names={job.logos} size="sm" />
              </div>
            </li>
          );
        })}
      </ul>
    </HomeSection>
  );
}
