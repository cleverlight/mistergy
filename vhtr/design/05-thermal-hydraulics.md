# 05 · Thermal-Hydraulics

Flow rates, temperatures, pressure losses and cycle efficiencies in this section are preliminary design assumptions. They are not outputs from a validated integrated plant model.

## Helium Coolant Properties at Operating Conditions

Helium's thermal properties are unusual and largely constant with temperature — an advantage for analysis and design.

| Property | Value | Notes |
|---|---|---|
| Specific heat Cp | 5,193 J/(kg·K) | Constant; independent of T and P |
| Prandtl number Pr | ~0.66 | Weakly temperature-dependent; close to air (0.71) |
| Density at 4 MPa, 35°C | 6.4 kg/m³ | ρ = PM/RT; M = 4.003 g/mol |
| Density at 4 MPa, 580°C | 2.3 kg/m³ | Core inlet condition |
| Density at 4 MPa, 950°C | 1.6 kg/m³ | Core outlet condition |
| Dynamic viscosity at 700°C | ~4.1 × 10⁻⁵ Pa·s | Increases with temperature (kinetic theory) |
| Thermal conductivity at 700°C | ~0.37 W/(m·K) | High for a gas; aids convective heat transfer |

The listed Prandtl values are preliminary estimates and do not establish dynamic or thermal similarity for a test rig. An air test can measure pressure loss and heat transfer for its tested geometry and conditions. Transferring those results to pressurised helium requires a justified similarity analysis and validation against relevant helium data.

## Primary Flow Circuit and Temperatures

### Brayton Cycle Temperatures

Working backwards from the cycle parameters established in §08:

| Point | Location | Temperature | Notes |
|---|---|---|---|
| 1 | Core outlet / turbine inlet | 950 °C | Design requirement |
| 2 | Turbine outlet / recuperator hot inlet | ~600 °C | η_turbine = 0.90, PR = 2.5 |
| 3 | Recuperator hot outlet / precooler inlet | ~215 °C | ε_recuperator = 0.95 |
| 4 | Precooler outlet / compressor inlet | 35 °C | Air-cooled precooler target |
| 5 | Compressor outlet / recuperator cold inlet | ~195 °C | η_compressor = 0.88, PR = 2.5 |
| 6 | Recuperator cold outlet / core inlet | ~580 °C | ε_recuperator = 0.95 |

**Core temperature rise: 950 − 580 = 370 °C**

This temperature rise follows from the preliminary cycle assumptions and is used in the mass flow estimate.

### FOAK Variant: 850 °C Core Outlet

