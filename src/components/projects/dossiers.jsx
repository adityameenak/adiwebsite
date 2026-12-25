// Content of each project sheet, keyed by project slug.
// facts: short labelled rows on the left. views: the evidence tabs on the right.

import { Eq, Table } from './dossierParts';

const LRB = '/images/projects/lrb';
const BARRIER = '/images/projects/barrier';
const CELL = '/images/projects/celltwin';

const image = (src, alt) => ({ src, alt });

export const DOSSIERS = {
  'lunar-regolith-battery': {
    role: 'Team MeronTech, Texas A&M. I built the simulation studio, audited the energy and mass accounting, co-wrote and typeset the paper, and wrote lab planning models.',
    overview: 'A solid-oxide iron–oxygen battery studied in simulation: an iron bed rusts at night to power the base, and solar power takes the oxygen back out by day.',
    facts: [
      ['Problem', 'A lunar oxygen plant must run through a 354-hour night. About 1.9 t of shipped Li-ion would be needed for 1 kW, and regolith offers little to make a battery from.'],
      ['Method', 'Hourly whole-bank model with Nernst voltage, ohmic loss and shrinking-core kinetics, plus finite-volume diffusion and heat conduction. Fitted to a published laboratory cell.'],
      ['Results', '1 kW net through the night, 72% electrical round trip, 1,450 kg equivalent system mass against 2,200 kg for Li-ion.'],
      ['Status', 'NASA ORBIT Challenge Phase 1 submission. Simulation only; not funded, selected or endorsed by NASA.'],
      ['Tools', 'Python, NumPy, SciPy, a browser-based studio.'],
    ],
    links: [['Phase 1 paper (PDF)', '/papers/lrb-orbit-phase1-overview.pdf']],
    views: [
      { label: 'Cell', video: { src: `${LRB}/studio-cell.mp4`, poster: `${LRB}/studio-cell.webp`, width: 1710, height: 1083, alt: 'The electrochemical cell view over one lunar cycle' }, caption: 'LRB Simulation Studio, one lunar cycle. Values come from the hourly model; moving dots only show direction and relative flux.' },
      { label: 'Particle', video: { src: `${LRB}/studio-particle.mp4`, poster: `${LRB}/studio-particle.webp`, width: 1710, height: 1083, alt: 'One iron particle oxidizing as an oxide shell grows around its core' }, caption: 'One iron particle as a shrinking core. Diffusion through the oxide shell sets the pace.' },
      { label: 'Assembly', image: image(`${LRB}/studio-assembly.webp`, 'Conceptual assembly of oxygen tank, iron bed, cell stack, regolith blanket and oxygen plant interface'), caption: 'Conceptual geometry. Only the labelled quantities are sized by the model.' },
      { label: 'Heat', image: image(`${LRB}/studio-thermal.webp`, 'Temperature through the iron bed, cell stack, enclosure and regolith blanket'), caption: '1D heat conduction from the hot core through the regolith blanket.' },
      {
        label: 'Mass',
        node: (
          <>
            <Table
              caption="Equivalent system mass per 1 kW bank, kg"
              head={['Item', 'Iron bank', 'Li-ion']}
              rows={[
                ['Battery pack and launch packaging', '–', '2,077'],
                ['Imported cell materials', '3', '–'],
                ['Imported hardware (allowance)', '200', '–'],
                ['Manufacturing line (1 t allowance)', '1,000', '–'],
                ['Charging solar array', '140', '119'],
                ['Power to make local parts and O₂ tank', '104', '–'],
                ['Total', '1,450', '2,200'],
              ]}
            />
            <p>This assumes the oxygen plant already exists. Building a 2 t plant for the battery would raise the iron system to 3,450 kg, above Li-ion.</p>
            <p>Still open: recoverable iron and recharge rate, grain size, blanket conductivity and service life.</p>
          </>
        ),
      },
      { label: 'Paper', image: image(`${LRB}/paper-figure-1.png`, 'System concept: the oxygen plant supplies iron, oxygen and process heat to the battery bank'), caption: 'Figure 1 of the Phase 1 paper. As disclosed there, the team used Claude and ChatGPT/Codex to assist with coding, literature searches, checks and drafting.' },
    ],
  },

  'switchable-thermal-barriers': {
    role: 'First author, with Ryan Loden and Alexandra Quick. Model, solver, tests and paper.',
    overview: 'A thermal-switching barrier between battery cells that conducts heat in normal operation and becomes insulating when a cell overheats.',
    facts: [
      ['Problem', 'A failing cell can trigger thermal runaway in adjacent cells. The barrier must conduct heat in normal operation and block it during a failure.'],
      ['Method', '1D and 2D finite-volume conduction with Arrhenius self-heating, operator splitting and adaptive time stepping; 18 verification tests.'],
      ['Results', 'The switch loses 1 cell of 5 and peaks at 38.0 °C in normal use. 361 designs mapped; 6 materials compared and 452 silicone recipes screened.'],
      ['Cold plate', 'With a cold plate under every cell, all materials run at 36.3–38.7 °C and the switch loses most of its advantage. Aerogel then needs the thinnest layer, 1.4 mm.'],
      ['Lab work', 'Porous TiO₂–CaCO₃ foams kept a conductivity of 0.19–0.37 W/m·K after 1 h at 900 °C. They act as static insulators and do not switch.'],
      ['Limits', 'The cell models are simplified and the cooling values assumed, so results are qualitative. The chosen formulation has not been made or tested.'],
      ['Tools', 'Python, finite-volume simulation.'],
    ],
    links: [['Paper (PDF)', '/papers/switchable-barrier-runaway.pdf'], ['Code and tests', 'https://github.com/adityameenak/switchable-barrier-runaway']],
    views: [
      { label: 'Heat map', image: image(`${BARRIER}/spacetime-heatmap.png`, 'Temperature through the stack over time for a static conductor and a switchable barrier'), caption: 'With a conductor a reaction front crosses the stack; with the switch the first barrier holds it in cell 1.' },
      { label: 'Cells', image: image(`${BARRIER}/cell-temperatures.png`, 'Temperature of each cell over time for every barrier design'), caption: 'Cell temperatures for each barrier design.' },
      { label: 'Design map', image: image(`${BARRIER}/design-map.png`, 'Design map of barrier thickness against hot-state conductivity'), caption: 'The containment boundary is a hot-state conductance of about 32 W m⁻² K⁻¹.' },
      { label: 'Trade-off', image: image(`${BARRIER}/tradeoff.png`, 'Normal-use peak temperature and cells lost for each barrier'), caption: 'Cooled only at its ends, the stack gets both the conductor’s temperature and the insulator’s containment only from the switch.' },
      {
        label: 'Model',
        node: (
          <>
            <Eq label="energy">ρc<sub>p</sub> ∂T/∂t = ∂/∂x ( k(T) ∂T/∂x ) + q<sub>rxn</sub> + q<sub>gen</sub></Eq>
            <Eq label="kinetics">dα/dt = k(T) (1 − α), k<sub>arr</sub> = A e<sup>−E<sub>a</sub>/RT</sup></Eq>
            <Eq label="switch">ln k = ln k<sub>off</sub> + ln(k<sub>on</sub>/k<sub>off</sub>) / (1 + e<sup>(T − T<sub>sw</sub>)/w</sup>)</Eq>
            <p>Pure Arrhenius kinetics did not converge with the mesh. A physically motivated rate ceiling fixed it, and the default mesh is within 2% of the finest.</p>
          </>
        ),
      },
    ],
  },

  'stem-research-finder': {
    role: 'Co-founder and lead developer.',
    overview: 'A live search engine for undergraduate research that began as Aggie Research Finder and now covers 9 universities.',
    facts: [
      ['Problem', 'Finding a lab means trawling department pages, then writing cold emails that show little knowledge of the professor’s work.'],
      ['Method', 'Crawlers build one faculty dataset; student interests steer matching, resume evidence adds within a cap, and the site drafts an editable email.'],
      ['Results', '9,088 faculty indexed, including Rice, UT Austin, MIT and Harvard. 7,000+ weekly users with no paid marketing.'],
      ['Tools', 'Python, Playwright, FastAPI, SQLAlchemy, React, Vite, Tailwind.'],
    ],
    links: [['Visit the site', 'https://stemresearchfinder.tech/']],
    views: [
      { label: 'Site', image: image('/images/projects/research-finder.jpg', 'STEM Research Finder homepage with a map of the states that have universities available'), caption: 'The live site. Each university has its own branding on a shared platform.' },
      {
        label: 'Pipeline',
        node: (
          <ol className="dos-steps">
            <li><strong>Collect.</strong> Playwright and BeautifulSoup crawlers read 50+ university web sources, or a school’s own API where one exists.</li>
            <li><strong>Standardise.</strong> Department names map to one taxonomy, joint appointments merge and coverage is audited.</li>
            <li><strong>Match.</strong> Stated interests steer the ranking; match cards quote the resume lines behind any boost.</li>
            <li><strong>Reach out.</strong> Drafts are grounded in the professor’s own research and papers.</li>
            <li><strong>Serve assistants.</strong> A read-only, rate-limited MCP endpoint reuses the same search and matching code.</li>
          </ol>
        ),
      },
    ],
  },

  celltwin: {
    overview: 'A Python library that turns lithium-ion cycling data into calibrated equivalent-circuit models and reports how far to trust them.',
    facts: [
      ['Problem', 'Cycler exports reach a model by ad hoc steps, and accuracy is often quoted on the data used for fitting.'],
      ['Method', 'Thevenin models fitted by bounded least squares with uncertainty warnings, checked on held-out cycles; an extended Kalman filter tracks charge.'],
      ['Results', 'Median voltage error 27.5 mV against 34.0 mV for the simplest model; state of charge within about 1% from 10 to 40 °C.'],
      ['Status', 'v0.3.0 alpha, one cell type validated. The digital-twin layer did not pass its rehearsal.'],
      ['Tools', 'Python, NumPy, SciPy, pandas; about 600 tests.'],
    ],
    links: [['Code on GitHub', 'https://github.com/adityameenak/CellTwin'], ['PyPI', 'https://pypi.org/project/celltwin/']],
    views: [
      { label: 'Prediction', image: image(`${CELL}/us06-prediction.png`, 'Measured and predicted voltage on a held-out US06 drive cycle'), caption: 'A held-out drive cycle. LG 18650HG2 data: Kollmeyer, Naguib and Skells, McMaster University, CC BY 4.0.' },
      { label: 'Comparison', image: image(`${CELL}/model-comparison.png`, 'Voltage error of the baseline and selected model on held-out cycles'), caption: 'Seven held-out cycles at 25 °C.' },
      { label: 'State of charge', image: image(`${CELL}/state-estimation.png`, 'State of charge estimated by the Kalman filter against the reference'), caption: 'Extended Kalman filter against Coulomb counting.' },
      {
        label: 'Model',
        node: (
          <>
            <Eq label="terminal voltage">V = OCV(SOC) − I R<sub>0</sub> − V<sub>p</sub></Eq>
            <Eq label="RC branch">dV<sub>p</sub>/dt = −V<sub>p</sub> / (R<sub>1</sub>C<sub>1</sub>) + I / C<sub>1</sub></Eq>
            <p>Optional hysteresis, charge-transfer, concentration and temperature terms. State equations are integrated exactly between samples, so irregular data needs no resampling.</p>
          </>
        ),
      },
    ],
  },

  'refraction-ai': {
    role: 'Co-founder.',
    overview: 'An applicant tracker for small teams hiring interns and juniors.',
    facts: [
      ['Problem', 'Match scores rank candidates without showing what in the resume supports them.'],
      ['Method', 'For each requirement it quotes the resume lines that prove it. When something is missing it asks the candidate instead of guessing.'],
      ['Status', 'Pilot, currently choosing teams.'],
      ['Tools', 'A rules-based engine with no AI model at runtime.'],
    ],
    links: [['refractionai.tech', 'https://refractionai.tech/']],
    views: [
      { label: 'Site', image: image('/images/projects/refraction.webp', 'Refraction AI website: Hire on evidence, not match scores'), caption: 'refractionai.tech' },
    ],
  },

  'nfl-pass-rush': {
    role: 'Solo entry, NFL Big Data Bowl 2027, University Track.',
    overview: '“Draft Capital Buys Snaps. Movement Buys Pressure.” What Combine movement says about NFL prospects.',
    facts: [
      ['Problem', 'NFL playing time follows draft slot far more than per-snap skill, so a draft tool should be judged on skill per snap.'],
      ['Method', '8,347 turns from 508 players, each trait shrunk toward its position average by reliability and tested with bootstrap intervals.'],
      ['Results', 'For defensive linemen, re-acceleration out of turns predicts pressure rate beyond draft slot, role and weight (partial ρ 0.35). Other positions show weaker leads.'],
      ['Output', 'A movement card for all 510 prospects with percentiles, confidence bands and evidence tiers.'],
      ['Tools', 'Python, DuckDB, pandas, matplotlib, Jupyter.'],
    ],
    links: [['Kaggle notebook', 'https://www.kaggle.com/code/adityameenakshi/draft-capital-buys-snaps-movement-buys-pressure']],
    views: [
      { label: 'Entry', image: image('/images/projects/nfl-pass-rush-cover.jpg', 'Cover of the entry: Projecting pass-rush pressure'), caption: 'Cover of the Kaggle entry.' },
    ],
  },

  sustainapath: {
    role: 'Creator and developer.',
    overview: 'An AI-assisted analysis tool for chemical and industrial processes, described in plain language.',
    facts: [
      ['Problem', 'Spotting inefficiencies means weighing sustainability, cost and time together.'],
      ['Method', 'It asks clarifying questions, scores the process for a chosen goal, draws a process flow diagram and recommends improvements.'],
      ['Status', 'Live.'],
      ['Tools', 'React, LLM-assisted analysis, Vercel.'],
    ],
    links: [['Live app', 'https://sustainapath.vercel.app/']],
    views: [
      { label: 'App', image: image('/images/projects/sustainapath.jpg', 'SustainaPath home screen with a process description form'), caption: 'The process description form.' },
    ],
  },

  solariq: {
    overview: 'A solar analytics app for judging a system before investing in it.',
    facts: [
      ['Problem', 'It is hard to know what solar will do for you before you buy it.'],
      ['Method', 'Performance estimates, a system sizing tool and environmental impact figures.'],
      ['Status', 'Live.'],
      ['Tools', 'Python, Streamlit.'],
    ],
    links: [['Live app', 'https://iqsolar.streamlit.app/']],
    views: [
      { label: 'App', image: image('/images/projects/solariq.jpg', 'SolarIQ app with solar panel inputs and performance tabs'), caption: 'Panel inputs and performance views.' },
    ],
  },
};
