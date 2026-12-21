export const personalInfo = {
  name: "Adi",
  title: "Honors Chemical Engineering student at Texas A&M working on battery safety and advanced materials.",
  tagline: "College Station, TX • Class of 2028",
  email: "adityameenakshisundaram@gmail.com",
  linkedin: "https://www.linkedin.com/in/adityameenakshi/",
  github: "https://github.com/adityameenak",
  location: "College Station, TX"
};

export const about = {
  headline: "Better materials, and the tools to study them.",
  paragraphs: [
    "I'm a Chemical Engineering honors student at Texas A&M, fascinated by how materials are made, why they behave the way they do, and how far we can push them. My work moves between the lab and the computer, spanning materials research, semiconductor manufacturing, battery safety, and scientific computing.",
    "Here you'll find tools I've built for research discovery, chemical process optimization, and energy analytics, along with my research and writing on semiconductors and energy.",
  ],
  currently: [
    "Cell Qualification and Characterization at Tesla, starting January 2027",
    "Computational materials science and battery modeling",
    "Independent research, software, and writing",
  ],
};

export const experience = [
  {
    id: 4,
    status: "incoming",
    role: "Cell Qualification and Characterization Intern",
    company: "Tesla",
    org: "Tesla",
    period: "Sparks, NV • Incoming Jan 2027",
    icon: "cell",
    logos: ["tesla"],
  },
  {
    id: 1,
    role: "Photolithography & Metrology Intern",
    company: "Samsung Semiconductor",
    period: "Austin, TX • May 2026 – Aug 2026",
    description: [
      "Recovered 300–400 wafers/day of throughput using I-MR statistical process control to isolate a downstream track bottleneck caused by a degraded buffer-unit transfer mechanism",
      "Built a Python-based overlay-correction tool that transformed 500+ wafer- and shot-level metrology measurements per lot into scanner alignment corrections, saving 250 engineering hours annually",
      "Developed and deployed a PyTorch CNN on FFT-derived heatmaps to classify spin-coater defects with 84% accuracy, automating review of 1,000+ previously manual process images per day",
      "Automated lot-level overlay metrology skip-factor resets with Python and SQL, restoring process-specific defaults while saving 50 engineering hours per week"
    ],
    tags: ["Photolithography", "Metrology", "Process Control"],
    icon: "wafer",
    logos: ["samsung"],
    summary: "A summer on the Photo Innovation and Metrology team in a high-volume chip fab, turning fab data into tools engineers actually use: code, statistics and machine learning applied to alignment, defects and throughput.",
    org: "Samsung Semiconductor",
    place: "Austin, TX",
    blurb: "Turned fab data into tools engineers actually use: statistics, code and machine learning for alignment, defects and throughput.",
    stats: [["300–400", "wafers/day recovered"], ["250", "engineering hours saved a year"], ["84%", "defect classifier accuracy"]],
    cases: [
      {
        tag: "Process control",
        title: "Track throughput bottleneck",
        walkthrough: "track",
        problem: "A lithography track was moving fewer wafers than it should.",
        approach: "Used I-MR control charts on equipment performance to trace the slowdown downstream, to a degraded buffer-unit transfer mechanism.",
        result: "300–400 wafers/day recovered",
        diagram: "track",
        caption: "Wafers move through the track from left to right and pile up in front of the slow buffer arm. The chart below shows the sudden jump that gave the problem away.",
        explainer: {
          title: "What is a track, and what do I-MR charts catch?",
          text: "The track is the machine linked to the lithography scanner that coats, bakes and develops wafers, passing them between modules with robotic arms and buffers. An I-MR chart plots each measurement and the jump between consecutive ones against control limits, so a shift in how a machine behaves stands out from normal noise.",
        },
      },
      {
        tag: "Automation",
        title: "Overlay correction tool",
        walkthrough: "overlay",
        problem: "Turning overlay measurements into scanner corrections was a manual, spreadsheet-driven job.",
        approach: "Built a Python tool that transforms 500+ wafer- and shot-level metrology measurements per lot into scanner alignment corrections.",
        result: "250 engineering hours saved / yr",
        tools: ["Python", "SQL"],
        diagram: "overlay",
        caption: "Each new layer has to sit exactly on top of the one below. The tool measures how far off it is, works out the fix, and tells the scanner how to line up the next wafers.",
        explainer: {
          title: "What is overlay?",
          text: "A chip is built from dozens of patterned layers, and each one has to land almost exactly on top of the one below it. Overlay is that alignment. Metrology tools measure how far each layer is off at marks across the wafer, and those errors are turned into corrections the scanner applies to the next wafers.",
        },
      },
      {
        tag: "Machine learning",
        title: "Spin-coater defect classification",
        walkthrough: "defects",
        problem: "Process images from spin-coating equipment were reviewed by hand.",
        approach: "Converted images into FFT-derived heatmaps and trained a PyTorch convolutional neural network to classify defects.",
        result: "84% accuracy · 1,000+ images/day automated",
        tools: ["PyTorch", "FFT"],
        diagram: "cnn",
        caption: "A photo of the wafer is turned into a pattern map (the FFT), and a neural network learns which patterns mean which kind of defect.",
        explainer: {
          title: "Why an FFT?",
          text: "A fast Fourier transform turns an image into its frequency content, so repeating streaks, swirls and ripples show up as distinct bright spots and rings. That makes coating defects easier for a convolutional neural network, an image-recognition model, to tell apart.",
        },
      },
      {
        tag: "Automation",
        title: "Metrology skip-factor resets",
        walkthrough: "skip",
        problem: "Restoring lot-level overlay metrology skip factors to their defaults was repetitive manual work.",
        approach: "Automated the resets with Python and SQL, restoring process-specific defaults.",
        result: "50 engineering hours saved / week",
        tools: ["Python", "SQL"],
        diagram: "skip",
        caption: "Not every lot gets measured. Ticked boxes were measured, dashed ones skipped. When that setting drifts, the automation snaps it back to the right default.",
        explainer: {
          title: "What is a metrology skip factor?",
          text: "Fabs don't measure every lot; that would tie up expensive metrology tools. A skip factor sets how often measurement is skipped. When it drifts from the process default, a fab either measures too little or wastes tool time, so it has to be put back.",
        },
      },
    ],
  },
  {
    id: 3,
    role: "Undergraduate Researcher, Green Lab",
    company: "Artie McFerrin Department of Chemical Engineering, Texas A&M University",
    period: "College Station, TX • Aug 2025 – Present",
    description: [
      "Synthesized electrically conductive, stoichiometric silicon carbide (SiC) fibers from liquid polycarbosilane (PCS) for use as RF susceptors in continuous materials processing",
      "Established an end-to-end polymer-derived ceramic fabrication process encompassing degassing, curing, and pyrolysis; conducted 10+ controlled thermal processing campaigns at 800–1200 °C, varying ramp rate, temperature, and atmosphere",
      "Identified the onset of electrical conductivity at 750–800 °C using four-point probe measurements, establishing a lower-temperature processing window for conductive SiC fiber fabrication",
      "Achieved 92% SiC phase purity via XRD, characterized fiber morphology and coating integrity via SEM, and evaluated roll-to-roll RF heating using a copper applicator at 100–200 MHz and 1–10 W"
    ],
    tags: ["Silicon Carbide", "Polymer-Derived Ceramics", "Materials Science"],
    icon: "furnace",
    logos: ["tamu"],
    summary: "Turning a liquid polymer into conductive silicon carbide fibers that heat up in a radio-frequency field, and finding how low the bake temperature can go.",
    org: "Texas A&M · Green Lab",
    place: "College Station, TX",
    blurb: "Turning a liquid polymer into conductive silicon carbide fibers, and finding how low the bake temperature can go.",
    stats: [["92%", "SiC phase purity"], ["750–800 °C", "where conductivity switches on"], ["10+", "controlled furnace runs"]],
    poster: "pyrolysis",
    walkthrough: {
      title: "From liquid polymer to conductive ceramic",
      subtitle: "Polymer-derived silicon carbide · Green Lab",
      note: "Schematic diagrams, not measured data.",
      steps: [
        { label: "Goal", diagram: "pyrolysis", text: "Silicon carbide fibers can heat up inside a radio-frequency field, which makes them useful RF susceptors for continuous materials processing. The goal is a fiber that conducts, made at the lowest bake temperature possible." },
        { label: "Bake", chain: ["Degas", "Cure", "Pyrolyze at 800–1200 °C"], text: "I built the fiber process end to end from liquid polycarbosilane, running 10+ controlled furnace campaigns while varying the ramp rate, temperature and atmosphere." },
        { label: "Measure", findings: [["750–800 °C", "is where four-point probe readings show conductivity switching on"]], text: "I measured each run with a four-point probe to find where the material starts to conduct." },
        { label: "Check", diagram: "xrd", text: "XRD showed how much of the fiber became silicon carbide, SEM showed fiber morphology and coating integrity, and a copper RF applicator at 100–200 MHz and 1–10 W tested roll-to-roll heating." },
        { label: "Findings", findings: [["750–800 °C", "opens a lower-temperature processing window for conductive SiC fibers"], ["92%", "silicon carbide phase purity, measured by XRD"]], text: "Conductive fibers can be made at a lower temperature than the furnace campaigns started from." },
      ],
    },
    kind: "research",
    story: {
      project: {
        text: "Silicon carbide (SiC) is a tough ceramic that can heat up inside a radio-frequency field, which makes it useful as an RF susceptor. This project makes conductive SiC fibers from a liquid polymer, polycarbosilane (PCS), by baking it in a furnace, for use in continuous materials processing. The goal is to find how low the bake temperature can go while the fibers still conduct electricity.",
        diagram: "pyrolysis",
        caption: "The furnace heats the liquid polymer until it turns into ceramic. Between 750 and 800 °C, the material starts to conduct electricity.",
        explainer: {
          title: "What is pyrolysis?",
          text: "Pyrolysis is baking a material at high temperature without oxygen. A preceramic polymer like polycarbosilane cures into a solid, then converts into silicon carbide ceramic. The temperature profile controls its structure, and whether it conducts.",
        },
      },
      approach: [
        {
          title: "Built the fiber process end to end",
          text: "Established a fiber fabrication process from liquid PCS through degassing, curing and pyrolysis, running 10+ controlled thermal processing campaigns between 800 and 1200 °C while varying the ramp rate, temperature and atmosphere.",
        },
        {
          title: "Measured when it starts to conduct",
          text: "Used four-point probe measurements to track electrical conductivity against conversion temperature, finding where it switches on.",
        },
        {
          title: "Checked what it became, and how it heats",
          text: "Used XRD to measure how much of the fiber became silicon carbide, SEM to characterize fiber morphology and coating integrity, and a copper RF applicator at 100–200 MHz and 1–10 W to evaluate roll-to-roll RF heating.",
          diagram: "xrd",
          caption: "Left: the X-ray scan shows peaks that match silicon carbide. Right: the fiber heats up as it passes through a radio-frequency applicator.",
        },
      ],
      findings: [
        "Electrical conductivity switches on between 750 and 800 °C, establishing a lower-temperature processing window for conductive SiC fibers.",
        "The converted material reached 92% silicon carbide phase purity, measured by XRD.",
      ],
    },
  },
  {
    id: 2,
    role: "Samsung Semiconductor Research Fellow",
    company: "Samsung Semiconductor & Artie McFerrin Department of Chemical Engineering",
    period: "College Station, TX • Jan 2026 – Dec 2026",
    description: [
      "Developed a passive thermal-switching composite for lithium-ion battery thermal-runaway mitigation, using indium phase change, CaCO₃ decomposition, and a retained titanium framework to transition from heat conduction to insulation",
      "Calculated thermal conductivity (k = αρCₚ) across 50–70 wt% indium formulations, identifying 65 wt% as the strongest-performing composition across thermal response and structural integrity",
      "Fabricated composites end to end through powder mixing, pellet pressing, and 900 °C heat treatment; analyzed cross-sectional morphology and conductive pathways by SEM across 4+ prototype iterations",
      "Built a verified 1D finite-volume model of a 5-cell battery stack in Python; swept 361 barrier designs and identified a simulation-predicted hot-state conductance threshold of ~32 W m⁻² K⁻¹ for suppressing runaway propagation"
    ],
    tags: ["Battery Safety", "Thermal Management", "Simulation"],
    icon: "battery",
    logos: ["samsung", "tamu"],
    summary: "Building a coating that acts like a fuse for heat: it carries heat away from battery cells normally, then turns insulating when one fails, to stop thermal runaway from spreading.",
    org: "Samsung Semiconductor × Texas A&M",
    place: "College Station, TX",
    blurb: "Building a coating that acts like a fuse for heat, so one failing battery cell can't set off the next.",
    stats: [["65 wt%", "strongest indium composition"], ["361", "barrier designs simulated"], ["~32 W/m²·K", "hot-state limit found"]],
    poster: "switch",
    researchPoster: {
      src: "/images/research/thermal-runaway-poster.jpg",
      pdf: "/papers/thermal-runaway-poster.pdf",
      title: "Synthesis and Characterization of Ti, TiO₂, and CaCO₃ Nanowire Composites for Thermal Runaway Mitigation in Lithium-Ion Batteries",
      alt: "Research poster: Synthesis and characterization of Ti, TiO₂ and CaCO₃ nanowire composites for thermal runaway mitigation in lithium-ion batteries, covering CaCO₃ loading, thermal conductivity, mass loss after 900 °C treatment and SEM morphology.",
    },
    walkthrough: {
      title: "Building a fuse for heat",
      subtitle: "Thermal-switching battery composite · Research fellowship",
      note: "Schematic diagrams, not measured data.",
      steps: [
        { label: "Design", diagram: "switch", text: "The composite has three ingredients with separate jobs: indium melts out to break the heat path, calcium carbonate releases CO₂ to help suppress fire, and a titanium framework holds it together." },
        { label: "Make", chain: ["Mix powders", "Press pellets", "Heat to 900 °C", "Inspect by SEM"], text: "I made each composite end to end, then cut cross-sections to check the conductive pathways and structure, refining the recipe over 4+ prototype iterations." },
        { label: "Measure", diagram: "conductivity", text: "Thermal conductivity comes from k = αρCₚ. I calculated it across formulations from 50 to 70 wt% indium to see how composition changes heat transport." },
        { label: "Simulate", diagram: "stack", text: "I built a verified 1D finite-volume model of a five-cell stack in Python and swept 361 barrier designs to see which ones stop runaway from spreading." },
        { label: "Findings", findings: [["65 wt%", "indium balanced thermal response with structural integrity"], ["~32 W/m²·K", "is the hot-state conductance a barrier must stay below in simulation"], ["1 of 5", "cells lost, while staying as cool as a normal barrier in everyday use"]], text: "Together these point to one clear target for a real material to hit." },
      ],
    },
    kind: "research",
    story: {
      project: {
        text: "When one lithium-ion cell overheats, it can set off the cells next to it in a chain reaction called thermal runaway. The barrier between cells has two jobs that pull in opposite directions: carry heat away on a normal day, and block it the moment a cell fails. This project is a passive coating that does both. It conducts heat normally and switches to insulating when things get dangerous, with no sensors or electronics.",
        diagram: "switch",
        caption: "Left: when the battery is cool, connected indium carries heat through the barrier. Right: when a cell overheats, the indium melts out and the barrier blocks the heat.",
        explainer: {
          title: "What is thermal runaway?",
          text: "When a lithium-ion cell gets hot enough, its chemistry starts releasing heat on its own, which heats it further and speeds the reactions up even more. That runaway can take a cell to several hundred degrees and push its neighbors past the same tipping point.",
        },
      },
      approach: [
        {
          title: "Designed the switch",
          text: "Built the composite around three ingredients with separate jobs: indium, which melts out at high temperature to break the heat path; calcium carbonate (CaCO₃), which decomposes to release CO₂ that helps suppress fire; and a titanium framework that holds the structure together.",
        },
        {
          title: "Made and refined it",
          text: "Fabricated each composite end to end through powder mixing, pellet pressing and 900 °C heat treatment, then cut cross-sections and used SEM to check the conductive pathways and structural integrity, refining the recipe over 4+ prototype iterations.",
        },
        {
          title: "Measured how well it carries heat",
          text: "Calculated thermal conductivity, k = αρCₚ, across formulations from 50 to 70 wt% indium to see how composition and porosity change heat transport.",
          diagram: "conductivity",
          caption: "Thermal conductivity comes from three measurements: how fast heat spreads, density and heat capacity.",
        },
        {
          title: "Simulated it at the battery-pack scale",
          text: "Built a verified finite-volume model of a 5-cell battery stack in Python and swept 361 barrier designs to see which ones stop runaway from spreading. Then compared six real barrier materials using datasheet and literature properties, and screened 452 filled-silicone recipes to pick one worth making.",
          diagram: "stack",
          caption: "Five cells in a row. The first is in thermal runaway, and the switched-off barrier next to it keeps the heat from reaching the others.",
          links: [
            { label: "Read the paper", href: "/papers/switchable-barrier-runaway.pdf" },
            { label: "Code on GitHub", href: "https://github.com/adityameenak/switchable-barrier-runaway" },
          ],
        },
      ],
      findings: [
        "65 wt% indium was the strongest composition, balancing thermal response with structural integrity.",
        "In simulation, a barrier stops the chain reaction when its hot-state conductance stays below about 32 W m⁻² K⁻¹: one clear target for a real material to hit.",
        "A switching barrier kept cells as cool as an ordinary heat-spreading barrier in normal use, while still containing runaway to the first cell.",
        "Of six real barrier materials, a published graphene/microsphere thermal switch did best: it stopped runaway at 3.5 mm while running within 1 K of an ideal conductor in normal use.",
        "Out of 452 silicone recipes, the pick is 40 vol% expandable microspheres with 20 vol% Al(OH)₃. It stops runaway at 2.9 mm with a 42 °C normal-use peak, using only commercial ingredients.",
      ],
    },
  }
];

