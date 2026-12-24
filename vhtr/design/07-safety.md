# 07 · Safety

## Defence in Depth

The concept identifies several potential barriers. Their independence, performance and contribution to release limitation have not been demonstrated for this design:

![Defence in depth - five proposed fission-product barriers](../diagrams/defence-in-depth.svg)

The five barriers, from innermost to outermost:

1. **UO₂ fuel kernel** - may retain some fission products, depending on species and conditions
2. **TRISO coatings** - intended fission-product barriers; release depends on fuel design, isotope, irradiation and heating conditions
3. **Graphite fuel element matrix** - may retain or delay transport of some released species
4. **Helium pressure boundary** - proposed pressure boundary for the primary circuit
5. **Confinement building** - proposed vented outer structure: a building vent for the first release, then a filter for later releases. The first release leaves unfiltered, and [leakage, filter duty and vent setpoints](#confinement-approach) are not specified

This is not yet a safety case or a demonstration of NRC functional containment. No release fraction, barrier independence, accident source term or public consequence analysis is available for this design. AGR-2 safety tests reported isotope- and kernel-dependent release, including caesium release from UO₂ particles with SiC failure at 1,600 °C; the result cannot be reduced to a universal retention percentage. See the [AGR-2 test report](https://doi.org/10.1016/j.nucengdes.2017.08.006).

## Accident Analysis Objectives

**Design objective:** analyse defined accident scenarios, calculate fuel temperatures and radionuclide releases, and identify required operator actions, active systems, external power and mission time. No acceptance limit or no-action safety case has been established.

The 1,600 °C value is a test condition used for specified fuel specimens and durations, not a universal failure threshold. Release depends on fuel kernel, isotope, irradiation history and time at temperature. The balance between passive heat transfer and any required active or operator response remains to be analysed.

The proposed 1 m fuel annulus is a geometry assumption. Its effect on accident temperatures has not been calculated, and no threshold width has been established.

## Passive Decay Heat Removal: Air-Cooled RCCS

### Why Air

The proposed RCCS uses ambient air and does not specify a cooling-water circuit. This does not establish site independence: ambient temperature, wind, blockage, air quality, weather hazards, building effects and long-term availability can affect performance. The hydrogen concept also requires process feedwater.

### Operating Principle

The proposed heat path uses conduction, radiation and natural convection. Its capacity, reliance on components and response to failures remain to be determined:

```
  FUEL
   │ conduction
   ▼
  GRAPHITE MODERATOR
   │ conduction
   ▼
  REACTOR VESSEL WALL
   │ thermal radiation + convection of the cavity gas
   ▼
  CLOSED COOLING PANELS
   │ conduction through the duct wall, then natural convection of air inside
   ▼
  SEALED RISER DUCT → ATMOSPHERE
```

In the proposed circuit, ambient air enters through louvres in the building walls at grade, goes down closed ducts, rises inside closed panels standing round the reactor vessel and leaves by a closed duct through the roof. The vessel heats the panels by radiation, and by convection of the gas in the reactor cavity. Outside air never touches the vessel or mixes with the cavity. The welded steel cavity liner remains the civil lining, with the panels inside it. The design relies on natural draught. The need for dampers and isolation remains open (see [§11](11-siting.md#rccs-air-circuit)).

Ducted air cooling of this kind has been tested at half scale for another reactor layout, and a published building study treats the cooling panels as part of its boundary ([references](../references.md#reactor-building-and-cavity-cooling)). Neither shows that this design's cooling works. The same tests found that cold air flowing down one chimney can degrade heat removal, which is not analysed here.

Sealing the air path has two costs. Heat must cross the duct wall, and the direct cooling of the vessel by moving air is lost, so cooling capacity stays uncalculated. The duct walls also become part of the confinement boundary: a duct leak joins the cavity to the atmosphere and reopens the bypass.

### Chimney Height and Siting

The natural-draught driving head depends on the system height, temperature difference, flow resistance and boundary conditions.

The proposed geometry places the cavity floor about 12 m below grade and the exhaust about 8 m above grade, for a nominal 20 m vertical span. This is not a calculated effective stack height or evidence of adequate RCCS performance.

Seismic response, shielding and security benefits depend on the site and civil design; they have not been assessed.

### Decay Heat Load

Decay heat from a ~100 MW(th) core follows approximately:

| Time after shutdown | Decay heat |
|---|---|
| Immediate (0 s) | ~6–7 MW (~6.5% of full power) |
| 1 hour | ~1.5–2 MW |
| 24 hours | ~0.5–0.8 MW |
| 1 week | ~0.2–0.3 MW |
| Long-term | Declining slowly |

The listed decay-heat values are approximate estimates for a 100 MW(th) core, not a specified source term. The RCCS duty, allowable fuel temperature, response time and required mission duration must be derived in a coupled transient analysis. The graphite-only energy estimate in §05 cannot show that a passive air system handles the duty.

### Sizing Principles

- Spacing between reactor vessel and cooling panels: sets the radiating area and the convection of the cavity gas
- Surface emissivity: high-emissivity coating (ε > 0.85) on both the vessel and the panel faces raises radiation heat transfer between them
- Panel and duct cross-section and height: must support the natural draught flow rate at peak decay heat without excessive pressure drop
- Inlet area: sized to match riser flow without choking

Detailed sizing requires coupled thermal-hydraulic, neutronics and structural analyses (§04, §05). Results from other reactor layouts may inform methods but do not establish performance for this geometry.

## Loss-of-Coolant Accident (LOCA)

If the helium pressure boundary is breached, the primary circuit may depressurise and release helium and circulating activity into the building ([pressure estimate](#helium-release-into-the-building)). The consequences depend on break location, pressure, inventory, isolation and confinement design. Water-steam and zirconium oxidation mechanisms differ from those in a light-water reactor, but this alone does not establish accident consequences.

The DLOFC combines depressurisation with loss of forced cooling. Its sequence and heat-removal paths require analysis. It is not established as the limiting accident.

In the DLOFC:
- Helium circulation stops
- Primary pressure drops to atmospheric
- Heat removal is by conduction through graphite → radiation and cavity gas convection from the vessel to the cooling panels → natural convection of RCCS air inside the sealed ducts
- Fuel and graphite temperatures evolve according to the transient and boundary conditions
- Temperature acceptance criteria and radionuclide release limits require a fuel-specific safety basis

No calculation shows that the proposed annular geometry meets a temperature or release criterion.

## Air / Water Ingress

### Air Ingress

If air enters the depressurised primary circuit, it can oxidise the graphite moderator:

```
C + O₂ → CO₂     (above ~400 °C)
C + CO₂ → 2CO    (Boudouard reaction, above ~700 °C)
```

Graphite oxidation kinetics and heat release depend on temperature, gas composition, pressure, flow and graphite grade. The relative significance of ingress scenarios requires analysis.

Potential measures to assess include confinement leakage control, shutdown and isolation functions, ingress paths, and graphite oxidation and structural analyses. None is specified or credited here as an effective mitigation.

### Water Ingress

Steam can react with graphite at elevated temperatures:

```
C + H₂O → CO + H₂   (steam-carbon reaction)
```

This reaction can produce carbon monoxide and hydrogen. The proposed purification system and water-inventory controls have no specified detector, setpoint, trip response or demonstrated response time. Water-ingress analysis and hydrogen management remain open. Air cooling is a concept choice, not proof that nearby water hazards are eliminated.

## Helium Release Into the Building

A breach of the primary circuit puts hot helium into the building. This section estimates the pressure that causes if nothing is vented, and makes a first estimate of the vent area for a chosen pressure. Both rest on assumed volumes and break sizes. Neither shows that the building works.

### Pressure Without a Vent

The estimate treats the helium and the building air as ideal gases that mix, loses no heat to structures and conserves internal energy:

```
  U = 1.5 P₁V₁ + 2.5 P₀V₂
  T = U / (ΣnCv),  Cv = 1.5R for helium and 2.5R for air
  P = ΣnRT / (V₁ + V₂),  gauge pressure = P - P₀
```

| Input | Value | Basis |
|---|---|---|
| Circuit pressure P₁ | 4 MPa, taken throughout the circuit | Nominal high side ([§08](08-power-conversion.md#plant-arrangement)) |
| Mean helium temperature T₁ | (580 + 950) / 2 = 765 °C = 1,038.15 K | Mean of core inlet and outlet |
| Building air | 20 °C (293.15 K) and P₀ = 101.325 kPa | Assumed |
| Circuit free volume V₁ | 50, 100 and 150 m³ | **Assumed bracket**: the design does not give it |
| Building volume V₂ | 3,200 m³ gross (20 × 20 × 8 m) | [§11](11-siting.md#above-grade-surface-expression) |
| Building volume V₂, second case | 2,600 m³ | **Assumed**, for walls and equipment |
| Gas constant R | 8.3145 J/(mol·K) | |

Worked case, V₁ = 100 m³ and V₂ = 3,200 m³:

```
  helium:  n = 4,000,000 × 100 / (8.3145 × 1,038.15) = 46,341 mol
  air:     n = 101,325 × 3,200 / (8.3145 × 293.15) ≈ 133,030 mol
  energy:  U = 1.5 × 4,000,000 × 100 + 2.5 × 101,325 × 3,200 = 1,410,600,000 J
  temperature: T = 1,410,600,000 / (8.3145 × (1.5 × 46,341 + 2.5 × 133,030)) = 421.9 K
  pressure:    P = (46,341 + 133,030) × 8.3145 × 421.9 / 3,300 = 190,700 Pa
  gauge:       190.7 - 101.3 = 89.4 kPa
```

Gauge pressure for each assumed pair of volumes:

| Circuit volume V₁ (assumed) | V₂ = 3,200 m³ | V₂ = 2,600 m³ (assumed) |
|---|---|---|
| 50 m³ | ~44 kPa | ~54 kPa |
| 100 m³ | ~89 kPa | ~111 kPa |
| 150 m³ | ~135 kPa | ~167 kPa |

This is an estimate at stated volumes, not an upper bound. What it leaves out:

| Left out | Effect on the true pressure |
|---|---|
| Free volume of the reactor cavity and balance-of-plant bay | Lower: more volume takes the same release |
| Heat lost to structures | Lower |
| The part of the circuit at the ~1.6 MPa low side | Lower: it holds less helium than at 4 MPa |
| A circuit volume above 150 m³ | Higher |
| Heat from the core and graphite carried out with escaping gas | Higher |
| Helium from the storage cylinders, or gas made by a reaction | Higher |

### Vent Area

The design target is **50 kPa gauge** in the hall. It is a target for sizing, not a validated rating. The method sets the vent flow equal to the initial break flow, with these inputs:

| Input | Value |
|---|---|
| Gas at the break | 4 MPa and 950 °C, choked flow, discharge coefficient 1 (assumed) |
| Gas at the vent | 950 °C helium from a hall at 50 kPa gauge to atmosphere, discharge coefficient 0.6 (assumed) |
| Helium properties | γ = 5/3, R = 2,077 J/(kg·K), T = 1,223.15 K |
| Break area | 0.01 m² small and 0.5 m² large, both **assumed**: no duct is sized |
| Vent opening | Instant (assumed) |

Choked flow per square metre of break:

```
  G = P × √(γ / (R T)) × (2 / (γ + 1))^((γ + 1) / (2(γ - 1)))
  √(γ / (R T)) = 8.100 × 10⁻⁴ s/m
  G = 4,000,000 × 8.100 × 10⁻⁴ × 0.5625 ≈ 1,820 kg/s per m²
```

Flow through the vent is below the sonic limit, because the pressure ratio r = 101.325 / 151.325 = 0.670 is above the critical 0.487:

```
  G_vent = C_d × P × √( 2γ / ((γ - 1) R T) × (r^(2/γ) - r^((γ + 1)/γ)) )
  P = 151,325 Pa
  2γ / ((γ - 1) R T) = 1.968 × 10⁻⁶ s²/m²
  r^(2/γ) - r^((γ + 1)/γ) = 0.6180 - 0.5264 = 0.0916
  G_vent ≈ 38.6 kg/s per m² with C_d = 0.6
```

| Break (assumed) | Initial flow | Vent area |
|---|---|---|
| 0.01 m² | 1,820 × 0.01 = 18.2 kg/s | 18.2 / 38.6 ≈ 0.47 m², about 0.5 m² |
| 0.5 m² | 1,820 × 0.5 = 910 kg/s | 910 / 38.6 ≈ 24 m² |

- Matching the initial flow is conservative for the hall as far as the break goes: the break flow falls as the circuit empties.
- A real vent opens late, which lets the pressure rise further than this method allows for.
- The method treats the vented gas as hot helium, but the hall starts full of cool air, which carries less energy out through each square metre of vent. In a well-mixed hall this works the other way and can outweigh the falling break flow, so these areas are a first estimate and are not shown to hold 50 kPa.
- With 50 m³ of circuit and 3,200 m³ of building, the unvented 44 kPa is already under 50 kPa, so that case needs no vent. It needs one at 2,600 m³.
- A vent is assumed to take at most 10% of the 400 m² roof, 40 m². By this method that is enough for a break of up to about 40 × 38.6 / 1,820 ≈ 0.85 m². A break needing more stays open.

## Confinement Approach

The concept proposes a **vented confinement** rather than a pressure-retaining **containment**. The confinement building lets the first helium release out, then closes. Published work on modular helium reactors calls a related arrangement a [vented low-pressure containment](../references.md#reactor-building-and-cavity-cooling). The sequence is:

1. Helium leaves the break into the reactor cavity or the balance-of-plant bay.
2. Relief openings pass it to the hall. A break above grade goes straight to the hall.
3. The building vent opens, and the first release leaves through it unfiltered.
4. The vent recloses.
5. Later releases pass through a filter.

The first release carries the activity circulating in the helium, and any loose deposit it lifts, straight outdoors. The approach therefore relies on the fuel holding most of the activity, which is not shown for this design. There is still no safety case. Leakage rate, filter duty, vent setpoints and licensing basis are open, and the building's cost cannot be selected until the source term and accident analysis are available.

## Bypasses the Sealed Ducts Do Not Close

Sealing the cooling ducts does not close every path from the primary circuit to the outside. Two remain open design problems:

- **Precooler.** It holds primary helium in tubes cooled by outside air, so a tube leak goes straight outdoors ([§08](08-power-conversion.md#precooler)).
- **Hot-climate add-on.** It puts primary helium outside the building altogether ([§11](11-siting.md#hot-climate-bolt-on)).

Isolation valves on the primary connections and an intermediate loop between the primary helium and the outside air are options. Neither is chosen or analysed.

## Open Questions

- [ ] RCCS panel and duct dimensions and coating specification
- [ ] How does below-grade depth affect the nominal vertical span and civil construction cost? The effective stack height still needs to be calculated.
- [ ] DLOFC peak fuel temperature calculation (requires §04 neutronics + §05 T-H)
- [ ] Air ingress accident analysis: oxidation kinetics and structural graphite margin
- [ ] Confinement leakage rate, filter duty, vent setpoints and licensing basis
- [ ] Free volume of the primary circuit: the pressure table assumes 50 to 150 m³
- [ ] Break sizes: no duct is sized, so the vent areas rest on assumed breaks
- [ ] Vent areas from a transient calculation with the hall's changing gas mixture: the present method does not show that they hold 50 kPa
- [ ] Hydrogen and carbon monoxide from water or air reaching hot graphite, and whether they can burn in the building
- [ ] Peak pressure in the reactor cavity or balance-of-plant bay, above the hall pressure, before the relief openings equalise it
- [ ] That peak acting from outside on the cooling ducts and panels, which are open to the atmosphere inside
- [ ] The high-pressure helium cylinders stored in the building, a second release source
- [ ] Turbine fragments, since the turbine stands in the hall ([§08](08-power-conversion.md#plant-arrangement))
- [ ] Precooler tube leak and hot-climate add-on bypasses: isolation valves or an intermediate loop
- [ ] Seismic design basis: site-independent or defined seismic zone?

---

*Previous: [06 · Materials](06-materials.md) | Next: [08 · Power Conversion](08-power-conversion.md)*
