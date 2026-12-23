import { education } from '../data/content';
import HomeSection from './HomeSection';

/** Home-page education: school and degree only. GPA, honors, coursework and skills live on /education. */
export default function EducationSummary() {
  return (
    <HomeSection id="education" title="Education" link={{ label: 'Honors and coursework', to: '/education' }}>
      <h3 className="role__title">{education.school}</h3>
      <p className="role__blurb">{education.short}</p>
    </HomeSection>
  );
}
