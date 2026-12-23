# Research

## Thermal-switching battery composite (Samsung Semiconductor Research Fellowship)

- Role: Samsung Semiconductor Research Fellow, January 2026 – December 2026, with the Artie McFerrin Department of Chemical Engineering at Texas A&M.
- Goal: mitigate lithium-ion battery thermal runaway with a sprayable, passive thermal-switching composite.
- How it is designed to work: the material conducts heat normally, then switches to insulating through indium phase change (melt-out) at high temperature. Calcium carbonate (CaCO3) releases CO2 to help suppress fire, and a retained titanium framework provides structural support.
- What he did: ran the synthesis end to end — mixed CaCO3, indium and titanium nanowires, compacted pellets, and heat-treated them at 900 °C for 1 hour. Examined structure and conductive pathways with SEM cross-sections across 4+ prototype iterations.
- He has also fabricated drop-cast composites incorporating calcium carbonate microsalt crystals, indium and titanium nanowires, investigating formulations meant to transition autonomously from conduction to insulation at critical temperatures, as a step toward a sprayable protective material.
- He characterized thermal conductivity across formulations to see how porosity and composition (indium content) influence heat transport.
- Results so far: calculated thermal conductivity from k = αρCₚ (thermal diffusivity × density × heat capacity) across formulations with 50–70 wt% indium, using hot-plate heating and top-surface temperature measurements. Identified 65 wt% indium as the strongest-performing composition across thermal response and structural integrity.
- The switchable-barrier simulation (below) is part of this fellowship: he built a verified 1D finite-volume model of a 5-cell battery stack and swept 361 barrier designs to find the hot-state conductance threshold (~32 W/m²·K) for suppressing propagation, compared six real barrier materials, and screened 452 filled-silicone formulations to recommend one to make and test.
- Plain-English summary: when one battery cell overheats it can set off its neighbors. He is developing a coating that passes heat normally but turns into an insulator when things get dangerously hot, acting like a fuse for heat.

## Switchable thermal barriers — simulation study and first lab measurements (paper)

Public: paper (PDF on his portfolio) by Aditya Meenakshisundaram, Ryan Loden and Alexandra Quick, plain-English explainer, and open-source code on GitHub (adityameenak/switchable-barrier-runaway), with automated tests. Current version December 2026; not peer reviewed. The experimental work was supported by the Texas A&M Engineering Experiment Station (TEES) and Samsung Austin Semiconductor. Except in the cold-plate study, cell and kinetic parameters are illustrative order-of-magnitude placeholders, so conclusions are qualitative, not predictions for a real cell. The barrier properties in the material comparison come from datasheets and the literature, with every assumed value flagged. The December version adds a cold-plate study of a published cell and measurements on porous foams. It replaces the November 2026 report.

**The question.** A barrier between battery cells has two conflicting jobs: spread heat to the cooling system in normal use, but block a failing cell's heat during runaway. A temperature-switchable barrier (conducts when cool, insulates when hot) could do both. The project asks when a switch actually delivers both benefits, and what it must achieve (hot-state conductivity, thickness, switch temperature).

**The model.**
- One-dimensional transient finite-volume model of a five-cell lithium-ion stack: five 10 mm cells with 2 mm barriers between them, convective cooling at both ends (h = 100 W/m²·K, 25 °C).
- Heat equation with temperature-dependent conductivity plus a reaction heat source.
- Cell self-heating: single-step Arrhenius kinetics for a reaction progress variable (0 = fresh, 1 = fully reacted), with activation energy 169 kJ/mol and an adiabatic temperature rise of 600 K.
- Switchable barrier: smooth, reversible sigmoid between k_on = 5 W/m·K (cold) and k_off = 0.05 W/m·K (hot), switch temperature 120 °C, blended in log space so each barrier node switches on its own local temperature.
- Compared four designs: no barrier, static conductor (5 W/m·K), static aerogel-like insulator (0.03 W/m·K), and the switchable barrier. Trigger: cell 1 starts at 300 °C.

**Numerical methods.**
- Finite volumes on a layer-conforming mesh (40 volumes per cell, 12 per barrier). Interface conductance uses the distance-weighted harmonic mean — the exact series resistance — so heat doesn't leak through the insulator artificially.
- Operator splitting: an exact exponential update for the reaction step (stable for any time step, keeps progress between 0 and 1), then implicit backward-Euler conduction solved as a tridiagonal system with SciPy.
- Adaptive time step limited to ~2 K of reaction heating per step while a node is igniting.
- Energy bookkeeping (thermal + unreleased chemical energy + boundary losses) conserves energy to round-off, about 10⁻¹² relative.
- Normal operation solved to steady state by pseudo-transient continuation.

