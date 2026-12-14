# He-3 10 Economics

Audit of [the design section](../../../../he3/design/10-economics.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- Stage 1 and 2 costs reconcile with §09. Stage 3 hosted totals at lines 32 and 461 reproduce the §09 planning envelope, whose cost composition is unresolved. The stage 4 label at line 34 says production despite the endpoint's closure.
- At standard conditions the ideal-gas formula gives about 0.1345 g/L. The $1,000-$2,000/L assumption implies approximately $7,400-$14,900/g. The 2011 GAO price table is historical support for $1,000/L in one market segment. Current quotations are absent, and the wider $5,000 lower bracket does not follow from the two price rows.
- The cost per gram table uses the 0.240 g/yr 5 kW ceiling and the 6.78 × 10⁻⁸ g/yr realistic rate from §00.4. The capital cases are sensitivity assumptions. The table's $30M low case is below the $60M lower stage 4 planning allowance.
- Approximate reactor export revenue of $18.5M/yr reproduces 47 MW × 0.90 × 8,760 h × $50/MWh. The $50/MWh is the VHTR scenario assumption. The 1-4% generation penalty, extraction capex and facility operating costs remain unsourced allowances.
- The world thermal-generation comparison and the tritium sale price in the open questions have no pinned date, geography or source. The downstream percentages are scenario arithmetic.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| §§1-2 | Concept note stage budgets and targets | verified | Internal history in the [origin note](../../../../he3/origin-note.md). The design superseded the targets. |
| 82-101 | $1,000-$2,000/L historical helium-3 prices | unverifiable | GAO-11-472 Table 1 shows historical 2011 $600/L federal and $1,000/L commercial pricing. It is evidence for the lower quoted price in one historical segment, not a present quote or proof of the full quoted band. [GAO report](https://www.gao.gov/assets/gao-11-472.pdf) |
| 192, 302-313, 500-506 | Single-kg/yr current supply and present commodity demand | unverifiable | GAO documents historic DOE allocation and other possible supply sources. It supplies no present world market total. [GAO supply and demand investigation](https://www.gao.gov/assets/gao-11-472.pdf) |
| 286-309 | World thermal generation about 10 TW | unverifiable | No year, calculation or definition for thermal generation is pinned. Primary electric energy and reactor thermal nameplate capacity are different denominators. |
| 500-502 | Tritium sale price ~$30,000/g | unverifiable | Local scenario, with no named seller, quote, price date or transaction type. |

## Diagram comparison

No drawing is linked from this section. Budget, cost, sensitivity and comparison tables are included in the ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-77 | [09 Roadmap](../../../../he3/design/09-roadmap.md) §§3-8; [08 Proof of concept](../../../../he3/design/08-proof-of-concept.md) §5 BOM; capital assumptions. |
| T2 | 78-199 | [00 Summary](../../../../he3/design/00-summary.md) §§4, 9; local price and annualisation computations, with historical price support only. |
| T3 | 200-315 | [11 Alternative routes](../../../../he3/design/11-alternative-routes.md) §§2.2, 2.7; [VHTR summary](../../../../vhtr/design/00-summary.md) and [VHTR economics](../../../../vhtr/design/12-economics.md); local illustrative isotope cost model. |
| T4 | 316-454 | [14 Surviving mission](../../../../he3/design/14-surviving-mission.md) §§4-5; local instrument business-case assumptions and sensitivity. |
| T5 | 455-515 | Local repetition of the numerical cases; open unknowns include supplier pricing, siting and reactor costs. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 4 | T1 | on: the cost of a gram of helium-3 by this route. That calculation is the centrepiece and it is not |  |
| 7 | T1 | tens of millions of dollars per gram against a market of order ten thousand. At the realistic rate |  |
| 18 | T1 | Stages 0 to 2 are taken from the originating concept note and survive largely intact, because their |  |
| 19 | T1 | costs were realistic. Stages 3 and 4 do not survive, because the note costed the accelerator as an |  |
| 21 | T1 | 09-roadmap for what each stage delivers. |  |
| 23 | T1 | The current proof of concept covers stage 0, including the simulator, synthetic training set, |  |
| 24 | T1 | trained network and bill of materials. Stage 1 and the later hardware stages are costed as a |  |
| 29 | T1 | &#124; **0** Simulation, training and bill of materials &#124; $0 &#124; folded into the reference stage 1 estimate &#124; $0 &#124; **staff time only** &#124; Concept note, retained. Open-source tooling throughout &#124; |  |
| 30 | T1 | &#124; **1** Reference proof-of-concept bench, 10 beams &#124; $16.7k &#124; $150k (1 FTE × 6 mo) &#124; $3k misc &#124; **~$170k** &#124; **Corrected.** Concept note said ~$12k; its rows sum to $12,200 and omit fine phase actuation. Itemised BOM in 08-proof-of-concept §5 &#124; | L285 |
| 31 | T1 | &#124; **2** 20-beam prototype &#124; $25k &#124; $300k (2 FTE × 6 mo) &#124; - &#124; **~$325k** &#124; Concept note, retained &#124; |  |
| 32 | T1 | &#124; **3** 100 beams + wakefield stage, hosted &#124; $6-13M &#124; $6-12M &#124; licensing $2-6M &#124; **$12-25M** &#124; **Corrected.** Concept note said $3.075M &#124; |  |
| 33 | T1 | &#124; **3** 100 beams + wakefield stage, standalone &#124; $6-13M &#124; $6-12M &#124; facility $10-30M, licensing $2-6M &#124; **$40-100M** &#124; **Corrected.** Wide error bars &#124; |  |
| 34 | T1 | &#124; **4** 500-beam production system &#124; - &#124; - &#124; - &#124; **$60-200M** &#124; **Corrected.** Concept note said $1.5M per unit. Placeholder awaiting costing &#124; |  |
| 36 | T1 | **Reference cost through stage 2: roughly $495,000 over about a year.** That path would deliver |  |
| 37 | T1 | the alignment controller, the scaling law and two or three papers. |  |
| 41 | T1 | The concept note's $3.075M for the 100-beam stage broke down as $1.9M of optics and integration, |  |
| 42 | T1 | $500k for a "Compton backscatter converter", and $675k of personnel. The optics figure is the right |  |
| 43 | T1 | order. The other two are not. |  |
| 45 | T1 | - **The converter is a GeV-class particle accelerator.** Reaching 20.578 MeV photons by inverse | L371, L534 |
| 46 | T1 | Compton scattering off 1.03 µm light requires an electron beam at **1.06 GeV**, and 1.21 GeV to | L527, L377 |
| 47 | T1 | reach the 26-28 MeV cross-section peak (00-summary, |  |
| 48 | T1 | 05-gamma-source). The programme's best idea is that the array's 100 TW peak | L82 |
| 51 | T1 | - **Nothing was costed for the facility.** A GeV electron beam, a photon field above 20 MeV and the | L560 |
| 53 | T1 | radiation protection programme and a licence with a 12-24 month lead time. The wakefield approach |  |
| 55 | T1 | 09-roadmap puts a decision gate in front of stage 3 rather than a milestone. |  |
| 56 | T1 | - **Three FTE for 18 months does not staff a facility.** Health physics, accelerator operations and |  |
| 60 | T1 | **The array line and the stage 3 and stage 4 totals are cost floors.** They use the $4-8M array cost |  |
| 61 | T1 | from the originating reference case of 100-500 channels at 0.10 J each. | L380, L95 |
| 62 | T1 | 04-laser-array §2.4 rejects that as a fibre architecture - 0.10 J in 100 fs | L95, L380 |
| 63 | T1 | is roughly 100× beyond fibre chirped-pulse amplification, with the B-integral and facet-damage limits |  |
| 64 | T1 | landing near a ~0.6 mJ ceiling independently - and recommends about **10,000-50,000 channels at ~1 mJ** | L97, L86 |
| 65 | T1 | instead, at the same 1-5 kW total average power. **Nothing in the helium-3 verdict moves**, because | L78, L432 |
| 68 | T1 | ranges below. 00-summary §3 records the decision to retain the reference case as the |  |
| 71 | T1 | The single largest cost lever in the whole programme is whether stage 3 is hosted at an existing |  |
| 72 | T1 | accelerator facility (fit-out, $2-5M) or built standalone (new vault, $10-30M). That is worth |  |
| 73 | T1 | roughly a factor of four on the stage total and it is knowable in month 1 for the price of a few |  |
| 84 | T2 | Helium-3 is quoted per litre at standard conditions rather than per gram. One litre of helium-3 gas |  |
| 85 | T2 | at 0 °C and 101.325 kPa contains: |  |
| 87 | T2 | - n = PV/RT = (101,325 × 1.0 × 10⁻³) / (8.314 × 273.15) = **0.0446 mol** |  |
| 88 | T2 | - mass = 0.0446 × 3.016 g/mol = **0.135 g per litre** | L586, L279 |
| 92 | T2 | &#124; $1,000 per litre &#124; ~$7,400/g &#124; | L279, L280 |
| 93 | T2 | &#124; $2,000 per litre &#124; ~$14,900/g &#124; |  |
| 95 | T2 | **Working reference: of order $10,000 per gram, bracket $5,000-15,000.** This figure is approximate | L280, L476 |
| 100 | T2 | of this matters for what follows, because the gap being measured is four orders of magnitude at the |  |
| 105 | T2 | From 00-summary, for the full 500-element array at 5 kW average power: | L432, L78 |
| 109 | T2 | &#124; **Ceiling** &#124; 100% of laser power converted to threshold-energy gammas **and** 100% of those gammas causing a reaction &#124; 1.52 × 10¹⁵ reactions/s = 0.656 mg/day = **0.240 g/yr** &#124; | L127, L259 |
| 110 | T2 | &#124; **Realistic** &#124; Inverse Compton conversion ~10⁻⁴, target reacting fraction 2.83 × 10⁻³ for liquid helium-4 over a metre &#124; 2.83 × 10⁻⁷ of the ceiling: 4.29 × 10⁸ reactions/s = **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)** &#124; | L137, L434 |
| 120 | T2 | &#124; Discount rate &#124; 8% &#124; |  |
| 121 | T2 | &#124; Facility life &#124; 20 years &#124; |  |
| 122 | T2 | &#124; Capital recovery factor &#124; 0.08 / (1 - 1.08⁻²⁰) = **0.1019** &#124; |  |
| 124 | T2 | Three capital cases spanning the stage 4 range from section 1: |  |
| 128 | T2 | &#124; Low &#124; $30M &#124; $3M &#124; $6.06M/yr &#124; **~$25M per gram** &#124; |  |
| 129 | T2 | &#124; Central &#124; $100M &#124; $5M &#124; $15.2M/yr &#124; **~$63M per gram** &#124; |  |
| 130 | T2 | &#124; High &#124; $200M &#124; $8M &#124; $28.4M/yr &#124; **~$118M per gram** &#124; |  |
| 134 | T2 | &gt; **At the absolute physical ceiling, this route delivers helium-3 at $25 million to $118 million |  |
| 135 | T2 | &gt; per gram, against a market of order $10,000 per gram. That is a factor of 2,500 to 12,000 too |  |
| 138 | T2 | At the realistic rate, which is 2.83 × 10⁻⁷ of the ceiling, the same facilities produce | L146 |
| 139 | T2 | **6.78 × 10⁻⁸ g/yr - 67.8 nanograms per year** - and the cost per gram runs from $8.9 × 10¹³ in the low | L137, L260 |
| 140 | T2 | capital case to $4.2 × 10¹⁴ in the high one, so **of order 10¹⁴ dollars per gram**. For scale, world |  |
| 141 | T2 | annual GDP is of order 10¹⁴ dollars: a single gram costs somewhere between most of a year of world |  |
| 142 | T2 | economic output and about four times all of it. The number is not wrong, it is simply not a number |  |
| 145 | T2 | **This is 280× better than the figure this section carried in its first draft, and it changes |  |
| 146 | T2 | nothing.** That draft stated the realistic rate as "~10⁻⁹ of the ceiling", giving 0.24 ng/yr and a | L144 |
| 147 | T2 | cost of order 10¹⁶-10¹⁷ dollars per gram. It had applied the shortfall against the 50-100 g/day | L145 |
| 148 | T2 | *target* to the *ceiling*, which is the wrong denominator (00-summary §4.2). The |  |
| 150 | T2 | 10¹⁴ dollars per gram against a market of 10⁴ is the same closed case that 10¹⁶ was. |  |
| 156 | T2 | one. |  |
| 158 | T2 | The shortfall lives in three multipliers, and two of them are already pinned against their physical |  |
| 163 | T2 | &#124; Laser to threshold-energy gammas &#124; ~10⁻⁴ &#124; 1 &#124; 10⁴, and unreachable &#124; |  |
| 164 | T2 | &#124; Fraction of gammas reacting in the target &#124; 2.83 × 10⁻³ (liquid He-4, 1 m) &#124; 1 &#124; ~350, and a 3.5 m liquid helium path would buy only the first factor of 3.5 &#124; | L132, L191 |
| 165 | T2 | &#124; Array average power &#124; 1-5 kW &#124; no physical limit, only an economic one &#124; this is the only term with real headroom &#124; | L432, L78 |
| 167 | T2 | The ceiling calculation in section 2.3 already sets the first two to |  |
| 168 | T2 | unity. **Everything left over has to come from array power**, and the requirement is stark: 50 g/day | L432 |
| 169 | T2 | needs **381 MW** of gamma power absorbed in the target, and 100 g/day needs **762 MW** | L154, L156 |
| 170 | T2 | (00-summary). Two ways of feeling that number: |  |
| 172 | T2 | - At a generous 1% wall-to-gamma efficiency and perfect absorption, 381 MW absorbed requires |  |
| 173 | T2 | **38 GW** of laser average power. High-power industrial fibre lasers run of order $50 per watt, |  |
| 174 | T2 | so the laser diodes alone would cost of order **$2 trillion**, before the accelerator, the |  |
| 176 | T2 | - At the *realistic* efficiencies (10⁻⁴ conversion, 2.83 × 10⁻³ absorption), 381 MW absorbed |  |
| 177 | T2 | requires 381 × 10⁶ / (10⁻⁴ × 2.83 × 10⁻³) = **1.35 × 10¹⁵ W**, which is about 1,350 TW of average |  |
| 178 | T2 | laser power. World electricity generation averages roughly 3.4 TW. The array would need |  |
| 179 | T2 | **around four hundred times the world's entire electrical output**, delivered as laser light. |  |
| 181 | T2 | That is a thermodynamic statement, not a technological one. There is no manufacturing curve, no |  |
| 190 | T2 | &#124; "Cost per He-3: &lt; $100 per gram (target for commercial viability)" &#124; $25-118M/g at the ceiling &#124; **Withdrawn.** Wrong by six orders of magnitude at the most generous reading &#124; |  |
| 191 | T2 | &#124; "Power efficiency: &gt;1% He-3 atoms per incident hard X-ray photon" &#124; 2.83 × 10⁻³, i.e. 0.28%, for liquid helium-4 over a metre; 1% would need a 3.5 m liquid helium path &#124; **Withdrawn as stated.** Replace with a measured absorption fraction against the target geometry actually built &#124; | L132, L191 |
| 192 | T2 | &#124; "He-3 supply is the missing piece for fusion energy. Solving this unlocks a multi-billion-dollar market" &#124; The helium-3 *commodity* market today is of order $100M/yr at most, at single-kg/yr supply &#124; **Reframed.** The multi-billion figure describes the fusion industry helium-3 would enable, not the helium-3 trade itself. See section 3.4 &#124; |  |
| 194 | T2 | Retiring these matters more than it might appear. A stage 3 or stage 4 decision taken against a |  |
| 195 | T2 | "$100 per gram" success metric is a decision taken against a target that cannot be hit, and the |  |
| 196 | T2 | programme would discover that only after spending $12-100M. |  |
| 202 | T3 | 11-alternative-routes owns this analysis. What matters here is the |  |
| 208 | T3 | In a 100 MW(th) VHTR of the kind specified in `../../vhtr/design/00-summary.md`: | L268, L261 |
| 209 | T3 | 3.12 × 10¹⁸ fissions/s giving 7.58 × 10¹⁸ neutrons/s, of which 1% captured on lithium-6 yields | L270 |
| 210 | T3 | 3.97 mol of tritium per year and, at steady state, **12.0 g/yr of helium-3**; at 5% capture, | L270, L261 |
| 211 | T3 | 19.9 mol and **59.9 g/yr**. |  |
| 213 | T3 | Two features of that number are easy to miss: |  |
| 215 | T3 | - **It is a steady-state figure.** Tritium decays to helium-3 with a 12.32-year half-life, so the | L578 |
| 217 | T3 | steady state is N = P/λ with λ = ln2 / 12.32 yr = 0.0563/yr, giving **213 g of tritium** at 1% | L578 |
| 218 | T3 | capture and **1,067 g** at 5%. Reaching half the steady-state yield takes one half-life, about | L270, L261 |
| 219 | T3 | 12 years; reaching 90% takes about 41 years. **The lithium route has a decade-scale ramp**, which |  |
| 220 | T3 | is a working-capital problem rather than a physics one, and it is a real cost that belongs in any |  |
| 222 | T3 | - **That inventory is the licensing driver.** At 9.6 kCi per gram, 213 g of tritium is roughly |  |
| 223 | T3 | 2 MCi and 1,067 g is roughly 10 MCi. This is a substantial licensed inventory and it, not the |  |
| 228 | T3 | &#124; &#124; Laser photodisintegration, stage 4 &#124; Li-6 breeding in a 100 MW(th) VHTR &#124; | L268, L261 |
| 230 | T3 | &#124; Realistic output &#124; 6.78 × 10⁻⁸ g/yr (68 ng/yr) &#124; 12-60 g/yr at steady state &#124; | L260, L141 |
| 231 | T3 | &#124; Ceiling output &#124; 0.240 g/yr &#124; - &#124; | L259, L127 |
| 232 | T3 | &#124; Capital chargeable to helium-3 &#124; **all of it**, $60-200M &#124; **marginal only**: tritium extraction and handling, ~$20-60M &#124; |  |
| 233 | T3 | &#124; Capital paid for by another revenue stream &#124; none &#124; the reactor, ~$326M, repaid by electricity sales &#124; |  |
| 234 | T3 | &#124; Revenue that exists regardless &#124; gamma beam time (see section 4) &#124; ~$18.5M/yr of electricity: 47 MW(e) at a 90% capacity factor and the canonical **$50/MWh sale price** &#124; | L281 |
| 235 | T3 | &#124; Marginal annual cost of the isotope &#124; $6-28M/yr &#124; order $10-15M/yr for a single unit &#124; |  |
| 236 | T3 | &#124; Cost per gram &#124; $25-118M at the ceiling; ~10¹⁴ realistic &#124; order $10⁵-10⁶ for one unit, order $10⁵ for a fleet &#124; |  |
| 237 | T3 | &#124; Ratio to a ~$10,000/g reference &#124; 2,500-12,000× at the ceiling; ~10¹⁰× realistic &#124; 10-100×, falling with fleet scale &#124; | L476, L280 |
| 241 | T3 | **One line in that table is worth stating explicitly, because getting it wrong is an easy and |  |
| 242 | T3 | flattering mistake.** The electricity figure is a **sale** at the canonical $50/MWh | L281 |
| 243 | T3 | (00-summary §9, matching 11-alternative-routes §2.7). The |  |
| 244 | T3 | VHTR set's ~$88/MWh is a **levelised cost of electricity** - what a megawatt-hour costs to produce, | L281 |
| 246 | T3 | revenue. An earlier draft of this section did exactly that, reporting ~$39M/yr from 443,000 MWh at |  |
| 247 | T3 | ~$88/MWh. The corrected line uses section 11's basis, 47 MW(e) at a 90% capacity factor sold at |  |
| 248 | T3 | $50/MWh, and comes to less than half as much; most of that factor is the price rather than the | L281 |
| 254 | T3 | to a reactor that is being built to sell electricity, and charges helium-3 only with the incremental |  |
| 263 | T3 | &#124; Term &#124; Single 100 MW(th) unit &#124; Ten-unit fleet, 1 GW(th) &#124; |  |
| 265 | T3 | &#124; Tritium extraction and handling plant, annualised at 0.1019 &#124; ~$4M/yr on $40M &#124; ~$8M/yr on $80M, shared &#124; |  |
| 266 | T3 | &#124; Plant operating cost &#124; ~$5M/yr &#124; ~$12M/yr &#124; |  |
| 267 | T3 | &#124; Lithium-bearing target assemblies and hot cell work &#124; ~$3M/yr &#124; ~$25M/yr &#124; |  |
| 268 | T3 | &#124; Generation lost to the reactivity penalty (1-4% of ~$18.5M/yr per unit) &#124; ~$0.5M/yr &#124; ~$5M/yr &#124; |  |
| 269 | T3 | &#124; **Total marginal cost** &#124; **~$12.5M/yr** &#124; **~$50M/yr** &#124; |  |
| 270 | T3 | &#124; Output at 1% capture &#124; 12.0 g/yr &#124; 120 g/yr &#124; | L270 |
| 271 | T3 | &#124; Output at 5% capture &#124; 59.9 g/yr &#124; 599 g/yr &#124; | L270, L261 |
| 272 | T3 | &#124; **Cost per gram, 1% capture** &#124; **~$1.0M** &#124; **~$420k** &#124; | L270 |
| 273 | T3 | &#124; **Cost per gram, 5% capture** &#124; **~$210k** &#124; **~$84k** &#124; | L270, L261 |
| 275 | T3 | So the lithium route is also above market today, by roughly one to two orders of magnitude. That is |  |
| 276 | T3 | worth stating plainly rather than glossing, because the honest comparison is not "one route works |  |
| 277 | T3 | and the other does not". It is that **one route is 10 to 100 times too expensive and gets cheaper |  |
| 278 | T3 | with fleet scale and capture fraction, and the other is 10¹⁰ times too expensive and gets cheaper |  |
| 282 | T3 | Tritium itself has a market, of order $30,000 per gram historically, and the held inventory can be |  |
| 283 | T3 | read as an asset yielding about 5.6% per year in helium-3. That reframes the decade-scale ramp from |  |
| 288 | T3 | Neither route solves helium-3 supply for a hypothetical D-³He fusion economy, and the arithmetic is |  |
| 289 | T3 | worth working rather than gesturing at. A D-³He plant consumes of order **90 kg of helium-3 per | L267 |
| 290 | T3 | GWe-year** (01-overview §1.4, 00-summary §8), so the unit of demand |  |
| 291 | T3 | is not "tonnes per year" in the abstract but 90,000 grams per gigawatt-electric per year: |  |
| 293 | T3 | &#124; Capture fraction &#124; Yield per 100 MW(th) unit &#124; Units needed per GWe-year &#124; Reactor thermal capacity &#124; | L261 |
| 295 | T3 | &#124; 1% &#124; 12.0 g/yr &#124; **~7,500** &#124; 750 GW(th) &#124; |  |
| 296 | T3 | &#124; 5% &#124; 59.9 g/yr &#124; **~1,500** &#124; 150 GW(th) &#124; |  |
| 298 | T3 | World thermal generation is of order 10 TW. **Fuelling one gigawatt-electric D-³He plant therefore |  |
| 299 | T3 | takes a fleet of between 1,500 and 7,500 reactors, which is 0.15 to 0.75 TW(th) - between about 1.5% |  |
| 300 | T3 | and 7.5% of the world's entire thermal generation - standing behind a single fusion plant.** The 5% |  |
| 301 | T3 | case is the one section 11 itself calls unaffordable on reactivity grounds, so 7,500 is the honest |  |
| 302 | T3 | end of that range rather than 1,500. |  |
| 305 | T3 | about energy: the helium-3 rides on capacity built for another purpose. It remains a fleet nobody is |  |
| 309 | T3 | lithium route pointless: 12-60 g/yr is enormously valuable to the research and instrumentation |  |
| 310 | T3 | markets that consume helium-3 today, principally neutron detection and cryogenics. It does mean that |  |
| 311 | T3 | "solving the helium-3 bottleneck" is not a thing any single programme does, and a business case that |  |
| 318 | T4 | Strip the helium-3 mission out and what stage 3 builds is a **compact, high-flux, quasi-monochromatic |  |
| 319 | T4 | photon source in the 10-30 MeV range**. That is a real instrument with real customers, and it is the | L557 |
| 321 | T4 | 05-gamma-source for the physics. |  |
| 328 | T4 | &#124; **Nuclear resonance fluorescence assay** &#124; Border and port security agencies; legacy nuclear waste operators &#124; Instruments plus service contracts &#124; The one application with a plausible fleet requirement. NRF gives isotope-specific identification through shielding, non-destructively, which nothing else does &#124; |  |
| 349 | T4 | 1. **The rep rate has to hold.** A single-shot wakefield source is a physics experiment; a 100 Hz one | L342, L79 |
| 350 | T4 | is an instrument. This is the single largest technical unknown in stage 3 and it is binary for |  |
| 354 | T4 | 3. **The market has to absorb two to four systems a year.** At $15-30M per system and a 30-40% gross |  |
| 355 | T4 | margin, that is roughly $12-45M/yr of gross profit against a $40-100M development, giving payback |  |
| 356 | T4 | in three to eight years. **The absorption assumption is doing all the work in that sentence**, and |  |
| 364 | T4 | unless and until condition 4 turns out to be true. A programme that raises money against condition 3 |  |
| 369 | T4 | At the canonical realistic rate, the 500-element array still drives **4.29 × 10⁸ reactions per | L140, L214 |
| 370 | T4 | second**, or 1.35 × 10¹⁶ helium-3 atoms per year. That is comfortably detectable by mass spectrometry, |  |
| 371 | T4 | and the co-produced 4.29 × 10⁸ n/s is detectable by neutron counting shot by shot. **It is |  |
| 373 | T4 | two statements are the same number viewed from a physics bench and from a commodity market. The |  |
| 374 | T4 | ⁴He(γ,n)³He cross-section central values in the 26-28 MeV window run from 0.8 mb to 2.26 mb | L45, L55 |
| 375 | T4 | (02-nuclear-physics §4.3), so measuring the scale properly is a genuine contribution and |  |
| 376 | T4 | one the programme is unusually well placed to make. |  |
| 390 | T4 | - The reference bench demonstration is estimated at **$16,700 of hardware and one FTE for six months** | L282 |
| 391 | T4 | (08-proof-of-concept §5). |  |
| 393 | T4 | - Success is unambiguous and measurable: the criteria in 09-roadmap are numeric. |  |
| 399 | T4 | &#124; Directed energy &#124; Fibre coherent beam combining at the 100 kW class is an active procurement area; phase and alignment control is the core problem &#124; |  |
| 402 | T4 | &#124; Laser material processing, lidar, laser propulsion &#124; Any application where many modest emitters must behave as one aperture &#124; |  |
| 421 | T4 | **nothing moves the helium-3 conclusion and almost everything moves the gamma-source conclusion.** |  |
| 423 | T4 | &#124; Parameter &#124; Plausible range &#124; Effect on the helium-3 verdict &#124; Effect on the gamma-source case &#124; |  |
| 425 | T4 | &#124; Helium-3 market price &#124; $5,000-15,000/g &#124; **None.** The gap is 2,500-12,000× at the ceiling &#124; None &#124; |  |
| 426 | T4 | &#124; ⁴He(γ,n)³He cross-section &#124; 0.8 to 2.26 mb, working value 1.3 mb &#124; At 2.26 mb the canonical shortfall is 1.55 × 10¹¹ &#124; **This uncertainty is the reason to build the source** &#124; | L55, L158 |
| 427 | T4 | &#124; Laser-to-gamma conversion &#124; 10⁻⁴ to 10⁻² (a 100× improvement, not plausible) &#124; Still 2.7 × 10⁹ short of the stated target &#124; 100× on flux; decisive for the instrument &#124; |  |
| 428 | T4 | &#124; Target reacting fraction &#124; 3.14 × 10⁻⁶ gas to 2.83 × 10⁻³ liquid &#124; Already assumes liquid; a 3.5 m path buys 3.5× more &#124; Minor &#124; | L132, L191 |
| 429 | T4 | &#124; Array average power &#124; 1-5 kW; 381 MW absorbed needed for 50 g/day &#124; Linear, and the gap is 10⁵ at the ceiling &#124; More power is more flux, linearly &#124; | L432, L153 |
| 430 | T4 | &#124; Stage 3 capital &#124; $12-100M, hosted versus standalone &#124; None &#124; **Dominates the entire business case** &#124; |  |
| 431 | T4 | &#124; Wakefield repetition rate &#124; single-shot to 100 Hz &#124; None &#124; **Decides whether it is an instrument or an experiment** &#124; | L342, L79 |
| 432 | T4 | &#124; Discount rate &#124; 6-12% &#124; ±25% on the annualised cost, against a 10³-10¹⁰ gap &#124; Moderate; the capital is front-loaded &#124; |  |
| 433 | T4 | &#124; Li-6 capture fraction &#124; 1-5% &#124; n/a &#124; n/a; moves the lithium route's cost per gram by 5× &#124; | L270, L261 |
| 434 | T4 | &#124; Fleet size for the lithium route &#124; 1 to 10+ units &#124; n/a &#124; n/a; the extraction plant is largely fixed, so cost per gram falls with scale &#124; |  |
| 438 | T4 | **Every figure in this section is an estimate awaiting proper costing.** The stage 0 to 2 numbers are |  |
| 440 | T4 | originating concept note where they were realistic. The stage 3 and stage 4 numbers are ranges |  |
| 447 | T4 | What that caveat does *not* touch is the central verdict. The helium-3 conclusion rests on the |  |
| 449 | T4 | arithmetic that anyone can repeat from 00-summary. Better costing would move the |  |
| 451 | T4 | of 10¹⁰. |  |
| 459 | T5 | &#124; Reference cost to demonstrate 10-beam autonomous alignment &#124; **~$170k** &#124; |  |
| 460 | T5 | &#124; Reference cost to demonstrate a 20-beam scaling law &#124; **~$495k cumulative** &#124; |  |
| 461 | T5 | &#124; Cost to a characterised gamma beam above 20.578 MeV &#124; **$12-100M**, siting-dependent &#124; | L534, L418 |
| 462 | T5 | &#124; Cost per gram of helium-3, at the physical ceiling &#124; **$25-118M** &#124; |  |
| 463 | T5 | &#124; Cost per gram of helium-3, realistic &#124; **~10¹⁴ dollars** ($8.9 × 10¹³ to $4.2 × 10¹⁴) &#124; |  |
| 464 | T5 | &#124; Reference market price of helium-3 &#124; **~$10,000/g**, bracket $5,000-15,000, volatile &#124; | L280, L476 |
| 465 | T5 | &#124; Cost per gram by the lithium-6 route, single unit &#124; **~$210k to $1.0M**, capture-dependent &#124; |  |
| 466 | T5 | &#124; Cost per gram by the lithium-6 route, ten-unit fleet &#124; **~$84k to $420k** &#124; |  |
| 467 | T5 | &#124; Highest-confidence asset &#124; the alignment controller, with reference bench hardware estimated at $16,700 &#124; | L282 |
| 471 | T5 | means to the expensive productive one. In fact **the cheap early stages are where nearly all the |  |
| 474 | T5 | the one originally described. The reference stage 1 bench would cost about a five-hundredth of stage |  |
| 475 | T5 | 4 and could test the central control claim in hardware. |  |
| 481 | T5 | - **What would the route (a) fibre array cost at volume?** Pricing for 10,000 and 50,000 channels |  |
| 482 | T5 | at ~1 mJ remains unknown, including the effect of volume and monolithic integration on the cost |  |
| 483 | T5 | of per-channel phase control. The cost of a 10³-channel machine at 1 J is also unknown. The |  |
| 484 | T5 | section 1 budget retains the $4-8M reference case as its cost floor. |  |
| 487 | T5 | 00-summary §3. |  |
| 488 | T5 | - **Hosted or standalone for stage 3?** Worth a factor of four on stage 3 capital and therefore the |  |
| 489 | T5 | largest single lever on the gamma-source business case. Answerable in month 1 by asking. |  |
| 490 | T5 | - **Is there an agency buyer with a fleet requirement for NRF assay?** This is condition 4 in |  |
| 493 | T5 | - **What does a tritium extraction plant for a 100 MW(th) VHTR actually cost?** The $20-60M in | L268, L261 |
| 496 | T5 | - **What is the reactivity penalty of a 1-5% lithium-6 capture fraction in the VHTR core**, expressed | L270, L261 |
| 497 | T5 | as lost generation? The 1-4% used in section 3.3 is an assumption, |  |
| 499 | T5 | the marginal-cost table (~$0.5M/yr against ~$18.5M/yr of electricity), so it is unlikely to change |  |
| 500 | T5 | the cost per gram; what it decides is whether the 5% capture case is available at all, and section | L270, L261 |
| 501 | T5 | 11 already says it is not. |  |
| 502 | T5 | - **Is the tritium sale option worth modelling properly?** Selling tritium at ~$30,000/g rather than |  |
| 505 | T5 | - **What is the real size of the helium-3 market by segment?** Neutron detection, cryogenics and |  |
| 507 | T5 | the lithium route's 12-60 g/yr is small enough that segment matters. |  |

219 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
