# He-3 09 Roadmap

Audit of [the design section](../../../../he3/design/09-roadmap.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- Reference stage 1 BOM and staffing reconcile to §08 and §09.3: $16,700 hardware plus $3,000 spares and $150,000 staff equals $169,700, rounded to $170,000. §08 is the active software and BOM scope, while the six-month bench plan remains a reference.
- Stage 2 totals $325,000. Added to the staged $169,700, the cumulative estimate rounds to $495,000 as in §10.7.
- Stage 3 headline totals are repeated by §10.1. Adding every listed low hosted row in §09.7 gives $19M, against the $12M headline. The high hosted row sum is $43M, against $25M. All rows cannot simultaneously sit within the hosted envelope without stating shared or excluded costs.
- The reference array floor is consistent with summary §3. The 50,000-channel route and the cost floor use different pulse-energy assumptions. §09.7 omits a vendor estimate for a route (a) build.
- The table at lines 23-28 calls stage 4 a production system even though §8 states the production endpoint is withdrawn. The deliverables are a proposed user facility scope. Stage dates, staff counts, hardware lead times and licensing durations remain planning estimates.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| §§1, 3, 7 | Originating concept note, prior bounds and withdrawn budgets | verified | The repository [origin note](../../../../he3/origin-note.md) is the historical source. It records superseded estimates and supplies no procurement validation. |
| §4, §10.1 | Standard coherent combining and fibre/diode cost and stability claims | unverifiable | Generic design attribution without a named part, vendor quotation or stability test. §04 and §07 supply design rationale only. |
| §7 | Accelerator and facility capital allowances | unverifiable | Internal allowances with no facility quote or cost basis per line. §10 repeats the estimates. |

## Diagram comparison

No drawing is linked from this section. The stage and schedule tables are included in the numeric ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-44 | [00 Summary](../../../../he3/design/00-summary.md) §§3, 9-10; [08 Proof of concept](../../../../he3/design/08-proof-of-concept.md) §5; §09.1 is a reference plan. |
| T2 | 45-167 | [08](../../../../he3/design/08-proof-of-concept.md) §§2, 5; [00](../../../../he3/design/00-summary.md) §10; local BOM and test criteria. |
| T3 | 168-308 | §09.4-6 local planned prototype budget and gates; [10 Economics](../../../../he3/design/10-economics.md) §1 repeats the cost. |
| T4 | 309-414 | [04 Laser array](../../../../he3/design/04-laser-array.md) §2.4; [05 Gamma source](../../../../he3/design/05-gamma-source.md) §§2-3; §09.7 estimate with hosted subtotal discrepancy. |
| T5 | 415-504 | [00](../../../../he3/design/00-summary.md) §4; [03 Feasibility](../../../../he3/design/03-feasibility.md) canonical case; stage 4 hardware cost is an allowance. |
| T6 | 505-654 | [08](../../../../he3/design/08-proof-of-concept.md) §5 BOM; local reference schedule assumptions and proposed milestones. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | This section sets out the reference path from a ten-laser bench to a 500-element array, giving each |  |
| 6 | T1 | 20 beams, then 100, then 500. What changes is what each stage is *for*. The programme no longer |  |
| 7 | T1 | advances towards helium-3 production, because 03-feasibility rules that |  |
| 8 | T1 | endpoint out by nine to eleven orders of magnitude. The reference stages describe development of an |  |
| 12 | T1 | **The current alignment proof of concept ends with the stage 0 simulator, synthetic training set, |  |
| 14 | T1 | baseline and closed-loop bench measurements were dropped on 25 November 2026. Stage 1 and the later |  |
| 23 | T1 | &#124; **0** &#124; Simulation and training &#124; Months 1-2 &#124; none &#124; staff time only &#124; CNN recovers phase on held-out synthetic data and the BOM is finalised &#124; |  |
| 24 | T1 | &#124; **1** &#124; Proof-of-concept bench, 10 beams &#124; Months 2-6 &#124; $16.7k &#124; ~$170k &#124; **autonomous phase-locking of 10 beams** &#124; |  |
| 25 | T1 | &#124; **2** &#124; 20-beam prototype &#124; 3-6 months &#124; ~$25k &#124; ~$325k &#124; coherence held autonomously for over an hour, and a measured scaling law &#124; |  |
| 27 | T1 | &#124; **3** &#124; 100-beam system with a wakefield stage &#124; 24-36 months &#124; see section 7 &#124; **$12-100M** &#124; characterised gamma beam above 20.578 MeV, one published cross-section point &#124; | L534, L418 |
| 28 | T1 | &#124; **4** &#124; 500-beam production system &#124; 12-24 months per unit &#124; see section 8 &#124; **$60-200M** &#124; sustained operation as a user facility &#124; |  |
| 30 | T1 | Two features of this table matter more than the individual rows. |  |
| 32 | T1 | The first is that **stages 0 to 2 cost under half a million dollars in total and stage 3 costs |  |
| 33 | T1 | between twenty-five and two hundred times that.** The concept note put the 100-beam stage at |  |
| 34 | T1 | $3.075M, which is the right order for the optics and the people and omits the accelerator and the |  |
| 35 | T1 | facility entirely. Corrected, the jump from stage 2 to stage 3 is not a scale-up. It is a change of |  |
| 38 | T1 | The second is that **every exit criterion below stage 3 is a control result, not a nuclear one.** |  |
| 39 | T1 | Nothing before stage 3 produces a gamma ray, a neutron or an atom of helium-3, and nothing before |  |
| 40 | T1 | stage 3 needs a radiation licence. That is a feature: it means the cheap part of the programme is |  |
| 47 | T2 | **Months 1-2. Cost: staff time only, no hardware.** |  |
| 58 | T2 | per-beam position, angle, amplitude and phase. Validated against the analytic two-beam fringe |  |
| 60 | T2 | - Synthetic training set of 50,000 interference patterns with known per-beam phase offsets, varying |  |
| 61 | T2 | beam count (5 to 10), wavelength, phase error, pointing error, detector noise and background. |  |
| 62 | T2 | - Trained CNN mapping a single camera frame to per-beam phase estimates. A ResNet-18 class backbone |  |
| 67 | T2 | 07-ai-control for the three control approaches and why the supervised CNN comes |  |
| 73 | T2 | The trained network recovers per-beam phase on a **held-out** synthetic set to better than 0.3 rad |  |
| 74 | T2 | RMS across 5 to 10 beams, and the simulator reproduces the analytic two-beam fringe spacing and |  |
| 76 | T2 | recover phases in simulation, where the labels are exact and the noise model is the one it was |  |
| 80 | T2 | observation is under-determined, which is a design problem to fix in software before $16,700 of |  |
| 87 | T2 | Stage 1 is a reference experiment outside the current scope. |  |
| 89 | T2 | **Months 2-6. Hardware $16,700, one FTE, roughly $170k all-in.** | L282 |
| 93 | T2 | Demonstrate that a learned controller can align and phase-lock ten cheap lasers from commodity |  |
| 98 | T2 | in 08-proof-of-concept and are not repeated here. What follows is the |  |
| 103 | T2 | - Optical bench assembled: 10 sources collimated and mounted, motorised kinematic mounts on three |  |
| 105 | T2 | - Camera at the observation plane with an infrared pass filter, streaming at 10 Hz or better. |  |
| 107 | T2 | - Human alignment baseline documented: time taken, fringe contrast achieved, drift over five minutes. |  |
| 111 | T2 | - The stage 0 network deployed on the live camera feed, closing the loop through the motors. |  |
| 119 | T2 | &#124; Hardware (see 08-proof-of-concept for the itemised BOM) &#124; $16,700 &#124; | L282 |
| 120 | T2 | &#124; Shipping, spares, one replacement laser, consumables &#124; $3,000 &#124; |  |
| 121 | T2 | &#124; Software and simulation tooling &#124; $0, open source &#124; |  |
| 122 | T2 | &#124; Personnel, 6 months at 1 FTE &#124; $150,000 &#124; |  |
| 123 | T2 | &#124; **Total** &#124; **~$170,000** &#124; |  |
| 125 | T2 | **The hardware line is $16,700, not the concept note's "~$12,000".** The note's eight rows in fact sum | L285, L282 |
| 126 | T2 | to $12,200, and they omit fine phase actuation entirely - without which the bench cannot demonstrate | L285 |
| 127 | T2 | phase locking at all, which is the one thing it exists to demonstrate. The piezo stacks and their |  |
| 128 | T2 | drive electronics add $4,500. The itemised bill of materials is in |  |
| 129 | T2 | 08-proof-of-concept §5 and the canonical figure is in |  |
| 130 | T2 | 00-summary §9. **Shipping, spares and consumables stay a separate $3,000 line and are |  |
| 131 | T2 | not hardware**, so the under-$20,000 metric below is met with $3,300 of margin, exactly as | L282 |
| 132 | T2 | 08-proof-of-concept §5 states. The cash actually committed before the bench |  |
| 133 | T2 | runs would be $19,700 under that reference plan. |  |
| 137 | T2 | **Autonomous phase-locking of 10 beams**, meaning all of the following, unassisted: |  |
| 141 | T2 | &#124; Alignment time from a cold, misaligned start &#124; under 10 minutes &#124; |  |
| 142 | T2 | &#124; Fringe contrast at lock &#124; &gt; 0.8 &#124; |  |
| 143 | T2 | &#124; Residual phase error, **proof-of-concept acceptance bar** &#124; &lt; 1 rad RMS, target π/4 rad (λ/8) &#124; |  |
| 144 | T2 | &#124; Continuous hold without intervention &#124; &gt; 30 minutes &#124; |  |
| 146 | T2 | &#124; Reproducibility &#124; 4 attempts in 5, no retraining between attempts &#124; |  |
| 147 | T2 | &#124; Hardware spend &#124; under $20,000 &#124; | L282 |
| 150 | T2 | requirement.** Two different bars apply at two different stages and they must never be quoted without |  |
| 151 | T2 | saying which is meant. The **full-system combining requirement is λ/20 RMS** (51.5 nm at 1.03 µm, | L299, L388 |
| 152 | T2 | target λ/40), which is what delivers the 0.91 combining efficiency the full array is specified | L299 |
| 153 | T2 | against; the **proof-of-concept acceptance bar is &lt; 1 rad RMS with a π/4 rad (λ/8) target**. λ/20 is |  |
| 154 | T2 | 0.31 rad, so the π/4 target is 2.5× looser than the array requirement and the 1 rad bar is 3.2× |  |
| 155 | T2 | looser. Both are legitimate and 00-summary §10 carries both. A ten-beam bench holding π/4 rad has demonstrated the control principle; it has not met the |  |
| 160 | T2 | The concept note placed its go/no-go at the end of month 4. With a four-to-six week procurement lead |  |
| 161 | T2 | time starting in month 1, hardware lands around month 2.5 and assembly runs into month 3, which |  |
| 162 | T2 | leaves roughly four weeks of bench time before the decision. That is not enough to distinguish a |  |
| 163 | T2 | controller that does not work from one that has not been debugged yet. **The gate moves to the end |  |
| 164 | T2 | of month 6.** Everything else in the note's phasing is preserved. |  |
| 170 | T3 | **3-6 months following stage 1. Hardware ~$25k, two FTE, roughly $325k all-in.** |  |
| 175 | T3 | is not interesting on its own. What is interesting, and what licenses any claim about 100 or 500 |  |
| 177 | T3 | count or faster than linearly. The optimisation landscape has one more dimension per beam and a |  |
| 178 | T3 | combinatorially larger set of local optima, and nobody can assert from ten beams which regime the |  |
| 184 | T3 | order one second. At ten beams on a thermally quiet bench that is adequate. At twenty beams held for |  |
| 186 | T3 | frequencies a one-second actuator cannot reach. |  |
| 188 | T3 | **Stage 2 therefore adds a fast phase actuator per channel** - a piezoelectric fibre stretcher or an |  |
| 191 | T3 | at scale and is the architecture stage 3 would inherit. See 04-laser-array for |  |
| 192 | T3 | the combining architecture and 07-ai-control for how the two loops divide. |  |
| 194 | T3 | This is the single most important thing stage 2 buys, and it is worth being explicit that it is a |  |
| 195 | T3 | change of approach rather than a scale-up of stage 1. |  |
| 199 | T3 | - 20 channels aligned and phase-locked, with per-channel fast phase actuation. |  |
| 200 | T3 | - Two-loop controller: learned spatial alignment at roughly 1 Hz, phase locking at kilohertz. |  |
| 201 | T3 | - Scaling study across N = 5, 10, 15, 20 with the same controller and the same tuning, reporting |  |
| 205 | T3 | - A written, evidenced position on whether the approach reaches 100 elements, and on what actuator |  |
| 212 | T3 | &#124; Hardware: 10 further channels, fast phase actuators, drive electronics, larger breadboard &#124; $25,000 &#124; |  |
| 213 | T3 | &#124; Personnel, 6 months at 2 FTE &#124; $300,000 &#124; |  |
| 214 | T3 | &#124; **Total** &#124; **~$325,000** &#124; |  |
| 218 | T3 | - 20 beams held in autonomous coherence for **over one hour continuously**, fringe contrast &gt; 0.8 |  |
| 220 | T3 | - The scaling law measured and reported over N = 5 to 20, with an explicit extrapolation and an |  |
| 223 | T3 | The second half of that criterion is the one that matters. A programme that reaches 20 beams and |  |
| 224 | T3 | cannot say how the control effort scales has not earned the right to describe 100 beams as an |  |
| 231 | T3 | By the end of stage 2 the programme has spent roughly **$495,000 over about a year** and holds: |  |
| 234 | T3 | - A learned controller that aligns and phase-locks twenty beams autonomously from a commodity camera. |  |
| 236 | T3 | - Two or three publishable papers (section 9). |  |
| 240 | T3 | purpose, it does not depend on the helium-3 mission being viable, and it is complete in the sense |  |
| 253 | T3 | Continuing to stage 3 is not "the next stage of the laser programme". It is a decision to build, |  |
| 255 | T3 | 20 MeV and the neutron field that comes with it. That is a different kind of undertaking from a |  |
| 258 | T3 | &#124; Axis &#124; Stages 0-2 &#124; Stage 3 &#124; |  |
| 260 | T3 | &#124; Capital &#124; under $0.5M &#124; $12-100M &#124; |  |
| 262 | T3 | &#124; Siting &#124; any laboratory bench &#124; a shielded vault, or a host facility with one &#124; |  |
| 263 | T3 | &#124; Regulator &#124; none &#124; radiation licensing, 12-24 months lead before construction &#124; |  |
| 264 | T3 | &#124; Staff &#124; 1-2 FTE, optical and software &#124; 10-15 FTE, adding health physics, accelerator operations, cryogenics &#124; |  |
| 270 | T3 | **Option A: stop, and publish.** The control work is complete at stage 2 and is publishable on its |  |
| 271 | T3 | own. This is not a failure outcome. It is the outcome in which the programme spent under half a |  |
| 272 | T3 | million dollars, produced a genuinely novel and useful result, and correctly declined to spend two |  |
| 273 | T3 | orders of magnitude more chasing a mission that 03-feasibility had already |  |
| 276 | T3 | **Option B: continue to stage 3 as a gamma-source programme**, with the helium-3 framing dropped |  |
| 279 | T3 | people who want a gamma source. See 10-economics for what that business case |  |
| 280 | T3 | looks like and 05-gamma-source for the physics. |  |
| 283 | T3 | controller is licensable or open-sourceable independently of any of this, and the helium-3 |  |
| 284 | T3 | production question is better answered by the lithium-6 route in |  |
| 285 | T3 | 11-alternative-routes, which reaches 12-60 g/yr in a reactor that is |  |
| 286 | T3 | being built for electricity anyway. A programme genuinely motivated by helium-3 supply should take |  |
| 291 | T3 | The failure mode here is specific and common: stage 2 succeeds, the team is enthusiastic, the |  |
| 294 | T3 | *looks* continuous because the concept note costed the 100-beam stage as though the accelerator were |  |
| 297 | T3 | Two practical protections are worth building in from month 1: |  |
| 299 | T3 | 1. **Cost stage 3 properly before stage 2 finishes**, not after. The range in |  |
| 302 | T3 | 2. **Approach candidate host facilities early.** Licensing lead times of 12-24 months mean that a |  |
| 303 | T3 | gate decision taken without a host in view is a decision to wait two years before anything |  |
| 304 | T3 | happens. Whether stage 3 is hosted or built standalone is worth roughly a factor of four on its |  |
| 311 | T4 | **24-36 months following the gate. $12-100M depending on siting.** |  |
| 315 | T4 | Produce and characterise a quasi-monochromatic photon beam above the 20.578 MeV ⁴He(γ,n)³He | L371, L534 |
| 318 | T4 | which at 26.5 MeV differs by 2.26 / 0.8 = 2.825 between the two laser-Compton tables and is a legitimate contribution to nuclear | L45, L33 |
| 319 | T4 | data. See 05-gamma-source and 02-nuclear-physics. |  |
| 321 | T4 | **The goal is not helium-3 production, and stating a production target here would be dishonest.** |  |
| 325 | T4 | At 100 elements the array reaches 1 kW average and 100 TW peak, which is squarely in | L86, L82 |
| 329 | T4 | - **A GeV-class electron accelerator is required.** Reaching 20.578 MeV photons by inverse Compton | L371, L534 |
| 330 | T4 | scattering off 1.03 µm light needs γ = 2,067, or **1.06 GeV**; reaching the 26-28 MeV | L229, L603 |
| 331 | T4 | cross-section peak needs **1.21 GeV**. The concept note's architecture diagram showed this as a | L235, L239 |
| 332 | T4 | single block labelled "Compton backscatter converter" costed at $500k, as though it were an |  |
| 334 | T4 | - **A radiation-controlled facility is required.** A GeV electron beam, a &gt;20 MeV photon field and |  |
| 339 | T4 | - **A licence is required**, with a 12-24 month lead time before construction can start. |  |
| 340 | T4 | - **A cryogenic target is required.** 00-summary gives the reacting fraction as |  |
| 341 | T4 | 3.14 × 10⁻⁶ for 10 bar gas over 10 cm against 2.83 × 10⁻³ for liquid helium-4 over a metre. The | L191 |
| 342 | T4 | gas target is not worth building; the liquid one brings a cryoplant and a helium inventory. |  |
| 346 | T4 | **Every figure in this stage, and in stage 4 below, is |  |
| 347 | T4 | built on the originating reference case of 100-500 channels at 0.10 J each.** | L380, L95 |
| 348 | T4 | 04-laser-array §2.4 rejects that case as a fibre architecture. 0.10 J in 100 fs | L95, L380 |
| 349 | T4 | per element is roughly 100× more pulse energy than fibre chirped-pulse amplification delivers, the |  |
| 350 | T4 | B-integral and facet-damage limits land near a ~0.6 mJ ceiling independently of one another, and | L97 |
| 352 | T4 | nanosecond pulse. Section 04's recommendation is route (a): **about 10,000-50,000 channels at ~1 mJ**, which | L86, L76 |
| 353 | T4 | holds the array's total average power at the same 1-5 kW. | L78, L432 |
| 355 | T4 | Three consequences follow, and only the second is comfortable: |  |
| 358 | T4 | is identical in both cases, so nothing in 03-feasibility or in |  |
| 360 | T4 | - **The control work gets more valuable, not less.** At 10⁴ independent phases the convergence time of |  |
| 365 | T4 | are. The same limit applies to the ranges in 10-economics. |  |
| 368 | T4 | closed the restaging decision in 00-summary §3. |  |
| 373 | T4 | facility dominate, and the split between the two depends entirely on whether the wakefield stage |  |
| 378 | T4 | &#124; Laser array, 100 × 10 W, combining optics, phase control &#124; $1.9M &#124; $4-8M &#124; the note implies ~$19k per channel all-in; femtosecond fibre CPA with per-channel phase control is more. **Reference case only** - at route (a)'s ~10⁴ channels this becomes the dominant line and rises by orders of magnitude &#124; | L77 |
| 379 | T4 | &#124; "Compton backscatter converter" &#124; $0.5M &#124; withdrawn &#124; not an optical component &#124; |  |
| 380 | T4 | &#124; Laser-wakefield stage: gas target, plasma diagnostics, magnetic transport, spectrometer, beam dump &#124; not costed &#124; $3-6M &#124; assumes the wakefield route works &#124; |  |
| 381 | T4 | &#124; Conventional GeV linac fallback &#124; not costed &#124; $25-60M &#124; only if the wakefield stage cannot deliver the beam quality or rep rate &#124; |  |
| 382 | T4 | &#124; Shielded facility, interlocks, monitoring - new build &#124; not costed &#124; $10-30M &#124; &#124; |  |
| 383 | T4 | &#124; Shielded facility - fit-out within an existing host &#124; not costed &#124; $2-5M &#124; the single largest cost lever in the programme &#124; |  |
| 384 | T4 | &#124; Licensing and radiation protection programme &#124; not costed &#124; $2-6M &#124; 12-24 months lead &#124; |  |
| 385 | T4 | &#124; Cryogenic liquid helium-4 target and handling &#124; not costed &#124; $1-3M &#124; &#124; |  |
| 386 | T4 | &#124; Photon and neutron diagnostics, data acquisition &#124; not costed &#124; $1-3M &#124; &#124; |  |
| 387 | T4 | &#124; Personnel &#124; $675k (3 FTE × 18 mo) &#124; $6-12M (10-15 FTE × 3 yr) &#124; a facility needs health physics, accelerator operations and cryogenics as well as optics &#124; |  |
| 388 | T4 | &#124; **Total, hosted at an existing accelerator facility** &#124; - &#124; **$12-25M** &#124; &#124; |  |
| 389 | T4 | &#124; **Total, standalone new build** &#124; - &#124; **$40-100M** &#124; &#124; |  |
| 390 | T4 | &#124; *Concept note total* &#124; *$3.075M* &#124; - &#124; *omitted the accelerator and the facility entirely* &#124; |  |
| 394 | T4 | - 100-channel array at 1 kW average, 100 TW peak, phase-locked under the stage 2 controller scaled up. | L86, L82 |
| 395 | T4 | - Laser-wakefield electron stage delivering 1.06-1.21 GeV with characterised energy spread, charge, | L527, L377 |
| 398 | T4 | - Liquid helium-4 target with cryogenic handling and product extraction. |  |
| 400 | T4 | - A measured ⁴He(γ,n)³He cross-section point, or better a scan across 20-30 MeV. | L557 |
| 404 | T4 | - Electron beam at 1.06-1.21 GeV, characterised, with a stated and reproducible rep rate. | L527, L377 |
| 405 | T4 | - Photon beam above 20.578 MeV, with **measured** flux and spectrum. | L534, L371 |
| 406 | T4 | - At least one ⁴He(γ,n)³He cross-section datum published, with an uncertainty budget. |  |
| 408 | T4 | **Explicitly not an exit criterion:** any helium-3 production figure. The concept note set |  |
| 409 | T4 | "photodisintegration signal detected" and "cost per He-3 under $100 per gram" as stage 3 success |  |
| 411 | T4 | several orders of magnitude and is withdrawn. See 10-economics. |  |
| 417 | T5 | **12-24 months per unit following stage 3. $60-200M, estimate with wide error bars.** |  |
| 421 | T5 | Operate the 500-element array and its gamma beamline as a user facility: scheduled beam time for |  |
| 427 | T5 | This is the question the concept note answered with "50-100 grams of He-3 per day", and it needs |  |
| 430 | T5 | At 500 elements the array reaches 5 kW average and 500 TW peak. That element count is the originating | L247, L500 |
| 431 | T5 | reference case, and 04-laser-array §2.4 requires about 50,000 channels at ~1 mJ | L86 |
| 432 | T5 | for this 5 kW stage; the total average power is 5 kW either way, so every figure in the table below stands | L78, L432 |
| 434 | T5 | and 00-summary §3. From 00-summary: |  |
| 438 | T5 | &#124; Ceiling at 100% laser-to-gamma conversion **and** 100% absorption &#124; 1.52 × 10¹⁵ reactions/s = 0.656 mg/day = **0.240 g/yr** &#124; | L127, L259 |
| 439 | T5 | &#124; Realistic figure after conversion and target efficiencies &#124; 2.83 × 10⁻⁷ of that: 4.29 × 10⁸ reactions/s = **6.78 × 10⁻⁸ g/yr, or 67.8 nanograms per year** &#124; | L137, L260 |
| 440 | T5 | &#124; Needed for the originating 50 g/day target &#124; 1.16 × 10²⁰ reactions/s, **381 MW of absorbed gamma power** &#124; | L153, L432 |
| 441 | T5 | &#124; Needed for 100 g/day &#124; **762 MW** &#124; | L154 |
| 443 | T5 | The originating target is short by a factor of roughly 10⁵ **at the ceiling**, before any efficiency is |  |
| 444 | T5 | applied, and by **2.7 × 10¹¹** at the canonical realistic rate - eleven orders of magnitude, or nine if | L157, L434 |
| 445 | T5 | the optimistic 10⁻² conversion figure is granted. A 500-element array is not a production system for |  |
| 446 | T5 | helium-3 and no amount of further replication makes it one: reaching 50 g/day requires 381 MW of gamma | L153 |
| 450 | T5 | still drives **4.29 × 10⁸ reactions per second**, which is 1.35 × 10¹⁶ helium-3 atoms per year. That is | L217 |
| 451 | T5 | comfortably detectable by mass spectrometry, and the matching 4.29 × 10⁸ n/s is detectable by neutron |  |
| 453 | T5 | product, and those two statements are not in tension: they are the same number seen from a physics |  |
| 458 | T5 | - 500-channel array, 5 kW average, 500 TW peak, with the thermal management that implies. | L247, L86 |
| 460 | T5 | - Published cross-section dataset across the giant dipole resonance region for helium-4 and, |  |
| 471 | T5 | $60-200M, dominated by the same accelerator and facility terms as stage 3 at five times the array |  |
| 473 | T5 | were an estimate. The concept note's figure of $1.5M per unit derives from the same omission as its |  |
| 474 | T5 | stage 3 figure and is withdrawn. |  |
| 480 | T5 | Publication is a real output of this programme, not a byproduct. Stages 0 to 2 in particular are |  |
| 487 | T5 | &#124; 0 &#124; Coherent-array optics simulator and labelled synthetic phase-retrieval dataset, released as code and data &#124; software or dataset note, preprint &#124; Reproducibility, and a benchmark the field currently lacks &#124; |  |
| 488 | T5 | &#124; 1 &#124; Autonomous alignment of a 10-beam array from commodity camera feedback &#124; applied optics journal &#124; A learned controller can phase-lock a small array with no wavefront sensor &#124; |  |
| 489 | T5 | &#124; 2 &#124; How control effort scales with element count in coherently combined arrays &#124; optics journal &#124; The extrapolation to 100+ elements, with a measured basis &#124; |  |
| 490 | T5 | &#124; 2 &#124; Corrective note: why multi-photon photodisintegration of helium-4 does not work &#124; short comment or preprint &#124; Records the reasoning in 03-feasibility so the next person does not repeat it &#124; |  |
| 491 | T5 | &#124; 3 &#124; Characterisation of a fibre-array-driven laser-wakefield inverse Compton photon source &#124; accelerator physics journal &#124; The source itself, as an instrument &#124; |  |
| 492 | T5 | &#124; 3 &#124; Measurement of the ⁴He(γ,n)³He cross-section in the 20-30 MeV region &#124; nuclear physics journal &#124; The genuinely disputed nuclear datum. At 26.5 MeV the laser-Compton tables differ by 2.26 / 0.8 = 2.825 &#124; | L45, L33 |
| 493 | T5 | &#124; 4 &#124; Facility description and user programme, plus user-generated results &#124; facility or instrumentation journal &#124; The source as a shared research capability &#124; |  |
| 495 | T5 | **One proposed paper is withdrawn.** The concept note listed *"Proof-of-Concept Multi-Photon |  |
| 496 | T5 | Photodisintegration of Helium-4 for Fusion Fuel"* as a target. Helium-4 has no bound excited state |  |
| 499 | T5 | (03-feasibility). The corrective note in the table above replaces it and is |  |
| 516 | T6 | &#124; Fibre &#124; ~$1,000 &#124; More stable output and better beam quality, so less of the observed phase noise is the source's own &#124; |  |
| 517 | T6 | &#124; Diode &#124; ~$300 &#124; Cheaper, so more channels for the same money, but less stable &#124; |  |
| 522 | T6 | recommendation is fibre for the proof of concept**, on the grounds that stage 1 is a test of the |  |
| 523 | T6 | controller and every confound removed from it is worth $700. Cost-optimised diodes belong at stage 2 |  |
| 524 | T6 | where the failure modes are already understood. See 04-laser-array. |  |
| 528 | T6 | Build the Fresnel diffraction simulator, generate 50,000 synthetic training patterns, train the |  |
| 529 | T6 | baseline CNN. Cost: $0, open-source tooling only. Timeline: 2-3 weeks. |  |
| 533 | T6 | Use this reference parts list to complete the stage 0 bill of materials. Ordering would |  |
| 538 | T6 | &#124; Laser sources &#124; 10 &#124; |  |
| 539 | T6 | &#124; Motorised kinematic mounts, 3 degrees of freedom &#124; 10 &#124; |  |
| 540 | T6 | &#124; Stepper motors and drivers &#124; 30 &#124; |  |
| 541 | T6 | &#124; Optical elements: lenses, filters, combiners &#124; 1 set &#124; |  |
| 542 | T6 | &#124; Mirrorless camera and infrared pass filter &#124; 1 &#124; |  |
| 543 | T6 | &#124; Control computer and microcontroller &#124; 1 each &#124; |  |
| 544 | T6 | &#124; Optical breadboard and table &#124; 1 &#124; |  |
| 545 | T6 | &#124; Cables, brackets, power supplies &#124; 1 set &#124; |  |
| 546 | T6 | &#124; Piezo actuators, 10 µm stack, one per channel &#124; 10 &#124; |  |
| 547 | T6 | &#124; Piezo drive electronics: 10-channel HV amplifier and DAC board &#124; 1 &#124; |  |
| 549 | T6 | Total **$16,700**, with **$19,700** the realistic figure once shipping, spares and one replacement |  |
| 550 | T6 | laser are allowed for. The under-$20,000 metric in |  |
| 551 | T6 | section 3 is a hardware metric, so it is the $16,700 that | L282 |
| 552 | T6 | is measured against it, with $3,300 of margin. The concept note's "~$12,000" omitted the fine | L285 |
| 553 | T6 | phase actuators, which are the last two rows above and are not optional; see |  |
| 554 | T6 | 08-proof-of-concept §5. The reference hardware schedule assumes a |  |
| 555 | T6 | **4-6 week procurement lead time**, which sets its month 1-2 timing if hardware work resumes. |  |
| 564 | T6 | &#124; Project lead &#124; Integration, success criteria, and ownership of the stage 2 gate decision &#124; |  |
| 566 | T6 | At stage 1 this is one FTE spread across four skill sets in practice, not four people. The staffing |  |
| 567 | T6 | in the cost tables reflects that. Stage 2 doubles it; stage 3 changes it entirely, adding health |  |
| 574 | T6 | Weekly check-ins, a monthly written progress report, and a **go/no-go at the end of month 6** |  |
| 575 | T6 | (moved from the concept note's month 4, for the reason in |  |
| 576 | T6 | section 3). If 10-beam autonomous alignment is achieved, |  |
| 577 | T6 | proceed to stage 2; if not, diagnose before iterating, because "try again with more training data" |  |
| 582 | T6 | The reference hardware plan places this in month 1 rather than at the gate. |  |
| 583 | T6 | Whether stage 3 is hosted at an existing accelerator facility or built standalone is worth roughly a |  |
| 584 | T6 | factor of four on its capital cost, and a licence takes 12-24 months to obtain. Approaching |  |
| 586 | T6 | decision that can be acted on and one that starts a two-year wait. See |  |
| 598 | T6 | &#124; 1-2 &#124; Stage 0: simulator, synthetic dataset, trained CNN, BOM finalised &#124; |  |
| 599 | T6 | &#124; 2-3 &#124; Hardware arrives; bench assembly, collimation, motorised mounts, camera, control stack &#124; |  |
| 600 | T6 | &#124; 3-4 &#124; Manual alignment baseline; computer vision pipeline &#124; |  |
| 601 | T6 | &#124; 4-5 &#124; Controller deployed on live feed; closed-loop alignment &#124; |  |
| 602 | T6 | &#124; 5-6 &#124; Autonomous operation, disturbance rejection, reproducibility runs &#124; |  |
| 603 | T6 | &#124; 6 &#124; **Stage 1 go/no-go** &#124; |  |
| 604 | T6 | &#124; 7-12 &#124; Stage 2: 20 channels, fast phase actuators, two-loop control, scaling study &#124; |  |
| 605 | T6 | &#124; 12 &#124; **Decision gate** (section 6) &#124; |  |
| 606 | T6 | &#124; 13-24 &#124; If continuing: siting, licensing, detailed design, procurement of long-lead items &#124; |  |
| 607 | T6 | &#124; 25-48 &#124; Stage 3: array build-out, wakefield stage, inverse Compton, cryogenic target, commissioning &#124; |  |
| 608 | T6 | &#124; 49+ &#124; Stage 4, per unit &#124; |  |
| 610 | T6 | The 13-24 month band is the one most often left out of roadmaps of this kind. It contains no |  |
| 617 | T6 | - **Piezo fibre stretchers or electro-optic modulators for the stage 2 fast phase loop?** The choice |  |
| 618 | T6 | determines the stage 3 combining architecture and the per-channel cost at 100 elements. Not |  |
| 619 | T6 | resolvable until the stage 1 phase noise spectrum is measured. |  |
| 620 | T6 | - **Can the wakefield stage deliver the beam quality inverse Compton needs at 100 Hz**, or does the | L342 |
| 622 | T6 | external users, and it is the single largest unknown in stage 3. |  |
| 623 | T6 | - **Hosted or standalone for stage 3?** Worth roughly a factor of four on capital. Answerable only |  |
| 625 | T6 | puts it in month 1. |  |
| 626 | T6 | - **Which cost branch is the gate decision taken against?** The costing half of this is now settled: |  |
| 628 | T6 | ($3-6M) and the conventional GeV linac fallback ($25-60M) as separate lines, which is what |  |
| 629 | T6 | 05-gamma-source asked for. What is not settled is which of them the gate |  |
| 630 | T6 | decision is taken on, and the fallback moves stage 3 into the standalone cost class on its own. |  |
| 631 | T6 | **The residue of 05's request is the third option it also named: buying beam time at an existing |  |
| 632 | T6 | facility rather than building any accelerator.** That is costed nowhere in this set, and on 05's own |  |
| 635 | T6 | - **Answered: 0.10 J per laser per pulse is not achievable from fibre.** | L95, L76 |
| 636 | T6 | 04-laser-array §2.4 works the B-integral and the facet-damage limit |  |
| 637 | T6 | independently and both land near a ~0.6 mJ ceiling, roughly 100× below the reference case, and | L97, L416 |
| 639 | T6 | 10,000-50,000 channels at ~1 mJ for 1-5 kW. The stage 2 to stage 3 hardware continuity is | L86 |
| 640 | T6 | **not** broken by this - the bench is 5-10 fibre channels either way - and the case for stages 0-2 |  |
| 641 | T6 | as control research is strengthened, because 10⁴ independent phases is the regime in which a |  |
| 642 | T6 | learned controller stops being a convenience. 00-summary §3 records the decision |  |
| 645 | T6 | section 6 assumes stage 2 stands alone as a publication. That |  |
| 648 | T6 | - **Does the lithium-6 route deserve a roadmap of its own?** It is the route that actually reaches |  |
| 649 | T6 | useful quantities (11-alternative-routes), and it currently has an |  |

276 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
