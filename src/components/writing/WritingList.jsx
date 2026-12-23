import { Link } from 'react-router-dom';
import { formatDate } from '../../data/writing';
import { OutArrow } from '../projects/links';

/** Dated list of articles, shared by /writing and the home page. */
export default function WritingList({ entries, titleAs: Title = 'h2' }) {
  return (
    <ol className="wr-list">
      {entries.map((entry) => (
        <li key={entry.slug} className="wr-item">
          <p className="wr-item__meta">
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            {entry.category && <span>{entry.category}</span>}
            {entry.draft && <span className="wr-draft">Draft, local only</span>}
          </p>
          <div>
            <Title className="wr-item__title">
              {entry.link ? (
                <a href={entry.link} target="_blank" rel="noopener noreferrer">
                  {entry.title} <span className="wr-item__file">PDF <OutArrow /></span>
                </a>
              ) : <Link to={`/writing/${entry.slug}`}>{entry.title}</Link>}
            </Title>
            <p className="wr-item__desc">{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
