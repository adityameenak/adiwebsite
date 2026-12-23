import { Link } from 'react-router-dom';
import { formatDate } from '../../data/writing';
import { OutLink } from '../projects/links';
import Contents from './Contents';
import mdxComponents from './mdxComponents';
import { ReferencesContext } from './ReferencesContext';
import 'katex/dist/katex.min.css';
import './article.css';

const TOC_MIN_SECTIONS = 4;

function Reference({ id, text, url }) {
  return (
    <li id={`ref-${id}`}>
      {text} {url && <a href={url} target="_blank" rel="noopener noreferrer">{url.replace(/^https?:\/\/(www\.)?/, '')}</a>}
    </li>
  );
}

/** Header, contents rail, body and references for one article. */
export default function ArticleLayout({ meta, Content, toc }) {
  const { title, date, description, category, draft, repository, dataset, report, references = [] } = meta;
  const showToc = meta.toc ?? toc.length >= TOC_MIN_SECTIONS;
  const sections = references.length ? [...toc, { id: 'references', text: 'References' }] : toc;
  const links = [['Code', repository], ['Data', dataset], ['Report', report]].filter(([, href]) => href);

  return (
    <article className={`frame article${showToc ? ' has-toc' : ''}`}>
      <header className="article__header">
        <Link to="/writing" className="article__back"><span aria-hidden="true">←</span> Writing</Link>
        <h1 className="article__title">{title}</h1>
        <p className="article__desc">{description}</p>
        <div className="article__meta">
          <time dateTime={date}>{formatDate(date)}</time>
          {category && <span>{category}</span>}
          {draft && <span className="wr-draft">Draft, local only</span>}
          {links.map(([label, href]) => <OutLink key={label} href={href} className="article__link">{label}</OutLink>)}
        </div>
      </header>

      {showToc && <Contents items={sections} />}

      <div className="article__body">
        <ReferencesContext.Provider value={references}>
          <Content components={mdxComponents} />
        </ReferencesContext.Provider>
        {references.length > 0 && (
          <section>
            <h2 id="references">References</h2>
            <ol className="refs">{references.map((r) => <Reference key={r.id} {...r} />)}</ol>
          </section>
        )}
        <p className="article__end"><Link to="/writing"><span aria-hidden="true">←</span> All writing</Link></p>
      </div>
    </article>
  );
}
