# He-3 11 Alternative routes

Audit of [the design section](../../../../he3/design/11-alternative-routes.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- The nominal equilibrium yield agrees with the range in summary §6 and the cost cases in §10. Estimated capture fractions are inputs. The thermal cross-section alone cannot establish either capture fraction or a VHTR-specific inventory.
- The section uses deposition, target placement, leakage and reactivity proxies as planning assumptions. The derivations at §2.4 show limiting neutron counts. A count divided by the fission-chain requirement cannot establish a pcm penalty for a spatially changing reactor.
- Section 11's rough three-way taxonomy is superseded in detail by the four origins in §15. The 3.7 MW per kilogram-year D-D estimate in §11.3.3 credits the tritium branch after decay. §15.5's 22.2 MW for three kilograms per year counts the direct branch only, which explains the apparent factor-of-two discrepancy.
- Section 11.3.5's natural-helium cases are arithmetic scenarios, with the assumed total stream and isotope fractions as separate inputs. The USGS reports commodity output rather than production-weighted isotope concentrations. The quoted isotope fractions need field-weighted data before making a yield statement.
- The lithium graphite specification and the source-minimisation policy are quoted from VHTR §06. There is a real policy conflict, and the estimated increment remains conditional. The closing recommendation predates the subsequent decision to close the production mission as stated in summary §11.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 38-46 | ENSDF tritium half-life | verified | The adopted data document the 12.32 yr value. [NNDC adopted levels](https://www.nndc.bnl.gov/ensnds/3/H/adopted.pdf) |
| 38-46 | ENDF/B lithium-6 thermal capture | unverifiable | The [evaluated-library portal](https://www.nndc.bnl.gov/endf/) is real. The repository does not pin a library release, evaluation record or point energy for its rounded figure. |
| 128-147, 196-215, 238-292, 309-322 | VHTR neutronics, materials, fuel cycle and economics | verified | The internal [neutronics](../../../../vhtr/design/04-neutronics.md), [materials](../../../../vhtr/design/06-materials.md), [fuel cycle](../../../../vhtr/design/10-fuel-cycle.md) and [economics](../../../../vhtr/design/12-economics.md) provide design assumptions. They do not supply a model of the proposed modification. |
| 324-351 | Watts Bar precedent and historical US supply | verified | DOE/NNSA identifies Watts Bar as a production programme and documents isotope recovery elsewhere in the programme. This does not prove all present world supply is from the US stockpile. [DOE/NNSA stewardship plan](https://www.energy.gov/documents/fy2022ssmppdf) |
| 24, 355-380 | SNS operating-scale beam | verified | ORNL specifies a design beam of 1.4 MW at 1 GeV. The blanket fraction, inferred yield and site electrical draw are separate §11 scenario assumptions. [ORNL accelerator design](https://impact.ornl.gov/en/publications/the-spallation-neutron-source-accelerator-system-design/) |
| 414-434 | Mare concentration and lunar extraction energy | unverifiable | The internal cross-reference is §01.2.1. The original Wisconsin paper establishes the lunar concept and models a substantially different energy budget. It cannot be used to verify §11's selected concentrations, heating and recovery assumptions together. [Wittenberg et al.](https://wx1.ans.org/pubs/journals/fst/a_24972) |
| 439-460 | World helium output and 10⁻⁷ to 10⁻⁶ isotope fraction | unverifiable | The output scenario is compatible with historic commodity scale, but the source year is unspecified. Isotope ratios vary by geology and the assumed endpoints are not a measured global average. [USGS commodity data](https://catalog.data.gov/dataset/mineral-commodity-summaries-2025-helium-data-release), [USGS isotope tracers](https://wwwrcamnl.wr.usgs.gov/isoig/period/he_iig.html) |

## Diagram comparison

No drawing is linked from this section. The route comparison, yields and model equations are included in the ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-51 | [00 Summary](../../../../he3/design/00-summary.md) §§4, 6, 8, 15; nuclear data and independently assumed reaction scenarios. |
| T2 | 52-125 | Local fission count, inventory and continuous-decay model; [00](../../../../he3/design/00-summary.md) §6 carries the equilibrium case and decay timescale; comparison §15. |
| T3 | 126-234 | [VHTR §04](../../../../vhtr/design/04-neutronics.md), [§06](../../../../vhtr/design/06-materials.md) and [§10](../../../../vhtr/design/10-fuel-cycle.md); local placeholder sizing and model bounds. No neutronics calculation supplied. |
| T4 | 235-338 | [VHTR materials](../../../../vhtr/design/06-materials.md) and [economics](../../../../vhtr/design/12-economics.md); [10 Economics](../../../../he3/design/10-economics.md) §§2-3; source-term and market sensitivity estimates. |
| T5 | 339-411 | Current market and national precedent exceptions in the citation register; local accelerator and fusion arithmetic, with [15](../../../../he3/design/15-kilogram-scale-closure.md) §5 for the direct-only D-D comparison. |
| T6 | 412-461 | [01 Overview](../../../../he3/design/01-overview.md) §2.1 concentration assumption; local extraction calculations repeated in [15](../../../../he3/design/15-kilogram-scale-closure.md) §7 and [00](../../../../he3/design/00-summary.md) §15. |
| T7 | 462-549 | Local conditional recommendation and unsolved model requirements; decision state in [00](../../../../he3/design/00-summary.md) §11. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | 03-feasibility establishes that the laser photodisintegration route cannot produce |  |
| 4 | T1 | useful quantities of helium-3. This section asks the question that follows: if the mission is |  |
| 5 | T1 | helium-3 rather than a laser array, what actually works? It compares every route that has been |  |
| 6 | T1 | proposed or demonstrated, works the lithium-6 route through in full because that is the one this |  |
| 14 | T1 | Every route to helium-3 is either a neutron route (make tritium, wait for it to decay), a fusion route |  |
| 15 | T1 | (make helium-3 directly in a plasma), or an extraction route (find helium-3 that already exists and |  |
| 17 | T1 | first two hybridised. |  |
| 21 | T1 | &#124; **Laser photodisintegration** (this programme) &#124; ≤ 0.240 g/yr at an unreachable 100% efficiency (5 kW array); **6.78 × 10⁻⁸ g/yr (68 ng/yr)** realistically &#124; concept &#124; moderate capital, no saleable product &#124; | L260, L259 |
| 22 | T1 | &#124; **Li-6(n,α)T in a 100 MW(th) VHTR** &#124; **12 to 60 g/yr** at 1 to 5% neutron capture &#124; established physics, engineering problem &#124; hosted on a plant built and paid for by electricity sales &#124; | L261, L270 |
| 24 | T1 | &#124; Accelerator-driven spallation + Li blanket &#124; ~14 g/yr from a 1.4 MW proton beam &#124; proven components, never built for this &#124; large capital, consumes ~5 MW rather than exporting any &#124; |  |
| 25 | T1 | &#124; D-D fusion, He-3 branch &#124; ~1 kg/yr from ~3.7 MW of fusion power &#124; no net-energy reactor exists &#124; circular: needs the thing the helium-3 was for &#124; |  |
| 26 | T1 | &#124; Lunar regolith mining &#124; 18 to 45 kg per km² stripped to 3 m &#124; speculative &#124; extreme logistics; a mining problem, not a physics one &#124; |  |
| 27 | T1 | &#124; Separation from terrestrial helium &#124; 2 to 20 kg/yr bounded by world helium production &#124; partly done today &#124; modest, but bounded by the helium market &#124; |  |
| 29 | T1 | Two observations before the detail. First, **the existing world supply of helium-3, at single kilograms |  |
| 31 | T1 | the table except the last two is an attempt to reproduce that supply without the weapons programme |  |
| 40 | T1 | ⁶Li  +  n   →   ⁴He  +  T          (thermal σ = 940 barns, Q = 4.78 MeV) |  |
| 41 | T1 | T          →   ³He  +  e⁻  +  ν̄   (β⁻, half-life 12.32 yr) | L578 |
| 44 | T1 | Both steps are settled physics. The first has one of the largest thermal neutron cross-sections of any |  |
| 45 | T1 | light nucleus, which is why lithium-6 is used as a neutron absorber, a neutron detector and a fusion |  |
| 46 | T1 | breeding material. The second is the mechanism that produced every gram of helium-3 in circulation |  |
| 50 | T1 | a bookkeeping one.** See §2.3. |  |
| 56 | T2 | **Fission rate.** At 200 MeV per fission, which is 200 × 1.602 × 10⁻¹³ = 3.204 × 10⁻¹¹ J: |  |
| 59 | T2 | 3.12 × 10¹⁸ fissions/s = 1.00 × 10⁸ W / 3.204 × 10⁻¹¹ J |  |
| 62 | T2 | **Neutron production.** At 2.43 neutrons per fission: |  |
| 65 | T2 | 7.58 × 10¹⁸ n/s = 3.12 × 10¹⁸ × 2.43 |  |
| 68 | T2 | **Tritium production at 1% capture in lithium targets:** | L270 |
| 71 | T2 | 7.58 × 10¹⁶ T/s  ×  3.156 × 10⁷ s/yr  =  2.39 × 10²⁴ atoms/yr |  |
| 72 | T2 | 2.39 × 10²⁴ / 6.022 × 10²³           =  3.97 mol/yr |  |
| 75 | T2 | **Helium-3 at equilibrium**, at 3.016 g/mol: | L586 |
| 78 | T2 | 3.97 mol/yr × 3.016 g/mol = 12.0 g/yr | L586 |
| 81 | T2 | &#124; Capture fraction &#124; Tritium bred &#124; He-3 at equilibrium &#124; Equilibrium tritium held on site &#124; |  |
| 83 | T2 | &#124; 1% &#124; 3.97 mol/yr &#124; **12.0 g/yr** &#124; 70.6 mol = 213 g ≈ 2.1 × 10⁶ Ci &#124; |  |
| 84 | T2 | &#124; 5% &#124; 19.9 mol/yr &#124; **59.9 g/yr** &#124; 353 mol = 1.07 kg ≈ 1.0 × 10⁷ Ci &#124; |  |
| 86 | T2 | The equilibrium inventory is the production rate divided by the decay constant, λ = ln2/12.32 yr = | L578 |
| 87 | T2 | 0.0563 /yr, and it is not a footnote. **At the 5% end the plant holds of order a kilogram of tritium | L578 |
| 89 | T2 | research facility is licensed for, sitting on a 100 MW(th) power reactor that was designed to have |  |
| 94 | T2 | The tritium has to decay before there is any helium-3, and it decays on its own schedule. The |  |
| 95 | T2 | cumulative helium-3 recoverable after t years of steady breeding is |  |
| 98 | T2 | N₃(t) = P·t − (P/λ)·(1 − e^(−λt)) |  |
| 101 | T2 | where P is the tritium production rate. At 1% capture (P = 3.97 mol/yr, P/λ = 70.6 mol): | L270 |
| 103 | T2 | &#124; Plant age &#124; He-3 if decay were instant &#124; He-3 actually recoverable &#124; Fraction realised &#124; |  |
| 105 | T2 | &#124; 1 yr &#124; 12.0 g &#124; **0.33 g** &#124; 2.7% &#124; |  |
| 106 | T2 | &#124; 2 yr &#124; 24.0 g &#124; 1.30 g &#124; 5.4% &#124; |  |
| 107 | T2 | &#124; 5 yr &#124; 59.9 g &#124; 7.7 g &#124; 12.8% &#124; |  |
| 108 | T2 | &#124; 10 yr &#124; 120 g &#124; 28.2 g &#124; 23.5% &#124; |  |
| 109 | T2 | &#124; 20 yr &#124; 240 g &#124; 95.8 g &#124; 39.9% &#124; |  |
| 110 | T2 | &#124; 40 yr &#124; 479 g &#124; 289 g &#124; 60.3% &#124; |  |
| 111 | T2 | &#124; 60 yr &#124; 719 g &#124; 513 g &#124; 71.4% &#124; |  |
| 113 | T2 | **The economic implication is the point of the table.** The 12.0 g/yr headline figure is a steady-state |  |
| 114 | T2 | rate that is approached asymptotically over roughly three tritium half-lives, and the first decade of |  |
| 115 | T2 | operation delivers under a quarter of it. A financial model that books 12 g/yr from commissioning |  |
| 116 | T2 | overstates the first ten years' output by a factor of four. In the meantime the plant is holding, and |  |
| 117 | T2 | paying to contain, an ever-growing tritium inventory that reaches 213 g at equilibrium and is a cost |  |
| 120 | T2 | There is one consolation, and it is how the existing supply chain already works: **the ageing happens |  |
| 121 | T2 | in a tritium store, not in the reactor.** Helium-3 accumulating in a tritium reservoir has to be |  |
| 123 | T2 | helium-3 is a by-product of storing tritium, not a separate process step, and the stripping is routine |  |
| 124 | T2 | practice. The asset being built is a tritium inventory; the helium-3 falls out of holding it. |  |
| 131 | T3 | Of the 2.43 neutrons produced per fission, exactly 1.000 must go on to cause the next fission for the |  |
| 132 | T3 | reactor to stay critical. The remaining 1.43 are already spent: capture in U-238 (useful, it makes |  |
| 133 | T3 | Pu-239), capture in fission products, capture in graphite and structure, and leakage from the core |  |
| 134 | T3 | (04-neutronics). |  |
| 138 | T3 | &#124; 1% &#124; 0.0243 &#124; up to 2,430 pcm &#124; |  |
| 139 | T3 | &#124; 5% &#124; 0.1215 &#124; up to 12,150 pcm &#124; |  |
| 142 | T3 | VHTR's stated budget - k-effective ≥ 1.05 at beginning of life, about 4% Δk/k of xenon to override and |  |
| 143 | T3 | a 3 to 6% burnup swing to accommodate - a worst-case 2,430 pcm is affordable but not free, and a |  |
| 144 | T3 | worst-case 12,150 pcm is flatly unaffordable. |  |
| 146 | T3 | **So the 59.9 g/yr figure at 5% capture is only reachable if the neutrons come from what was being | L270, L261 |
| 148 | T3 | central design question. A reflected graphite core loses a genuine 10 to 15% of its neutron budget to |  |
| 149 | T3 | graphite capture and leakage, so there is real waste to recover; whether 5% of the total can be | L270, L261 |
| 150 | T3 | recovered from it is a Monte Carlo question and nothing here settles it. The 1% case, and the 12.0 g/yr | L270 |
| 153 | T3 | Two secondary costs, both quantifiable and neither alarming: |  |
| 155 | T3 | - **Target heat.** Li-6(n,α)T releases 4.78 MeV. At 1% capture that is | L270 |
| 156 | T3 | 7.58 × 10¹⁶ × 4.78 × 1.602 × 10⁻¹³ = **58 kW**, and 290 kW at 5%. Negligible against 100 MW(th) for | L261 |
| 168 | T3 | candidate alongside Li₂TiO₃ and Li₄SiO₄. It melts near 1700 °C, so it survives VHTR core temperatures |  |
| 171 | T3 | **How much lithium.** Capture rate is N·σ·φ. Assuming a reflector thermal flux of 10¹³ n/cm²/s, which |  |
| 175 | T3 | N(Li-6) = 7.58 × 10¹⁶ / (940 × 10⁻²⁴ cm² × 10¹³ cm⁻²s⁻¹) = 8.06 × 10²⁴ atoms = 13.4 mol |  |
| 178 | T3 | That is 80.5 g of lithium-6. The interesting question is what it is diluted in. |  |
| 180 | T3 | &#124; Lithium specification &#124; Ceramic mass &#124; Ceramic volume &#124; Li-6 mean free path in the ceramic &#124; |  |
| 182 | T3 | &#124; Fully Li-6 enriched LiAlO₂ &#124; 0.87 kg &#124; 0.34 L &#124; **0.44 mm** &#124; |  |
| 183 | T3 | &#124; Natural lithium LiAlO₂ (7.6% Li-6) &#124; 11.6 kg &#124; 4.5 L &#124; 5.9 mm &#124; |  |
| 185 | T3 | **Self-shielding, not lithium mass, sets the target geometry.** At 940 barns a fully enriched pellet is |  |
| 186 | T3 | opaque to thermal neutrons within half a millimetre, so all the capture happens in a thin skin and the |  |
| 190 | T3 | Dilution has an advantage worth stating explicitly: **natural lithium works.** Lithium-7 is nearly |  |
| 191 | T3 | transparent to thermal neutrons, so the capture rate depends only on the lithium-6 content, and using |  |
| 192 | T3 | natural lithium costs 13 times the ceramic mass, which is 4.5 litres rather than 0.34 litres, an |  |
| 193 | T3 | irrelevance in a reactor core. In exchange it removes lithium-6 enrichment from the supply chain |  |
| 194 | T3 | entirely, and lithium-6 enrichment is an export-controlled, dual-use capability with a poor |  |
| 196 | T3 | 10-fuel-cycle makes "cannot depend on a material that creates |  |
| 200 | T3 | **Placement: the outer reflector.** Three arguments converge on the same answer: |  |
| 205 | T3 | 2. **Temperature.** 06-materials notes that outer reflector blocks |  |
| 207 | T3 | Arrhenius, so every hundred degrees is worth an order of magnitude, and this is the single largest |  |
| 212 | T3 | **Exchange cadence.** The VHTR refuels annually, one batch per visit |  |
| 213 | T3 | (10-fuel-cycle). Target pins exchange on the same visit and add |  |
| 214 | T3 | no new outage. Lithium-6 burnout over a 12 month exposure needs checking against the flux, but at |  |
| 226 | T3 | 1% capture: 3.97 mol/yr of He-4  +  3.97 mol/yr of tritium | L270 |
| 227 | T3 | 8 mol total in 20 L of plenum at 900 K:  P = nRT/V = 3.0 × 10⁶ Pa = 30 bar |  |
| 230 | T3 | Sizing roughly 20 litres of free volume across the target set keeps end-of-cycle internal pressure |  |
| 231 | T3 | below the 4 MPa primary circuit pressure, so the pins sit in external compression rather than |  |
| 233 | T3 | direct benefit of the VHTR's decision to run at 4 MPa rather than 7. |  |
| 238 | T4 | and named it the primary control.** 06-materials is explicit: |  |
| 241 | T4 | &gt; by the reaction Li-6(n,α)T, where Li-6 is a trace impurity in the graphite moderator. [...] By |  |
| 242 | T4 | &gt; specifying graphite with lithium content below 0.1 ppm, tritium generation is reduced to a very |  |
| 253 | T4 | primary helium, and has a 12.3 year half-life, so it becomes a long-lived contamination management |  |
| 261 | T4 | &#124; Keep lithium out of the graphite moderator (&lt; 0.1 ppm) &#124; **Unchanged.** The moderator specification stands. &#124; |  |
| 262 | T4 | &#124; Minimise the total tritium source term &#124; **Reversed.** The source term rises by roughly two orders of magnitude. &#124; |  |
| 267 | T4 | For a core of order 150 tonnes of graphite at 0.1 ppm, that is about 15 g of natural lithium, of which |  |
| 268 | T4 | 7.6% is lithium-6: about 1.1 g, or 0.19 mol of lithium-6 in the entire core, for its entire life. |  |
| 269 | T4 | Deliberate breeding at 1% capture consumes 3.97 mol of lithium-6 per year. **The annual deliberate | L270 |
| 271 | T4 | twenty, and the annual rate by roughly two orders of magnitude.** The purification train described in |  |
| 272 | T4 | 06-materials, which is sized against a source term chosen to be |  |
| 278 | T4 | near 300 °C, and permeation is Arrhenius: a VHTR reflector runs hundreds of degrees hotter, and the |  |
| 280 | T4 | at these temperatures, and the design must assume a leak fraction rather than zero.** Whatever escapes |  |
| 284 | T4 | Two things work in the design's favour and should be recorded alongside the objection: |  |
| 290 | T4 | - **The purification train already has the right stage.** The cryogenic charcoal trap at about −180 °C |  |
| 296 | T4 | The VHTR exists to sell grid AC: 100 MW(th), direct Brayton, roughly 47% net cycle efficiency, annual | L268, L261 |
| 297 | T4 | service visits. Breeding targets touch that mission in four places. |  |
| 300 | T4 | higher fissile loading, not as reduced power. At 1% capture it is manageable within the stated | L270 |
| 301 | T4 | reactivity budget; at 5% it is not, unless the neutrons come from losses (§2.4). |  |
| 305 | T4 | **Economics: the helium-3 does not pay for itself at current prices.** Helium-3 trades at roughly |  |
| 306 | T4 | $1,000 to $2,000 per litre at STP, which at 0.135 g/litre is $7,400 to $14,900 per gram, with | L279, L280 |
| 307 | T4 | $10,000/g as the working reference (00-summary §9). Against a plant selling roughly | L476, L280 |
| 308 | T4 | 47 MW(e) at a **$50/MWh sale price** - not the VHTR's ~$88/MWh LCOE, which is a cost and never a | L281 |
| 309 | T4 | revenue (12-economics): |  |
| 313 | T4 | &#124; Electricity revenue, 47 MW(e) at 90% capacity factor, $50/MWh sale price &#124; ~$18.5M/yr &#124; | L281 |
| 314 | T4 | &#124; He-3 revenue at 12 g/yr &#124; $89k to $179k/yr; $120k at the working reference &#124; |  |
| 315 | T4 | &#124; He-3 revenue at 60 g/yr &#124; $444k to $894k/yr; $600k at the working reference &#124; |  |
| 317 | T4 | **The helium-3 is worth between 0.5% and 5% of the electricity.** It therefore cannot justify a | L542 |
| 318 | T4 | reactivity penalty that costs more than a percent or two of cycle length, and it certainly cannot |  |
| 319 | T4 | justify buying extra fuel to compensate for one. The design goal is not to maximise capture, it is to |  |
| 322 | T4 | See 10-economics and 12-economics. |  |
| 332 | T4 | design but load-bearing: LEU below 5%, TRISO's intrinsic resistance, no special-access supply chains, |  |
| 337 | T4 | it is a decision, and it belongs to whoever owns the reactor programme rather than to this one. |  |
| 344 | T5 | production reactors bred tritium for the United States stockpile; helium-3 is what that tritium became |  |
| 357 | T5 | A 1 GeV proton on a heavy target liberates of order 20 neutrons. For a 1.4 MW proton beam, which is |  |
| 361 | T5 | 1.4 × 10⁶ W / 1.602 × 10⁻¹⁰ J = 8.74 × 10¹⁵ protons/s |  |
| 362 | T5 | 8.74 × 10¹⁵ × 20 n = 1.75 × 10¹⁷ n/s |  |
| 366 | T5 | critical reactor can, because none of the neutrons are needed to sustain anything. At 50% capture: |  |
| 369 | T5 | 8.74 × 10¹⁶ T/s × 3.156 × 10⁷ = 2.76 × 10²⁴ atoms/yr = 4.58 mol/yr = 13.8 g/yr of He-3 |  |
| 372 | T5 | **Roughly the same yield as the VHTR at 1% capture, which makes the energy comparison the whole | L270, L238 |
| 373 | T5 | argument.** The 100 MW(th) reactor produces 7.58 × 10¹⁸ n/s, forty-three times more neutrons than the |  |
| 374 | T5 | spallation source, while exporting about 47 MW(e). The spallation source produces its neutrons by |  |
| 375 | T5 | consuming roughly 5 MW from the grid, since a 1.4 MW beam needs about that at realistic accelerator |  |
| 376 | T5 | wall-plug efficiency. One machine sells 47 MW and breeds tritium as a by-product; the other buys 5 MW |  |
| 380 | T5 | blanket optimisation fixes a forty-three-fold deficit in the neutron source itself. |  |
| 384 | T5 | Deuterium-deuterium fusion has two branches of roughly equal probability: |  |
| 387 | T5 | D + D  →  ³He + n   (Q = 3.27 MeV) |  |
| 388 | T5 | D + D  →  T   + p   (Q = 4.03 MeV) |  |
| 391 | T5 | **Both branches yield helium-3**, one directly and one via tritium decay, so a D-D plasma produces one |  |
| 392 | T5 | helium-3 equivalent per reaction. Averaging the branch energies at 3.65 MeV: |  |
| 395 | T5 | 1 kg/yr of He-3 = 331.6 mol/yr = 6.33 × 10¹⁸ atoms/s |  |
| 396 | T5 | 6.33 × 10¹⁸ × 3.65 MeV × 1.602 × 10⁻¹³ J/MeV = 3.7 × 10⁶ W |  |
| 399 | T5 | **A D-D plasma releasing about 3.7 MW of fusion power would make a kilogram of helium-3 a year**, |  |
| 402 | T5 | helium-3 was wanted for, and no longer needs an aneutronic fuel to make the case for fusion. The route |  |
| 405 | T5 | Two further points belong on the record because they touch the originating concept note's motivation |  |
| 406 | T5 | directly. The D-D helium-3 branch emits a neutron, so making helium-3 this way produces exactly the |  |
| 407 | T5 | neutron flux that D-He-3 fusion was chosen to avoid. And a D-He-3 plasma is not truly aneutronic |  |
| 415 | T6 | carries helium-3 at 4 to 10 ppb by mass (01-overview §2.1). The physics is not in |  |
| 418 | T6 | At 4 to 10 ppb by mass, at full recovery: |  |
| 422 | T6 | &#124; Regolith processed per gram of He-3 &#124; **100 to 250 tonnes** &#124; |  |
| 423 | T6 | &#124; Regolith processed per kilogram &#124; 100,000 to 250,000 tonnes &#124; |  |
| 424 | T6 | &#124; He-3 yielded by 1 km² stripped to 3 m depth (4.5 Mt at 1.5 t/m³) &#124; **18 to 45 kg** &#124; |  |
| 425 | T6 | &#124; Companion He-4 released per gram of He-3 (ratio ~3000) &#124; ~3 kg &#124; |  |
| 426 | T6 | &#124; Thermal energy to heat that regolith by 700 K at cp ≈ 800 J/(kg·K) &#124; 5.6 × 10¹⁰ to 1.4 × 10¹¹ J = **16 to 39 MWh per gram** &#124; |  |
| 428 | T6 | The last row is the one that settles it. Extracting the implanted helium needs the regolith heated to |  |
| 429 | T6 | around 700 °C, so producing one gram of helium-3 requires delivering 16 to 39 MWh of thermal energy |  |
| 431 | T6 | and before the helium-3 is separated from three kilograms of accompanying helium-4 by exactly the |  |
| 432 | T6 | isotope separation problem described in 06-target-and-capture. |  |
| 434 | T6 | **This is a mining and logistics problem, not a physics one**, and it is a mining problem of a scale |  |
| 435 | T6 | that presupposes an established industrial presence on the Moon. It is not a helium-3 supply strategy; |  |
| 437 | T6 | near-term source is proposing lunar industrialisation with the helium-3 attached as a justification. |  |
| 441 | T6 | Helium-3 is present in natural helium at an atomic abundance of order 10⁻⁶, and lower in crustal well |  |
| 442 | T6 | gas where radiogenic helium-4 dilutes it. World helium production runs at roughly 1.6 × 10⁸ m³/yr at |  |
| 443 | T6 | STP, which is 7.1 × 10⁹ mol or about 28,600 tonnes of helium-4: |  |
| 445 | T6 | &#124; Assumed He-3/He-4 &#124; He-3 contained in world annual helium production &#124; |  |
| 447 | T6 | &#124; 1 × 10⁻⁶ &#124; 21.5 kg/yr &#124; |  |
| 448 | T6 | &#124; 1 × 10⁻⁷ &#124; 2.2 kg/yr &#124; |  |
| 450 | T6 | **The entire world helium stream carries a few kilograms to a few tens of kilograms of helium-3 per |  |
| 452 | T6 | partly recovered: helium liquefaction plants concentrate helium-3 as a matter of thermodynamics |  |
| 455 | T6 | The route is bounded in two directions and both matter. It cannot exceed world helium production, so |  |
| 457 | T6 | isotopically processing the whole stream to recover parts per million, at a cost that has never been |  |
| 458 | T6 | worth paying against a demand measured in tens of kilograms. If helium-3 demand rose by orders of |  |
| 464 | T7 | **The lithium-6 route hosted by the VHTR is the strongest helium-3 option in this repository, and it |  |
| 467 | T7 | - It produces 12 g/yr at a defensible 1% capture, against a laser-route ceiling of 0.240 g/yr at a | L259, L127 |
| 468 | T7 | 100% efficiency that cannot be approached (00-summary §8; both figures are the | L259, L217 |
| 469 | T7 | 5 kW array). That is **50 times** the laser route's *theoretical maximum* at 1% capture and 250 | L534, L500 |
| 470 | T7 | times at 5%, and **eight to nine orders of magnitude** above its canonical realistic output of |  |
| 471 | T7 | 6.78 × 10⁻⁸ g/yr. | L260, L141 |
| 477 | T7 | - At fleet scale it is genuinely material: 17 units at 5% capture, or 83 at 1%, reach a kilogram a | L270, L261 |
| 478 | T7 | year, which is the current world supply. A fleet of 100 MW(th) units on annual service visits is |  |
| 482 | T7 | D-³He plant needs of order 90 kg of helium-3 per gigawatt-electric-year | L267 |
| 483 | T7 | (01-overview §1.4). At 12 g/yr a 100 MW(th) VHTR supplies 1.3 × 10⁻⁴ of one | L268, L261 |
| 484 | T7 | GWe-year, so fuelling a single gigawatt-electric D-³He plant would take about **7,500** such reactors |  |
| 485 | T7 | at 1% capture, or about **1,500** at the 5% case §2.4 above calls unaffordable unless the neutrons | L270, L261 |
| 487 | T7 | about one ninetieth of one plant's annual fuel, which is another way of saying that the entire current |  |
| 488 | T7 | world supply of helium-3 would run one gigawatt-electric D-³He plant for about four days. What this |  |
| 491 | T7 | 12 to 60 g/yr is a material contribution. Against fusion it is nothing, at any capture fraction and | L261 |
| 495 | T7 | deliberate VHTR design decision, raising the tritium source term by roughly two orders of magnitude in |  |
| 496 | T7 | a reactor that was designed to manage tritium by not making it. It requires the plant to hold 213 g of |  |
| 497 | T7 | tritium at equilibrium at 1% capture, or over a kilogram at 5%. It takes neutrons that would otherwise | L270, L261 |
| 498 | T7 | sustain the chain reaction, and the optimistic 5% case is only reachable if those neutrons come from | L270 |
| 500 | T7 | and it puts a bred-tritium inventory on a reactor whose non-proliferation case is one of its better |  |
| 502 | T7 | is justified by the strategic value of a domestic helium-3 supply and not by its revenue. |  |
| 506 | T7 | (00-summary §8). It is not a way to make helium-3, and continuing to describe it as |  |
| 507 | T7 | one costs the credibility of the parts that are genuinely sound. |  |
| 509 | T7 | **As of 2026-09-11 it does not claim it.** The operator closed the production mission outright, so this |  |
| 513 | T7 | anyone who wants helium-3. It is simply no longer this programme's answer, because this programme now |  |
| 514 | T7 | builds a gamma source. See 14-surviving-mission. |  |
| 518 | T7 | - [ ] **Monte Carlo capture fraction for reflector-sited lithium targets.** The 1 to 5% range is an | L270, L261 |
| 520 | T7 | and an unaffordable one. This is the calculation that decides the route. |  |
| 521 | T7 | - [ ] **Reflector thermal flux.** The 10¹³ n/cm²/s used to size the lithium inventory in §2.5 is a |  |
| 522 | T7 | placeholder. It sets the target mass, the pin count and the lithium-6 burnout rate. |  |
| 526 | T7 | - [ ] **Purification train capacity against a source term two orders of magnitude larger.** Does the |  |
| 528 | T7 | 06-materials scale, or does it need a dedicated tritium |  |
| 535 | T7 | 09-hydrogen) create a tritium pathway into the product |  |
| 539 | T7 | - [ ] **Does the helium-3 price hold at fleet scale?** §2.7 books revenue at the current $7,400 to | L279 |
| 540 | T7 | $14,900 per gram, and that price is set by a world supply of single kilograms per year. The |  |
| 543 | T7 | - [ ] **Regulatory classification of a power reactor breeding tritium for civil helium-3 supply**, in |  |

217 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
