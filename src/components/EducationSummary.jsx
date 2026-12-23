import { education, awards } from '../data/content';
import HomeSection from './HomeSection';

/** Home-page education: degree and honors. Coursework and skills live on /education. */
export default function EducationSummary() {
  return (
    <HomeSection id="education" title="Education" link={{ label: 'Coursework and skills', to: '/education' }}>
      <div className="role">
        <div>
          <h3 className="role__title">{education.school}</h3>
          <p className="role__blurb">{education.degree}, {education.major} · GPA {education.gpa}</p>
          <p className="role__blurb">{awards.map((a) => a.name).join(' · ')}</p>
        </div>
        <div className="role__side"><p className="role__dates">{education.graduationDate}</p></div>
      </div>
    </HomeSection>
  );
}
