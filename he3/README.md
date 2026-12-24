# Helium-3 Programme

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

A research and design programme for a coherently combined laser array, learned beam alignment and a proposed gamma-ray photonuclear instrument. Its originating objective was to produce **helium-3** by photodisintegrating helium-4; the assessed production route does not meet its target.

One of the two programmes in this repository - see the [repository index](../README.md) for the other, a Very High Temperature Reactor design, and for how the two connect.

## Status: read this before the rest

> The array and gamma-source concepts are research proposals, not demonstrated systems. Relevant prior art does not establish that this programme's proposed array, controller or wakefield source will meet its targets. The originating 100-500 channel case is an illustrative roadmap budget basis, not an established cost floor; no priced, validated full-scale design is available. See [the array summary](design/00-summary.md#3-laser-array-specification).
>
> The production claim is a different matter. The 20.578 MeV value is the reaction separation energy; a stationary helium-4 target requires a photon near 20.635 MeV after recoil. On the canonical separation-energy basis, the 5 kW case has a lower-target shortfall of **2.7 × 10¹¹** under the conditional 10⁻⁴ conversion, 1.3 mb and liquid-target assumptions. The separate deliberately optimistic 10⁻² conversion case gives **2.7 × 10⁹**. At the 26 MeV design point, the photon-count sensitivity is 53.7 ng/yr and about 3.4 × 10¹¹ below the lower target. These are calculated scenarios, not measured production rates or a combined range. Energy conservation bounds the output at a fixed array power; the two shortfalls above also depend on their assumed efficiencies, cross-section and target.
>
> The programme is therefore rescoped as a gamma-ray source and photonuclear instrument proposal. The production mission was reassigned to the lithium-6 breeding scenario in [11-alternative-routes](design/11-alternative-routes.md) and then closed on 2026-09-11. That route is a conditional estimate, not a demonstrated supply solution. See [14-surviving-mission](design/14-surviving-mission.md).
>
> **If you want to test whether the rest of this set is trustworthy, read [03-feasibility](design/03-feasibility.md) first.** It is the document that makes the negative case, in full, against the programme it belongs to. Everything else in the set is written on the assumption that you have.

## Drawings

A thumbnail of every drawing in [`diagrams/`](diagrams/README.md). The system sheets stay in the A, B, C order already set out there. The cross-section figure is not a system sheet. Each image links to the full drawing.

| A. [System architecture](diagrams/system-architecture.svg) | B. [Two-arm synchronisation](diagrams/two-arm-synchronisation.svg) | C. [Energy flow](diagrams/energy-flow.svg) |
|---|---|---|
| [<img src="diagrams/system-architecture.svg" alt="Sheet A, the beam chain from array to user station" width="220">](diagrams/system-architecture.svg) | [<img src="diagrams/two-arm-synchronisation.svg" alt="Sheet B, the drive and scattering arms" width="220">](diagrams/two-arm-synchronisation.svg) | [<img src="diagrams/energy-flow.svg" alt="Sheet C, where the energy goes" width="220">](diagrams/energy-flow.svg) |

| [4He(gamma,n) measurement spread](diagrams/he4-photoneutron-spread.svg) |
|---|
| [<img src="diagrams/he4-photoneutron-spread.svg" alt="Measured 4He(gamma,n)3He cross-section spread" width="220">](diagrams/he4-photoneutron-spread.svg) |

## Concept

Helium-4 can absorb a single photon above the stationary-target ⁴He(γ,n)³He threshold of about 20.635 MeV, including recoil, and split into helium-3 plus a free neutron. To make photons in this band from a 1.03 µm infrared laser, inverse Compton scattering uses a relativistic electron beam: the idealised energy is about **1.06 GeV** near threshold and 1.21 GeV near 27 MeV, before the separate Compton recoil correction.

The array's 100-500 TW peak power is squarely in laser-wakefield-acceleration territory, so the beam might be produced in centimetres of plasma rather than tens of metres of conventional linac. That makes the coherently combined fibre array a candidate driver for the accelerator rather than an incidental power source, which is the argument the ICAN and XCAN programmes make. Its beam performance is unverified. The nuclear endpoint is wrong; the verdict on it does not test the architecture underneath.

