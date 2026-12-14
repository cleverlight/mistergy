# Figure and numeric trace matrix

Baseline `c505211374eb`. Use each section row to open its ledger of quoted numeric lines and its figure comparison. The full ledger records the source location and a summary, model, assumption, data source or provenance gap. A source group identifies the governing context and a literal summary hit identifies a candidate match. Manual findings record confirmed discrepancies and matches.

| Group | Design sections | Numeric candidate lines |
|---|---:|---:|
| VHTR design | 13 | 610 |
| He-3 sections 00 to 08 | 9 | 2,420 |
| He-3 sections 09 to 16 | 8 | 1,435 |
| **Total** | 30 | 4,465 |

Counts reflect captured source lines. A line can contain multiple quantities or a non-claim such as an identifier. The VHTR SVG inventory has 1,435 extracted numeric label occurrences, including repeated labels across sheets. It compares SVG source with prose. The He-3 EXFOR comparison reproduced all 82 plotted central values against pinned records. [Audit method](README.md), [citation register](citation-audit.md)

## He-3 drawing index

| Drawing | Design comparison |
|---|---|
| [System architecture](../../../he3/diagrams/system-architecture.svg) | [Overview](findings/he3-01-overview.md#diagram-comparison), [surviving mission](findings/he3-14-surviving-mission.md#diagram-comparison) |
| [He-4 cross-section spread](../../../he3/diagrams/he4-photoneutron-spread.svg) | [Nuclear physics and EXFOR](findings/he3-02-nuclear-physics.md#exfor-and-plot) |
| [Energy flow](../../../he3/diagrams/energy-flow.svg) | [Feasibility](findings/he3-03-feasibility.md#diagram-comparison) |
| [Two-arm synchronisation](../../../he3/diagrams/two-arm-synchronisation.svg) | [Gamma source](findings/he3-05-gamma-source.md#diagram-comparison), [surviving mission](findings/he3-14-surviving-mission.md#diagram-comparison) |

## VHTR

Baseline `c505211374eb`. Each linked ledger enumerates quantitative lines and points to source lines or derivation gaps. Each figure section carries its source comparison and numeric labels.

| Section and full ledger | Quantitative lines | SVG coverage | Figure labels | Lead finding |
|---|---:|---|---|---|
| [Design Summary](findings/vhtr-00-summary.md#numeric-occurrence-ledger) | 105 | `master-cutaway-section-portrait.svg`, `master-cutaway-section.svg`, `master-isometric-explode-portrait.svg`, `master-isometric-explode.svg`, `master-scale-cascade-portrait.svg`, `master-scale-cascade.svg`, `master-systems-board-portrait.svg`, `master-systems-board.svg` | [1375 label occurrences](findings/vhtr-00-summary.md#figure-trace) | The summary's electrical output, normal fuel peak and temperature margins reproduce the labelled estimates in §§05 and 08. Their agreement establishes transcription. The state points and net loss allowances still need the common cycle calculation described in the section 05 findings. |
| [01 · Design Overview](findings/vhtr-01-overview.md#numeric-occurrence-ledger) | 21 | `envelope-elevation.svg` | [10 label occurrences](findings/vhtr-01-overview.md#figure-trace) | The combined ~43-70 MW(e) envelope merges FOAK minimum with target maximum. The summary preserves the more useful separate ranges ~43-65 and ~47-70 MW(e). The envelope, phase temperatures and pressure agree. |
| [02 · Fuel Design](findings/vhtr-02-fuel.md#numeric-occurrence-ledger) | 29 | `triso-particle.svg` | [8 label occurrences](findings/vhtr-02-fuel.md#figure-trace) | The particle stack closes geometrically: 500 + 2 × (100 + 40 + 35 + 40) = 930 µm. The compact-cylinder volume multiplied by 35% and divided by the coated sphere volume gives approximately 5,000 particles. The stated aspect ratio is 49/12.5 = 3.92. |
| [03 · Core Design](findings/vhtr-03-core.md#numeric-occurrence-ledger) | 24 | `core-cross-section.svg` | [4 label occurrences](findings/vhtr-03-core.md#figure-trace) | The summary geometry closes: fuel annulus area π(1.8²−0.8²) ≈ 8.17 m², and at 4 MW(th)/m³ the resulting active heights are ~3.06 m and ~4.59 m for 100 and 150 MW(th). Those are envelope calculations based on the assumed power density. |
| [04 · Neutronics](findings/vhtr-04-neutronics.md#numeric-occurrence-ledger) | 53 | Inline material only or none | [0 label occurrences](findings/vhtr-04-neutronics.md#figure-trace) | C/U ratios, coefficient, peaking and k-effective values are targets or estimates. The summary and section agree on the commonly repeated figures. Specific assignments of spectrum and the sign of a comparative Doppler benefit wait on a reconciled matched neutronics case. |
| [05 · Thermal-Hydraulics](findings/vhtr-05-thermal-hydraulics.md#numeric-occurrence-ledger) | 90 | Inline material only or none | [0 label occurrences](findings/vhtr-05-thermal-hydraulics.md#figure-trace) | Using the printed ideal-gas inputs, 4 MPa helium densities are approximately 6.25, 2.26 and 1.57 kg/m³ at 35, 580 and 950 °C. The 6.4 kg/m³ entry is high for its stated ideal-gas equation. The other entries round consistently. |
| [06 · Materials](findings/vhtr-06-materials.md#numeric-occurrence-ledger) | 50 | Inline material only or none | [0 label occurrences](findings/vhtr-06-materials.md#figure-trace) | NIST's evaluated tabulation gives effectively zero absorption for pure helium-4 and 0.00747 barns for natural helium at the stated neutron speed; line 7 attributes the natural-abundance value to helium-4. |
| [07 · Safety](findings/vhtr-07-safety.md#numeric-occurrence-ledger) | 18 | `defence-in-depth.svg` | [6 label occurrences](findings/vhtr-07-safety.md#figure-trace) | The NRC paper assesses the required containment functions with design-specific evidence and does not prescribe the draft's blanket >99.99% fuel-barrier claim. Neither licensing acceptance nor tolerance of a barrier failure follows from the document. |
| [08 · Power Conversion](findings/vhtr-08-power-conversion.md#numeric-occurrence-ledger) | 49 | `brayton-cycle.svg` | [32 label occurrences](findings/vhtr-08-power-conversion.md#figure-trace) | The target cycle schematic reflects §05's target state table and §00's phase-level targets. The constant-Cp thermodynamic check and absent cycle loss budget are recorded in the section 05 findings. |
| [09 · Hydrogen Production](findings/vhtr-09-hydrogen.md#numeric-occurrence-ledger) | 14 | Inline material only or none | [0 label occurrences](findings/vhtr-09-hydrogen.md#figure-trace) | The ~130 MW(th) figure and stated efficiencies give approximately 55.9/61.1 MW(e). The displayed 55/60 MW(e) electrical inputs are explicitly rounded. The target expression 60,000 × 24 / 38 gives ~37,895 kg/day; 55,000 × 24 / 38 gives ~34,737 kg/day. Those reproduce the summary. |
| [10 · Fuel Cycle](findings/vhtr-10-fuel-cycle.md#numeric-occurrence-ledger) | 33 | Inline material only or none | [0 label occurrences](findings/vhtr-10-fuel-cycle.md#figure-trace) | The design target of 80-100 GWd/tHM, the batch count and the annual visit match the summary. Heritage numbers mix irradiation maxima, design targets and lifetime fuel burnup, and need the exact campaign and fuel form. |
| [11 · Siting and Civil Layout](findings/vhtr-11-siting.md#numeric-occurrence-ledger) | 15 | Inline material only or none | [0 label occurrences](findings/vhtr-11-siting.md#figure-trace) | The 20 m envelope, 12 m below-grade depth, 8 m above grade and approximate vessel diameters trace to §00 and the elevation drawing. The draft's above-grade size and the additional footprint/exclusion-zone area are local assumptions. |
| [12 · Economics](findings/vhtr-12-economics.md#numeric-occurrence-ledger) | 109 | Inline material only or none | [0 label occurrences](findings/vhtr-12-economics.md#figure-trace) | The three capex columns add to $326M, $349M and $218M. Their reference output gives rounded specific costs near $5,900, $5,800 and $3,600/kW(e). The mature estimate $180M/60 MW(e) gives $3,000/kW(e). |

## He-3 sections 00 to 08

| Design section | Numeric occurrence lines | Source trails and figure checks |
|---|---:|---|
| Design Summary | 328 | [Findings](findings/he3-00-summary.md#findings), [diagram](findings/he3-00-summary.md#diagram-comparison), [numeric occurrence ledger](findings/he3-00-summary.md#numeric-occurrence-ledger) |
| 01 Overview | 156 | [Findings](findings/he3-01-overview.md#findings), [diagram](findings/he3-01-overview.md#diagram-comparison), [numeric occurrence ledger](findings/he3-01-overview.md#numeric-occurrence-ledger) |
| 02 Nuclear Physics | 254 | [Findings](findings/he3-02-nuclear-physics.md#findings), [diagram](findings/he3-02-nuclear-physics.md#diagram-comparison), [numeric occurrence ledger](findings/he3-02-nuclear-physics.md#numeric-occurrence-ledger) |
| 03 Feasibility Assessment | 251 | [Findings](findings/he3-03-feasibility.md#findings), [diagram](findings/he3-03-feasibility.md#diagram-comparison), [numeric occurrence ledger](findings/he3-03-feasibility.md#numeric-occurrence-ledger) |
| 04 Laser Array | 273 | [Findings](findings/he3-04-laser-array.md#findings), [diagram](findings/he3-04-laser-array.md#diagram-comparison), [numeric occurrence ledger](findings/he3-04-laser-array.md#numeric-occurrence-ledger) |
| 05 Gamma Source | 275 | [Findings](findings/he3-05-gamma-source.md#findings), [diagram](findings/he3-05-gamma-source.md#diagram-comparison), [numeric occurrence ledger](findings/he3-05-gamma-source.md#numeric-occurrence-ledger) |
| 06 Target and Capture | 223 | [Findings](findings/he3-06-target-and-capture.md#findings), [diagram](findings/he3-06-target-and-capture.md#diagram-comparison), [numeric occurrence ledger](findings/he3-06-target-and-capture.md#numeric-occurrence-ledger) |
| 07 AI Control | 486 | [Findings](findings/he3-07-ai-control.md#findings), [diagram](findings/he3-07-ai-control.md#diagram-comparison), [numeric occurrence ledger](findings/he3-07-ai-control.md#numeric-occurrence-ledger) |
| 08 Proof of Concept | 174 | [Findings](findings/he3-08-proof-of-concept.md#findings), [diagram](findings/he3-08-proof-of-concept.md#diagram-comparison), [numeric occurrence ledger](findings/he3-08-proof-of-concept.md#numeric-occurrence-ledger) |

The He-3 chapter 02 plot has a separate [82-point audit](findings/he3-02-nuclear-physics.md#exfor-and-plot).

## He-3 sections 09 to 16

| Section | Trace | Key outcome |
|---|---|---|
| He-3 09 Roadmap | [Findings](findings/he3-09-roadmap.md#findings) · [276 numeric lines](findings/he3-09-roadmap.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-09-roadmap.md#diagram-comparison) | Reference bench arithmetic ties out. Hosted stage 3 budget lacks a reconciliation to the itemised allowances. |
| He-3 10 Economics | [Findings](findings/he3-10-economics.md#findings) · [219 numeric lines](findings/he3-10-economics.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-10-economics.md#diagram-comparison) | Rates, price conversions and electricity revenue trace to explicit inputs. Market and capital estimates need source qualification. |
| He-3 11 Alternative routes | [Findings](findings/he3-11-alternative-routes.md#findings) · [217 numeric lines](findings/he3-11-alternative-routes.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-11-alternative-routes.md#diagram-comparison) | Equilibrium reference case traces. Capture, availability, margins and regulated feasibility remain model assumptions. |
| He-3 12 Intensity limits | [Findings](findings/he3-12-intensity-limits.md#findings) · [235 numeric lines](findings/he3-12-intensity-limits.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-12-intensity-limits.md#diagram-comparison) | Vendor sources and collection reference trace. Shot-rate is mislabelled as photon-rate at the opening. |
| He-3 13 Neutron-free routes | [Findings](findings/he3-13-neutron-free-routes.md#findings) · [172 numeric lines](findings/he3-13-neutron-free-routes.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-13-neutron-free-routes.md#diagram-comparison) | Scenario rates trace. The resonance-labelled figures are not evidence of the claimed first neutron thresholds. |
| He-3 14 The surviving mission | [Findings](findings/he3-14-surviving-mission.md#findings) · [87 numeric lines](findings/he3-14-surviving-mission.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-14-surviving-mission.md#diagram-comparison) | Two linked diagrams reviewed. Summary conflates total-flux cases. Facility and medical comparisons need qualifications. |
| He-3 15 Kilogram-scale closure | [Findings](findings/he3-15-kilogram-scale-closure.md#findings) · [145 numeric lines](findings/he3-15-kilogram-scale-closure.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-15-kilogram-scale-closure.md#diagram-comparison) | Major calculations trace to cases. The target-band comparison, licence wording and some precision need correction. |
| He-3 16 Hafnium isomer propulsion | [Findings](findings/he3-16-hafnium-isomer-propulsion.md#findings) · [84 numeric lines](findings/he3-16-hafnium-isomer-propulsion.md#numeric-occurrence-ledger) · [Diagram comparison](findings/he3-16-hafnium-isomer-propulsion.md#diagram-comparison) | Nuclear data and ideal arithmetic trace. The XE-Prime figure is misattributed and the experimental bounds need separate labels. |
