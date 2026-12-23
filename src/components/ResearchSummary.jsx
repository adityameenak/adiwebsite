import { Link } from 'react-router-dom';
import { experience } from '../data/content';
import HomeSection from './HomeSection';
import CompanyLogo from './experience/CompanyLogo';
import RoleWatch from './experience/RoleWatch';
import { splitPeriod } from './experience/period';

const research = experience.filter((job) => job.kind === 'research');

/** Home-page research: two positions side by side. The full stories live on /experience. */
export default function ResearchSummary() {
  return (
    <HomeSection id="research" title="Research">
      <ul className="research">
        {research.map((job) => {
          const to = `/experience#role-${job.slug}`;
          return (
            <li key={job.id} className="research__item">
              <div className="research__top">
                <p className="role__dates">{splitPeriod(job.period).dates}</p>
                <CompanyLogo names={job.logos} size="sm" />
              </div>
              <h3 className="role__title"><Link to={to}>{job.position}</Link></h3>
              <p className="role__org">{job.group}</p>
              <p className="role__blurb">{job.blurb}</p>
              <div className="research__links">
                <Link to={to} className="section-link" aria-label={`Case study: ${job.role}`}>Case study <span aria-hidden="true">→</span></Link>
                <RoleWatch job={job} />
              </div>
            </li>
          );
        })}
      </ul>
    </HomeSection>
  );
}