export const projects = [
  {
    id: 9,
    title: "Lunar Regolith Battery",
    slug: "lunar-regolith-battery",
    summary: "An iron–oxygen battery for the 354-hour lunar night. NASA ORBIT Phase 1 submission.",
    field: "Electrochemistry · Heat transfer · Python",
    meta: "Team MeronTech · NASA ORBIT Challenge Phase 1 submission · 2026",
    shortDescription: "A base on the Moon has to stay powered through a night 354 hours long. Our team proposes a solid-oxide iron–oxygen battery built from the iron and oxygen a lunar oxygen plant already produces. I built the simulation studio that shows how it works.",
    links: [
      { label: "Phase 1 paper", href: "/papers/lrb-orbit-phase1-overview.pdf" },
    ],
  },
  {
    id: 10,
    title: "Refraction AI",
    slug: "refraction-ai",
    summary: "An applicant tracker that quotes the resume lines proving each requirement, with no scores and no ranking.",
    field: "Hiring software · Co-founder · Pilot",
    type: "Hiring software · Co-founder",
    status: "Pilot",
    shortDescription: "An applicant tracker for small teams hiring interns and juniors. For each requirement it quotes the resume lines that prove it, and when something is missing it asks the candidate instead of guessing. No scores and no ranking: a rules-based engine, with no AI model at runtime.",
    links: [{ label: "refractionai.tech", href: "https://refractionai.tech/" }],
    demoUrl: "https://refractionai.tech/",
  },
  {
    id: 5,
    title: "Switchable Thermal Barriers Against Battery Runaway",
    slug: "switchable-thermal-barriers",
    summary: "A simulated battery pack testing a barrier that carries heat away in normal use and insulates when a cell fails.",
    field: "Heat transfer · Battery safety",
    description: "When one battery cell overheats, it can set off its neighbors like dominoes. The barrier between cells has two opposite jobs: let heat escape on a normal day, and block it when a cell fails. I built a simulation of a battery pack to test a barrier that works like a fuse for heat, conducting while it is cool and insulating once it gets hot. Then I used it to compare six real barrier materials and screen 452 silicone recipes, ending with one formulation worth making and testing.",
    shortDescription: "When one battery cell overheats, it can set off its neighbors like dominoes. I simulated a pack to test a barrier that works like a fuse for heat: it conducts while cells are cool and insulates once one fails. Then I compared six real materials and screened 452 silicone recipes for one worth making.",
    image: { src: "/images/projects/battery-heatmap.jpg", alt: "Heatmap from the simulation: with a conductor heat spreads to all five cells, with the switchable barrier it stays in cell 1" },
    paperImage: { src: "/images/projects/paper-first-page.jpg", alt: "First page of the technical report" },
    stats: [["1 of 5", "cells lost with the switch"], ["361", "designs simulated"], ["452", "silicone recipes screened"]],
    tags: ["Python", "Simulation", "Battery Safety", "Heat Transfer"],
    type: "Research · Technical report",
    category: "research",
    featured: true,
    lead: true,
    walkthrough: "battery",
    status: "Report",
    links: [
      { label: "Read the paper", href: "/papers/switchable-barrier-runaway.pdf", primary: true },
      { label: "Code on GitHub", href: "https://github.com/adityameenak/switchable-barrier-runaway" },
    ],
    demoUrl: null,
    githubUrl: "https://github.com/adityameenak/switchable-barrier-runaway",
  },
  {
    id: 3,
    title: "STEM Research Finder",
    slug: "stem-research-finder",
    summary: "Matches undergraduates to research faculty by topic and resume, and drafts the first outreach email.",
    field: "Web platform · Python · React",
    description: "Co-founded a research-discovery platform that matches students to faculty by research interest, and lead its development. Grew it to 7,000+ weekly users with no paid acquisition, and expanded it from Texas A&M into a multi-tenant platform indexing 9,088 STEM faculty across 9 universities, including Rice, UT Austin, MIT and Harvard, each with its own institutional branding. Python data pipelines scrape and standardize faculty research profiles from 50+ sources, deduplicate records and automate index updates. Refraction AI, our deterministic resume-evidence engine, ranks faculty by demonstrated skills and quotes the exact resume lines behind each match; I extended its skills graph with 100+ research methods, taking faculty coverage from under 50% to 80%+, and added LLM-drafted outreach emails.",
    shortDescription: "A search engine for undergrad research. Students search faculty by topic, get matched to labs from their resume, and draft a personal outreach email instead of trawling department pages.",
    image: { src: "/images/projects/research-finder.jpg", alt: "STEM Research Finder homepage with its title and a US map highlighting the states with available universities" },
    stats: [["9,088", "faculty indexed"], ["9", "universities"], ["7,000+", "weekly users, no paid marketing"]],
    lead: true,
    walkthrough: "researchFinder",
    links: [
      { label: "Visit the site", href: "https://stemresearchfinder.tech/", primary: true },
    ],
    tags: ["Python", "Data Pipelines", "React", "Vite"],
    type: "Web platform · Co-founder & lead developer",
    category: "web",
    featured: true,
    status: "Live",
    demoUrl: "https://stemresearchfinder.tech/",
    githubUrl: null,
  },
  {
    id: 8,
    title: "CellTwin",
    slug: "celltwin",
    summary: "A Python library that fits equivalent-circuit battery models to cycling data and validates them on held-out cycles.",
    field: "Battery modeling · Python library",
    description: "A Python library that turns battery cycling data into calibrated equivalent-circuit models. CellTwin imports and checks raw cycling data, fits equivalent-circuit models with uncertainty and identifiability warnings, validates them on data not used for fitting, and estimates state of charge with an extended Kalman filter. It can also update capacity and resistance estimates from new measurements. This digital-twin layer is not yet validated: it did not pass a rehearsal against preset pass criteria.",
    shortDescription: "A Python library, published on PyPI, that turns battery cycling data into calibrated equivalent-circuit models. On seven held-out LG 18650HG2 drive cycles at 25 °C, the selected model cut median voltage error to 27.5 mV, from 34.0 mV for the simplest model.",
    image: { src: "/images/projects/celltwin-cover.jpg", alt: "Cover: CellTwin, an open-source Python SDK for lithium-ion battery models calibrated from experimental cycling data, with an engraved cylindrical cell beside its blue wireframe twin" },
    type: "Python library · Battery modeling",
    tags: ["Python", "NumPy", "SciPy", "pandas", "Battery Modeling"],
    category: "research",
    featured: true,
    status: "v0.3.0 alpha",
    links: [
      { label: "Code on GitHub", href: "https://github.com/adityameenak/CellTwin", primary: true },
      { label: "PyPI", href: "https://pypi.org/project/celltwin/" },
    ],
    demoUrl: null,
    githubUrl: "https://github.com/adityameenak/CellTwin",
  },
  {
    id: 1,
    title: "Sustainapath",
    slug: "sustainapath",
    summary: "Describe a chemical process in plain English and get a score, a flow diagram and suggested improvements.",
    field: "Chemical engineering · AI · React",
    description: "Built an AI-driven platform that analyzes chemical and industrial workflows, identifies inefficiencies, and suggests optimized process improvements with sustainability, cost, and time considerations.",
    shortDescription: "Describe a chemical process in plain English. It asks clarifying questions, scores the process, draws a flow diagram and recommends improvements.",
    image: { src: "/images/projects/sustainapath.jpg", alt: "SustainaPath home screen with a process description form" },
    tags: ["React", "AI", "Vercel", "Process Optimization"],
    type: "AI · Chemical Engineering",
    category: "sustainability",
    featured: true,
    status: "Live",
    demoUrl: "https://sustainapath.vercel.app/",
    githubUrl: null,
  },
  {
    id: 2,
    title: "SolarIQ",
    slug: "solariq",
    summary: "Estimates solar performance, system size and environmental impact before you invest.",
    field: "Energy analytics · Python · Streamlit",
    description: "Solar energy analytics platform for tracking, forecasting, and optimizing energy production from solar installations. Built with Python and Streamlit, enabling users to monitor real-time output and identify efficiency opportunities.",
    shortDescription: "See what solar could do for you before you invest, with performance estimates, a system sizing tool and environmental impact.",
    image: { src: "/images/projects/solariq.jpg", alt: "SolarIQ app with solar panel inputs and performance tabs" },
    tags: ["Python", "Streamlit", "Analytics"],
    type: "Energy analytics",
    category: "sustainability",
    featured: true,
    status: "Live",
    demoUrl: "https://iqsolar.streamlit.app/",
    githubUrl: null,
  },
  {
    id: 4,
    title: "Substack",
    summary: "Long-form articles on semiconductor manufacturing, materials and energy storage.",
    field: "Substack",
    description: "Long-form writing on semiconductors, sustainable energy, and emerging technologies — covering topics like advanced packaging, quantum computing, and digital twins.",
    shortDescription: "30+ long-form articles on semiconductor manufacturing, materials and energy storage, with 400+ monthly readers.",
    image: { src: "/images/projects/substack.jpg", alt: "Recent articles on Aditya's Substack" },
    type: "Writing",
    tags: ["Writing", "Semiconductors", "Sustainability"],
    category: "writing",
    featured: true,
    status: "Live",
    demoUrl: "https://adimeenak.substack.com/",
    githubUrl: null,
  },
  {
    id: 6,
    title: "NFL Big Data Bowl 2027",
    slug: "nfl-pass-rush",
    summary: "Movement profiles for 510 draft prospects from tracking data, testing which traits predict NFL pass-rush pressure.",
    field: "Sports analytics · Statistics · Python",
    description: "An entry to the NFL Big Data Bowl 2027 (University Track), built from Combine and game tracking data for 510 prospects. It shows that NFL playing time follows draft slot far more than per-snap skill at every position, so a draft tool has to be judged on skill per snap. Measured that way, how explosively a defensive lineman re-accelerates out of turns in Combine drills predicts his NFL pressure rate beyond draft slot, role and weight. Every prospect gets a movement card with position-specific percentiles, confidence bands, an evidence tier for each number, and a pass-rush projection where the evidence supports one.",
    shortDescription: "A movement card for all 510 prospects, built from Combine tracking. How fast a pass rusher re-accelerates out of turns predicts his NFL pressure rate, beyond where he was drafted.",
    image: { src: "/images/projects/nfl-pass-rush-cover.jpg", alt: "Cover: Projecting pass-rush pressure, what Combine movement tells us about NFL defensive linemen, NFL Big Data Bowl 2027, 510 prospects" },
    type: "Sports analytics · Kaggle competition",
    tags: ["Python", "Sports Analytics", "Tracking Data", "Statistics"],
    category: "research",
    featured: true,
    status: "Entry",
    demoUrl: "https://www.kaggle.com/code/adityameenakshi/draft-capital-buys-snaps-movement-buys-pressure",
    githubUrl: null,
  },
  {
    id: 7,
    title: "The Far Hash",
    summary: "College football matchups, the playoff race and the coaching carousel, written for fun.",
    field: "Substack · Just for fun",
    description: "A college football Substack I write for fun, covering Saturday's biggest matchups, the playoff race, rankings, recruiting and the coaching carousel, with independent analysis and unfiltered opinions.",
    shortDescription: "My college football Substack, written for fun: weekly winners and losers, the playoff race, and where the coaching carousel lands.",
    image: { src: "/images/projects/far-hash.jpg", alt: "The Far Hash wordmark with a football banner" },
    type: "Writing · Just for fun",
    tags: ["Writing", "College Football"],
    category: "writing",
    featured: true,
    status: "Live",
    demoUrl: "https://thefarhash.substack.com/",
    githubUrl: null,
  },
];