This comparison assumes the same nuclear island for the 850 °C FOAK variant with a metallic turbine and the 950 °C target. As the [phased turbine strategy](08-power-conversion.md#phased-turbine-strategy) explains, other components may also need to change. Sustained core outlet operation at 950 °C remains unproven.

| Point | Location | 950 °C Target | 850 °C FOAK |
|---|---|---|---|
| 1 | Core outlet / turbine inlet | 950 °C | 850 °C |
| 2 | Turbine outlet / recuperator hot inlet | ~600 °C | ~540 °C |
| 3 | Recuperator hot outlet / precooler inlet | ~215 °C | ~210 °C |
| 4 | Precooler outlet / compressor inlet | 35 °C | 35 °C |
| 5 | Compressor outlet / recuperator cold inlet | ~195 °C | ~190 °C |
| 6 | Recuperator cold outlet / core inlet | ~580 °C | ~520 °C |
| | **Core ΔT** | **370 °C** | **330 °C** |
| | **Net cycle efficiency** | **~47%** | **~43%** |

At the lower ΔT, mass flow rates are slightly higher for the same thermal power:

| Thermal power | 950 °C mass flow | 850 °C mass flow |
|---|---|---|
| 100 MW(th) | 52 kg/s | 58 kg/s |
| 125 MW(th) | 65 kg/s | 73 kg/s |
| 150 MW(th) | 78 kg/s | 87 kg/s |

The higher assumed mass flow at 850 °C changes the channel Reynolds number, but its effect on heat transfer has not been established for the proposed geometry. Preliminary normal-operation fuel-temperature estimates are ~1,140 °C at 850 °C outlet and ~1,240 °C at 950 °C outlet. Comparing them with 1,600 °C gives arithmetic differences of 460 °C and 360 °C; 1,600 °C is a test condition, not a universal fuel failure threshold.

### Mass Flow Rate

For thermal power Q and core ΔT:

```
  ṁ = Q / (Cp × ΔT)
```

| Thermal power | Mass flow rate |
|---|---|
| 100 MW(th) | 52 kg/s |
| 125 MW(th) | 65 kg/s |
| 150 MW(th) | 78 kg/s |

These are energy-balance estimates, not a detailed flow or turbomachinery design.

### Volumetric Flow

At 100 MW(th) the 52 kg/s of helium occupies the following volumes, taking it as an ideal gas with R = 2,077 J/(kg·K), so that volumetric flow is ṁRT/P. These are values at the nominal side pressures, before circuit losses:

| Point | Condition | Volumetric flow |
|---|---|---|
| 2, turbine outlet | 600 °C, 1.6 MPa | ~59 m³/s |
| 6, core inlet | 580 °C, 4 MPa | ~23 m³/s |
| 5, compressor outlet | 195 °C, 4 MPa | ~12.6 m³/s |

### Flow Direction in Core

In the proposed flow arrangement, helium at 580 °C enters the top plenum, flows downward through the fuel channels, and exits via the bottom hot plenum at 950 °C. This could reduce top-head temperature relative to the hot outlet, but the layout, temperatures and sealing implications require design analysis. HTTR and GT-MHR are precedents for particular flow arrangements, not validation of this one.

```
  TOP HEAD (cool, ~580°C)  ← helium inlet
       │
       │   control rod drives (cool end)
       │
  ┌────▼────────────────────────────────────────┐
  │         TOP REFLECTOR                        │  580°C
  │   ┌──────────────────────────────────────┐   │
  │   │                                      │   │
  │   │     FUEL ANNULUS                     │   │  580→950°C
  │   │     (helium flows down               │   │
  │   │      through TPMS channels)          │   │
  │   │                                      │   │
  │   └──────────────────────────────────────┘   │
  │         BOTTOM REFLECTOR                     │  950°C
  └────┬────────────────────────────────────────┘
       │
  HOT PLENUM → cross-vessel duct → turbine inlet
```

### Coaxial Cross-Vessel

A single coaxial cross-vessel joins the reactor vessel to the power conversion equipment at the level of the bottom hot plenum. The 950 °C helium leaves through the inner duct, and the 580 °C helium returns through the outer passage around it. The drawings show the return rising between the core and the reactor vessel wall to the top plenum, a layout assumption. Duct sizing, insulation, seals and the pressure loss in each passage await design.

## Core Heat Transfer

### The 4 MPa Challenge

At 4 MPa (vs. 7 MPa), helium density is lower by a factor of 4/7 = 0.57. For the same mass flux G = ṁ/A through a given channel cross-section, the velocity is higher and the Reynolds number (Re = GD/μ) is unchanged — meaning the Nusselt number and heat transfer coefficient are the same. However:

**Pressure drop per unit length** scales as:
```
  ΔP/L ∝ f × G² / (2ρD)
```

At the same mass flux and channel geometry, lower density → **1.75× higher pressure drop** than at 7 MPa. This is the thermal-hydraulic cost of the lower operating pressure. For a given pumping power budget, we must either:
1. Accept larger channel hydraulic diameter (lower velocity, lower ΔP), or
2. Use a geometry with intrinsically better Nusselt/friction performance

The proposed TPMS geometry is one candidate for addressing heat transfer and pressure drop. Its performance has not been measured for this fuel block, and 4 MPa operation has not been shown to close within the envelope.

### TPMS Gyroid Heat Transfer

Published TPMS studies report geometry-specific results, which cannot be transferred directly to this fuel block. The design has not established the following proposed comparison:

- Nusselt number 20-40% higher than a circular tube at the same Reynolds number
- Colburn j-factor / friction factor ratio 15-30% better than circular tubes

Flow redirection and mixing are proposed mechanisms. The resulting heat transfer and pressure loss depend on the exact geometry, surface condition, Reynolds number and fluid properties.

No net comparison between 4 MPa TPMS and 7 MPa circular channels has been calculated or tested. The 4 MPa pressure, channel geometry and pressure-drop targets remain coupled design assumptions.

### Channel Sizing

For the gyroid TPMS in our fuel block:

| Parameter | Target | Notes |
|---|---|---|
| TPMS unit cell size L | 15–20 mm | Sets hydraulic scale; must fit ≥ 3 TRISO diameters across solid walls |
| Hydraulic diameter D_h | ~6–8 mm | Approximately 0.4L for gyroid at 50% void fraction |
| Void fraction (helium domain) | ~50% | Balanced against fuel loading requirement |
| Reynolds number at design flow | ~30,000-80,000 | Screening range only. No correlation validated for this geometry. |
| Core pressure drop (target) | < 0.15 MPa | < 4% of circuit pressure; minimises pumping loss |

The unit cell size of 15–20 mm is set by the TRISO particle size constraint from §02: minimum solid wall thickness must accommodate at least 3 particle diameters (~3 mm) with adequate graphite coverage around each particle. A unit cell of 15 mm gives wall thickness ~7.5 mm — comfortable margin.

Detailed channel sizing requires the full conjugate CFD optimisation described in §03, informed by the neutronics power distribution from §04.

## Peak Fuel Temperature Analysis

The temperature rise from bulk helium to peak fuel temperature involves a chain of thermal resistances:

```
  Bulk He  →  [film resistance]  →  Graphite surface
           →  [TPMS wall conduction]  →  Fuel compact interface
           →  [Matrix graphite]  →  TRISO OPyC surface
           →  [Coating layers]  →  UO₂ kernel surface
           →  [Kernel internal]  →  Kernel centre (peak temperature)
```

### Temperature Budget at Peak Power Location

At the axial and radial hot spot (core mid-plane, outer face of fuel annulus), with local power peaking factor ~1.5:

| Thermal resistance | ΔT estimate | Basis |
|---|---|---|
| Bulk helium at hot spot | 910 °C | Helium outlet 950°C, hot spot near outlet |
| Helium film (TPMS surface to bulk) | ~80 °C | Illustrative allowance pending a validated correlation |
| TPMS graphite wall to compact surface | ~60 °C | k_graphite ~15 W/(m·K), wall thickness ~7 mm |
| Matrix graphite (compact) | ~60 °C | k_matrix ~10 W/(m·K), path to nearest TRISO |
| TRISO coatings (OPyC + SiC + IPyC) | ~20 °C | Thin layers, reasonable conductivity |
| Buffer + UO₂ kernel | ~110 °C | Buffer is porous PyC, lower conductivity |
| **Total — peak fuel temperature** | **~1,240 °C** | Sum of above |

The difference between the [fuel test reference](02-fuel.md) and the estimated peak in normal operation is 1,600 − 1,240 = 360 °C. This subtraction gives no accident margin. The temperature increments are preliminary assumptions, and the calculation does not bound the peak under transient conditions.

### Effect of TPMS Optimisation

The design target is a normal-operation peak below 1,200 °C. Assessing it requires evidence for the heat-transfer and pressure-loss assumptions together.

## Depressurised Loss of Forced Cooling (DLOFC)

The DLOFC is an accident scenario for analysis in which primary pressure is lost and forced circulation is unavailable. The sequence, break size, boundary conditions and heat-removal paths require definition; this document does not establish it as the worst credible accident.

### Decay Heat Profile

| Time after shutdown | Decay heat (100 MW(th) core) |
|---|---|
| 0 s (immediate) | ~6.5 MW (6.5%) |
| 1 hour | ~1.8 MW |
| 8 hours | ~0.9 MW |
| 24 hours | ~0.6 MW |
| 1 week | ~0.25 MW |

### Graphite as Thermal Buffer

The core graphite mass is approximately **150–250 tonnes** (fuel blocks + reflector blocks). At a specific heat of ~1,800 J/(kg·K) at operating temperature, the thermal capacitance is:

```
  C = 200,000 kg × 1,800 J/(kg·K) = 3.6 × 10⁸ J/°C
```

To raise this mass by 100 °C requires 3.6 × 10¹⁰ J = 36 GJ. At the initial decay heat rate of 6.5 MW, the time to heat the graphite mass by 100 °C is:

```
  t = 36 × 10⁹ / 6.5 × 10⁶ = ~5,500 s ≈ 1.5 hours
```

This constant-input, graphite-only estimate is not a transient calculation. It neglects decay-heat reduction, heat removal, other core materials and spatial temperature gradients, so it cannot establish response time or RCCS capacity.

### RCCS Heat Removal in DLOFC

The proposed RCCS has several coupled heat-transfer paths. Heat transferred from the vessel to the cooling panels still has to cross the duct wall into the air and reach the environment.

1. **Thermal radiation from the reactor vessel to the cooling panels.** The closed [RCCS panels](07-safety.md#operating-principle) stand between the vessel and the cavity liner. For illustration, assume a vessel surface at 500 °C (773 K), a panel surface at 200 °C (473 K) and a radiating area of 200 m². The calculation assumes an effective emissivity of 0.85 for the vessel and panel together. The coating specification in [§07](07-safety.md) applies to each surface separately and does not establish this effective value. Using the [Stefan-Boltzmann constant](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) rounded to 5.67 × 10⁻⁸ W/(m²·K⁴) gives
   ```
   q_rad = σ × ε_eff × (T_vessel⁴ − T_panel⁴)
         = 5.67 × 10⁻⁸ × 0.85 × (773⁴ − 473⁴) W/m² ≈ 14.8 kW/m²
   Q_rad = q_rad × A_vessel ≈ 14.8 kW/m² × 200 m² = 2,960 kW ≈ 2.96 MW
   ```
   This illustrates net radiation across the gap at fixed temperatures. It gives no estimate of RCCS heat rejection to air.

2. **Natural convection of air inside the sealed RCCS panels and ducts.** The vessel also heats the panels by convection of the cavity gas. The proposed layout spans about 20 m from the cavity floor to the exhaust. Effective stack height and airflow remain to be calculated (see [§07](07-safety.md) and [§11](11-siting.md)).

3. **Conduction** through the vessel wall — limited by graphite thermal resistance

These order-of-magnitude terms do not establish RCCS capacity or peak fuel temperature. A design-specific coupled transient and radionuclide-release analysis is required. In 2025, JAEA reported an HTTR loss-of-forced-cooling test at 30 MW in which power stabilised after recriticality at about 1.2% under the test conditions. It was not a depressurised loss-of-forced-cooling test and does not validate this design. See the [JAEA test report](https://jopss.jaea.go.jp/pdfdata/JAEA-Research-2025-005.pdf).

### Safety Objectives and Unresolved Analysis

The concept proposes three effects for safety analysis:

1. Graphite heat capacity may slow some temperature transients
2. Fuel-temperature feedback may reduce reactivity; sign and magnitude require a core calculation
3. A natural-convection RCCS is intended to remove decay heat; capacity and long-term behaviour are uncalculated

The required operator actions, electrical loads, support systems, water dependencies and long-term response have not been determined. The concept does not yet demonstrate a walk-away safety case.

## Pumping Power and Cycle Efficiency

The helium circulator (compressor in the Brayton cycle) must overcome:
- Core pressure drop: target < 0.15 MPa
- Cross-vessel duct losses: ~0.02 MPa
- Recuperator pressure drop: ~0.05 MPa (each side)
- Precooler pressure drop: ~0.03 MPa

The estimated total circuit pressure drop (excluding the turbomachine) is ~0.30 MPa. By arithmetic on these estimates this is ~7.5% of the 4 MPa circuit pressure. Whether a loss of that size is acceptable has not been established, and it should be minimised. Each 0.01 MPa of unnecessary pressure drop reduces net electrical output slightly.

The TPMS channel study (§03) would evaluate pressure drop and heat transfer. The target circuit pressure loss and cycle penalty have not been validated.

## Air-Loop Test Programme

Before final channel geometry is committed to nuclear fabrication, the TPMS thermal-hydraulic performance is validated in an **air-flow test rig**:

1. Fabricate test graphite blocks (or non-nuclear surrogates) with candidate TPMS geometry
2. Instrument with thermocouples and pressure transducers
3. Run at air flow rates that match the helium Reynolds number at design conditions
4. Measure Nusselt number and friction factor vs. Re across operating range
5. Compare to CFD predictions; iterate geometry if needed
6. Validate conjugate heat transfer model against measurements

The rig operates at ambient pressure and temperature — no nuclear material, no helium. It is a low-cost, high-iteration development tool that can be run many times with different TPMS geometries before the optimal is selected for qualification.

## Open Questions

- [ ] Full conjugate CFD of TPMS gyroid block — confirm Nu, f, peak fuel temperature
- [ ] DLOFC transient simulation — confirm peak fuel temperature below 1,600°C with time-accurate decay heat and RCCS model
- [ ] RCCS sizing calculation — confirm air-side natural draught sufficient at peak decay heat
- [ ] Core pressure drop optimisation — TPMS geometry iteration to meet < 0.15 MPa target
- [ ] Air-loop test programme — validate CFD model against physical measurements before nuclear qualification

---

*Previous: [04 · Neutronics](04-neutronics.md) | Next: [06 · Materials](06-materials.md)*
