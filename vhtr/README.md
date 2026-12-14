# VHTR Design Project

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

A theoretical **Very High Temperature Reactor (VHTR)** design developed iteratively as a living document.

One of the two programmes in this repository - see the [repository index](../README.md) for the other, a helium-3 production concept, and for how the two connect.

## Concept

A proposed helium-cooled, graphite-moderated reactor using TRISO fuel particles. Its design targets a core outlet temperature of **950 °C** and a self-contained unit no larger than 20 m × 20 m × 20 m. Neither the integrated design nor its performance and safety targets have been validated. The primary mission is **grid-connected AC electricity**; high-temperature electrolysis is a secondary concept.

The concept routes primary helium through the turbine directly, without an intermediate heat exchanger or secondary loop. It assumes that materials and manufacturing could address some design constraints without adding components; this has not been demonstrated.

## Drawings

A thumbnail of every sheet in [`diagrams/`](diagrams/). Each image links to the full drawing. The four master plates come first, in sheet order, with the portrait of each plate beside the landscape. The five schematics follow in the order the design sections introduce them.

| Sheet | Landscape | Portrait |
|---|---|---|
| 1. [Annotated cutaway](diagrams/master-cutaway-section.svg) | [<img src="diagrams/master-cutaway-section.svg" alt="Sheet 1 of 4, annotated cutaway, landscape" width="260">](diagrams/master-cutaway-section.svg) | [<img src="diagrams/master-cutaway-section-portrait.svg" alt="Sheet 1 of 4, annotated cutaway, portrait" width="150">](diagrams/master-cutaway-section-portrait.svg) |
| 2. [Scale cascade](diagrams/master-scale-cascade.svg) | [<img src="diagrams/master-scale-cascade.svg" alt="Sheet 2 of 4, scale cascade, landscape" width="260">](diagrams/master-scale-cascade.svg) | [<img src="diagrams/master-scale-cascade-portrait.svg" alt="Sheet 2 of 4, scale cascade, portrait" width="150">](diagrams/master-scale-cascade-portrait.svg) |
| 3. [Systems board](diagrams/master-systems-board.svg) | [<img src="diagrams/master-systems-board.svg" alt="Sheet 3 of 4, systems board, landscape" width="260">](diagrams/master-systems-board.svg) | [<img src="diagrams/master-systems-board-portrait.svg" alt="Sheet 3 of 4, systems board, portrait" width="150">](diagrams/master-systems-board-portrait.svg) |
| 4. [Exploded isometric](diagrams/master-isometric-explode.svg) | [<img src="diagrams/master-isometric-explode.svg" alt="Sheet 4 of 4, exploded isometric, landscape" width="260">](diagrams/master-isometric-explode.svg) | [<img src="diagrams/master-isometric-explode-portrait.svg" alt="Sheet 4 of 4, exploded isometric, portrait" width="150">](diagrams/master-isometric-explode-portrait.svg) |

| [Envelope](diagrams/envelope-elevation.svg) | [TRISO particle](diagrams/triso-particle.svg) | [Core cross-section](diagrams/core-cross-section.svg) | [Defence in depth](diagrams/defence-in-depth.svg) | [Brayton cycle](diagrams/brayton-cycle.svg) |
|---|---|---|---|---|
| [<img src="diagrams/envelope-elevation.svg" alt="20 m envelope elevation" width="140">](diagrams/envelope-elevation.svg) | [<img src="diagrams/triso-particle.svg" alt="TRISO coated fuel particle" width="140">](diagrams/triso-particle.svg) | [<img src="diagrams/core-cross-section.svg" alt="Annular prismatic core cross-section" width="140">](diagrams/core-cross-section.svg) | [<img src="diagrams/defence-in-depth.svg" alt="Defence in depth, five barriers" width="140">](diagrams/defence-in-depth.svg) | [<img src="diagrams/brayton-cycle.svg" alt="Direct helium Brayton cycle" width="140">](diagrams/brayton-cycle.svg) |

## Design Documents

