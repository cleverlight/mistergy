# 01 · Design Overview

This document records targets and working assumptions for an unvalidated concept. Values and operating strategies below are not demonstrated plant performance.

## Mission

Deliver **grid-connected AC electricity** from a self-contained, factory-built nuclear power unit no larger than **20 m × 20 m × 20 m**. The entire reactor and power conversion system ships as a unit with minimal site preparation.

**Secondary capability:** the design aims to produce carbon-free hydrogen by diverting generator output to high-temperature electrolysis when demand exists. With an electrical connection alone, the design assumes the nuclear island stays unchanged. [Optional precooler heat recovery](09-hydrogen.md#waste-heat-recovery-optional-enhancement) requires separate analysis of power conversion and plant interfaces.

## Top-Level Requirements

| Parameter | Target | Rationale |
|---|---|---|
| Primary output | AC electricity to grid | Core mission |
| Physical envelope | 20 m × 20 m × 20 m | Factory-fabricable, shippable as a unit |
| Thermal power | ~100–150 MW(th) | Sized to fit envelope; see §03 |
| Net electrical output assumption | ~43-70 MW(e) | Preliminary cycle efficiency assumptions applied to 100-150 MW(th); net output unvalidated |
| Core outlet temperature target | 850 °C (first-unit case) / 950 °C (long-term case) | Turbine concepts and cycle efficiency require design and qualification |
| Core inlet temperature | ~520 °C (FOAK) / ~580 °C (target) | Set by recuperator effectiveness and cycle temperatures |
| Coolant | Helium | Chemically inert, single-phase, direct Brayton working fluid |
| Moderator | Nuclear-grade graphite | Excellent high-T properties, neutron economy |
| Fuel form | TRISO particles in graphite matrix | Proposed fuel form; performance and qualification basis are unspecified |
| Core geometry | Annular prismatic block | Proposed geometry; decay-heat path and outlet distribution require analysis |
| Power conversion | Direct Brayton — helium drives turbine | No IHX, no secondary loop |
| Primary pressure | 4 MPa | Proposed operating point; vessel design, stored energy and tritium transport require analysis |
| Graphite specification | Low-lithium nuclear grade (Li < 0.1 ppm) | Proposed procurement target; source-term reduction is unquantified |
| Fuel enrichment | < 5% ²³⁵U (LEU) | Proposed specification; safeguards and supply assumptions require assessment |
| Target discharge burnup | 80–100 GWd/tHM | Maximise energy extracted per fuel load |
| Refuelling interval | 12 months | Proposed interval; fuel-cycle and handling analyses are outstanding |
| Precooler | Air-cooled concept | Avoids a cooling-water circuit; output depends on ambient conditions and heat-exchanger sizing |
| RCCS | Air-cooled natural-convection concept in sealed ducts | Intended to remove decay heat without a water supply; performance is unverified |
| Confinement building | Vented: first release unfiltered, then reclosed and filtered | [Not a safety case](07-safety.md#confinement-approach); relies on fuel retention, which is not shown |
| Passive decay heat removal | Design objective | Accident analyses and component qualification are outstanding |

## Key Design Philosophy

1. **Simplicity above all.** Fewer components means fewer failure modes, easier maintenance, and lower cost. Every added component must justify itself.

2. **Solve hard problems with better materials, manufacturing, and geometry — not more components.** When a constraint seems to demand a new system, the preferred answer is a material, process, or optimised geometry that makes the system unnecessary. The CMC turbine blade is the template: rather than adding blade cooling infrastructure, use a material that doesn't need it. Coolant channel geometry is the next application: rather than raising primary pressure to improve heat transfer, optimise the channel shape computationally and validate physically.

3. **Use computational optimisation to find geometries that intuition cannot.** Stellarator fusion devices find coil geometries using adjoint-based shape optimisation that outperform anything a human designer would produce. The same approach applies to coolant channel geometry in the fuel blocks — optimise the shape against conjugate heat transfer physics, prototype in graphite, validate with air-flow testing, iterate. Manufacture what the physics demands.

4. **Fuel utilisation is a design objective.** Multi-batch management and high burnup could reduce fuel throughput, but discharge burnup, spent-fuel volume and cost require neutronics and fuel-performance analysis. TRISO's role as a waste form depends on the fuel and disposal case.

5. **Fuel as a barrier.** TRISO coatings are intended to retain fission products, but retention depends on fuel specification, isotope, temperature, exposure duration, irradiation history and manufacturing quality. The proposed peak temperatures and accident response have not been calculated for this design.

6. **Graphite as thermal storage.** The graphite mass could slow some temperature transients. Core feedback coefficients, stored heat and transient response require calculation.

7. **Helium does one job.** The same helium that cools the core drives the turbine directly. No intermediate heat exchanger, no secondary loop, no steam generators.

8. **Helium chemistry requires control.** Moisture and carbon dioxide can react with graphite at high temperature; impurity limits, purification performance and the safety significance require analysis.

9. **Modularity.** The 20 m envelope is a hard constraint, not an aspiration. A site can host multiple units; scale by replication, not by building bigger reactors.

## Physical Layout Concept

The preliminary 20 m × 20 m × 20 m envelope spans below and above grade. Approximately 12 m is below grade and ~8 m above grade. The resulting nominal 20 m vertical span is not a calculated RCCS chimney height; see [§11 · Siting](11-siting.md).

![20m envelope elevation cross-section](../diagrams/envelope-elevation.svg)

The below-grade depth is a layout assumption. Its effects on RCCS draught, seismic response, shielding, security and civil works are unanalysed. See [§11 · Siting](11-siting.md).

## Open Design Decisions

- [x] **Core geometry: annular prismatic block**
- [x] **Power conversion: direct Brayton cycle** — helium from core drives turbine directly; no IHX
- [x] **Fuel enrichment: LEU (< 5% ²³⁵U)** - proposed fuel specification; safeguards assessment remains to be done
- [x] **Turbine rotor: proposed phased strategy** - first unit: nickel-alloy turbine at 850 °C; later target: SiC/SiC CMC rotor at 950 °C, subject to design, qualification and manufacturing demonstration
- [x] **Physical envelope: 20 m × 20 m × 20 m**
- [ ] Thermal power rating: optimise for engineering margins within envelope — scaling is a later concern
- [x] **Hydrogen: HTE (SOEC) as electrical secondary** — nuclear island assumed unchanged with an electrical connection alone; electrolyser modules consume generator output; S–I rejected (requires IHX, contradicts simplicity)
- [x] **Precooler: air-cooled concept** - avoids a cooling-water supply; hot-weather performance and site conditions remain to be assessed
- [x] **Refuelling interval: 12 months** - proposed interval, subject to fuel-cycle analysis and a licensed handling and storage design
- [x] **Below-grade installation** — reactor vessel sited ~12 m below grade; 20 m envelope spans total depth + above-grade height

## Relationship to Prior Designs

```
HTTR (Japan, prismatic, 950 °C outlet at full power in 2004 under HTTR test conditions)
  └── Outlet temperature feasibility; helium purification requirements

GT-MHR (General Atomics)
  └── Annular prismatic core; direct Brayton cycle; side-by-side vessel layout

Xe-100 (X-energy, pebble-bed)
  └── Modern SMR safety case; NRC functional containment licensing; TRISO supply chain

NGNP (US DOE)
  └── High-burnup TRISO performance data; multi-batch fuel management studies
```

---

*Next: [02 · Fuel Design](02-fuel.md)*
