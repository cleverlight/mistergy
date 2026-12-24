# Design Summary

This summary groups the concept's assumptions, targets and calculated scenarios. The linked sections give the basis and outstanding checks for each topic.

---

## What This Is

A proposed **Very High Temperature Reactor (VHTR)** - helium-cooled, graphite-moderated and TRISO-fuelled - with a 20 m × 20 m × 20 m target envelope and below-grade installation. The concept uses the primary helium in a direct Brayton cycle, avoiding an intermediate heat exchanger and steam-water power cycle. The integrated design, site layout and performance are unvalidated. Air cooling would avoid a cooling-water circuit, subject to site conditions and heat-exchanger performance.

---

## Key Numbers at a Glance

### Power and Efficiency

The hydrogen and feedwater rows assume ~130 MW(th) input and net electrical outputs of 55 MW(e) for FOAK and 60 MW(e) for the target case, as in [§09](09-hydrogen.md#hydrogen-output-estimate) and [§12](12-economics.md#capital-cost-estimate).

| Parameter | FOAK (850 °C) | Target (950 °C) | Source |
|---|---|---|---|
| Thermal power | ~100–150 MW(th) | ~100–150 MW(th) | [§03](03-core.md) |
| Net electrical output | ~43–65 MW(e) | ~47–70 MW(e) | [§08](08-power-conversion.md) |
| Net cycle efficiency assumption | ~43% | ~47% | Model targets, not measured performance; [§08](08-power-conversion.md) |
| Hydrogen output scenario (electrical input only) | ~35,000 kg/day | ~38,000 kg/day | Idealised use of all net electricity at 38 kWh/kg; excludes plant availability and balance-of-plant losses; [§09](09-hydrogen.md) |
| Ideal stoichiometric feedwater at rounded hydrogen output | ~315 t/day | ~342 t/day | 9 kg feedwater/kg H₂; excludes treatment and process losses; [§09](09-hydrogen.md) |

### Temperatures

| Location | FOAK (850 °C) | Target (950 °C) | Source |
|---|---|---|---|
| Compressor inlet (precooler outlet) | 35 °C | 35 °C | [§05](05-thermal-hydraulics.md) |
| Compressor outlet (recuperator cold inlet) | ~190 °C | ~195 °C | [§05](05-thermal-hydraulics.md) |
| Core inlet (recuperator cold outlet) | ~520 °C | ~580 °C | [§05](05-thermal-hydraulics.md) |
| Core outlet / turbine inlet | 850 °C | 950 °C | [§01](01-overview.md) |
| Turbine outlet (recuperator hot inlet) | ~540 °C | ~600 °C | [§05](05-thermal-hydraulics.md) |
| Recuperator hot outlet (precooler inlet) | ~210 °C | ~215 °C | [§05](05-thermal-hydraulics.md) |
| **Core temperature rise (ΔT)** | **330 °C** | **370 °C** | [§05](05-thermal-hydraulics.md) |
| Peak fuel temperature (normal operation) | ~1,140 °C | ~1,240 °C | [§05](05-thermal-hydraulics.md) |
| TRISO accident-test temperature reference | 1,600 °C | 1,600 °C | Not a universal failure threshold or validated limit for this fuel; [§02](02-fuel.md) |
| Difference from test temperature in normal operation | 460 °C | 360 °C | [§05](05-thermal-hydraulics.md) |

### Flow Circuit

| Parameter | Value | Source |
|---|---|---|
| Primary pressure | 4 MPa | [§01](01-overview.md) |
| Pressure ratio | 2.5 | [§08](08-power-conversion.md) |
| Mass flow rate (100 MW(th)) | ~52 kg/s (target) / ~58 kg/s (FOAK) | [§05](05-thermal-hydraulics.md) |
| Mass flow rate (150 MW(th)) | ~78 kg/s (target) / ~87 kg/s (FOAK) | [§05](05-thermal-hydraulics.md) |
| Core pressure drop (target) | < 0.15 MPa | [§05](05-thermal-hydraulics.md) |
| Total circuit pressure drop | ~0.30 MPa | [§05](05-thermal-hydraulics.md) |
| Helium density at core inlet (4 MPa, 580 °C) | ~2.3 kg/m³ | [§05](05-thermal-hydraulics.md) |
| Helium density at core outlet (4 MPa, 950 °C) | ~1.6 kg/m³ | [§05](05-thermal-hydraulics.md) |
| Nominal low-side pressure | ~1.6 MPa | 4 MPa ÷ 2.5, before circuit losses; pressures at each cycle point await calculation; [§08](08-power-conversion.md) |
| Volumetric flow, 100 MW(th) | ~59 / ~23 / ~12.6 m³/s at points 2, 6 and 5; nominal pressures, before circuit losses | [§05](05-thermal-hydraulics.md#volumetric-flow) |
| Helium specific gas constant | 2,077 J/(kg·K) | [§05](05-thermal-hydraulics.md#volumetric-flow) |

### Turbomachine Performance Targets

| Parameter | Value | Source |
|---|---|---|
| Turbine isentropic efficiency | 0.90 | [§08](08-power-conversion.md) |
| Compressor isentropic efficiency | 0.88 | [§08](08-power-conversion.md) |
| Recuperator effectiveness | 0.95 | [§08](08-power-conversion.md) |
| Shaft speed | 3,000-6,000 RPM, preliminary | [§08](08-power-conversion.md#shaft-speed) |
| Turbine and compressor stages | 4-6 each, preliminary | [§08](08-power-conversion.md#number-of-stages) |

---

## Fuel

### TRISO Particle

| Layer | Material | Thickness | Cumulative OD |
|---|---|---|---|
| Kernel | UO₂ | 500 μm diameter | 500 μm |
| Buffer | Porous PyC | 100 μm | 700 μm |
| IPyC | Dense PyC | 40 μm | 780 μm |
| SiC | β-SiC (CVD) | 35 μm | 850 μm |
| OPyC | Dense PyC | 40 μm | **930 μm** |

| Parameter | Value |
|---|---|
| Enrichment | 4.8% ²³⁵U |
| Particles per compact | ~5,000 |
| U-235 per compact | ~0.14 g |
| Total uranium per compact | ~3.0 g |

### Fuel Compact

| Parameter | Value |
|---|---|
| Diameter | 12.5 mm |
| Length | 49 mm |
| TRISO packing fraction | 35% by volume |
| Matrix material | IG-110 nuclear-grade graphite |

### Fuel Block

| Parameter | Value |
|---|---|
| Shape | Hexagonal prism |
| Height | ~793 mm |
| Width across flats | ~360 mm |
| Coolant channel geometry | TPMS gyroid |
| TPMS unit cell size | 15–20 mm |
| Coolant void fraction | ~50% |
| Hydraulic diameter | ~6–8 mm |
| Channel Reynolds number | ~30,000–80,000 |

### Fuel Cycle

| Parameter | Value |
|---|---|
| Project enrichment ceiling | < 5% ²³⁵U |
| Target discharge burnup | 80–100 GWd/tHM |
| Refuelling interval | 12 months |
| Annual reload | ~0.41 t HM, a fuel-cycle assumption; it implies ~82 GWd/tHM at 100 MW(th) and ~106 at ~130 MW(th) (92% capacity factor), so its agreement with the burnup target is [open](12-economics.md#reload-and-burnup) |
| Fuel form drawn | Gen 1: compacts with gyroid coolant channels; [Gen 2](02-fuel.md) only where a drawing labels it |
| Batch management | 6–10 batches |
| Cycle length (per batch in core) | 6–10 years |

---

## Core

| Parameter | Value | Source |
|---|---|---|
| Geometry | Annular prismatic | [§03](03-core.md) |
| Inner reflector radius | 0.8 m | [§03](03-core.md) |
| Fuel annulus thickness | 1.0 m | [§03](03-core.md) |
| Outer fuel radius | 1.8 m | [§03](03-core.md) |
| Outer reflector thickness | 0.5 m | [§03](03-core.md) |
| Core outer radius (incl. reflectors) | 2.3 m | [§03](03-core.md) |
| Reactor vessel OD | ~5.5 m | [§03](03-core.md) |
| Fuel annulus cross-section | ~8.2 m² | [§03](03-core.md) |
| Active height (100 MW(th)) | ~3.0 m | [§03](03-core.md) |
| Active height (150 MW(th)) | ~4.6 m | [§03](03-core.md) |
| Graphite mass (core + reflector) | ~150–250 tonnes | [§05](05-thermal-hydraulics.md) |
| Power density (fuel annulus) | ~4 MW(th)/m³ | [§03](03-core.md) |
| Core C/U ratio (core-average) | ~180–250 | [§04](04-neutronics.md) |
| Helium flow direction | Top-down | [§05](05-thermal-hydraulics.md) |
| Number of fuel columns | Awaiting calculation | [§03](03-core.md#open-questions) |
| Number of control rods | Awaiting calculation | [§03](03-core.md#open-questions) |

---

## Neutronics

| Parameter | Value | Source |
|---|---|---|
| Neutron spectrum | Thermal / epithermal | [§04](04-neutronics.md) |
| k-effective target (BOL, fresh) | ≥ 1.05 | [§04](04-neutronics.md) |
| Doppler coefficient | −2 to −5 × 10⁻⁵ Δk/k per °C | [§04](04-neutronics.md) |
| Helium void coefficient | ≈ 0, a void-only estimate; the loss-of-cooling response is open | [§04](04-neutronics.md) |
| BOC/EOC reactivity swing | ~3–6% Δk/k | [§04](04-neutronics.md) |
| Xenon equilibrium worth | ~3–5% Δk/k | [§04](04-neutronics.md) |
| Radial peaking factor (target) | < 1.3 | [§04](04-neutronics.md) |
| Axial peaking factor | ~1.2–1.4 | [§04](04-neutronics.md) |
| Combined peak-to-average (target) | < 1.6 | [§04](04-neutronics.md) |

---

## Safety Objectives and Proposed Cooling System

| Parameter | Value | Source |
|---|---|---|
| Safety objective | Calculate fuel temperature and radionuclide release for defined accidents; operator actions and support systems TBD | [§07](07-safety.md) |
| Mechanism 1 | Temperature feedback and shutdown response require neutronics analysis | [§04](04-neutronics.md) |
| Mechanism 2 | Graphite thermal storage and transient response require calculation | [§05](05-thermal-hydraulics.md) |
| Mechanism 3 | Air-cooled RCCS with sealed ducts is a proposed decay-heat-removal system; capacity unverified | [§07](07-safety.md) |
| RCCS type | Natural-convection air cooling concept; air stays in sealed ducts, apart from the reactor cavity | [§07](07-safety.md#operating-principle) |
| Nominal vertical span | ~20 m from cavity floor to exhaust | Effective stack height awaits calculation [§07](07-safety.md), [§11](11-siting.md) |
| Illustrative vessel-to-panel radiation | ~14.8 kW/m² over 200 m², or ~2.96 MW | [§05](05-thermal-hydraulics.md) assumes surfaces at 773 K and 473 K and an effective emissivity of 0.85 for the pair. [§07](07-safety.md) specifies ε > 0.85 for each coating separately. RCCS capacity remains unknown |
| Decay heat at shutdown (t = 0) | 6.5 MW (6.5% of rated) | [§05](05-thermal-hydraulics.md) |
| Decay heat at t = 1 hour | ~1.8 MW | [§05](05-thermal-hydraulics.md) |
| Decay heat at t = 24 hours | ~0.6 MW | [§05](05-thermal-hydraulics.md) |
| Graphite thermal capacitance | ~3.6 × 10⁸ J/°C | [§05](05-thermal-hydraulics.md) |
| Illustrative graphite-only time for a 100 °C rise at initial decay heat | ~1.5 hours | Constant initial heat input and no heat removal; not a transient prediction; [§05](05-thermal-hydraulics.md) |

### Vented Confinement

| Parameter | Value | Source |
|---|---|---|
| Building function | Vented confinement: the first release leaves through a vent unfiltered, the vent recloses, later releases pass through a filter; not a safety case | [§07](07-safety.md#confinement-approach) |
| Unvented helium release, 50 / 100 / 150 m³ circuit (assumed), 3,200 m³ building | ~44 / ~89 / ~135 kPa gauge | [§07](07-safety.md#pressure-without-a-vent) |
| The same, 2,600 m³ building (assumed) | ~54 / ~111 / ~167 kPa gauge | [§07](07-safety.md#pressure-without-a-vent) |
| Hall design target | 50 kPa gauge, not a validated rating | [§07](07-safety.md#vent-area) |
| Choked break flow, 4 MPa and 950 °C | ~1,820 kg/s per m² of break | [§07](07-safety.md#vent-area) |
| Vent area, 0.01 / 0.5 m² break (assumed sizes), first estimate not shown to hold the target | ~0.5 / ~24 m² | [§07](07-safety.md#vent-area) |
| Open bypasses | Precooler tube leak; hot-climate add-on outside the building | [§07](07-safety.md#bypasses-the-sealed-ducts-do-not-close) |

---

## Materials Summary

| Component | Material | Rationale |
|---|---|---|
| Moderator / reflector | IG-110 candidate, Li target < 0.1 ppm | Batch assay and irradiation evidence required |
| TRISO SiC layer | β-SiC, CVD deposited, 35 μm | Intended fission-product barrier; retention is fuel- and condition-specific |
| Turbine rotor (FOAK) | Nickel-alloy turbine concept | Alloy, rotor and helium-service qualification remain to be established |
| Turbine rotor (target) | SiC/SiC CMC rotor concept | 950 °C inlet and uncooled operation require design and qualification |
| Vessel | High-temperature ferritic / austenitic steel candidate | Applicable code and material qualification remain open |
| Recuperator (FOAK) | PCHE, 316H stainless steel | Hot side ~540 °C; lower cost |
| Recuperator (target) | PCHE, Alloy 617 or equivalent | Hot side ~600 °C; compact, high-effectiveness |

---

## Physical Envelope

| Parameter | Value | Source |
|---|---|---|
| Total envelope | 20 m × 20 m × 20 m | [§01](01-overview.md) |
| Below-grade depth | ~12 m | [§11](11-siting.md) |
| Above-grade height | ~8 m | [§11](11-siting.md) |
| Reactor vessel OD | ~5.5 m | [§03](03-core.md) |
| Turbomachine vessel OD | ~2.5 m | [§08](08-power-conversion.md) |
| Cooling-water supply for power conversion | None in the air-cooled concept | Does not include hydrogen-process feedwater, fire protection or site services; [§11](11-siting.md) |
| Above-grade confinement building | At least 20 m × 20 m plan, the cavity footprint; ~8 m tall | [§11](11-siting.md#above-grade-surface-expression) |

### Drawn Case and Arrangement

The drawings show the 100 MW(th) case and label it. Headline ranges remain the 100-150 MW(th) concept range.

| Parameter | Value | Source |
|---|---|---|
| Drawn thermal power | 100 MW(th) | [§03](03-core.md#sizing-estimate) |
| Drawn reactor vessel height, including control rod drives | ~11 m | [§03](03-core.md#sizing-estimate) |
| Drawn active core height | ~3.0 m | [§03](03-core.md#sizing-estimate) |
| Reactor vessel position | Wholly below grade | [§11](11-siting.md#the-20-m-envelope-interpreted) |
| Turbomachine position | Turbine above grade, lower turbomachine below it | [§11](11-siting.md#the-20-m-envelope-interpreted) |
| Recuperator and precooler | Beside the turbomachine vessel, not inside it | [§08](08-power-conversion.md#plant-arrangement) |
| Drawn turbomachine vessel outline | ~2.5 m OD × ~6 m tall | Drawing convention, not a validated height |
| Drawn turbomachine vessel datum | Top ~3.3 m above grade, base ~2.7 m below | Drawing convention, not a layout calculation |
| Core inlet and outlet ducting | Coaxial cross-vessel: 950 °C inside, 580 °C return in the outer passage | [§05](05-thermal-hydraulics.md#coaxial-cross-vessel) |

---

## Design Decisions (Summary)

| Topic | Decision | Rationale |
|---|---|---|
| Coolant | Helium, direct Brayton | Inert, single-phase, no IHX needed |
| Primary pressure | 4 MPa | Intended to thin the vessel wall and lower tritium permeation vs 7 MPa; both need analysis |
| Core geometry | Annular prismatic concept | Intended to provide a radial decay-heat path; thermal performance unverified |
| Coolant channel geometry | TPMS gyroid candidate | Potential heat-transfer geometry; no validated improvement or pressure-drop recovery for this core |
| Fuel form | TRISO in graphite | Coated-particle retention depends on fuel and exposure conditions |
| Fuel enrichment | Project ceiling below 5% U-235 | Supply and safeguards require separate assessment |
| Turbine rotor | Proposed phases: nickel-alloy first unit / CMC later target | Requires integrated turbomachine design and qualification |
| Fuel management | 6–10 batch, 12-month cycle | High burnup with annual site visits |
| Precooler | Air-cooled concept | Avoids cooling-water use for power conversion; output depends on ambient conditions |
| RCCS | Natural-convection air-cooling concept in sealed ducts | Keeps outside air apart from the reactor cavity. Decay-heat capacity and accident performance remain to be demonstrated analytically and experimentally |
| Building | Vented confinement, not a pressure-retaining containment | Relies on the fuel holding most of the activity, which is not shown for this design |
| Installation | Below-grade, modular pre-cast cavity | Factory-made segments. Effects on natural draught, seismic response and security await analysis |
| Hydrogen | HTE/SOEC electrical secondary | Assumes the electrical connection alone leaves the nuclear island unchanged. S-I rejected (requires IHX) |
| Graphite specification | Li < 0.1 ppm target | Limits the graphite lithium contribution only, see [§06](06-materials.md) |

---

## Economics Headline

| Metric | FOAK 850 °C | FOAK 950 °C | NOAK | Mature Fleet |
|---|---|---|---|---|
| Capital cost assumption | ~$326M | ~$349M | ~$218M | ~$180M |
| $/kW(e) assumption | ~5,900 | ~5,800 | ~3,600 | ~3,000 |
| LCOE scenario ($/MWh) | ~$87.59 | ~$84.45 | ~$58.63 | ~$49.76 |

The capital figures are unvalidated scenario inputs, not vendor quotations or a cost estimate for a buildable plant. The scenarios use an 8% discount rate, 40 years, 92% capacity factor and $2/MWh decommissioning provision. FOAK 850 °C uses $326 million capital, $4.1 million annual fuel and $6.5 million annual O&M; FOAK 950 °C uses $349 million, $4.1 million and $6.5 million. NOAK uses $218 million, $4.1 million and $5 million; mature fleet uses $180 million, $3.5 million and $4.5 million. See [§12 · Economics](12-economics.md) for the arithmetic and exclusions.

---

*[README](../README.md) · [01 · Overview](01-overview.md) · [02 · Fuel](02-fuel.md) · [03 · Core](03-core.md) · [04 · Neutronics](04-neutronics.md) · [05 · Thermal-Hydraulics](05-thermal-hydraulics.md) · [06 · Materials](06-materials.md) · [07 · Safety](07-safety.md) · [08 · Power Conversion](08-power-conversion.md) · [09 · Hydrogen](09-hydrogen.md) · [10 · Fuel Cycle](10-fuel-cycle.md) · [11 · Siting](11-siting.md) · [12 · Economics](12-economics.md)*
