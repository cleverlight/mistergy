# He-3 13 Neutron-free routes

Audit of [the design section](../../../../he3/design/13-neutron-free-routes.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- The rounded helium-4 channel values and their 0.764 MeV separation are repeated in §00.2 and §15.4. The three-particle continuum and two-body resonance energies need separate labels where the named product is unbound.
- The nominal 5.665 MeV mass-derived lithium-6 neutron figure refers to a particular unbound lithium-5 configuration. Reading it as the first neutron threshold omits the alpha-proton-neutron continuum, which opens at the alpha-deuteron separation energy plus the deuteron breakup energy, about 3.70 MeV before recoil. The same distinction affects the interpretation of the quoted proton-induced ⁶Be resonance threshold.
- The 3.52 ± 0.08 MeV·b S-factor lacks a named fit. NACRE II uses 3.1 ± 0.4 MeV·b from a restricted low-energy fit, compares the earlier NACRE 2.97 MeV·b and uses experimental cross-sections above its low-energy extrapolation region. Section 13 identifies its constant-S computation as exploratory. §15 instead uses a 100 mb estimate and leaves the measured curve unresolved.
- The 3 MeV path and yield reproduce the summary point (320 µm at flat 200 mb leads to approximately 3 × 10⁻⁴ per proton). The named material and stopping calculation need a data-table citation before the quoted digits can be treated as measured.
- The 364-fold ratio uses 1.56 × 10¹¹ / 4.29 × 10⁸ and agrees with the summary route comparison. The quoted efficiency is a model input. The energy spectrum, isotope contamination, foil-cycle and product recovery assumptions mean the on-paper rate is separate from a delivered capability.
- The 500 mJ, 600 fs one-channel focus at 6.2 × 10¹⁹ W/cm² agrees with §12's 1 J row after halving the input and rounding. The claimed reduction in below-threshold losses depends on using the electron temperature as a proxy for the proton spectrum.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 41-53, 91-100, 180-193 | AME atomic masses | verified | Evaluated masses exist at AME2020; a tabulated resonance mass or a two-body threshold must be distinguished from the first multi-product kinematically accessible channel. [AME2020 mass tables](https://doi.org/10.1088/1674-1137/abddaf) |
| 139-150 | 3.52 ± 0.08 MeV·b from unspecified R-matrix and polynomial fits | unverifiable | The published NACRE II evaluation reports 3.1 ± 0.4 MeV·b. Its scope does not establish the document's exact value or support treating a zero-energy fit as a measured MeV cross-section. [NACRE II ⁶Li(p,α)³He evaluation](https://www.astro.ulb.ac.be/nacreii/html/6lipa3he.html) |
| 152-160 | Lithium proton stopping ranges | unverifiable | The repository gives neither stopping data identifier nor integration method for the table. NIST is a lookup starting point, not evidence that these exact rows were taken from it. [NIST PSTAR](https://physics.nist.gov/PhysRefData/Star/Text/PSTAR-t.html) |
| 164-178, 241-254, 373-384 | 1-15% TNSA conversion in the record | unverifiable | The experimental literature exists, but the cited band, energy integration cutoff, geometry and shot-regime sources are unspecified. The 5% scenario is an engineering assumption. [Fuchs et al. measured scaling](https://www.nature.com/articles/nphys199) |
| 305-308 | 100 mA class continuous-wave RFQs | unverifiable | The text identifies no accelerator and gives no source for transmitted current, duty factor and beam energy in the same run. |

## Diagram comparison

No drawing is linked from this section. The channel, rate, aperture and current comparisons are included in the ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-111 | [00 Summary](../../../../he3/design/00-summary.md) §§2, 13 and [02 Nuclear physics](../../../../he3/design/02-nuclear-physics.md) §2; AME mass differences. Unbound products require a continuum interpretation. |
| T2 | 112-178 | [00](../../../../he3/design/00-summary.md) §13; local S-factor, stopping-distance estimate and conversion assumptions. None is a measured integrated yield. |
| T3 | 179-256 | [12 Intensity limits](../../../../he3/design/12-intensity-limits.md) §§3.2, 4, 5; local spectrum proxy and threshold fractions. |
| T4 | 257-329 | [04 Laser array](../../../../he3/design/04-laser-array.md), [07 AI control](../../../../he3/design/07-ai-control.md) and [00](../../../../he3/design/00-summary.md) §13; local current and comparison arithmetic. |
| T5 | 330-393 | [00](../../../../he3/design/00-summary.md) §§11, 13; open measurements and provenance gaps above. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | The reaction this programme is built on, ⁴He(γ,n)³He, produces a free 20 MeV-class neutron **by |  |
| 4 | T1 | construction**. That is not an engineering side effect to be shielded away: helium-3 has one fewer |  |
| 5 | T1 | neutron than helium-4, so removing a neutron is the reaction, and the neutron has to go somewhere. |  |
| 10 | T1 | two independent routes, and the better of the two is also about 360 times more productive than the |  |
| 13 | T1 | It does not change the production verdict. Nothing does; see 03-feasibility and |  |
| 22 | T1 | &#124; ⁴He(γ,n)³He &#124; 20.578 MeV &#124; ³He + n &#124; **yes, it is the reaction** &#124; | L371, L44 |
| 23 | T1 | &#124; ⁴He(γ,p)³H &#124; 19.814 MeV &#124; ³H + p &#124; no, but gives tritium not helium-3 &#124; | L42, L52 |
| 25 | T1 | The proton channel opens 0.764 MeV **lower** and is therefore always open when the helium-3 channel | L451, L61 |
| 26 | T1 | is, so a helium-4 target cannot be operated in a neutron-free window and cannot be operated in a |  |
| 27 | T1 | tritium-free one either. 00-summary §2 already records the second half of that; this |  |
| 30 | T1 | The neutron yield is one per reaction by definition. At the canonical rate of 4.29 x 10⁸ reactions/s | L140, L434 |
| 31 | T1 | that is 4.29 x 10⁸ n/s, which 06-target-and-capture treats as a shielding | L217, L214 |
| 32 | T1 | problem. It is a shielding problem, and it is also a permanent one: the activation inventory grows |  |
| 41 | T1 | Every threshold below is computed from AME atomic masses and reproduces the two helium-4 values in |  |
| 42 | T1 | 00-summary §2 exactly, which is the check that the arithmetic is right. |  |
| 46 | T1 | &#124; **⁷Li(γ,t)⁴He** &#124; **2.468 MeV** &#124; **³H + ⁴He** &#124; | L458 |
| 47 | T1 | &#124; ⁷Li(γ,n)⁶Li &#124; 7.251 MeV &#124; first neutron channel &#124; | L462, L458 |
| 48 | T1 | &#124; ⁷Li(γ,d)⁵He &#124; 9.460 MeV &#124; ⁵He is unbound and emits a neutron &#124; |  |
| 49 | T1 | &#124; ⁷Li(γ,p)⁶He &#124; 9.974 MeV &#124; &#124; |  |
| 51 | T1 | **Between 2.468 and 7.251 MeV the triton channel is the only open particle channel in lithium-7.** A | L458, L462 |
| 53 | T1 | the triton beta-decays to helium-3 with a 12.32 year half-life. There is no neutron anywhere in the | L578 |
| 55 | T1 | produces one. |  |
| 57 | T1 | That is a 4.78 MeV wide window, which is wide enough to sit comfortably inside with a Compton source |  |
| 60 | T1 | Three further advantages, and one condition. |  |
| 62 | T1 | - **The photon energy requirement collapses.** Threshold falls from 20.578 MeV to 2.468 MeV, so the | L44, L371 |
| 63 | T1 | inverse Compton electron energy falls from the 1.06 GeV in 00-summary §7 to roughly | L527, L234 |
| 64 | T1 | 370 to 520 MeV for a 3 to 5 MeV photon, since E_γ ≈ 4γ²E_laser puts the electron energy on the |  |
| 66 | T1 | - **It uses the cheap isotope.** Lithium-7 is 92.4% of natural lithium and is the residue left over |  |
| 67 | T1 | after lithium-6 enrichment, which the 11-alternative-routes breeding |  |
| 68 | T1 | route consumes. The two routes in this repository want opposite ends of the same separation plant. |  |
| 69 | T1 | - **The condition: the source must be band-limited.** Above 7.251 MeV the neutron channel opens and | L462, L458 |
| 71 | T1 | 12-intensity-limits §6**, which produces a continuum spanning zero to the |  |
| 78 | T1 | milked. That is the same economics as the lithium-6 route in |  |
| 79 | T1 | 11-alternative-routes and is not a new problem. |  |
| 85 | T1 | The reaction that literally produces two helium-3 nuclei from one event exists: |  |
| 88 | T1 | 6Li + γ  -&gt;  3He + 3H        threshold 15.794 MeV | L460 |
| 89 | T1 | 3H -&gt; 3He + e- + nu    (12.32 y) |  |
| 92 | T1 | One helium-3 immediately and a second after the triton decays, from a single photon, with no neutron |  |
| 97 | T1 | &#124; ⁶Li(γ,d)⁴He &#124; 1.474 MeV &#124; dominant, and it makes nothing useful &#124; | L462 |
| 98 | T1 | &#124; ⁶Li(γ,p)⁵He &#124; 4.433 MeV &#124; ⁵He is unbound, emits a neutron &#124; |  |
| 99 | T1 | &#124; **⁶Li(γ,n)⁵Li** &#124; **5.665 MeV** &#124; **neutron channel, opens 10.1 MeV below the useful one** &#124; | L460, L463 |
| 100 | T1 | &#124; ⁶Li(γ,t)³He &#124; 15.794 MeV &#124; the reaction wanted &#124; | L460 |
| 102 | T1 | **Every channel that matters opens below the one that is wanted.** By the time a photon has enough |  |
| 103 | T1 | energy to make two helium-3 nuclei, it has had more than ten MeV of headroom in which to knock out a |  |
| 104 | T1 | neutron instead, and the deuteron channel has been open since 1.474 MeV. There is no window and no | L462 |
| 105 | T1 | way to make one, because thresholds are not a design variable. |  |
| 117 | T2 | 6Li + p  -&gt;  4He + 3He        Q = +4.020 MeV | L459 |
| 120 | T2 | **Exothermic. No neutron. No tritium. Helium-3 directly, in the reaction, not after a decay.** It is |  |
| 127 | T2 | across the 10¹⁹ to 10²¹ W/cm² range 12-intensity-limits §3 and §4 show the |  |
| 133 | T2 | arm, no femtosecond synchronisation between two arms, no inverse Compton conversion at 10⁻⁴. Section |  |
| 134 | T2 | 05-gamma-source describes a subsystem this route does not need, and |  |
| 135 | T2 | 00-summary §7 calls that subsystem the programme's missing piece. |  |
| 139 | T2 | The bare astrophysical S-factor is S(0) = 3.52 ± 0.08 MeV·b, from R-matrix and polynomial fits in the | L466 |
| 140 | T2 | literature. Converting through σ(E) = (S/E) exp(-2πη) with a Sommerfeld parameter for p + ⁶Li: |  |
| 144 | T2 | &#124; 0.5 MeV &#124; 0.58 MeV &#124; 143 mb &#124; |  |
| 145 | T2 | &#124; 1.0 MeV &#124; 1.17 MeV &#124; 223 mb &#124; |  |
| 146 | T2 | &#124; 2.0 MeV &#124; 2.34 MeV &#124; 250 mb &#124; |  |
| 147 | T2 | &#124; 3.0 MeV &#124; 3.50 MeV &#124; 239 mb &#124; |  |
| 149 | T2 | **Of order 200 to 250 mb, against the 1.3 mb working value for ⁴He(γ,n)³He: about 180 times larger.** This is an | L466, L194 |
| 153 | T2 | Thick-target yield in enriched ⁶Li metal at 0.46 g/cm³ (n = 4.61 x 10²² /cm³), taking σ flat at 200 mb |  |
| 154 | T2 | over the slowing-down path from E₀ down to 0.5 MeV: |  |
| 158 | T2 | &#124; 2 MeV &#124; 163 µm &#124; 149 µm &#124; 1.4 x 10⁻⁴ &#124; |  |
| 159 | T2 | &#124; **3 MeV** &#124; **334 µm** &#124; **320 µm** &#124; **3.0 x 10⁻⁴** &#124; | L467 |
| 160 | T2 | &#124; 5 MeV &#124; 826 µm &#124; 812 µm &#124; 7.5 x 10⁻⁴ &#124; |  |
| 165 | T2 | thick-target yield. TNSA laser-to-proton conversion is 1 to 15% in the record; 5% is the working |  |
| 168 | T2 | &#124; Configuration &#124; TNSA η &#124; Reactions/s &#124; He-3 per year &#124; Shortfall vs 50 g/day &#124; | L469, L432 |
| 170 | T2 | &#124; 5 kW array &#124; 2% &#124; 6.24 x 10¹⁰ &#124; 9.86 x 10⁻⁶ g &#124; 1.9 x 10⁹ &#124; | L500, L471 |
| 171 | T2 | &#124; **5 kW array** &#124; **5%** &#124; **1.56 x 10¹¹** &#124; **2.47 x 10⁻⁵ g** &#124; **7.4 x 10⁸** &#124; | L471, L500 |
| 172 | T2 | &#124; 5 kW array &#124; 10% &#124; 3.12 x 10¹¹ &#124; 4.93 x 10⁻⁵ g &#124; 3.7 x 10⁸ &#124; | L500, L471 |
| 173 | T2 | &#124; 50 kW array (100 x Dira) &#124; 5% &#124; 1.56 x 10¹² &#124; 2.47 x 10⁻⁴ g &#124; 7.4 x 10⁷ &#124; | L472, L502 |
| 175 | T2 | **At equal average power this is 364 times the canonical inverse Compton rate** of 4.29 x 10⁸ | L434, L140 |
| 176 | T2 | reactions/s in 00-summary §4.2, and it is the highest figure anywhere in this |  |
| 181 | T3 | - **The lithium must be highly enriched in lithium-6, and this is not an efficiency question.** |  |
| 182 | T3 | ⁷Li(p,n)⁷Be has a lab threshold of **1.880 MeV** and is one of the standard laboratory neutron | L463 |
| 183 | T3 | sources. Natural lithium is 92.4% ⁷Li, so a natural-lithium target struck by the protons this route |  |
| 184 | T3 | needs is not a helium-3 source with a neutron problem, it is a neutron source with a helium-3 |  |
| 186 | T3 | - **Proton energy must stay below 5.920 MeV.** ⁶Li(p,n)⁶Be opens there. TNSA spectra are exponential | L487, L484 |
| 189 | T3 | - **⁷Be is produced by ⁶Li(p,γ)⁷Be**, Q = +5.607 MeV, decaying by electron capture with a 53.2 day |  |
| 190 | T3 | half-life and a 478 keV gamma. Radiative capture is orders of magnitude weaker than the (p,α) |  |
| 201 | T3 | caps proton energy at 5.920 MeV. What the array delivers at its design focus is not close to that. | L484, L487 |
| 204 | T3 | 12-intensity-limits §5, with the fraction of an exponential proton spectrum |  |
| 205 | T3 | lying below each neutron threshold taken as 1 - exp(-E_th / T_p) and T_p set equal to T_hot: |  |
| 207 | T3 | &#124; Configuration &#124; Focused intensity &#124; a₀ &#124; T_hot &#124; Below 5.920 MeV &#124; Below 1.880 MeV &#124; | L463, L487 |
| 209 | T3 | &#124; 100 channels, coherently combined, f/1 &#124; 3.7 x 10²¹ W/cm² &#124; 53.5 &#124; 18.83 MeV &#124; 27% &#124; 10% &#124; | L489, L415 |
| 210 | T3 | &#124; 10 channels, coherently combined, f/1 &#124; 3.7 x 10²⁰ W/cm² &#124; 16.9 &#124; 5.63 MeV &#124; 65% &#124; 28% &#124; |  |
| 211 | T3 | &#124; **one channel at 500 mJ, f/1** &#124; **6.2 x 10¹⁹ W/cm²** &#124; **6.9** &#124; **2.04 MeV** &#124; **95%** &#124; **60%** &#124; | L490 |
| 213 | T3 | The single-channel row is one Dira 1000-1 at the 500 mJ, 1 kHz point | L398, L490 |
| 214 | T3 | 12-intensity-limits §4 adopts, not the 1 J point of its §3.2 table, which |  |
| 215 | T3 | is a peak-power figure the box cannot sustain at 1 kHz. That is why this row reads 6.2 x 10¹⁹ where | L507 |
| 216 | T3 | §3.2 reads 1.2 x 10²⁰ for the same hardware. |  |
| 218 | T3 | **At the array's design focus roughly three protons in four are above the ⁶Li(p,n)⁶Be threshold**, |  |
| 220 | T3 | source is not. 12-intensity-limits §5 reports 18.83 MeV as the array's | L489, L418 |
| 221 | T3 | headline achievement because the gamma route needs 20.578 MeV. This route needs about 2 MeV, so | L534, L41 |
| 222 | T3 | 18.83 MeV is not a margin over the requirement but an overshoot of a factor of nine. | L489, L418 |
| 225 | T3 | ratio (12-intensity-limits §2.1), so the required derate is bought with a |  |
| 229 | T3 | intensity ratio    = 3.7 x 10²¹ / 6.2 x 10¹⁹ = 60      → the design focus is 60x too intense | L405 |
| 230 | T3 | focal ratio needed = 7.75 x 7.75 = 60.06               → f/1 becomes f/8 |  |
| 231 | T3 | cross-check        = 100 x 0.6 / 60 = 1.0              → the array defocused 60x is one channel at f/1 | L399 |
| 234 | T3 | The array focused at f/8 rather than f/1 puts 6.2 x 10¹⁹ W/cm² on one target while keeping all 100 | L490 |
| 235 | T3 | channels, all 50 kW of average power, and one foil per shot. No exotic optic is involved and no power | L406 |
| 236 | T3 | is lost; the light lands on a spot about eight times wider. The single-channel row above is the same |  |
| 239 | T3 | **It is not free in rate, and the cost has two parts.** |  |
| 241 | T3 | - **The softer spectrum costs about 30% of the yield per unit of beam energy**, from the §4.2 table: | L492 |
| 244 | T3 | three MeV protons = 3.0 x 10⁻⁴ / 3 = 1.0 x 10⁻⁴ reactions per MeV of beam |  |
| 245 | T3 | two MeV protons   = 1.4 x 10⁻⁴ / 2 = 7.0 x 10⁻⁵ reactions per MeV of beam |  |
| 246 | T3 | ratio             = 7.0 x 10⁻⁵ / 1.0 x 10⁻⁴ = 0.70 |  |
| 249 | T3 | Against that, a 2 MeV operating point sits below the 1.880 MeV ⁷Li(p,n)⁷Be threshold for 60% of its | L463 |
| 250 | T3 | protons rather than 10%, so the enrichment requirement of §4.4 eases in proportion. |  |
| 251 | T3 | - **TNSA conversion efficiency falls with intensity by an amount this section cannot state.** The 1 to |  |
| 252 | T3 | 15% band in §4.3 is drawn from experiments spanning orders of magnitude in intensity, and the high |  |
| 253 | T3 | figures come from the high-intensity end of it. Moving from 3.7 x 10²¹ to 6.2 x 10¹⁹ W/cm² moves | L490, L405 |
| 254 | T3 | down that band, and the 5% working figure should not be assumed to survive. This is now the second |  |
| 260 | T4 | because it reaches the part of the programme most worth keeping. The argument is three steps. |  |
| 263 | T4 | 12-intensity-limits §1.2 establishes this as a theorem: phase-locked |  |
| 264 | T4 | beamlets diffract as one aperture, so focal intensity rises by N² against one beamlet and by N |  |
| 270 | T4 | - **So the second factor of N is not merely unused, it is deliberately discarded.** Defocusing to f/8 |  |
| 271 | T4 | throws away the factor of 60 that coherent combining exists to deliver. An incoherent array of the |  |
| 272 | T4 | same hundred lasers, focused onto the same spot, reaches the same operating point. |  |
| 276 | T4 | the alignment work in 07-ai-control. |  |
| 278 | T4 | Two things follow, and they point in opposite directions. |  |
| 281 | T4 | 03-feasibility has already reassigned the mission: the surviving justification |  |
| 283 | T4 | coherence and the control. Adopting ⁶Li(p,α)³He removes helium-3 production as a justification for |  |
| 286 | T4 | protons at about 2 MeV, and neither intensity nor coherence nor pulse duration is wanted, then TNSA |  |
| 287 | T4 | is being asked for the one thing it is worst at, which is time-averaged current. |  |
| 289 | T4 | Expressed as a current, the §4.3 rate chain at 5 kW and 5% delivers 250 W of protons at 3 MeV: | L471, L500 |
| 292 | T4 | protons per second = 250 / (3 x 1.602 x 10⁻¹³) = 5.20 x 10¹⁴ |  |
| 293 | T4 | beam current       = 5.20 x 10¹⁴ x 1.602 x 10⁻¹⁹ = 8.33 x 10⁻⁵ A |  |
| 296 | T4 | &#124; Proton source &#124; Current &#124; Beam power at 3 MeV &#124; Reactions/s &#124; He-3 per year &#124; | L467 |
| 298 | T4 | &#124; 5 kW array, TNSA at 5% &#124; 83 µA &#124; 250 W &#124; 1.56 x 10¹¹ &#124; 2.47 x 10⁻⁵ g &#124; | L471, L500 |
| 299 | T4 | &#124; 50 kW array, TNSA at 5% &#124; 833 µA &#124; 2.5 kW &#124; 1.56 x 10¹² &#124; 2.47 x 10⁻⁴ g &#124; | L472, L502 |
| 300 | T4 | &#124; **A 1 mA radio-frequency quadrupole** &#124; **1,000 µA** &#124; **3 kW** &#124; **1.87 x 10¹²** &#124; **2.96 x 10⁻⁴ g** &#124; |  |
| 301 | T4 | &#124; A 100 mA machine &#124; 100,000 µA &#124; 300 kW &#124; 1.87 x 10¹⁴ &#124; 2.96 x 10⁻² g &#124; |  |
| 303 | T4 | **One ordinary 1 mA proton accelerator outproduces the entire hundred-amplifier array**, which is a |  |
| 304 | T4 | seven or eight figure capital item, and it converts wall power to protons at tens of percent rather |  |
| 305 | T4 | than at the few percent TNSA manages. Continuous-wave machines of the 100 mA class have been built; |  |
| 308 | T4 | The comparison is not one-sided and should not be quoted as though it were. An accelerator brings an |  |
| 314 | T4 | 50 g/day and the §4.2 thick-target yield: |  |
| 317 | T4 | product atoms per second      = 50 / 3.016 x 6.022 x 10²³ / 86,400 = 1.155 x 10²⁰ |  |
| 318 | T4 | protons per second            = 1.155 x 10²⁰ / 3.0 x 10⁻⁴ = 3.85 x 10²³ |  |
| 319 | T4 | beam current                  = 3.85 x 10²³ x 1.602 x 10⁻¹⁹ = 6.17 x 10⁴ A |  |
| 320 | T4 | beam energy per product atom  = 3 / 3.0 x 10⁻⁴ = 1.0 x 10⁴ MeV |  |
| 323 | T4 | **61.7 kA of protons at 3 MeV, or 10 GeV of beam energy per helium-3 atom.** The highest-current | L501, L502 |
| 324 | T4 | continuous proton machines ever built are of order 100 mA, so the requirement is about 617,000 of |  |
| 333 | T5 | neutron-free rate here is 2.47 x 10⁻⁴ g/yr at 50 kW, which is short of 50 g/day by 7.4 x 10⁷. The | L472, L501 |
| 334 | T5 | levers analysis in 03-feasibility Part 3 applies unchanged: the cross-section is |  |
| 335 | T5 | nuclear data, the target absorbed fraction and the conversion efficiency are both bounded above by 1, |  |
| 338 | T5 | The clearest way to say it: **2.47 x 10⁻⁵ g/yr of helium-3, at the $10,000 per gram working reference | L475, L476 |
| 339 | T5 | of 00-summary §9, is about 25 cents of product per year** from a facility whose laser |  |
| 340 | T5 | array alone is a seven- or eight-figure capital item. Across the $7,400 to $14,900 per gram band that | L476 |
| 341 | T5 | reference sits in, the range is 18 to 37 cents, which changes nothing. The lithium-6 breeding route in |  |
| 342 | T5 | 11-alternative-routes remains better by five orders of magnitude and |  |
| 344 | T5 | rather than a live recommendation: the operator closed the production mission on 2026-09-11, so |  |
| 351 | T5 | &#124; A neutron-free route to helium-3 exists &#124; **Yes, two.** ⁷Li(γ,t) in a 2.468 to 7.251 MeV window, and ⁶Li(p,α) &#124; | L458, L462 |
| 353 | T5 | &#124; It is the highest laser-route rate in the repository &#124; **Yes**, 364x the canonical inverse Compton figure &#124; |  |
| 354 | T5 | &#124; Neutron-free operation forbids a bremsstrahlung continuum &#124; **Yes**, which reverses 12 §6 for this mission &#124; |  |
| 355 | T5 | &#124; The array's design focus suits this route &#124; **No**, §4.5. It is 60x too intense and three protons in four exceed the ⁶Li(p,n)⁶Be threshold &#124; |  |
| 357 | T5 | &#124; A laser is the natural proton source for this route &#124; **No**, §4.6. A 1 mA accelerator outproduces the whole array, and the verdict moves either way &#124; |  |
| 358 | T5 | &#124; The reaction channel decision in 00-summary §11 &#124; **Now open.** It is a scope decision and is not taken here &#124; |  |
| 359 | T5 | &#124; The production verdict &#124; **Unchanged.** Short by 10⁷ to 10⁹ &#124; |  |
| 366 | T5 | across 1.0 to 2.6 MeV and below 0.5 MeV. The measured curve should replace the S-factor |  |
| 369 | T5 | - [ ] **The ⁷Li(γ,t)⁴He cross-section in the 2.468 to 7.251 MeV window is not established here at | L458, L462 |
| 371 | T5 | the 1.3 mb working value of the helium-4 route, which would cost the window most of its attraction. Nothing in | L194, L466 |
| 373 | T5 | - [ ] **TNSA conversion efficiency at 1 kHz is assumed from single-shot literature.** Every quoted |  |
| 375 | T5 | 1 kHz machine needs a renewable target at 1000 foils per second, and whether the efficiency |  |
| 381 | T5 | that operating point.** The 5% working figure in §4.3 comes from the high-intensity end of the |  |
| 382 | T5 | published band, and the neutron window needs the array run at 6.2 x 10¹⁹ W/cm² rather than | L490 |
| 383 | T5 | 3.7 x 10²¹. Every rate in §4.3 is staged on an efficiency measured somewhere this route does |  |
| 386 | T5 | §4.6 shows a 1 mA radio-frequency quadrupole outproducing the hundred-channel array. That is a |  |
| 387 | T5 | comparison, not a costing, and it has to be one before the reaction channel is decided. |  |
| 388 | T5 | - [ ] **Helium-3 extraction from a solid lithium target is undesigned.** 06-target-and-capture |  |
| 390 | T5 | implanted in a metal at a few hundred micrometres depth. |  |
| 392 | T5 | Decision in 00-summary §11 and changing it restages sections 02, 05, 06 and 09. |  |

172 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
