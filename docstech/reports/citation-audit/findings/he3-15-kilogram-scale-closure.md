# He-3 15 Kilogram-scale closure

Audit of [the design section](../../../../he3/design/15-kilogram-scale-closure.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- The isotope-rate, steady-state lifetime and inventory arithmetic agree with summary §15. The ITER inventory comparison has a primary operator source: the FAQ says the French authority will set the limit and it will not exceed 4 kg. The phrase ‘whole site licence’ is stronger than the FAQ evidence.
- Section 15.4 says the 3-30 kg/yr mission band is larger than the originating 50 g/day target. The old target is 18.25 kg/yr at 365 days, inside the band. The comparison is directionally true at the top of the band only. The canonical realistic shortfall remains 2.7 × 10¹¹ at the original target.
- Section 15.5 counts only the immediate D-D branch for its 22.2 MW comparison, while §11 credits helium-3 equivalents from both branches. Its 175 power-density ratio is a one-temperature model requiring separately pinned reactivities, species densities and a confinement comparison. It is not a machine performance result.
- Section 15.6 assumes 100 mb and constant stopping power. Section 13 uses a different cross-section and range model. The sections recover the same order-of-magnitude limit but the assumed model, not a tabulated thick-target yield, drives the difference.
- Using 7.1 × 10⁹ mol/yr and a 10⁻⁶ isotope fraction gives 14% for the 3 kg/yr case and 140% at 10⁻⁷. The arithmetic repeats §11.3.5. A global production-weighted isotope composition and cost study are missing, so the first case is a resource scenario rather than a production result.
- The Schwinger scale compares a hypothetical endpoint-shift estimate with onset of strong vacuum effects. It is not a hard non-existence bound on transient fields. The bare-rhenium example legitimately demonstrates a special-case ionisation effect, but the cited experiment does not establish the stated 1% or parts-in-10⁴ universal-style bounds for other nuclei.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 69-108, 134-152 | Evaluated tritium decay data and Schwinger scale | verified | NNDC adopted data show the half-life. The field scale follows from the expression used in §12 and CODATA constants. Tritium decay phase-space and external-field claims require their own modelling. [ENSDF](https://www.nndc.bnl.gov/ensnds/3/H/adopted.pdf), [NIST CODATA](https://www.nist.gov/programs-projects/codata-values-fundamental-physical-constants) |
| 89, 224, 347-349 | ITER design and about 4 kg maximum site inventory | verified | ITER's operator FAQ gives a prospective ceiling of 4 kg. The audit could not confirm an enacted permit condition from the Légifrance text. [ITER inventory FAQ](https://www.iter.org/faqs?thematic=75) |
| 154-165 | Bosch et al. fully ionised ¹⁸⁷Re bound-state beta decay | verified | Primary abstract reports 32.9 ± 2.0 yr for the bare ion and compares 42 Gyr for the atom. About 43 Gyr is consistent with the order-of-magnitude use. [Bosch et al.](https://doi.org/10.1103/PhysRevLett.77.5190) |
| 154-166 | 1% tritium ionisation effect and environment independence to parts in 10⁴ | unverifiable | No tritium-specific calculation or study is named. The cited rhenium measurement cannot establish the generalisation. |
| 217-225 | D-T/D-D Maxwellian reactivities near 50 keV | unverifiable | The numbers lack a pinned dataset, branch sum and temperature convention. The Bosch-Hale model is a relevant comparison source, but the repository provides no basis for attributing its exact two inputs to that fit. [Bosch and Hale record](https://inis.iaea.org/records/4crxt-2ed10) |
| 231-262, 333-339 | Assumed lithium stopping power and numerical cross-section | unverifiable | The section explicitly uses round assumptions. It does not trace them to measured data. [NACRE II experimental-data catalogue](https://www.astro.ulb.ac.be/nacreii/html/6lipa3he.html), [NIST stopping database](https://physics.nist.gov/PhysRefData/Star/Text/PSTAR-t.html) |
| 267-288 | Natural helium isotope abundance and commodity output | unverifiable | §11.3.5 gives the internal model inputs. USGS measures total commodity output with year and unit definitions but no global isotope composition. [USGS commodity data](https://catalog.data.gov/dataset/mineral-commodity-summaries-2025-helium-data-release) |

## Diagram comparison

No drawing is linked from this section. Mission comparisons and local model equations appear in the numeric ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-61 | [00 Summary](../../../../he3/design/00-summary.md) §§8, 15 and [01 Overview](../../../../he3/design/01-overview.md) §1.4; local mission assumptions and channel definitions. |
| T2 | 62-129 | [11 Alternative routes](../../../../he3/design/11-alternative-routes.md) §§2.2-2.3 and [00](../../../../he3/design/00-summary.md) §§6, 15; local equilibrium calculation and ITER comparison. |
| T3 | 130-167 | ENSDF, Bosch et al. and CODATA in citation register; field-shift estimate is local and lacks a field-interaction model. |
| T4 | 168-229 | [02 Nuclear physics](../../../../he3/design/02-nuclear-physics.md), [03 Feasibility](../../../../he3/design/03-feasibility.md), [00](../../../../he3/design/00-summary.md) §§4, 13, 15; local immediate-branch fusion and confinement example. |
| T5 | 230-266 | [13 Neutron-free routes](../../../../he3/design/13-neutron-free-routes.md) §4.2 gives a separate estimate. [00](../../../../he3/design/00-summary.md) §15 gives the §15 result. The quoted stopping power and cross-section are assumptions. |
| T6 | 267-353 | [11](../../../../he3/design/11-alternative-routes.md) §§3.4-3.5 and [00](../../../../he3/design/00-summary.md) §15; local resource upper-envelope calculation. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | 03-feasibility closed the laser photodisintegration route. |  |
| 4 | T1 | 11-alternative-routes worked the lithium-6 route in full and recommended it |  |
| 5 | T1 | as the strongest option in this repository. 13-neutron-free-routes found |  |
| 6 | T1 | two routes that make no free neutron at all. Each of those assessments answered the question "what is |  |
| 10 | T1 | This section answers that one. It fixes the mission at 3 to 30 kg/yr, enumerates every way a | L635, L577 |
| 11 | T1 | helium-3 nucleus can come into existence, and closes each in turn. **The answer is that no route in |  |
| 12 | T1 | this repository reaches the mission, and one route outside it does.** The reason is not engineering |  |
| 13 | T1 | immaturity in any of the four cases: three are closed by constants of nature and the fourth by the |  |
| 16 | T1 | The section exists because the question keeps being re-asked. Anyone who proposes breeding helium-3 |  |
| 24 | T1 | 01-overview §1.4 derives the canonical demand figure: **about 90 kg of helium-3 per | L576, L267 |
| 30 | T1 | 3 kg/yr  / 90 kg per GW(e)-yr  =  0.033 GW(e)  =  33 MW(e) |  |
| 31 | T1 | 30 kg/yr / 90 kg per GW(e)-yr  =  0.333 GW(e)  =  333 MW(e) | L577 |
| 34 | T1 | **So the mission band is 3 to 30 kg/yr**, which fuels 33 to 333 MW(e) of D-³He plant. This is the | L577, L635 |
| 35 | T1 | same order as the originating concept note's 50-100 g/day target, which §1.4 records as 18 to 37 kg/yr, | L145, L156 |
| 36 | T1 | so the band is not a new ambition. It is the old one, restated in the unit a customer buys in. |  |
| 38 | T1 | Against it, the best route in this repository produces **12 g/yr** (00-summary §8). |  |
| 39 | T1 | The gap is a factor of 250. |  |
| 46 | T1 | Helium-3 is two protons and one neutron, so a route must either remove a neutron from something with |  |
| 47 | T1 | one more, convert a neutron to a proton, assemble it from lighter nuclei, or find one that already |  |
| 52 | T1 | &#124; A &#124; Convert a neutron to a proton in ³H &#124; Li-6 breeding, fission, hybrids, spallation, ⁷Li(γ,t) &#124; §3, the decay constant &#124; |  |
| 55 | T1 | &#124; D &#124; Find helium-3 that already exists &#124; natural helium, lunar regolith &#124; §7, the size of the resource &#124; |  |
| 57 | T1 | There is no fifth origin. Every proposal that has been put to this programme, including every one |  |
| 58 | T1 | raised while this section was being written, falls into one of these four. |  |
| 71 | T2 | decay constant from 11-alternative-routes §2.3: |  |
| 74 | T2 | lambda = ln2 / 12.32 yr = 0.0563 /yr | L578 |
| 75 | T2 | mean holding time = 1 / 0.0563 = 17.8 yr | L579 |
| 78 | T2 | Tritium and helium-3 have the same molar mass to four figures, 3.016 g/mol, so the relation collapses | L586 |
| 81 | T2 | &gt; **Tritium held, in kg, is the helium-3 production rate in kg/yr multiplied by 17.8.** | L585, L579 |
| 85 | T2 | &#124; He-3 produced &#124; Tritium held at all times &#124; Comparison &#124; |  |
| 87 | T2 | &#124; 12 g/yr (the repository's best route) &#124; 0.21 kg &#124; a licensable research inventory &#124; |  |
| 88 | T2 | &#124; 60 g/yr (the same route at its 5% capture case) &#124; 1.1 kg &#124; still a research-scale inventory &#124; | L261, L270 |
| 89 | T2 | &#124; **3 kg/yr (mission floor)** &#124; **53.4 kg** &#124; an order of magnitude above a large fusion facility &#124; | L580 |
| 90 | T2 | &#124; 30 kg/yr (mission ceiling) &#124; 534 kg &#124; not licensable to any private entity &#124; | L635, L577 |
| 95 | T2 | 53.4 kg = 3 kg/yr × 17.8 yr | L580, L579 |
| 99 | T2 | proportion to success: a design that doubles its helium-3 output doubles the inventory that makes it |  |
| 102 | T2 | Two consequences follow that are easy to miss: |  |
| 105 | T2 | ages, that place holds 53 kg, and that place is the one producing the helium-3. Splitting breeding |  |
| 107 | T2 | - **The 17.8 yr holding time is also a ramp.** A plant started today delivers 23.5% of its nameplate | L579 |
| 108 | T2 | rate at year ten and 40.0% at year twenty (11-alternative-routes §2.3). |  |
| 109 | T2 | Adding a decade of licensing and construction puts the first meaningful inventory beyond 2050. |  |
| 114 | T2 | plasma, keeping the helium-3 and destroying the inventory. **No fusion reaction converts tritium into |  |
| 115 | T2 | helium-3.** The candidates, with their products: |  |
| 117 | T2 | &#124; Reaction &#124; Products &#124; Helium-3 yield &#124; |  |
| 120 | T2 | &#124; T + T &#124; ⁴He + 2n &#124; none; two tritons are consumed &#124; |  |
| 121 | T2 | &#124; D + ³He &#124; ⁴He + p &#124; negative; it consumes helium-3 &#124; |  |
| 122 | T2 | &#124; T -&gt; ³He + e⁻ + ν̄ &#124; beta decay, 12.32 yr &#124; **the only route, and it is not a fusion reaction** &#124; | L578 |
| 124 | T2 | Beta decay is the sole mechanism. So burning a triton does not preserve a helium-3 atom, it destroys |  |
| 125 | T2 | the only thing that was ever going to become one, and the output falls by exactly as much as the |  |
| 133 | T3 | because both are proportional to 1/λ. It is the correct lever and it is not available. |  |
| 138 | T3 | tritium is slow because its beta endpoint is only 18.6 keV, one of the smallest known, with phase |  |
| 141 | T3 | Granting a mechanism for the sake of argument, the field needed to double the rate by shifting the |  |
| 145 | T3 | fractional shift to double a Q⁵ rate = 2^0.2 - 1 = 0.149 |  |
| 146 | T3 | 0.149 × 18.6 keV = 2.77 keV |  |
| 147 | T3 | 2,770 V / 2.0 × 10⁻¹⁵ m = 1.39 × 10¹⁸ V/m |  |
| 151 | T3 | 1.32 × 10¹⁸ V/m. The required field is 1.05 times it, so it is not a field that can exist, and any | L507 |
| 154 | T3 | One genuine effect deserves recording, because it is large and it is the thing this idea is reaching |  |
| 156 | T3 | the daughter, adding the binding energy to the phase space. For bare ¹⁸⁷Re the measured half-life falls |  |
| 157 | T3 | from about 43 billion years to about 33 years, a factor of order 10⁹. It pays only where the endpoint |  |
| 158 | T3 | is comparable to atomic energies: ¹⁸⁷Re has a 2.47 keV endpoint, so tens of eV is a large fractional |  |
| 159 | T3 | change, whereas tritium's 18.6 keV endpoint makes the same trick worth of order 1% in rate. Electron | L238 |
| 163 | T3 | For a beta-minus emitter with an endpoint far above atomic energy scales, the half-life is |  |
| 164 | T3 | environment-independent to parts in 10⁴. |  |
| 170 | T4 | This is the route the programme was built on, and it is closed twice over. |  |
| 172 | T4 | 13-neutron-free-routes §1 records the structural problem: the ⁴He(γ,p)³H |  |
| 173 | T4 | channel opens at 19.814 MeV, which is 0.764 MeV **below** the 20.578 MeV helium-3 channel, so the | L451, L53 |
| 174 | T4 | proton channel is always open when the helium-3 channel is. A helium-4 target cannot be operated in a |  |
| 177 | T4 | The rate verdict belongs to 03-feasibility and is unchanged here: short of the |  |
| 178 | T4 | originating target by 2.7 × 10¹¹ at the canonical realistic rate. Against the mission band of this | L157, L147 |
| 185 | T4 | D-D fusion is the one route that produces helium-3 **directly**, with no tritium intermediate, no |  |
| 186 | T4 | 17.8 yr holding time and no inventory: | L579 |
| 189 | T4 | D + D  -&gt;  ³He + n   (3.27 MeV)   about half of reactions |  |
| 190 | T4 | D + D  -&gt;  T   + p   (4.03 MeV)   about half of reactions |  |
| 193 | T4 | It escapes every objection in §3. The fusion power needed is startlingly small. Taking the helium-3 |  |
| 194 | T4 | branch as half of all D-D reactions, and 3.65 MeV as the mean energy released per reaction: |  |
| 197 | T4 | 3,000 g/yr / 3.016 g/mol = 995 mol/yr | L586 |
| 198 | T4 | 995 mol/yr × 6.022 × 10²³ /mol = 5.99 × 10²⁶ atoms/yr |  |
| 199 | T4 | D-D reactions = 2 × 5.99 × 10²⁶ = 1.20 × 10²⁷ /yr |  |
| 200 | T4 | per second = 1.20 × 10²⁷ / 3.156 × 10⁷ = 3.80 × 10¹⁹ /s |  |
| 201 | T4 | 3.80 × 10¹⁹ × 3.65 MeV × 1.602 × 10⁻¹³ J/MeV = 2.22 × 10⁷ W |  |
| 204 | T4 | **22.2 MW of D-D fusion power would supply the mission floor.** The obstacle is the gain at which that | L581 |
| 207 | T4 | &#124; Machine gain Q(D-D) &#124; Input power for 3 kg/yr &#124; |  |
| 209 | T4 | &#124; 0.001 &#124; 22,200 MW &#124; |  |
| 210 | T4 | &#124; 0.01 &#124; 2,220 MW &#124; |  |
| 211 | T4 | &#124; 0.1 &#124; 222 MW &#124; |  |
| 212 | T4 | &#124; 1.0 &#124; 22 MW &#124; |  |
| 214 | T4 | And D-D is far harder than D-T at the same conditions. Using Maxwellian reactivities near 50 keV, with |  |
| 215 | T4 | the factor of two that like-species reactions gain from the n²/2 density term: |  |
| 218 | T4 | 8.7 × 10⁻²² / 1.2 × 10⁻²³ = 72.5          reactivity ratio |  |
| 219 | T4 | 17.6 / 3.65 = 4.82                        energy per reaction ratio |  |
| 220 | T4 | 72.5 × 4.82 / 2 = 175                     D-T power density advantage |  |
| 223 | T4 | So **Q(D-D) = 0.1 demands roughly the confinement quality of Q(D-T) = 17.5**, which is well beyond |  |
| 232 | T5 | 13-neutron-free-routes §4 identifies this reaction and it is the most |  |
| 233 | T5 | attractive on paper anywhere in the set: direct helium-3, no tritium, no free neutron, exothermic at |  |
| 234 | T5 | Q = +4.02 MeV, and MeV protons rather than a GeV accelerator. |  |
| 238 | T5 | they undergo nuclear reactions**, so the reactions-per-incident-particle yield is pinned near 10⁻⁴ |  |
| 239 | T5 | whatever the beam. For 95% enriched lithium metal and a 2 MeV proton, taking 100 MeV cm²/g as the mass |  |
| 240 | T5 | stopping power and 100 mb as the cross-section: |  |
| 243 | T5 | 0.534 g/cm³ / 6.05 g/mol × 6.022 × 10²³ /mol × 0.95 = 5.05 × 10²² /cm³ |  |
| 244 | T5 | range = 2 MeV / (100 MeV cm²/g × 0.534 g/cm³) = 0.0375 cm |  |
| 245 | T5 | yield = 0.0375 cm × 5.05 × 10²² /cm³ × 1.0 × 10⁻²⁵ cm² = 1.89 × 10⁻⁴ |  |
| 246 | T5 | beam energy per atom = 2 MeV / 1.89 × 10⁻⁴ = 10,580 MeV |  |
| 249 | T5 | **About 10.6 GeV of beam per helium-3 atom, to liberate a reaction energy of 4.02 MeV**, an energy | L582 |
| 250 | T5 | return of order 10⁻⁴. The nominal exothermicity is irrelevant because the beam pays for stopping, not |  |
| 253 | T5 | &#124; Assumed cross-section &#124; Beam energy per atom &#124; Input power for 3 kg/yr &#124; | L582 |
| 255 | T5 | &#124; 10 mb &#124; 106 GeV &#124; 322 GW &#124; |  |
| 256 | T5 | &#124; 100 mb &#124; 10.6 GeV &#124; 32 GW &#124; | L582 |
| 257 | T5 | &#124; 1,000 mb, generous &#124; 1.1 GeV &#124; 3.2 GW &#124; |  |
| 259 | T5 | This reproduces the independently derived rate in 13-neutron-free-routes |  |
| 269 | T6 | 11-alternative-routes §3.4 closes lunar regolith on thermal grounds alone, |  |
| 270 | T6 | at 16 to 39 MWh per gram merely to heat the regolith enough to release the implanted helium, before |  |
| 273 | T6 | Natural helium is different, and it is the one route in this assessment that reaches 3 kg/yr. | L583 |
| 274 | T6 | 11-alternative-routes §3.5 gives world helium production as |  |
| 275 | T6 | 7.1 × 10⁹ mol/yr and the contained helium-3 as 2.2 kg/yr at an abundance of 10⁻⁷ and 21.5 kg/yr at |  |
| 276 | T6 | 10⁻⁶. The fraction of that stream the mission floor would consume: |  |
| 279 | T6 | at 10⁻⁶: 995 mol/yr / (7.1 × 10⁹ mol/yr × 1.0 × 10⁻⁶) = 0.140 |  |
| 280 | T6 | at 10⁻⁷: 995 mol/yr / (7.1 × 10⁹ mol/yr × 1.0 × 10⁻⁷) = 1.40 |  |
| 283 | T6 | **So 3 kg/yr means isotopically processing 14% of world helium production at the optimistic abundance, | L583 |
| 284 | T6 | and more than all of it at the pessimistic one.** The abundance therefore decides whether the route |  |
| 287 | T6 | What makes it the strongest of the four regardless is that the physics is already free. There is no |  |
| 289 | T6 | helium-3 as a thermodynamic consequence of separating helium at all, because helium-3 boils at 3.19 K |  |
| 290 | T6 | against helium-4's 4.22 K. Per-stage separation factors for cryogenic helium distillation are large |  |
| 302 | T6 | **No route assessed in this repository reaches 3 kg/yr of helium-3, and the reasons are categorical | L583 |
| 307 | T6 | &#124; A, tritium decay &#124; reachable in principle, unlicensable in practice: 53.4 kg of tritium held &#124; the decay constant, a weak-interaction property &#124; | L580 |
| 308 | T6 | &#124; B, ⁴He(γ,n) &#124; short by more than 10¹¹, and co-produces tritium by construction &#124; threshold physics and the lower proton channel &#124; |  |
| 309 | T6 | &#124; C, D-D fusion &#124; 22.2 MW of fusion power, but at Q(D-D) equivalent to Q(D-T) = 17.5 &#124; circular; it needs the fusion it substitutes for &#124; | L581 |
| 310 | T6 | &#124; C, ⁶Li(p,α) &#124; 32 GW of beam power for 3 kg/yr &#124; thick-target yield near 10⁻⁴ &#124; | L582 |
| 311 | T6 | &#124; D, extraction &#124; **14% of world helium production at 10⁻⁶ abundance** &#124; the size of the natural gas industry &#124; | L583 |
| 313 | T6 | Three implications follow, and they are the reason this section is worth its length: |  |
| 315 | T6 | 1. **Fission has no path to kilogram-scale helium-3.** Its only access is family A, and family A is |  |
| 316 | T6 | closed by a constant of nature. The absence of breeder reactors supplying helium-3 is not an |  |
| 318 | T6 | 2. **A fusion developer's helium-3 strategy is offtake plus its own D-D breeding**, not a reactor. |  |
| 321 | T6 | verdict is on one mission, reached by arithmetic. 14-surviving-mission |  |
| 324 | T6 | The lithium-6 route remains what 11-alternative-routes §4 says it is: the |  |
| 325 | T6 | strongest helium-3 option in this repository, and the right answer for the existing |  |
| 327 | T6 | the one it is sized for, and that no amount of scaling moves it to the other one. |  |
| 333 | T6 | - [ ] **The ⁶Li(p,α)³He cross-section used in §6 is assumed at 100 mb, not read.** The same gap is |  |
| 334 | T6 | recorded in 13-neutron-free-routes. The conclusion survives three |  |
| 337 | T6 | - [ ] **The proton mass stopping power in §6 is a round 100 MeV cm²/g rather than a tabulated value.** |  |
| 338 | T6 | A stopping-power table for lithium at 0.5 to 3 MeV would replace both it and the single-energy |  |
| 340 | T6 | - [ ] **The helium-3 abundance in natural helium is the number that decides whether §7 has a route at |  |
| 342 | T6 | per field and vary with the radiogenic helium-4 fraction, so a single world figure may not be the |  |
| 345 | T6 | comparison optimises each reaction over its own temperature profile and confinement, and 175 is |  |
| 346 | T6 | an estimate of the penalty rather than a calculated one. |  |
| 347 | T6 | - [ ] **The ITER site tritium inventory used for comparison in 00-summary §15 is |  |
| 348 | T6 | quoted from memory at about 4 kg and has not been verified against a licensing document.** It | L580 |

145 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
