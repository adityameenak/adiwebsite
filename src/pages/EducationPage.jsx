import SparseHeader from '../components/SparseHeader';
import EducationChapter from '../components/EducationChapter';
import FooterContact from '../components/FooterContact';

export default function EducationPage() {
  return (
    <div className="site">
      <SparseHeader />
      <main>
        <EducationChapter />
      </main>
      <FooterContact />
    </div>
  );
}
