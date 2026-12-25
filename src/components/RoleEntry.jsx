import { Link } from 'react-router-dom';
import CompanyLogo from './experience/CompanyLogo';
import RoleWatch from './experience/RoleWatch';
import { splitPeriod } from './experience/period';

/** One home-page role, industry or research: title, organization and summary, with dates and logo on the right. */
export default function RoleEntry({ job }) {
  const to = `/experience#role-${job.slug}`;
  const title = job.position ?? job.role;
  return (
    <li className="role">
      <div>
        <h3 className="role__title">{job.blurb ? <Link to={to}>{title}</Link> : title}</h3>
        <p className="role__org">{job.group ?? job.org}</p>
        {job.blurb && <p className="role__blurb">{job.blurb}</p>}
        {job.kind === 'research' && (
          <div className="role__links">
            <Link to={to} className="section-link" aria-label={`Case study: ${job.role}`}>Case study <span aria-hidden="true">→</span></Link>
            <RoleWatch job={job} />
          </div>
        )}
      </div>
      <div className="role__side">
        <p className="role__dates">{splitPeriod(job.period).dates}</p>
        <CompanyLogo names={job.logos} size="sm" />
      </div>
    </li>
  );
}