// Project filter categories
export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'research', label: 'Research' },
  { id: 'web', label: 'Web' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'writing', label: 'Writing' },
];

export const writing = {
  description: "I've published 30+ long-form articles on semiconductor manufacturing, materials, and energy storage, analyzing process physics, materials tradeoffs, and supply-chain limits across EUV lithography and advanced packaging for 400+ monthly readers.",
  platform: "Substack",
  readers: "400+",
  substackUrl: "https://adimeenak.substack.com/",
  articles: [
    {
      id: 1,
      title: "Stacked, Bonded, Fused: The Era Of Advanced Packaging",
      excerpt: "How chiplet architectures and 3D integration are reshaping semiconductor manufacturing and enabling the next generation of high-performance computing.",
      date: "Jan 2026",
      tag: "Semiconductors",
      url: "https://adimeenak.substack.com/"
    },
    {
      id: 2,
      title: "Quantum Computing - The Next Frontier",
      excerpt: "Breaking down quantum computing fundamentals, current hardware approaches, and the engineering challenges standing between us and practical quantum advantage.",
      date: "Dec 2025",
      tag: "Emerging Tech",
      url: "https://adimeenak.substack.com/"
    },
    {
      id: 3,
      title: "Digital Twins And The Future Of Renewable Energy",
      excerpt: "Exploring how digital twin technology is optimizing wind farms, solar installations, and grid infrastructure for maximum efficiency and reliability.",
      date: "Nov 2025",
      tag: "Sustainability",
      url: "https://adimeenak.substack.com/"
    }
  ]
};

