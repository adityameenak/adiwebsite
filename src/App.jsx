import SparseHeader from './components/SparseHeader';
import HeroChapter from './components/HeroChapter';
import ExperienceSummary from './components/ExperienceSummary';
import SelectedProjects from './components/SelectedProjects';
import WritingChapter from './components/writing/WritingChapter';
import EducationSummary from './components/EducationSummary';
import PhotographyChapter from './components/PhotographyChapter';
import FooterContact from './components/FooterContact';
import IntroOverlay from './components/IntroOverlay';

export default function App() {
  return (
    <div className="site">
      <IntroOverlay />
      <SparseHeader />
      <main>
        <HeroChapter />
        <ExperienceSummary />
        <SelectedProjects />
        <WritingChapter />
        <EducationSummary />
        <PhotographyChapter />
      </main>
      <FooterContact />
    </div>
  );
}