| # | Section | Status | Summary |
|---|---|---|---|
| — | [Design Summary](design/00-summary.md) | Draft | All key numbers consolidated — start here |
| 01 | [Overview](design/01-overview.md) | Draft | Mission, requirements, key decisions, layout |
| 02 | [Fuel](design/02-fuel.md) | Draft | TRISO particle spec, fuel compact, Gen 1/2 TPMS block design |
| 03 | [Core](design/03-core.md) | Draft | Annular prismatic geometry, sizing, fuel management |
| 04 | [Neutronics](design/04-neutronics.md) | Draft | C/U ratio, reactivity coefficients, burnup, power distribution, calculation requirements |
| 05 | [Thermal-Hydraulics](design/05-thermal-hydraulics.md) | Draft | Flow circuit, TPMS heat transfer, peak fuel temp, DLOFC analysis |
| 06 | [Materials](design/06-materials.md) | Draft | Helium chemistry, purification system, impurity limits, material stubs |
| 07 | [Safety](design/07-safety.md) | Draft | Safety objectives, air-cooled RCCS concept, DLOFC analysis, confinement |
| 08 | [Power Conversion](design/08-power-conversion.md) | Draft | Direct Brayton cycle, phased turbine strategy, precooler |
| 09 | [Hydrogen Production](design/09-hydrogen.md) | Draft | HTE secondary capability via SOEC |
| 10 | [Fuel Cycle](design/10-fuel-cycle.md) | Draft | LEU, burnup strategy, spent fuel composition, proliferation assessment |
| 11 | [Siting](design/11-siting.md) | Draft | Below-grade installation, civil layout, refuelling access, multi-unit sites |
| 12 | [Economics](design/12-economics.md) | Draft | Capital, fuel and operating cost assumptions, LCOE scenarios and sensitivities |
| — | [References](references.md) | Draft | Prior programmes, standards, key papers |
| — | [Literature review summary](../docstech/reports/literature-frontier/summary.md) | Research | Evidence review for fuel, graphite, neutronics, coolant and materials |

## Key Decisions Made

| Topic | Decision |
|---|---|
| Primary output | AC electricity to grid |
| Physical envelope | 20 m × 20 m × 20 m |
| Coolant | Helium — direct Brayton (no IHX) |
| Core geometry | Annular prismatic block |
| Turbine rotor | Proposed phases: Ni superalloy at 850 °C (first unit) and SiC/SiC CMC ceramic blisk at 950 °C (long-term target) |
| Fuel enrichment | LEU < 5% ²³⁵U |
| Fuel management | 6–10 batch, 12-month cycle, target 80–100 GWd/tHM |
| Precooler | Air-cooled baseline; hot-climate bolt-on module |
| RCCS | Air-cooled passive natural convection; ~20 m chimney height |
| Installation | Below-grade; ~12 m cavity, ~8 m above-grade building |
| Hydrogen | HTE/SOEC electrical secondary |

## Relationship to the He-3 programme

The [He-3 programme](../he3/README.md) assesses routes to producing helium-3. Its conclusion is that the strongest available route is neutron irradiation of lithium-6 to breed tritium, which decays to helium-3 - and that a reactor of roughly this size is the natural host for it. That is a live tension with this design rather than a settled feature of it: section 06 currently specifies **low-lithium graphite** precisely to suppress tritium generation, on the grounds that tritium is a permeation and contamination problem in a helium circuit. Breeding helium-3 on purpose means putting lithium back, in a separable irradiation target rather than in the moderator, and accepting the tritium handling that follows.

Nothing in the sections below has been changed to accommodate this. The estimate, the neutron budget it would consume and the argument for keeping the moderator lithium-free are in [`../he3/design/11-alternative-routes.md`](../he3/design/11-alternative-routes.md).

## Design Heritage

This design draws on lessons from:
- **HTTR** (Japan, 30 MW(th), 950 °C outlet achieved at full power in 2004 under its test conditions)
- **HTR-10** (China, 10 MW pebble bed)
- **GT-MHR** (General Atomics, prismatic block, direct Brayton)
- **NGNP** (US DOE Very High Temperature Reactor program)
- **X-energy Xe-100** (modern pebble-bed SMR regulatory approach)
