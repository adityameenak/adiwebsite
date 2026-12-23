import { Fragment, useContext } from 'react';
import { ReferencesContext } from './ReferencesContext';

/** In-text citation: <Cite id="wang2024" /> or, for several, <Cite id="feng2018 wang2024" />. */
export default function Cite({ id }) {
  const references = useContext(ReferencesContext);
  // The word joiner (U+2060) keeps the citation on the same line as the text it follows.
  return (
    <span className="cite">
      {'\u2060['}{id.split(/\s+/).map((key, i) => {
        const n = references.findIndex((r) => r.id === key) + 1;
        return (
          <Fragment key={key}>
            {i > 0 && ', '}
            <a href={`#ref-${key}`} aria-label={`Reference ${n}`}>{n}</a>
          </Fragment>
        );
      })}]
    </span>
  );
}
