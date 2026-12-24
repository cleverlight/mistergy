# 07 · Safety

## Defence in Depth

The concept identifies several potential barriers. Their independence, performance and contribution to release limitation have not been demonstrated for this design:

![Defence in depth - five proposed fission-product barriers](../diagrams/defence-in-depth.svg)

The five barriers, from innermost to outermost:

1. **UO₂ fuel kernel** - may retain some fission products, depending on species and conditions
2. **TRISO coatings** - intended fission-product barriers; release depends on fuel design, isotope, irradiation and heating conditions
3. **Graphite fuel element matrix** - may retain or delay transport of some released species
4. **Helium pressure boundary** - proposed pressure boundary for the primary circuit
5. **Confinement building** - proposed outer structure; leakage, filtration and pressure functions are not specified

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
   │ thermal radiation + convection
   ▼
  CAVITY LINER PANELS
   │ natural convection of air
   ▼
  RISER DUCTS → ATMOSPHERE
```

In the proposed circuit, ambient air enters through louvres in the building walls at grade, warms as it rises between the reactor vessel and the cavity liner, and leaves through riser ducts at roof level. The design relies on natural draught. The need for dampers and isolation remains open (see [§11](11-siting.md#rccs-air-circuit)).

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

- Annular gap width between reactor vessel and cavity liner: drives airflow velocity and heat transfer area
- Cavity liner emissivity: high-emissivity coating (ε > 0.85) on both surfaces maximises radiation heat transfer across the gap
- Riser duct cross-section and height: must support the natural draught flow rate at peak decay heat without excessive pressure drop
- Inlet area: sized to match riser flow without choking

Detailed sizing requires coupled thermal-hydraulic, neutronics and structural analyses (§04, §05). Results from other reactor layouts may inform methods but do not establish performance for this geometry.

## Loss-of-Coolant Accident (LOCA)

If the helium pressure boundary is breached, the primary circuit may depressurise and release helium and circulating activity into the building. The consequences depend on break location, pressure, inventory, isolation and confinement design. Water-steam and zirconium oxidation mechanisms differ from those in a light-water reactor, but this alone does not establish accident consequences.

The DLOFC combines depressurisation with loss of forced cooling. Its sequence and heat-removal paths require analysis. It is not established as the limiting accident.

In the DLOFC:
- Helium circulation stops
- Primary pressure drops to atmospheric
- Heat removal is by conduction through graphite → radiation across the vessel gap → natural convection of RCCS air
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

## Confinement Approach

The concept proposes **confinement** rather than a pressure-capable **containment** structure. The required building function and licensing basis have not been established:

- **Containment:** a pressure-retaining structure may be required for some plant designs and accident conditions.
- **Confinement:** a structure with specified leakage and release-control functions may be used where supported by the safety analysis and regulator.

The building's barrier role, pressure capability, leakage limit, filtration and cost cannot be selected until the source term and accident analysis are available.

## Open Questions

- [ ] RCCS annular gap dimensions and liner coating specification
- [ ] How does below-grade depth affect the nominal vertical span and civil construction cost? The effective stack height still needs to be calculated.
- [ ] DLOFC peak fuel temperature calculation (requires §04 neutronics + §05 T-H)
- [ ] Air ingress accident analysis: oxidation kinetics and structural graphite margin
- [ ] Confinement leakage rate specification and filtered vent design
- [ ] Seismic design basis: site-independent or defined seismic zone?

---

*Previous: [06 · Materials](06-materials.md) | Next: [08 · Power Conversion](08-power-conversion.md)*
