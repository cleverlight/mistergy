# He-3 16 Hafnium isomer propulsion

Audit of [the design section](../../../../he3/design/16-hafnium-isomer-propulsion.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- ENSDF lists the 2445.69(11) keV level, spin-parity 16⁺, 31(1) years and a multi-transition cascade. Those agree with the rounded nuclear values in summary §16. The lifetime, energy density and spontaneous power reproduce the local model.
- §16.4.1 merges the 2001 and 2003 null studies in one cell. The more-than-five-orders result attaches to the 2001 energy interval. The low-energy 2003 paper reports at least three orders compared with other claims. Collins's publisher abstract supports the ~4% count enhancement as a reported claim. The rounded sample mass follows from the stated number of nuclei.
- §16.5.1 attributes ~840 s to XE-Prime. The NASA history states 710 s at rated system conditions for the test engine. A generic NERVA-class or an ideal-vacuum figure would require a separate label and source.
- The labelled ideal photon-exhaust figure of 451 s is an inferred specific impulse per mass of isomer throughput, matching summary §16 under that convention. It is not a measured engine result. The 0.23 N/kg thermal option depends on an assumed exhaust speed, complete energy capture and omission of plant and shield mass.
- At equal output power, the factor of about 60,000 for material exhaust follows from the local momentum and kinetic-energy expressions and matches summary §16. The reactor and isotope comparisons refer to different thermodynamic systems.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 41-50 | ENSDF A = 178, Achterberg, Capurro and Marti | verified | NNDC's evaluated decay file names NDS 110, 1473 (2009) and lists 2445.69(11) keV, 16⁺, and 31(1) yr with a cascade. [ENSDF 31-year IT decay](https://www.nndc.bnl.gov/nudat3/getdecaydataset.jsp?dsid=178hf+it+decay+%2831+y%29&nucleus=178HF) |
| 108 | Collins et al., Physical Review Letters 82, 695 (1999) | verified | Publisher abstract reports a sample of 6.3 × 10¹⁴ nuclei and an approximately 4% increase in selected transitions. The authors' reported claim is verified as such. The <3σ wording requires further full-text evidence. [APS paper](https://doi.org/10.1103/PhysRevLett.82.695) |
| 109, 111 | JASON and Institute for Defense Analyses assessments | unverifiable | The reading map attributes the accounts to Schwarzschild. The underlying reports and exact quotations were not verified from originals. [Publication record](https://physicstoday.aip.org/news/conflicting-results-on-a-long-lived-nuclear-isomer-of-hafnium-have-wider-implications) |
| 110 | Ahmad et al. 2001 and 2003 APS null experiments | verified | Both papers exist and report null results. The 2001 main interval supports the stated more-than-five-orders comparison. The low-energy 2003 interval gives a differently qualified bound. [2001 APS paper](https://doi.org/10.1103/PhysRevLett.87.072503), [2003 APS paper](https://doi.org/10.1103/PhysRevC.67.041305) |
| 112 | House Armed Services Committee Report 108-491 | verified | The primary House report directs termination and recommends no allocation for the DARPA line item. This is a committee finding. [House Report, pp. 248-249](https://www.govinfo.gov/content/pkg/CRPT-108hrpt491/html/CRPT-108hrpt491.htm) |
| 115-118 | Chiara et al. 2018 and Guo et al. 2022 Mo-93m experiments | verified | The papers are the reported observation and subsequent non-observation. Guo explicitly gives the 2 × 10⁻⁵ upper limit. The earlier experiment's precise probability is not shown in the accessible Nature abstract. [2018 Nature paper](https://www.nature.com/articles/nature25483), [2022 APS paper](https://doi.org/10.1103/PhysRevLett.128.242502) |
| 124-147 | Baldwin et al. 1981 and Baldwin and Solem 1997 | verified | APS lists the two articles on gamma-ray lasers. The quantitative line-width calculation in §16 is from its stated lifetime model rather than an experimentally established solid-state width. [1981 APS review](https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.53.687), [1997 APS issue](https://journals.aps.org/rmp/issues/69/4/deliverables/miscellaneous/print/1B) |
| 201 | NERVA XE-Prime at about 840 s | wrong | The NASA test-programme history specifies 710 s overall at rated conditions on PDF page 123. No matching XE-Prime basis for 840 s is named. [NASA test history](https://ntrs.nasa.gov/api/citations/19920005899/downloads/19920005899.pdf) |
| 202, 214-226 | Project Orion comparison and 2,000-6,000 s range | unverifiable | The programme and historical government-industry study exist. The reported range is not an exhaustive bound over that study's concepts. The relevant configuration and basis for the endpoints are unspecified. [General Dynamics study](https://ntrs.nasa.gov/citations/19760065935) |
| 240-254 | Plutonium-238 heat output and hydrogen-oxygen comparison | unverifiable | The comparisons are illustrative and no common heat-output convention, engine model or rated condition is named. NASA supplies radioisotope power context. [NASA RPS FAQ](https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/faq/) |

## Diagram comparison

No drawing is linked from this section. Propulsion comparison and numerical derivations appear in the ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-63 | [00 Summary](../../../../he3/design/00-summary.md) §16. Local motivation and stored-energy calculation from the ENSDF level and lifetime. |
| T2 | 64-98 | [04 Laser array](../../../../he3/design/04-laser-array.md), [05 Gamma source](../../../../he3/design/05-gamma-source.md) and [00](../../../../he3/design/00-summary.md) §16; excitation and scale comparison. |
| T3 | 99-150 | ENSDF lifetime, experimental and archival citations above; local natural-line-width derivation. Actual solid broadening remains uncalculated. |
| T4 | 151-227 | [00](../../../../he3/design/00-summary.md) §§14, 16; local momentum balance; historical engine figures separately assessed in the citation register. |
| T5 | 228-306 | [00](../../../../he3/design/00-summary.md) §16; local spontaneous-power case and assumption-based thermal estimate. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 6 | T1 | The idea was a rocket engine powered by the nuclear isomer hafnium-178m2. The programme's coherently |  |
| 12 | T1 | crude, mostly wasted blast with a controlled, aimed one. |  |
| 14 | T1 | **The idea fails at three independent points, and the third would be fatal even if the first two were |  |
| 18 | T1 | 2. The stored energy cannot be triggered out, and cannot be made to come out in one direction (§4). |  |
| 20 | T1 | 451 s, because photons carry the least momentum per joule of anything that could be exhausted (§5). |  |
| 22 | T1 | The useful lesson is the one Orion teaches, which points somewhere else entirely (§6), and the |  |
| 32 | T1 | &#124; Charge &#124; multiple coherent lasers excite hafnium-178 into its long-lived isomer &#124; §3: an energy gap of two million and a spin gap of 16 units &#124; |  |
| 34 | T1 | &#124; Amplify &#124; each emitted gamma stimulates further emission in the same direction &#124; §4.2: the graser dilemma; the stimulated cross-section is effectively zero &#124; |  |
| 35 | T1 | &#124; Thrust &#124; the directed gamma beam leaves the vehicle as exhaust &#124; §5: a photon exhaust gives 451 s at best &#124; |  |
| 45 | T1 | &#124; Nuclide &#124; ¹⁷⁸ᵐ²Hf, the second isomer of hafnium-178 &#124; |  |
| 46 | T1 | &#124; Excitation energy &#124; 2.446 MeV above the ground state &#124; | L601, L605 |
| 47 | T1 | &#124; Spin and parity &#124; 16⁺, with a large K quantum number that makes its decay strongly hindered &#124; |  |
| 48 | T1 | &#124; Half-life &#124; 31 yr, decaying entirely by internal transition to the hafnium-178 ground state &#124; | L604, L601 |
| 49 | T1 | &#124; Decay &#124; a cascade of many lower-energy gammas, not one 2.446 MeV line; the strongest are at 426, 326, 574, 213 and 495 keV &#124; | L601, L605 |
| 54 | T1 | 6.022 × 10²³ /mol / 177.94 g/mol = 3.384 × 10²¹ nuclei/g |  |
| 55 | T1 | 3.384 × 10²¹ × 2.446 MeV × 1.602 × 10⁻¹³ J/MeV = 1.326 × 10⁹ J | L605, L601 |
| 58 | T1 | **1.33 GJ per gram**, the energy of about 317 kg of TNT at 4.184 MJ/kg. Against the roughly 13.3 MJ/kg | L602 |
| 59 | T1 | released by burning hydrogen with oxygen, that is about 10⁵ times more energy per kilogram. It is the |  |
| 66 | T2 | Two gaps separate an infrared laser photon from the isomer, and either alone is decisive. |  |
| 68 | T2 | **The energy gap.** The array's fibre lasers emit at 1.03 µm: | L299, L603 |
| 71 | T2 | 1,239.84 eV nm / 1,030 nm = 1.204 eV per photon | L603 |
| 72 | T2 | 2.446 × 10⁶ eV / 1.204 eV = 2.03 × 10⁶ | L603 |
| 75 | T2 | The isomer sits two million times higher than one laser photon. Piling up infrared photons does not |  |
| 76 | T2 | climb that height, for the reason 03-feasibility gives for helium-4: a nucleus |  |
| 80 | T2 | **The spin gap.** The isomer has spin 16 and the ground state spin 0. A photon carries one unit of |  |
| 81 | T2 | angular momentum in a dipole transition and two in a quadrupole one, and each further unit of |  |
| 85 | T2 | The array can make photons of the right energy: 05-gamma-source produces MeV |  |
| 90 | T2 | momentum, such as ¹⁷⁶Yb(α,2n) or the spallation of tantalum by high-energy protons, and only a small |  |
| 104 | T3 | needs a trigger. The record of attempts to find one: |  |
| 108 | T3 | &#124; 1999 &#124; Collins and co-workers report that X-rays from a dental X-ray unit accelerated the decay of a sample under a microgram &#124; an effect of a few percent in the gamma counts, under three standard deviations above background &#124; |  |
| 109 | T3 | &#124; 1999 &#124; a JASON review is asked to assess the claim &#124; judged the result "a priori implausible" and the experiment "inconclusive, at best"; also argued that a chain reaction would fizzle, because the photons escape faster than they can trigger &#124; |  |
| 110 | T3 | &#124; 2001 and 2003 &#124; Ahmad and co-workers repeat the experiment at Argonne's Advanced Photon Source, with a white beam about five orders of magnitude more intense &#124; no induced decay; upper limits on the integrated cross-section more than five orders of magnitude below the claim &#124; |  |
| 111 | T3 | &#124; 2002 &#124; an Institute for Defense Analyses review &#124; found the original paper flawed &#124; |  |
| 112 | T3 | &#124; 2004 &#124; Congress declines to fund DARPA's Stimulated Isomer Energy Release programme &#124; the House Armed Services Committee recommends termination &#124; |  |
| 115 | T3 | was reported in 2018 to deplete the molybdenum-93 isomer with a probability of about 1%, and a 2022 | L270, L238 |
| 116 | T3 | repetition saw nothing, setting an upper limit of 2 × 10⁻⁵, about 500 times lower. Even taking the |  |
| 117 | T3 | 1% figure, it is a depletion probability per isomer nucleus in a beam experiment, not a gain: the |  |
| 126 | T3 | of that has been studied since the 1960s, and the obstacle is known as the graser dilemma. |  |
| 132 | T3 | mean life = 31 yr × 3.156 × 10⁷ s/yr / 0.6931 = 1.412 × 10⁹ s | L604, L601 |
| 133 | T3 | line width = 6.582 × 10⁻¹⁶ eV s / 1.412 × 10⁹ s = 4.66 × 10⁻²⁵ eV | L604 |
| 138 | T3 | cross-section falls in proportion to the ratio of natural to actual width, so for a 31-year state it |  |
| 139 | T3 | is effectively zero. A short-lived state has a usable line width but cannot be stored long enough, or |  |
| 141 | T3 | can lase cannot store energy.** Two further facts make the isomer an especially poor candidate even |  |
| 144 | T3 | - **There is no single 2.446 MeV line to stimulate.** The energy comes out as a cascade of lower-energy | L601, L605 |
| 145 | T3 | gammas, so there is no one transition along which the release could amplify. |  |
| 158 | T4 | rest energy of a ¹⁷⁸Hf nucleus = 177.94 u × 931.494 MeV/u = 1.6575 × 10⁵ MeV | L605 |
| 159 | T4 | fraction released = 2.446 MeV / 1.6575 × 10⁵ MeV = 1.476 × 10⁻⁵ | L605, L601 |
| 167 | T4 | effective exhaust velocity = 1.476 × 10⁻⁵ × 2.998 × 10⁸ m/s = 4,425 m/s |  |
| 168 | T4 | specific impulse = 4,425 m/s / 9.807 m/s² = 451 s |  |
| 171 | T4 | **451 s is the specific impulse of a hydrogen-oxygen engine.** The isomer holds about 10⁵ times more |  |
| 173 | T4 | away. The spent hafnium is 99.9985% of the fuel mass and either rides along as dead weight or is |  |
| 182 | T4 | matter at exhaust speed v:  thrust = 2 P / v |  |
| 185 | T4 | So photons give 3.34 × 10⁻⁹ N per watt, which is 3.34 mN per megawatt. Matter exhausted at 10 km/s |  |
| 189 | T4 | 2 × 2.998 × 10⁸ m/s / 10,000 m/s = 59,960 |  |
| 192 | T4 | **About 6.0 × 10⁴ times more thrust for the same power.** Photons maximise exhaust velocity and | L607 |
| 195 | T4 | 1.5 parts in 10⁵, so it is nowhere near that regime. |  |
| 199 | T4 | &#124; Hydrogen-oxygen chemical &#124; about 450 s &#124; chemical energy into hot exhaust gas &#124; |  |
| 200 | T4 | &#124; **Hafnium isomer, ideal directed photon exhaust** &#124; **451 s** &#124; 1.476 × 10⁻⁵ of rest mass, carried away as photons &#124; | L605 |
| 201 | T4 | &#124; Solid-core nuclear thermal, NERVA XE-Prime &#124; about 840 s &#124; fission heat into hydrogen, limited by fuel temperature &#124; |  |
| 202 | T4 | &#124; Project Orion, 1958-1965 study &#124; about 2,000 s to 6,000 s across the published designs &#124; bomb energy into propellant mass hitting a pusher plate &#124; |  |
| 205 | T4 | optimistic 0.5 W of gamma output (00-summary §14), used as a thruster, it would push | L536 |
| 209 | T4 | 0.5 W / 2.998 × 10⁸ m/s = 1.67 × 10⁻⁹ N | L536 |
| 222 | T4 | make the energy leave in one direction. It is to deposit the energy in a working mass and let a nozzle |  |
| 223 | T4 | or plate direct the mass. §5.1 gives the reason in one line: at a given power, matter at 10 km/s |  |
| 224 | T4 | delivers 6.0 × 10⁴ times the thrust of light. | L607 |
| 239 | T5 | decay constant = 0.6931 / (31 yr × 3.156 × 10⁷ s/yr) = 7.084 × 10⁻¹⁰ /s |  |
| 240 | T5 | power = 1.326 × 10⁹ J/g × 7.084 × 10⁻¹⁰ /s = 0.939 W/g | L608 |
| 243 | T5 | **0.939 W per gram**, about 1.6 times plutonium-238's 0.57 W per gram. A trigger would add only | L608 |
| 247 | T5 | the absorber can run, so it cannot beat a solid-core nuclear thermal engine, about 840 s, and its |  |
| 248 | T5 | thrust is small. At an ideal exhaust speed of 8 km/s with every watt reaching the exhaust: |  |
| 251 | T5 | 0.939 W/g × 1,000 g/kg × 2 / 8,000 m/s = 0.235 N/kg | L608 |
| 254 | T5 | **About 0.23 N of thrust per kilogram of isomer**, at 100% conversion that no real engine reaches. It | L609, L217 |
| 255 | T5 | is not worth building, for two reasons that do not depend on the engineering: |  |
| 262 | T5 | set by the reactor, not by a 31-year half-life. |  |
| 269 | T5 | 03-feasibility draws for helium-3 production. The coherently combined array, its |  |
| 271 | T5 | have the property this idea wanted: it is naturally collimated into a cone of half-angle about 1/γ, |  |
| 272 | T5 | 0.48 mrad at threshold (14-surviving-mission). That makes it a good |  |
| 285 | T5 | &#124; Can the array charge the isomer? &#124; No &#124; an energy gap of 2.03 × 10⁶ and a spin gap of 16 units &#124; | L603 |
| 287 | T5 | &#124; Can the release be made directed and self-amplifying? &#124; No &#124; the graser dilemma; a 4.66 × 10⁻²⁵ eV line width &#124; | L604 |
| 288 | T5 | &#124; If all of that worked, how good is the engine? &#124; 451 s, equal to hydrogen-oxygen &#124; photons carry momentum E/c &#124; |  |
| 300 | T5 | give an energy payback ratio, which this section asserts is far below one without deriving it. |  |
| 301 | T5 | - [ ] **The radioisotope thermal rocket figures in §7 use an assumed 8 km/s exhaust speed** rather |  |
| 302 | T5 | than one derived from an absorber temperature limit, and ignore the shielding mass a |  |
| 307 | Local prose | plausible correction moves the 451 s figure, which is derived here from nuclear data. |  |

84 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
