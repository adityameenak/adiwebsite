import { useEffect, useState } from 'react';

const Links = ({ items, current }) => (
  <ol>
    {items.map(({ id, text }) => (
      <li key={id}><a href={`#${id}`} aria-current={id === current ? 'true' : undefined}>{text}</a></li>
    ))}
  </ol>
);

/** The heading the reader has most recently passed. */
function useCurrentHeading(items) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const update = () => {
      const passed = headings.filter((h) => h.getBoundingClientRect().top < 140);
      setCurrent(passed.length ? passed[passed.length - 1].id : null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [items]);
  return current;
}

/** Table of contents: a sticky rail beside the text, or a disclosure above it on small screens. */
export default function Contents({ items }) {
  const current = useCurrentHeading(items);
  return (
    <>
      <nav className="toc" aria-label="Contents">
        <p className="toc__title">Contents</p>
        <Links items={items} current={current} />
      </nav>
      <details className="toc-inline">
        <summary>Contents</summary>
        <nav aria-label="Contents"><Links items={items} current={current} /></nav>
      </details>
    </>
  );
}
