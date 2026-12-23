import { Suspense, lazy, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { projects } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { OutLink } from './projects/links';
import { projectAnchor } from './projects/anchor';
import Illustration from './projects/illustrations';

// The project sheet and its figures load only when a project is opened.
const ProjectDossier = lazy(() => import('./projects/ProjectDossier'));

const ORDER = [
  'lunar-regolith-battery',
  'switchable-thermal-barriers',
  'stem-research-finder',
  'celltwin',
  'refraction-ai',
  'nfl-pass-rush',
  'sustainapath',
  'solariq',
];
const INDEX = ORDER.map((slug) => projects.find((p) => p.slug === slug));

// Essential external links only, with short labels.
const LINKS = {
  'lunar-regolith-battery': [['Paper', '/papers/lrb-orbit-phase1-overview.pdf']],
  'switchable-thermal-barriers': [['Paper', '/papers/switchable-barrier-runaway.pdf'], ['Code', 'https://github.com/adityameenak/switchable-barrier-runaway']],
  'stem-research-finder': [['Site', 'https://stemresearchfinder.tech/']],
  celltwin: [['Code', 'https://github.com/adityameenak/CellTwin'], ['PyPI', 'https://pypi.org/project/celltwin/']],
  'refraction-ai': [['Site', 'https://refractionai.tech/']],
  'nfl-pass-rush': [['Kaggle', 'https://www.kaggle.com/code/adityameenakshi/draft-capital-buys-snaps-movement-buys-pressure']],
  sustainapath: [['Live app', 'https://sustainapath.vercel.app/']],
  solariq: [['Live app', 'https://iqsolar.streamlit.app/']],
};

const OpenMark = () => (
  <svg className="pix__mark" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
  </svg>
);

const SELECTED = ['switchable-thermal-barriers', 'celltwin', 'lunar-regolith-battery', 'stem-research-finder'];

/** The project index. `selected` limits it to the home-page picks; the sheet still steps through all of them. */
export function ProjectIndex({ selected = false, titleAs: Title = 'h2' }) {
  const items = selected ? SELECTED.map((slug) => INDEX.find((p) => p.slug === slug)) : INDEX;

  // The open project lives in the address, so Back closes it and it can be shared.
  const [params] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const open = ORDER.includes(params.get('project')) ? params.get('project') : null;
  // When the sheet closes, hand focus back to the entry it was showing.
  const last = useRef(null);
  useEffect(() => {
    if (!open && last.current) document.querySelector(`[data-project="${last.current}"]`)?.focus({ preventScroll: true });
    last.current = open;
  }, [open]);

  const close = () => {
    if (state?.dossier) navigate(-1);
    else navigate({ search: '' }, { replace: true });
  };
  const step = (by) => {
    const next = ORDER[(ORDER.indexOf(open) + by + ORDER.length) % ORDER.length];
    navigate({ search: `?project=${next}` }, { replace: true, state });
  };

  return (
    <>
      <ul className="pix">
      {items.map((project) => (
        <li key={project.slug} id={projectAnchor(project.title)} className="pix__item">
          <Illustration slug={project.slug} />
          <Title className="pix__title">
            <Link to={{ search: `?project=${project.slug}` }} state={{ dossier: true }} className="pix__open" data-project={project.slug} aria-haspopup="dialog">
              {project.title}
            </Link>
            <OpenMark />
          </Title>
          <p className="pix__summary">{project.summary}</p>
          <div className="pix__foot">
            {!selected && <span className="pix__field">{project.field}</span>}
            <span className="pix__links">
              {LINKS[project.slug].map(([label, href]) => (
                <OutLink key={href} href={href} className="pix__link">{label}<span className="sr-only">: {project.title}</span></OutLink>
              ))}
            </span>
          </div>
        </li>
      ))}
      </ul>

      {open && (
        <Suspense fallback={null}>
          <ProjectDossier project={projects.find((p) => p.slug === open)} onClose={close} onStep={step} />
        </Suspense>
      )}
    </>
  );
}

export default function ProjectsChapter() {
  const ref = useReveal({ threshold: 0 });
  return (
    <section ref={ref} id="projects" className="section--page">
      <div className="frame">
        <header className="section-head" data-reveal>
          <h1 className="section-title">Projects</h1>
          <p className="section-desc">Engineering research and scientific software. Select a project to open it.</p>
        </header>
        <div data-reveal style={{ '--i': 1 }}><ProjectIndex /></div>
      </div>
    </section>
  );
}
