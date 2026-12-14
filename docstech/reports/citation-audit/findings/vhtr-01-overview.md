# VHTR 01 · Design Overview

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/01-overview.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The combined ~43-70 MW(e) envelope merges FOAK minimum with target maximum. The summary preserves the more useful separate ranges ~43-65 and ~47-70 MW(e). The envelope, phase temperatures and pressure agree.
- JAEA confirms the HTTR temperature at its own test scale. GT-MHR, Xe-100 and NGNP establish distinct design or programme heritage. None validates this unit's factory shipping, manufacturability, source term or passive safety claims.
- “Never approaches” on line 43 goes beyond a nominal design limit. §§05 and 07 leave the governing accident transient open.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 39 | Stellarator optimisation analogy | verified | The developer documents physics-driven concept optimisation. The stronger universal performance claim is an inference. [Max Planck Institute concept planning](https://www.ipp.mpg.de/2815232/konzeptentwicklung) |
| 77-78 | JAEA HTTR | verified | The operator reports 950 °C at 30 MW on 19 April 2004, graphite and coated-particle fuel. The same source is a heritage comparison only. [JAEA plant outline](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html) |
| 80-81 | General Atomics GT-MHR | verified | The design contractor reports a 600 MW(th) annular prismatic, direct Brayton concept with distinct reactor and power-conversion vessels. It is engineering-design heritage. [General Atomics reactor comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 83-84 | X-energy Xe-100 and NRC licensing | verified | The regulator identifies the pebble/TRISO design and application; DOE records a November 2026 construction permit for Long Mott. An operating license remains distinct. [NRC docket](https://www.nrc.gov/facilities-safety/new-reactors/advanced-reactors/who-were-working-with/advanced-reactor-application-projects/long-mott-energy-llc), [DOE permit notice](https://www.energy.gov/ne/articles/dow-x-energy-receive-construction-permit-advanced-nuclear-project-texas) |
| 86-87 | DOE NGNP | verified | INL's archived report confirms programme scope; AGR-1 is a direct irradiation publication. A multi-batch application to the present design is not pinned. [2011 report](https://digital.library.unt.edu/ark%3A/67531/metadc835535/), [AGR-1 publication](https://www.sciencedirect.com/science/article/pii/S0029549315004136) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 5 | Deliver grid-connected AC electricity from a self-contained, factory-built nuclear power unit no larger than 20 m × 20 m × 20 m. The entire reactor and power conversion system ships as a unit with minimal site preparation. | S9,19-35,188-190 and §§03/05/08 derivation |
| 14 | Physical envelope  /  20 m × 20 m × 20 m  /  Factory-fabricable, shippable as a unit | S9,19-35,188-190 and §§03/05/08 derivation |
| 15 | Thermal power  /  ~100-150 MW(th)  /  Sized to fit envelope; see §03 | S9,19-35,188-190 and §§03/05/08 derivation |
| 16 | Net electrical output  /  ~43-70 MW(e)  /  ~43% (FOAK 850 °C) to ~47% (target 950 °C) × thermal power | S9,19-35,188-190 and §§03/05/08 derivation |
| 17 | Core outlet temperature  /  850 °C (FOAK) / 950 °C (target)  /  FOAK: metallic turbine, de-risked; target: ceramic blisk, ~47% Brayton efficiency | S9,19-35,188-190 and §§03/05/08 derivation |
| 18 | Core inlet temperature  /  ~520 °C (FOAK) / ~580 °C (target)  /  Set by recuperator effectiveness and cycle temperatures | S9,19-35,188-190 and §§03/05/08 derivation |
| 24 | Primary pressure  /  4 MPa  /  Thinner vessel walls, lower stored energy, reduced tritium permeation vs. 7 MPa | S43,107-109,174,202 and §§06/10 |
| 25 | Graphite specification  /  Low-lithium nuclear grade (Li < 0.1 ppm)  /  Reduces tritium generation at source | S43,107-109,174,202 and §§06/10 |
| 26 | Fuel enrichment  /  < 5% ²³⁵U (LEU)  /  Proliferation resistance; standard supply chain | S43,107-109,174,202 and §§06/10 |
| 27 | Target discharge burnup  /  80-100 GWd/tHM  /  Maximise energy extracted per fuel load | S43,107-109,174,202 and §§06/10 |
| 28 | Refuelling interval  /  12 months  /  Annual site visit; spent fuel removed each visit | S43,107-109,174,202 and §§06/10 |
| 43 | Fuel as the first barrier. TRISO coatings retain fission products up to ~1600 °C, well above any credible accident temperature. The reactor is designed so that peak fuel temperature never approaches this limit. | S36 and 156, criterion; accident proof open |
| 51 | Modularity. The 20 m envelope is a hard constraint, not an aspiration. A site can host multiple units; scale by replication, not by building bigger reactors. | S188-190 and §11; envelope drawing |
| 55 | The 20 m × 20 m × 20 m envelope spans below and above grade. Approximately 12 m is below grade (reactor vessel, lower turbomachine, cross-vessel); ~8 m is above grade (upper turbomachine, building, RCCS exhaust stack). The full 20 m vertical dimension acts as the RCCS chimney height. | S188-190 and §11; envelope drawing |
| 65 | Fuel enrichment: LEU (< 5% ²³⁵U) - proliferation resistance non-negotiable | S105-111,176-177,188-190,206-208 and 212 |
| 66 | Turbine rotor: phased strategy - FOAK: Ni superalloy turbine at 850 °C (proven, off-the-shelf); target: SiC/SiC CMC ceramic blisk at 950 °C (additive manufacturing) | S105-111,176-177,188-190,206-208 and 212 |
| 67 | Physical envelope: 20 m × 20 m × 20 m | S105-111,176-177,188-190,206-208 and 212 |
| 71 | Refuelling interval: 12 months - annual site visit; fresh fuel in, spent fuel out; limits on-site spent fuel inventory | S105-111,176-177,188-190,206-208 and 212 |
| 72 | Below-grade installation - reactor vessel sited ~12 m below grade; 20 m envelope spans total depth + above-grade height | S105-111,176-177,188-190,206-208 and 212 |
| 77 | HTTR (Japan, prismatic, 950 °C demonstrated) | External programme heritage, see citation rows |
| 83 | Xe-100 (X-energy, pebble-bed) | External programme heritage, see citation rows |

## Figure trace

### envelope-elevation

[envelope-elevation.svg](../../../../vhtr/diagrams/envelope-elevation.svg)

The 20 m total and approximate 8 m / 12 m split and 5.5 m / 2.5 m vessel diameters match S188-192 and §§01/11. The taller 11-13 m reactor envelope is a local component allowance. S does not assign a component height.

<details>
<summary>Numeric label text</summary>

- 20 m Envelope - Elevation Cross-Section
- EL. 0.0 m
- ~5.5 m OD · ~11-13 m tall
- ~2.5 m OD
- 20 m total
- ~8 m above
- ~12 m below
- EL. +8 m
- EL. −12 m
- ~20 m footprint

</details>