**Verification.** Checked against analytical steady-conduction solutions, an ODE-solver reference for the reaction, energy conservation, and mesh/time-step convergence (roughly second-order; default mesh within 2% of the finest).

**Key insight from the convergence study.** Arrhenius constants fitted to runaway onset, extrapolated to a ~900 °C burning cell, give rates so high that the reaction front is ~10⁻⁷ m thin — unresolvable on any practical mesh, so the propagation time didn't converge (it drifted from 14.3 to 8.8 s as the mesh was refined). Adding a documented reaction-rate ceiling (1 s⁻¹) leaves onset untouched, gives a ~0.6 mm front the mesh can resolve, and restores convergence. He flags that ideally the cap would be fitted to measured runaway durations.

**Results.**
| Design | Normal-use peak | Cells in runaway |
|---|---|---|
| No barrier | 37.8 °C | 5 of 5 |
| Static conductor | 38.0 °C | 5 of 5 (whole stack within about a minute) |
| Static insulator | 64.5 °C | 1 of 5 |
| Switchable | 38.0 °C | 1 of 5 |
- The switch keeps the conductor's cool normal-use temperature and the insulator's containment. The insulator buys containment at a 27 K hotter steady state.
- During runaway, the hot face of the first switchable barrier turns insulating and holds a ~700 K temperature drop across a couple of millimetres, while its cool far side keeps conducting.
- Design map (361 simulations, thickness 0.5–5 mm × hot-state conductivity 0.02–1 W/m·K): outcomes are all-or-nothing (1 or 5 cells), and containment is governed by a single quantity, the hot-state conductance k_off/L, which must stay below about 32 W/m²·K (about a third of the end cooling).
- A switch-temperature sweep found a window of roughly 38–175 °C where the switch both keeps cells cool and contains runaway.

**Model extensions for real materials.** Tabulated k(T) (interpolated in log k), latent heat for phase-change and endothermic fillers, and switch dynamics (a response time, optionally one-way). A 2D version adds cell height (100 mm), a liquid cold plate underneath (h = 200 W/m²·K), natural convection on top, and anisotropic cells (0.8 W/m·K through-plane, 20 W/m·K in-plane); with the plate removed it reproduces the 1D results.

**Six real barrier materials** (each run at 0.5–10 mm thickness):
| Material | Thinnest barrier that contains runaway | Normal-use peak there |
|---|---|---|
| Graphene/microsphere thermal switch (Wang et al.) | 3.5 mm | 38.9 °C |
| Silica aerogel | 2.25 mm | 79.4 °C |
| Ceramic fibre | 4.25 mm | 66.1 °C |
| Mica paper | 6.25 mm | 48.7 °C |
| Paraffin/expanded-graphite PCM | never (up to 10 mm) | – |
| Silicone gap pad | never (up to 10 mm) | – |
- No candidate contains runaway at 2 mm. Even aerogel fails there because its conductivity triples between 200 and 600 °C; what matters is conductivity at runaway temperatures, which datasheets often report incompletely.
- Static insulators trade thickness against normal-use temperature (28–41 K hotter for aerogel and ceramic fibre, or ~6 mm for mica). The PCM's latent heat slows propagation but a 4 mm layer stores only ~1 MJ/m² against ~15 MJ/m² released per cell.
- The graphene switch is the best of the six and stays best in every sensitivity case (thinnest containing barrier 3.25–5 mm). Its hot-state conductance at 3.5 mm (~29 W/m²·K) sits just under the idealised threshold, so the design-map criterion carries over to a real material. Caveat: it is characterised only by published headline numbers, so measured k(T), heat capacity and cycling data are needed.

**Formulation design (452 filled-silicone recipes).** Silicone matrix with fillers: CaCO₃ nano- and microparticles, Al(OH)₃ (ATH), Mg(OH)₂, boron nitride, silver nanowires, carbon nanotubes, alumina, hybrids, and expandable microspheres. Conductivity from an effective-medium (Nan) model extended for fin-limited nanowires, percolating wire networks and microsphere expansion, checked against measured silver-nanowire composites (within about 10%).
- No static filler escapes the conflict: static formulations need at least 5.6 mm, and 8.5 mm or more to keep the normal-use peak near 44 °C, because a static filler can't tell normal use from runaway.
- Expandable microspheres turn the composite into a one-way switch; their fraction and expansion ratio dominate everything else.
- Nanowires raise cold-state conductivity most efficiently but are counterproductive unless expansion breaks their network.
- Recommended formulation: silicone + 40 vol% Expancel 051 DU 40 microspheres + 20 vol% Al(OH)₃, no conductive filler (electrically insulating). Contains runaway at 2.9 mm with a 42.1 °C normal-use peak; 2.25–3.5 mm and 41.2–43.0 °C across all sensitivity cases. It's the strongest option made from commercial ingredients, second only to the lab graphene switch, and runs 37 K cooler than aerogel and 6 K cooler than mica at under half mica's thickness.
- The key experiment it points to: the constrained expansion ratio, and whether a nanowire network survives expansion.

