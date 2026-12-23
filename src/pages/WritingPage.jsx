import SparseHeader from '../components/SparseHeader';
import FooterContact from '../components/FooterContact';
import WritingList from '../components/writing/WritingList';
import { allWriting } from '../data/writing';
import { usePageMeta } from '../hooks/usePageMeta';

const DESCRIPTION = 'Research notes and computational experiments by Aditya Meenakshisundaram.';

export default function WritingPage() {
  usePageMeta('Writing', DESCRIPTION);
  return (
    <div className="site">
      <SparseHeader />
      <main>
        <section id="writing" className="section--page">
          <div className="frame">
            <header className="section-head">
              <h1 className="section-title">Writing</h1>
              <p className="section-desc">
                My research notebook: computational materials science, materials informatics, battery modeling, scientific
                machine learning, and the experiments I run to test an idea.
              </p>
            </header>
            {allWriting.length > 0 ? <WritingList entries={allWriting} /> : <p className="wr-empty">Nothing published yet.</p>}
          </div>
        </section>
      </main>
      <FooterContact />
    </div>
  );
}
