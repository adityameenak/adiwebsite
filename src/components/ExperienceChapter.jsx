import { Suspense, lazy, useState } from 'react';
import { experience } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import CompanyLogo from './experience/CompanyLogo';
import { splitPeriod } from './experience/period';
// Keep the diagrams and walkthroughs out of the home-page bundle.
const Diagram = lazy(() => import('./experience/diagrams'));
const ExperienceWalkthrough = lazy(() => import('./walkthrough/ExperienceWalkthrough'));
const SamsungWalkthrough = lazy(() => import('./walkthrough/SamsungWalkthrough'));

/**
 * Experience as short case studies rather than resume bullets: Problem →
 * Approach → Result, each with a schematic diagram and a "What is …?"
 * explainer. Research roles (kind: "research") are one project, so they tell a
 * single story instead: the project → how it was approached → what was
 * discovered. The home page shows ExperienceSummary.
 */
export default function ExperienceChapter() {
  const ref = useReveal({ threshold: 0.04 });

  return (
    <section ref={ref} id="experience" className="section--page">
      <div className="frame">
        <header className="section-head" data-reveal>
          <h1 className="section-title">Experience</h1>
          <p className="section-desc">Case studies from the fab and the lab: the problem, the approach and the result.</p>
        </header>
        <div className="xp-roles">
          {experience.map((job, i) => (
            <article key={job.id} id={`role-${job.slug}`} data-reveal style={{ '--i': Math.min(i, 2) + 1 }} className="xp-role">
              <RoleHeader job={job} />
              {job.kind === 'research' && job.story ? <ResearchStory story={job.story} poster={job.researchPoster} /> : job.cases ? <CaseGrid cases={job.cases} /> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleHeader({ job }) {
  const [open, setOpen] = useState(false);
  const { place, dates } = splitPeriod(job.period);
  return (
    <header className="xp-head">
      <div className="xp-head__body">
        <h2 className="xp-head__role">{job.role}</h2>
        <p className="xp-head__meta">
          <span>{job.company}</span>
          <span className="xp-head__dates">{[dates, place].filter(Boolean).join(' · ')}</span>
        </p>
        {job.summary && <p className="xp-head__story">{job.summary}</p>}
        {job.walkthrough && (
          <button type="button" className="watch" aria-haspopup="dialog" aria-label={`Watch how it works: ${job.role}`} onClick={() => setOpen(true)}>
            {PLAY_ICON} Watch how it works
          </button>
        )}
      </div>
      <CompanyLogo names={job.logos} size="sm" className="xp-head__logo" />
      {open && (
        <Suspense fallback={null}>
          <ExperienceWalkthrough walkthrough={job.walkthrough} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}

const PLAY_ICON = (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z" /></svg>
);

/** A case's "how it works" control and the player it opens. */
function CaseWatch({ c, className, children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" aria-label={`Watch how it works: ${c.title}`} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && (
        <Suspense fallback={null}>
          <SamsungWalkthrough id={c.walkthrough} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}

function CaseGrid({ cases }) {
  return (
    <div className="xp-grid">
      {cases.map((c) => (
        <article key={c.title} className="case">
          <CaseDetail c={c} />
        </article>
      ))}
    </div>
  );
}

function CaseFigure({ diagram, caption, label }) {
  return (
    <figure className="case__figure">
      <Suspense fallback={<div className="dg-placeholder" />}>
        <Diagram id={diagram} label={`Diagram: ${label}. ${caption || ''}`} />
      </Suspense>
      {caption && <figcaption className="case__caption">{caption}</figcaption>}
    </figure>
  );
}

function Explainer({ explainer }) {
  if (!explainer) return null;
  return (
    <details className="case__explainer">
      <summary>{explainer.title}</summary>
      <p>{explainer.text}</p>
    </details>
  );
}

function Links({ links }) {
  if (!links?.length) return null;
  return (
    <div className="case__foot">
      {links.map((l) => (
        <a key={l.href} href={l.href} className="case__link" target="_blank" rel="noopener noreferrer">
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

/** The project → How I approached it → What I discovered. */
function ResearchStory({ story, poster }) {
  const { project, approach, findings } = story;
  return (
    <div className="rs">
      <section className="rs-block">
        <h3 className="rs-label">The project</h3>
        <div className="rs-split">
          <div>
            <p className="rs-text">{project.text}</p>
            <Explainer explainer={project.explainer} />
          </div>
          <CaseFigure diagram={project.diagram} caption={project.caption} label="The project" />
        </div>
      </section>

      <section className="rs-block">
        <h3 className="rs-label">How I approached it</h3>
        <ol className="rs-steps">
          {approach.map((step) => (
            <li key={step.title} className={`rs-step${step.diagram ? ' has-figure' : ''}`}>
              <div className="rs-step__body">
                <h4 className="rs-step__title">{step.title}</h4>
                <p className="rs-text">{step.text}</p>
                <Links links={step.links} />
              </div>
              {step.diagram && <CaseFigure diagram={step.diagram} caption={step.caption} label={step.title} />}
            </li>
          ))}
        </ol>
      </section>

      <section className="rs-block">
        <h3 className="rs-label">What I discovered</h3>
        <ul className="rs-findings">
          {findings.map((f) => <li key={f.slice(0, 32)}>{f}</li>)}
        </ul>
      </section>

      {poster && (
        <section className="rs-block rs-block--poster">
          <div className="rs-poster__head">
            <h3 className="rs-label">Research poster</h3>
            <a href={poster.pdf} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
          </div>
          <a className="rs-poster" href={poster.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open poster PDF: ${poster.title}`}>
            <img src={poster.src} alt={poster.alt} width="2000" height="1500" loading="lazy" decoding="async" />
          </a>
        </section>
      )}
    </div>
  );
}

/** Diagram + plain-English caption + explainer + Problem → Approach → Result. */
function CaseDetail({ c }) {
  return (
    <div className="case-detail">
      <CaseFigure diagram={c.diagram} caption={c.caption} label={c.title} />

      <div className="case__body">
        <span className="case__tag">{c.tag}</span>
        <h3 className="case__title">{c.title}</h3>
        <dl className="case__steps">
          {c.problem && (<><dt>Problem</dt><dd>{c.problem}</dd></>)}
          <dt>Approach</dt><dd>{c.approach}</dd>
          <dt className="is-result">Result</dt><dd className="case__result">{c.result}</dd>
        </dl>

        <Explainer explainer={c.explainer} />

        {c.walkthrough && <CaseWatch c={c} className="watch">{PLAY_ICON} Watch how it works</CaseWatch>}

        {(c.tools?.length || c.links?.length) && (
          <div className="case__foot">
            {c.tools && <span>{c.tools.join(' · ')}</span>}
            {c.links?.map((l) => (
              <a key={l.href} href={l.href} className="case__link" target="_blank" rel="noopener noreferrer">
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
