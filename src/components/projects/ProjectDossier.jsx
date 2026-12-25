import { useEffect, useRef, useState } from 'react';
import { DOSSIERS } from './dossiers';
import { OutLink } from './links';
import WalkthroughButton from './Walkthrough';
import Clip from './Clip';
import './dossier.css';

const Icon = ({ d }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** One piece of evidence: a figure, a recording or a short table or note. */
function Evidence({ view }) {
  const { image, video, node, caption } = view;
  return (
    <figure className="dos__figure">
      {image && (
        <a className="dos__mat" href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${image.alt}`}>
          <img src={image.src} alt={image.alt} />
        </a>
      )}
      {video && (
        <div className="dos__mat">
          <Clip {...video} />
        </div>
      )}
      {node && <div className="dos__note">{node}</div>}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Tabs({ views }) {
  const [active, setActive] = useState(0);
  const onKeyDown = (e) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (active + by + views.length) % views.length;
    setActive(next);
    e.currentTarget.children[next].focus();
  };

  return (
    <>
      {views.length > 1 && (
        <div className="dos__tabs" role="tablist" aria-label="Project evidence" onKeyDown={onKeyDown}>
          {views.map((v, i) => (
            <button key={v.label} type="button" role="tab" id={`dos-tab-${i}`} aria-controls="dos-panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
              {v.label}
            </button>
          ))}
        </div>
      )}
      <div className="dos__panel" id="dos-panel" role={views.length > 1 ? 'tabpanel' : undefined} aria-labelledby={views.length > 1 ? `dos-tab-${active}` : undefined}>
        <Evidence key={views[active].label} view={views[active]} />
      </div>
    </>
  );
}

export default function ProjectDossier({ project, onClose, onStep }) {
  const ref = useRef(null);
  const dossier = DOSSIERS[project.slug];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    // A class, not an inline style, so it cannot clobber the assistant's own lock.
    root.classList.add('has-dossier');
    window.__lenis?.stop();
    return () => {
      root.classList.remove('has-dossier');
      window.__lenis?.start();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="dos"
      aria-labelledby="dos-title"
      data-lenis-prevent
      // A walkthrough opened from here is a dialog too; only react to our own events.
      onCancel={(e) => { if (e.target !== ref.current) return; e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="dos__inner">
        <header className="dos__bar">
          <span className="dos__field">{project.field}</span>
          <div className="dos__nav">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous project"><Icon d="M15 5l-7 7 7 7" /></button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next project"><Icon d="M9 5l7 7-7 7" /></button>
            <button type="button" onClick={onClose} aria-label="Close project"><Icon d="M6 6l12 12M18 6L6 18" /></button>
          </div>
        </header>

        <div className="dos__body" key={project.slug}>
          <div className="dos__text">
            <h2 id="dos-title" className="dos__title">{project.title}</h2>
            {dossier.role && <p className="dos__role">{dossier.role}</p>}
            <p className="dos__overview">{dossier.overview}</p>

            <dl className="dos__facts">
              {dossier.facts.map(([term, value]) => (
                <div key={term}>
                  <dt className={term === 'Results' ? 'is-result' : undefined}>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="dos__links">
              {project.walkthrough && <WalkthroughButton id={project.walkthrough} title={project.title} className="btn btn--solid btn--sm" />}
              {dossier.links.map(([label, href]) => <OutLink key={href} href={href}>{label}</OutLink>)}
            </div>
          </div>

          <div className="dos__evidence">
            <Tabs views={dossier.views} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