Three corrections to the originating concept note run through the whole set. The (γ,n) separation energy is 20.578 MeV and its stationary-target photon threshold is about 20.635 MeV including recoil; 19.814 MeV is the (γ,p) separation energy, whose products are **tritium and a proton**. The reported (γ,n) central values run from 0.8 mb to 2.26 mb, while 1.3 mb is a working assumption rather than a measured point. The concept note's 8 mb sits above those reported values. The stated 100-channel reference case gives 1.3 × 10²² W/cm² at a 1 µm spot under its ideal focusing assumptions, not 10²⁴. The N² comparison is against one beamlet at one sub-aperture; against one ideal beam filling the same full aperture at equal total power, the ideal gain is unity.

## Design Documents

| # | Section | Status | Summary |
|---|---|---|---|
| - | [Design Summary](design/00-summary.md) | Draft | All key numbers consolidated - start here |
| 01 | [Overview](design/01-overview.md) | Draft | Mission, architecture, what changed from the concept note |
| 02 | [Nuclear Physics](design/02-nuclear-physics.md) | Draft | Thresholds, cross-sections, why He-4 is uniquely hard |
| 03 | [Feasibility](design/03-feasibility.md) | Draft | The energy balance, the multi-photon assessment, the verdict |
| 04 | [Laser Array](design/04-laser-array.md) | Draft | Sources, coherent combining, thermal management, pulse energy |
| 05 | [Gamma Source](design/05-gamma-source.md) | Draft | Wakefield acceleration and inverse Compton scattering |
| 06 | [Target and Capture](design/06-target-and-capture.md) | Draft | Helium-4 target, product separation, neutron handling |
| 07 | [AI Control](design/07-ai-control.md) | Draft | Alignment as a learning problem; pairwise sampling at full scale |
| 08 | [Proof of Concept](design/08-proof-of-concept.md) | Draft | Planned simulation and training, unfinished bill of materials. The bench specification and test criteria are retained for reference: $16,700 on the original ten-source allowance, about $16,900 with one seed split ten ways. |
| 09 | [Roadmap](design/09-roadmap.md) | Draft | Reference staged path and the decision gate |
| 10 | [Economics](design/10-economics.md) | Draft | Budget, cost per gram, why the gamma-source framing changes it |
| 11 | [Alternative Routes](design/11-alternative-routes.md) | Draft | Li-6 breeding, VHTR coupling, spallation, lunar regolith |
| 12 | [Intensity Limits](design/12-intensity-limits.md) | Draft | What superposition buys, the focusing ceiling, the commercial laser survey, the temperature question |
| 13 | [Neutron-Free Routes](design/13-neutron-free-routes.md) | Draft | Why the current route cannot be clean, the Li-7 window, and the proton route that needs no accelerator |
| 14 | [The Surviving Mission](design/14-surviving-mission.md) | Draft | What the gamma source is for, why inverse Compton, the applications and the market |
| 15 | [Kilogram-Scale Closure](design/15-kilogram-scale-closure.md) | Draft | The 3-30 kg/yr mission, the four origins of a helium-3 nucleus, and why none is shown to reach it |
| 16 | [Hafnium Isomer Propulsion](design/16-hafnium-isomer-propulsion.md) | **Disproved** | A considered idea: why a laser-triggered hafnium-178m2 gamma rocket fails three times over |
| - | [References](references.md) | Draft | Nuclear data, coherent combining, wakefield sources |
| - | [Literature frontier](../docstech/reports/literature-frontier/summary.md) | Research report | Recent literature review and its scope |
| - | [Origin Note](origin-note.md) | **Superseded** | The concept note this set restructures, kept only so its corrections stay checkable |

## Key Decisions Made