export const leadership = [];

export const education = {
  school: "Texas A&M University",
  degree: "Bachelor of Science",
  major: "Honors Chemical Engineering",
  gpa: "3.93/4.00",
  graduationDate: "December 2028",
  location: "College Station, TX"
};

export const technicalSkills = [
  {
    category: "Processing & Testing",
    skills: ["Photolithography", "Overlay Metrology", "Pyrolysis", "Thermal Testing", "Statistical Process Control"],
  },
  {
    category: "Characterization",
    skills: ["SEM", "XRD", "TGA", "Optical Microscopy", "FTIR", "LFA"],
  },
  {
    category: "Programming & Data",
    skills: ["Python", "NumPy", "Pandas", "SciPy", "PyTorch", "TensorFlow", "SQL", "MATLAB", "Git", "Docker", "Linux"],
  },
  {
    category: "Engineering Modeling",
    skills: ["COMSOL Multiphysics", "Aspen Plus", "LOPA", "Process Hazard Analysis", "Fusion 360"],
  },
];

export const advancedCoursework = [
  { code: "CHEN 2100", name: "Process Principles" },
  { code: "CHEN 3210", name: "Chemical Engineering Thermodynamics I" },
  { code: "CHEN 3220", name: "Chemical Engineering Thermodynamics II" },
  { code: "CHEN 3320", name: "Heat Transfer Operations" },
  { code: "CHEN 3330", name: "Mass Transfer Operations" },
  { code: "CHEN 4300", name: "Chemical Reaction Engineering" },
  { code: "CHEN 4350", name: "Process Dynamics & Control" },
  { code: "MSEN 3100", name: "Introduction to Materials Science" },
  { code: "MATH 2415", name: "Calculus III" },
  { code: "MATH 3351", name: "Engineering Mathematics" },
  { code: "PHYS 2325", name: "University Physics I" },
  { code: "PHYS 2326", name: "University Physics II" },
];

export const awards = [
  { id: 1, name: "Samsung Semiconductor Research Fellowship", org: "$10,000" },
  { id: 2, name: "Samsung Semiconductor Intern Scholarship", org: "$10,000" },
  { id: 3, name: "Humba Deep Tech Fellowship", org: "$6,000" },
  { id: 4, name: "TEX-E Fellowship" },
  { id: 5, name: "Omega Chi Epsilon" },
  { id: 6, name: "Craig & Galen Brown Engineering Honors", org: "Texas A&M" },
];

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Writing", href: "#writing" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" }
];
