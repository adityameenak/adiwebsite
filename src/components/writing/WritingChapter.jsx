import HomeSection from '../HomeSection';
import { publishedWriting } from '../../data/writing';
import WritingList from './WritingList';

/** Home-page section with the three most recent published pieces. */
export default function WritingChapter() {
  if (!publishedWriting.length) return null;
  return (
    <HomeSection id="writing" title="Writing" link={{ label: 'All writing', to: '/writing' }}>
      <WritingList entries={publishedWriting.slice(0, 3)} titleAs="h3" />
    </HomeSection>
  );
}