| Topic | Decision |
|---|---|
| Reaction channel | ⁴He(γ,n)³He by single-photon absorption. The separation energy is 20.578 MeV; the stationary-target photon threshold is about 20.635 MeV including recoil. The production mission closed on 2026-09-11, retiring the channel choice. Neither [alternative](design/13-neutron-free-routes.md) was adopted. |
| Multi-photon absorption | **Rejected.** He-4 has no bound excited state below breakup; there is no ladder to climb |
| Gamma generation | Proposed inverse Compton scattering off a laser-wakefield electron beam |
| Bremsstrahlung route | **Not carried.** It does not replace inverse Compton |
| Electron energy | About 1.06-1.21 GeV under ideal conditions. The 1.25 GeV preliminary design allowance awaits validation. See [00-summary](design/00-summary.md) §7. |
| Target | He-II at ~2 K reference case; the modelled reacting fraction is about 900 times the stated 10 bar, 10 cm gas case |
| Array architecture | Coherently combined, tiled aperture, actively phase-locked |
| Channel count | The originating 100-500 channel case is the roadmap reference-budget basis, not an established cost floor. [00](design/00-summary.md#3-laser-array-specification) §3 records the decision |
| Alignment control | Learned controller. Camera feedback and no wavefront sensor at PoC scale; **pairwise pick-off sensing on a two-tier graph at full scale**, because a global metric carries only a 1/N share of the information about any one channel. [07](design/07-ai-control.md) §9 |
| Primary mission | Gamma-ray source and photonuclear instrument |
| Production mission | **Closed** (operator decision 2026-09-11). The Li-6 breeding route in [11](design/11-alternative-routes.md) is a recorded finding, not work this programme takes on |

## What the programme is for, now

Ranked by confidence that the work is worth doing:

1. **AI-driven coherent beam alignment.** An unsolved control problem with applications across coherent laser arrays. The plan is to build a simulator, generate a synthetic training set and train a network to estimate beam phases. The bill of materials still needs finalising. The bench hardware specification is retained for reference: $16,700 on the original ten-source allowance, about $16,900 with one seed split ten ways.
2. **A high-flux quasi-monochromatic gamma source** driven by a fibre-laser-driven wakefield stage, for photonuclear cross-section measurement, isotope work and nuclear resonance fluorescence assay.
3. **Independently checking the published ⁴He(γ,n)³He cross-section spread.** At 26.5 MeV the cited laser-Compton active-target central values differ by 2.26 / 0.8 = 2.825; a proposed repeat measurement needs to state how it checks the existing data.
4. **Helium-3 production.** Not by this route.

## Relationship to the VHTR programme

The [VHTR programme](../vhtr/README.md) is a proposed 100 MW(th) helium-cooled reactor. In the proposed lithium-6 route, target irradiation breeds tritium, which beta-decays to helium-3 with a 12.32 year half-life. The 12-60 g/yr estimate depends on assumed target capture and an unvalidated reactor and target model. It is a distinct comparison with the laser route's canonical conditional scenario, not the laser feasibility verdict.

The [VHTR materials chapter](../vhtr/design/06-materials.md#specification-low-lithium-nuclear-grade) proposes low-lithium graphite to limit one source of tritium. Its contribution to total production is unknown. [Section 11](design/11-alternative-routes.md) keeps that target for the moderator and considers separate lithium targets. It examines the neutron budget and the additional tritium handling this would require. The VHTR design does not include these targets.

## Design Heritage

This programme draws on the following, none of which it has built on or been validated against:

- **ICAN** and its successor **XCAN** (Ecole Polytechnique) - coherently combined fibre laser arrays proposed and prototyped specifically as drivers for laser-plasma accelerators. This is the closest prior art to the array architecture here, and the reason the array is worth building even though the nuclear endpoint attached to it is not.
- **HIgS** (High Intensity Gamma-ray Source, Duke University) - a Compton gamma source, and the working demonstration that quasi-monochromatic MeV-class photons for photonuclear physics are produced this way rather than by piling up infrared photons.
- **ELI-NP** (Extreme Light Infrastructure - Nuclear Physics, Romania) - VEGA is a storage-ring design specified up to 19.5 MeV. The earlier EuroGammaS linac design is distinct. See the [VEGA design contribution](https://indico.jlab.org/event/722/contributions/13769/).
- **BELLA** (Berkeley Lab Laser Accelerator) - GeV-class laser-wakefield acceleration in centimetre-scale plasma, which is the step this programme needs between its array and its gamma source.
- **Helion Energy** proposes a deuterium-helium-3 fuel cycle with its own helium-3 supply. **TAE Technologies** targets proton-boron-11 and lists deuterium-helium-3 as a possible fuel. The [company statements](references.md#helium-3-supply-demand-and-the-fusion-fuel-cycle) establish neither a helium-3 market nor a fuel choice for TAE's first plant.

## Evidence status

This set distinguishes evaluated data, published measurements, calculations, assumptions, targets and forecasts. No full system has been simulated, measured or built. Calculations and model results remain subject to their stated inputs and limitations; the measured helium-4 cross-section central values span 0.8 to 2.26 mb at 26.5 MeV. The [citation audit and dispositions](../docstech/reports/citation-audit/dispositions.md), [citation register](../docstech/reports/citation-audit/citation-audit.md), [rederivation audit](../docstech/reports/rederivation-audit/audit.md) and [literature frontier](../docstech/reports/literature-frontier/summary.md) document additional evidence review and limits.

Licensed CC BY 4.0. See [LICENSE](../LICENSE).