**Cold plate (2D, published 25 Ah prismatic cell).** This changes the overall conclusion; mention it whenever asked whether switchable barriers are best.
- With a cold plate under every cell, the thinnest containing barrier is 2.2–2.8 times thinner than with end cooling only, and all materials run at 36.3–38.7 °C in normal use.
- The advantage of switching largely disappears. Silica aerogel needs the thinnest layer (1.42 mm), then the selected silicone formulation (1.88 mm), then the graphene switch and ceramic fibre (2.58 mm).
- Switchable barriers help mainly where heat has to pass through the barriers in normal use, such as end-cooled stacks or poor contact with the cold plate.
- Conductivity at runaway temperatures should guide the choice in either case.
- The plate coefficient and in-plane conductivity are assumed, and the reaction-rate limit was calibrated to a published module test.

**Preliminary lab measurements: porous TiO₂ nanowire–CaCO₃ foams.** Carried out at Texas A&M with Ryan Loden, Alexandra Quick and Sreeram Vaddiraju.
- Conductivity of 0.19–0.37 W/m·K after 1 h at 900 °C (Hot Disk, measured at room temperature).
- Conductivity rises on heating, so the foams are heat-resistant static insulators, not switches. In the end-cooled model they need 6.2–7.5 mm.
- CaCO₃ was not shown to be evenly distributed, and pellets cracked. Next: k(T) at high temperature, a CaCO₃-free control, replicates, TGA and XRD.

**Limitations and next steps.** Most results are 1D with illustrative cell parameters, so the ends are the only heat sink. Kinetics are lumped; venting and flames aren't modelled; several material properties are assumed or extrapolated; the formulation model is a mean-field estimate, so the pick is something to make and measure, not a validated product. Next steps he identifies: measure k(T) up to runaway temperatures (especially for the switch), fit multi-step chemistry to calorimetry, and validate the 2D results against propagation tests on a module with a cold plate.

**Plain-English summary.** He simulated a battery pack to test a barrier that lets heat escape while cells are cool but blocks it once a cell fails. It kept cells as cool as a normal heat-spreading barrier day to day, yet stopped the chain reaction — and showed the one number a real material would need to hit. He then checked six real materials against that target and designed a silicone recipe, made from off-the-shelf ingredients, that should hit it. Adding a cold plate under every cell showed that the switch matters much less when each cell is cooled directly: a thin ordinary insulator is then enough.

## Silicon carbide from polymer precursors (Texas A&M)

- Role: Undergraduate Researcher in the Green Lab, August 2025 – present, Artie McFerrin Department of Chemical Engineering, Texas A&M.
- Goal: synthesize electrically conductive, stoichiometric silicon carbide (SiC) fibers from liquid polycarbosilane (PCS) for use as RF susceptors (materials that heat up in a radio-frequency field) in continuous materials processing.
- What he did: established an end-to-end polymer-derived ceramic fabrication process covering degassing, curing and pyrolysis; conducted 10+ controlled thermal processing campaigns at 800–1200 °C, varying ramp rate, temperature and atmosphere.
- Results: identified the onset of electrical conductivity at 750–800 °C using four-point probe measurements, establishing a lower-temperature processing window for conductive SiC fiber fabrication.
- Characterization: achieved 92% SiC phase purity, measured by XRD; characterized fiber morphology and coating integrity with SEM; measured ceramic yield with TGA; and evaluated roll-to-roll RF heating using a copper applicator at 100–200 MHz and 1–10 W.
- Plain-English summary: he turns a liquid polymer into ceramic fibers by baking it, and found how low the bake temperature can go while the fibers still conduct electricity, so they can be heated with radio waves.

## Semiconductor materials processing

- Across his work he has hands-on experience with photolithography and overlay metrology (Samsung), pyrolysis and polymer-derived ceramics (SiC research), composite synthesis and heat treatment (battery fellowship), thermal testing, and statistical process control.
