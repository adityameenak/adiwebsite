import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SparseHeader from '../components/SparseHeader';
import FooterContact from '../components/FooterContact';
import ArticleLayout from '../components/writing/ArticleLayout';
import { findArticle } from '../data/writing';
import { usePageMeta } from '../hooks/usePageMeta';

function Notice({ title, children }) {
  return (
    <div className="frame section--page article-notice">
      <h1 className="section-title">{title}</h1>
      <p>{children} <Link to="/writing" className="ulink">Back to Writing</Link></p>
    </div>
  );
}

function Article({ entry }) {
  const [article, setArticle] = useState(null);
  const [failed, setFailed] = useState(false);
  usePageMeta(entry.title, entry.description);

  useEffect(() => {
    let live = true;
    entry.load().then(
      (module) => { if (live) setArticle(module); },
      () => { if (live) setFailed(true); },
    );
    return () => { live = false; };
  }, [entry]);

  if (failed) return <Notice title="This article didn’t load">Check your connection and reload the page.</Notice>;
  if (!article) return <div className="article-loading" role="status"><span className="sr-only">Loading article</span></div>;
  return <ArticleLayout meta={article.frontmatter} Content={article.default} toc={article.toc} />;
}

export default function ArticlePage() {
  const { slug } = useParams();
  const entry = findArticle(slug);
  return (
    <div className="site">
      <SparseHeader />
      <main>
        {entry ? <Article key={slug} entry={entry} /> : <Notice title="Article not found">There’s no article at this address.</Notice>}
      </main>
      <FooterContact />
    </div>
  );
}
