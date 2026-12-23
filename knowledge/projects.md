# Projects

## STEM Research Finder

- Role: co-founder and lead developer. Live at stemresearchfinder.tech (formerly Aggie Research Finder). The source code is private, so there is no public repository to link to.
- What it is: an AI-powered research discovery and outreach platform for students. Upload a resume, enter research interests, and get matched with faculty whose work fits where you want to go — then generate a personalized outreach email draft in one click.
- Origin: started as the Aggie Research Finder for Texas A&M and expanded into a multi-tenant platform covering 9 universities, including Rice, UT Austin, MIT and Harvard, each with its own institutional branding (e.g. Aggie Research Finder for Texas A&M, Owl Research Finder for Rice, Longhorn Research Finder for UT Austin).
- Scale: indexes 9,088 STEM faculty across 9 universities; 7,000+ weekly users, grown without paid marketing or paid acquisition. Faculty data is scraped from 50+ sources.

**How it works**
- Data collection: Python crawlers using Playwright and BeautifulSoup scrape faculty directory pages across 50+ university web sources. Where a school exposes a clean API (Rice's profile system has a JSON:API), it uses that instead of HTML scraping. A merge step canonicalizes department names through a shared taxonomy, merges joint-appointment duplicates into one record, and writes per-school datasets; an audit tool checks data coverage and quality per school.
- Search: multi-attribute search across institution, discipline/department and research area, in a single interface.
- Matching is interest-driven: the student's stated interests are tokenized and scored by keyword overlap against each professor's research summary, name and department. The resume adds a secondary boost (35% weight) that is capped at the interest score, so a resume can reorder interest matches but never outrank them. The total is then scaled by appointment type and research output, so active labs rank higher. Results are ranked and labeled Strong Fit (≥ 60% of the top score), Exploratory Fit (≥ 25%) or Adjacent Fit, with a per-professor explanation; the top 20 are returned.
- Refraction AI: the platform integrates Refraction AI, Adi's deterministic resume-evidence engine, to rank faculty by demonstrated skills and quote the exact resume lines behind each match. He extended its skills graph with 100+ research methods (faculty coverage rose from under 50% to 80%+).
- AI features (using an LLM, Claude): structured resume parsing into a profile (coursework, skills, tools, lab techniques, experiences, inferred themes), natural-language match explanations, and personalized outreach email drafts grounded in the professor's own research and papers. Without an API key it runs in a mock mode with keyword heuristics and templates, so every feature still works.
- MCP server: the dataset is also available to AI assistants (Claude or any MCP-compatible assistant) through a public, read-only, rate-limited MCP endpoint, with tools to list schools/departments/topics, search and match faculty, get a professor's profile with most-cited papers, and fetch an outreach-email brief. It reuses the site's own search and matching code so results match the website.
- Tech stack: Python crawlers (Playwright, BeautifulSoup); FastAPI + SQLAlchemy backend with a multi-tenant schema (each faculty record carries a university code); Vite + React + Tailwind front end; serverless API functions on Vercel.

## CellTwin

- A Python library that turns battery cycling data into calibrated equivalent-circuit models. Status: version 0.3.0, alpha. MIT licence.
- What it does: imports and checks raw cycling data, fits equivalent-circuit models with uncertainty and identifiability warnings, validates them on data not used for fitting, and estimates state of charge with an extended Kalman filter. It can also update capacity and resistance estimates from new measurements.
- Caveat: this digital-twin layer (updating capacity and resistance from new measurements) is not yet validated: it did not pass a rehearsal against preset pass criteria.
- Result: on public LG 18650HG2 data at 25 °C, the selected model cut median voltage error from 34.0 mV (simplest model) to 27.5 mV on seven drive cycles held out from fitting and model selection.
- Result: at 10 to 40 °C, the Kalman filter tracked state of charge to about 1 % from a starting guess about 30 % off, compared against Coulomb counting.
- Engineering: about 600 automated tests, with CI on Linux, macOS and Windows.
- Tech: Python 3.11+, NumPy, SciPy, pandas, Matplotlib, pytest, Ruff, mypy, MkDocs, GitHub Actions.
- Data credit: LG 18650HG2 dataset, Kollmeyer, Naguib and Skells, McMaster University, CC BY 4.0.
- Code: public on GitHub at github.com/adityameenak/CellTwin (MIT).
- Published on PyPI at pypi.org/project/celltwin. Install with `pip install celltwin`.

## Switchable Thermal Barriers Against Battery Runaway

- A simulation study with preliminary lab measurements; see research.md for details.
- Tech: Python, finite-volume simulation, heat transfer, battery safety.
- Paper: "Temperature-switchable thermal barriers against thermal runaway propagation: a one- and two-dimensional finite-volume study" (December 2026), by Aditya Meenakshisundaram, Ryan Loden and Alexandra Quick. PDF linked from the project and the Writing page (link id: switchable-barrier-paper); code on GitHub.

## Lunar Regolith Battery

- Paper: "Lunar Regolith Battery: A Solid-Oxide Iron–Oxygen Battery Built from Lunar ISRU Products", the NASA ORBIT Challenge Phase 1 overview paper, written with Team MeronTech (December 2026). PDF linked from the project on the portfolio (link id: lunar-battery-paper).

## Sustainapath

- Role: creator and developer (built independently). Live at sustainapath.vercel.app.
- What it is: an AI-assisted chemical-process analysis web app. You describe a chemical or industrial process in plain language, and it returns sustainability, cost and efficiency assessments with improvement recommendations.
- Optimization goals: users choose the focus of the assessment — sustainability, cost, efficiency, or a balanced view.
- Workflow: AI-assisted clarifying questions about the process, process scoring, automatic process flow diagram (PFD) generation, and improvement recommendations.
- Tech: React, AI (LLM-assisted analysis), deployed on Vercel.

## SolarIQ

- A solar energy analytics platform for tracking, forecasting and optimizing energy production from solar installations, letting users monitor output and find efficiency opportunities.
- Tech: Python, Streamlit, analytics. Live at iqsolar.streamlit.app.

## NFL Big Data Bowl 2027

- Adi's entry to the NFL Big Data Bowl 2027 on Kaggle (University Track), titled "Draft Capital Buys Snaps. Movement Buys Pressure." Public notebook: kaggle.com/code/adityameenakshi/draft-capital-buys-snaps-movement-buys-pressure.
- Finding 1: at every position, NFL playing time follows draft slot far more than per-snap skill, so snaps and starts record a team's investment rather than a player's ability. A draft tool should be judged on skill per snap.
- Finding 2: for defensive linemen, how explosively a rusher re-accelerates out of lateral turns in Combine drills predicts his NFL pressure rate beyond draft slot, role and body weight (partial ρ 0.35; an overall movement score reaches 0.42). Other positions show weaker leads, and the entry says so.
- Method: measured every change of direction inside Combine drills (8,347 turns from 508 players), shrank each trait toward the position average by its reliability (Kelley's formula), and tested traits against per-snap NFL skill with bootstrap intervals.
- Output: a movement card for all 510 prospects (2023–25 classes) with position-specific percentiles, confidence bands, an evidence tier for every number, a pass-rush projection where the evidence supports one, and the opportunity the player's draft slot implies.
- Tech: Python, DuckDB, pandas, matplotlib, Jupyter; Combine and game tracking data.

## The Far Hash (writing, for fun)

- A college football Substack Adi writes for fun, launched November 2026: thefarhash.substack.com.
- Covers Saturday's biggest matchups, the playoff race, rankings, recruiting and the coaching carousel, with independent analysis and opinions. See writing.md.
