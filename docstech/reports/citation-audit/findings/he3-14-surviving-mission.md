# He-3 14 The surviving mission

Audit of [the design section](../../../../he3/design/14-surviving-mission.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- The full 1/γ flux of 2.5 × 10⁹ γ/s and the 1%-band estimate of 2.5 × 10⁷ γ/s at the assumed 100 Hz trace directly to §05.6.2. The separate summary §14 table row labelled §6.2 quotes 0.05 W and 1.5 × 10¹⁰ γ/s. Both values are the scaling-to-5-kW example at 10⁻⁵, rather than the same bunch/geometry calculation as the quoted 4.1 × 10⁻⁵ scatter-arm efficiency.
- The 0.5 W and 1.5 × 10¹¹ γ/s optimistic case reproduces summary §14 and is explicitly separate from the modelled narrow-band yield. Comparing total cone output to a facility's collimated flux, or photons/s to photons/eV/s, cannot establish a record.
- The 26.5 MeV ratio 2.26 / 0.8 = 2.825 traces to the summary §2 and the pinned EXFOR snapshot in §02.4.3. The board cross-section story is already at code-review; describing its inherited table as an unperformed review is stale. Which experimental scale is right remains an open scientific question.
- The facility table correctly labels the ELI-NP numbers as specifications. On the other hand, the categorical claim that no LWFA Compton source is a user facility needs a date and a bandwidth definition. ELI Beamlines publishes an LWFA Compton beamline concept and has solicited Gammatron commissioning proposals. This is evidence of a user-facing programme, while its cited documents do not prove an operating narrowband instrument with comparable performance.
- The medical-isotope argument mixes a route-specific comparison, clinical demand and this instrument's delivered beam. The premise of an accelerator route is documented, but the 3,700-fold ratio lacks the original yield assumptions or target and beam conditions.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 82-116, 166-169, 246-247 | HIgS at TUNL / Duke | verified | TUNL's facility table gives energy-dependent flux by operating mode. The 3 × 10¹⁰/s headline needs the corresponding beam settings and bandwidth, and the 1,500 h/year assertion has no date or run log in the design. [TUNL beam parameters](https://tunl.duke.edu/sites/tunl.duke.edu/files/documents/HIGSBeamParameters.pdf), [2026 PAC call](https://tunl.duke.edu/higs-pac-2026) |
| 82-116, 166-169, 248-249 | ELI-NP Gamma Beam System and VEGA | verified | Operator specifies the energy range, bandwidth, polarisation and spectral density, and lists 2026 linac conditioning and electron-source milestones. These are device specifications and programme status rather than achieved user-beam data. [ELI-NP system and milestones](https://www.eli-np.ro/gsd_second.php) |
| 117-119, 286-287 | No wakefield-driven Compton user facility anywhere | unverifiable | ELI's system description and call for user-assisted commissioning make a claim about novelty dependent on energy, bandwidth and publication status. No delivered equivalent user performance was confirmed. [ELI Beamlines description](https://www.eli-beams.eu/cs/infrastruktura/experimentalni-haly/e2-zdroje-rentgenoveho-zareni/betatron-compton-beamline/), [Gammatron commissioning call](https://www.eli-beams.eu/calls/eli-beamlines-call-user-assisted-commissioning-of-the-eli-gammatron-beamline/) |
| 129-151, 242-245 | IAEA/PD-2019 evaluation and Coordinated Research Project | verified | The evaluators document isotope coverage and discrepancies, including the Saclay/Livermore comparison, and identify shielding, medical and reactor applications. The official data directory contains 219 original nuclide files. [Evaluation](https://arxiv.org/abs/1908.00471), [official dataset](https://github.com/IAEA-NDS/IAEA-PD2019) |
| 141-145 | Shima and Murata laser-Compton cross-sections | verified | The exact table identifiers and common energy are documented in §02.4.3, with the published datasets in the IAEA archive. Verification is of two reported central values rather than a settled true cross-section. [IAEA EXFOR master](https://github.com/IAEA-NDS/exfor_master) |
| 155-169, 250-251 | Gamma-process and Hauser-Feshbach body of work | verified | The identifiable work uses statistical reaction rates and discusses experimental verification. The design supplies no source for a counted fraction of measured reactions or a precise twenty-year inflection. [Rauscher, photoreactions](https://www.sciencedirect.com/science/article/pii/S0375947403007218) |
| 171-193 | NRF and photofission instrumentation | verified | The ELI-NP photofission technical design relies on tunable narrowband photons for fission studies. The section gives illustrative bands and no portal-throughput measurement. [Photofission design](https://www.eli-np.ro/documents/tdrs/Photofission_experiments_at_ELI-NP.pdf) |
| 195-205 | Mo-99 production and Tc-99m clinical demand | unverifiable | DOE identifies clinical reliance on Tc-99m and describes alternative Mo-99 supply. The design does not identify the study, calendar year or throughput denominator for 3,700-fold and 40,000 scans/day. [DOE/NNSA Mo-99 programme](https://www.energy.gov/nnsa/nnsas-molybdenum-99-program-establishing-reliable-domestic-supply-mo-99-without-use-highly) |

## Diagram comparison

- [System architecture](../../../../he3/diagrams/system-architecture.svg) labels the 1-30 MeV user station consistently with §14.1 and shows the split, wakefield, interaction and collimation order. Its header flux and interaction callout use the canonical optimistic values. The word optimistic is absent from the shared header, and the approximately 10⁻⁵ case is separated into a callout. The assay, photofission and medicine energy bands agree, but astrophysics at 5-15 MeV is missing from the figure's applications list.
- [Two-arm synchronisation](../../../../he3/diagrams/two-arm-synchronisation.svg) matches §14's ~10 fs timing and the ~3 µm path in summary §10.2. It correctly splits inter-channel group delay from inter-arm jitter. The 1.06-1.21 GeV label is the upper-band reference design calculation, rather than the whole 1-30 MeV source tunability range.
- The common 1.5 × 10¹¹/s header is the pre-collimation optimistic case in §14.3. Neither sheet prints the narrowband comparison rate of 2.5 × 10⁷/s at 1% bandwidth. Their 100-500 TW labels inherit the summary's reference array case.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-77 | [00 Summary](../../../../he3/design/00-summary.md) §§3-4, 10.2, 12-14; [05 Gamma source](../../../../he3/design/05-gamma-source.md) §§2, 5.4, 6.2. |
| T2 | 78-121 | Facilities and published specifications from citation register. [05](../../../../he3/design/05-gamma-source.md) §6.2 and summary §14 use different total-flux cases under overlapping labels. |
| T3 | 122-209 | [03 Feasibility](../../../../he3/design/03-feasibility.md) Part 4, [02 Nuclear physics](../../../../he3/design/02-nuclear-physics.md) §4.3, public facility and data sources listed above. |
| T4 | 210-289 | [10 Economics](../../../../he3/design/10-economics.md) §4 and [00](../../../../he3/design/00-summary.md) §14; hypothetical use and unresolved market estimates. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | 03-feasibility Part 5 reassigned the production mission and recorded "Gamma source |  |
| 5 | T1 | section owning it. This one owns it: what the mission is, why inverse Compton scattering is the only |  |
| 6 | T1 | mechanism that serves it, where the instrument would sit against the two facilities that already exist, |  |
| 9 | T1 | Nothing here changes a verdict. The production verdict stands at 10⁹ to 10¹¹ short and is not revisited. |  |
| 15 | T1 | **Build a tunable, quasi-monochromatic, polarised gamma-ray source covering 1 to 30 MeV, by using the | L527 |
| 16 | T1 | coherently combined array to drive a laser-wakefield accelerator to 1.06-1.21 GeV and inverse-Compton | L527, L377 |
| 20 | T1 | array  -&gt;  coherent combining  -&gt;  two-arm split |  |
| 22 | T1 | drive arm  -&gt;  laser wakefield accelerator  -&gt;  1.06-1.21 GeV electrons | L527, L377 |
| 26 | T1 | collimator  -&gt;  1-30 MeV gamma beam  -&gt;  user | L527 |
| 29 | T1 | Drawn at `../diagrams/system-architecture.svg`. The two arms must |  |
| 30 | T1 | meet within about 10 fs, which is `../diagrams/two-arm-synchronisation.svg`. | L362 |
| 32 | T1 | **Two things survive 03-feasibility, and they are different in kind.** The learned |  |
| 33 | T1 | alignment control of 07-ai-control survives unconditionally, because it is valuable |  |
| 34 | T1 | to any large phase-locked array whatever that array is eventually pointed at, which is why Part 5 |  |
| 43 | T1 | electron frame by ~2γ, scatters approximately elastically there, and is shifted again by ~2γ on the way |  |
| 44 | T1 | back out. The two factors multiply: |  |
| 47 | T1 | E_γ ≈ 4 γ² E_L |  |
| 50 | T1 | At γ = 2,067 that turns a 1.204 eV photon into a 20.578 MeV one, a factor of 1.7 x 10⁷ in a single | L371, L534 |
| 51 | T1 | scattering event. 05-gamma-source §2 works the arithmetic and the recoil |  |
| 54 | T1 | Four properties follow from the kinematics, and the mission needs all four at once: |  |
| 59 | T1 | &#124; **Quasi-monochromatic** &#124; E(θ) ≈ 4γ²E_L / (1 + γ²θ²), so an aperture selects a band &#124; a continuum cannot tell you which photon energy caused what &#124; |  |
| 61 | T1 | &#124; **Collimated** &#124; emission into a cone of half-angle ~1/γ, 0.48 mrad at threshold &#124; the beam reaches a small sample without a collimator throwing most of it away &#124; |  |
| 63 | T1 | **No other mechanism gives all four.** Direct laser bremsstrahlung, costed in |  |
| 64 | T1 | 12-intensity-limits §6, gives about 260x the canonical rate before |  |
| 65 | T1 | collection in its working chain, and about 2x under its isotropic point-source cell reference. |  |
| 67 | T1 | continuum from zero to the electron energy, which disqualifies it for every application below except |  |
| 72 | T1 | it here, 13-neutron-free-routes §2 needs a band-limited source to keep the |  |
| 73 | T1 | lithium-7 window closed to neutrons, and 12-intensity-limits §6 rejects its own |  |
| 80 | T2 | Two facilities define the field. Both are Compton sources; neither is laser-wakefield driven. |  |
| 84 | T2 | &#124; Energy range &#124; 1-100 MeV &#124; 1-19.5 MeV &#124; 1-30 MeV &#124; | L542 |
| 85 | T2 | &#124; Bandwidth &#124; narrow, storage-ring FEL driven &#124; better than 0.5% relative &#124; uncosted, see Open questions &#124; | L542 |
| 86 | T2 | &#124; Polarisation &#124; polarised &#124; above 95% linear &#124; inherits the drive laser &#124; | L542 |
| 87 | T2 | &#124; Peak flux &#124; ~3 x 10¹⁰ γ/s near 10 MeV &#124; spectral density above 5 x 10³ photons/eV/s &#124; see below &#124; | L543, L540 |
| 89 | T2 | &#124; Status &#124; operating, ~1,500 h/yr for nuclear physics &#124; under construction, RF conditioning in 2026 &#124; design only &#124; |  |
| 91 | T2 | **Flux.** At the canonical 10⁻⁴ conversion, a 5 kW array puts 0.5 W into 20.578 MeV photons, which is | L534, L536 |
| 92 | T2 | **1.5 x 10¹¹ γ/s**, about five times the HIgS figure. That is the optimistic end and it must be quoted | L536 |
| 93 | T2 | as such: 05-gamma-source §6.2 works an illustrative calculation for this specific |  |
| 94 | T2 | machine and lands nearer 10⁻⁵, which puts the 5 kW case *below* HIgS and the 50 kW case about five times | L255, L534 |
| 98 | T2 | the range is wider than those two rows suggest. 05-gamma-source §6.2 reaches its |  |
| 100 | T2 | it lands on 2.5 x 10⁷ gamma photons per shot, a conversion of 4.1 x 10⁻⁵ against the scattering arm, and |  |
| 101 | T2 | at its assumed 100 Hz: |  |
| 105 | T2 | &#124; into the full 1/γ cone &#124; 2.5 x 10⁹ γ/s &#124; |  |
| 106 | T2 | &#124; **collimated to 1% bandwidth** &#124; **2.5 x 10⁷ γ/s** &#124; | L538 |
| 108 | T2 | **That collimated row is the only spectral-density figure the set contains, and it is the one that |  |
| 110 | T2 | emission. It has never been carried to this array's operating point, and the two estimates have never |  |
| 111 | T2 | been reconciled: one scales average power, the other models a single shot at a tenth the repetition |  |
| 115 | T2 | wakefield stage reaches 1 GeV in centimetres of plasma rather than tens of metres of accelerator, so the | L548, L248 |
| 124 | T3 | 03-feasibility Part 4 ranks four. The ranking is unchanged. What follows is what |  |
| 125 | T3 | each one actually needs and why this instrument answers it. |  |
| 130 | T3 | with itself. The IAEA Photonuclear Data Library 2019 carries 219 isotopes, of which 199 evaluations are |  |
| 131 | T3 | new and only 20 were retained from the 1999 library. Results from different laboratories for the same |  |
| 132 | T3 | nucleus show systematic discrepancies: Saclay (γ,1n) cross-sections run generally larger than Livermore's |  |
| 133 | T3 | while Saclay (γ,2n) run smaller, and the evaluators had to make recommendations to users about which to |  |
| 137 | T3 | and average flux matters far less than either. That is the one application where this machine's weakest |  |
| 138 | T3 | axis is also the axis nobody is asking about. 03-feasibility lists the binding |  |
| 142 | T3 | ⁴He(γ,n)³He cross-section whose 26.5 MeV laser-Compton tables differ by 2.26 / 0.8 = 2.825, and the instrument the programme would | L45, L33 |
| 147 | T3 | **Who uses it.** National nuclear data programmes and the IAEA Nuclear Data Section, whose 2016-2019 |  |
| 158 | T3 | to form by sequences of photodisintegration in stellar environments at 2 to 3.5 GK. Modelling that |  |
| 164 | T3 | and the field's own literature dates its progress over the last twenty years to the arrival of |  |
| 166 | T3 | which is the strongest evidence that another one would be used. |  |
| 184 | T3 | 03-feasibility calls it "marginal for a deployed portal". That judgement stands. |  |
| 187 | T3 | characterisation community. A deployed portal market exists in principle; nothing in this set costs one. |  |
| 198 | T3 | being demonstrated with electron linacs, and the demand is not in doubt: technetium-99m is used in |  |
| 199 | T3 | roughly 40,000 diagnostic scans a day in the United States alone, and the supply chain is fragile enough |  |
| 202 | T3 | But the photonuclear route's output is about **3,700 times lower than the neutron-induced fission route** |  |
| 204 | T3 | tens of kilowatts of beam. This system delivers watts of gamma power at 10⁻⁴ conversion, roughly five |  |
| 213 | T4 | here to sell by the thousand. Two facilities cover the world's demand for this beam class today, one of |  |
| 214 | T4 | them still commissioning, and HIgS delivers roughly 1,500 hours a year of nuclear-physics beam time |  |
| 215 | T4 | against a capability of more than 2,000. Beam time is allocated by a programme advisory committee against |  |
| 226 | T4 | physics departments rather than the number of national laboratories. That is a different market by two |  |
| 232 | T4 | **What this is not.** It is not a helium-3 business, it is not a power source, and it is not a route to |  |
| 233 | T4 | either. Those were assessed and closed in 03-feasibility, |  |
| 234 | T4 | 13-neutron-free-routes and 11-alternative-routes |  |
| 242 | T4 | - **IAEA Evaluated Photonuclear Data Library 2019** (IAEA/PD-2019), IAEA Nuclear Data Section. The |  |
| 243 | T4 | library, its 219 isotopes and the Saclay-Livermore discrepancy discussion. |  |
| 244 | T4 | - **IAEA Coordinated Research Project on Photonuclear Data**, 2016-2019. Its stated objectives are the |  |
| 257 | T4 | Several options have been examined in this set and only one of them is the mission. Recorded here |  |
| 262 | T4 | &#124; **Gamma source, photonuclear measurement** &#124; **the surviving mission** &#124; this section, 03 Part 5 &#124; |  |
| 263 | T4 | &#124; Learned coherent alignment control &#124; survives separately and unconditionally &#124; 07, 08 &#124; |  |
| 264 | T4 | &#124; He-3 by ⁴He photodisintegration &#124; closed, short by 10⁹ to 10¹¹ &#124; 03 &#124; |  |
| 265 | T4 | &#124; Multi-photon absorption &#124; closed permanently, on nuclear structure &#124; 03 Part 1 &#124; |  |
| 266 | T4 | &#124; He-3 by ⁶Li(p,α) with laser-driven protons &#124; open as a channel decision, closed as a business &#124; 13 §4 &#124; |  |
| 267 | T4 | &#124; He-3 production as a mission &#124; **closed** 2026-09-11; ⁶Li breeding kept as a finding &#124; 11 &#124; |  |
| 275 | T4 | 1.5 x 10¹¹ γ/s at 5 kW on the canonical 10⁻⁴ conversion, while | L536, L140 |
| 276 | T4 | 05-gamma-source §6.2 lands nearer 10⁻⁵ for this specific machine. The |  |
| 279 | T4 | HIgS and ELI-NP are specified on. 05-gamma-source §6.2 gives one worked |  |
| 280 | T4 | collimated figure, 2.5 x 10⁷ γ/s at 100 Hz into 1% bandwidth, and nothing scales it to the array's | L538, L86 |

87 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
