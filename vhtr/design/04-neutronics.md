# 04 · Neutronics

## Governing Physics

This is a **thermal/epithermal neutron spectrum reactor**. Fast fission neutrons (~2 MeV) from U-235 and Pu-239 fission are thermalised by elastic scattering in the graphite moderator. Thermalised neutrons (~0.025 eV) are far more likely to cause fission in U-235 than to be captured by U-238, sustaining the chain reaction.

The neutron life cycle in one generation:

```
  Fission → fast neutrons
       │ thermalisation in graphite (hundreds of scatters)
       ▼
  Thermal/epithermal neutrons
       │
       ├── Fission in U-235, Pu-239          → sustains reaction (desired)
       ├── Capture in U-238                  → produces Pu-239 (useful)
       ├── Capture in fission products       → parasitic loss (unavoidable)
       ├── Capture in graphite (C-12)        → very low; why graphite is chosen
       └── Leakage from core                → controlled by reflector
```

The graphite reflectors are intended to reduce neutron leakage. Their effect on neutron economy requires calculation in the specified core geometry.

## The C/U Ratio: Critical Design Parameter

The **carbon-to-uranium atomic ratio** (C/U) is one important neutronics input for this graphite-moderated concept. The neutron spectrum, multiplication factor and reactivity coefficients require a model of the complete fuel and core geometry.

- **Too low (undermoderated):** insufficient thermalisation → harder spectrum → lower fission probability → reduced k-effective
- **Too high (overmoderated):** too many neutrons absorbed in graphite → reduced k-effective
- **Optimum:** ~200–400 C atoms per U atom for graphite-moderated thermal systems

### LEU Implication

HALEU designs (19.9% enrichment) typically achieve C/U ≈ 250–300 and sit near the thermal optimum. Our LEU design at 4.8% enrichment contains ~4× more total uranium per unit fissile material — which at the same TRISO packing fraction gives a much lower C/U ratio.

**Estimated C/U for our fuel block geometry:**

| Region | Estimate | Basis |
|---|---|---|
| Within fuel compact alone | ~15–20 | Matrix graphite vs. TRISO uranium |
| Fuel block (compacts + graphite land + coolant channels) | ~100–150 | Block geometry estimate |
| Fuel block + inter-block graphite + reflector contribution | ~180–250 | Core-average, reflector-augmented |

The estimated core-average C/U of ~180-250 is a geometric approximation, not a transport result. It does not determine the spectrum or demonstrate criticality. HTTR uses a different design and its operating history does not establish this core's operating envelope.

**Key consequence: the fuel block geometry must be tuned.** Packing fraction and compact-to-graphite ratio within the block need to be optimised to land in the right C/U range. This is the primary task of the lattice neutronics calculation. If the C/U is too low (undermoderated), reducing packing fraction or increasing graphite land width brings it into range. The TPMS geometry, by changing the ratio of solid graphite to coolant void, is a direct handle on this parameter.

## Reactivity Coefficients

### Doppler Coefficient (Fuel Temperature Coefficient)

**Expected sign and magnitude require calculation.** The Doppler coefficient is a proposed reactivity feedback mechanism, not an established safety function for this core.

As fuel temperature rises, the U-238 neutron absorption resonances broaden (Doppler broadening). More neutrons are captured parasitically in U-238, reducing the fission rate and decreasing reactivity. This effect acts immediately as fuel temperature changes — no time delay, no moving parts.

The effect of the proposed fuel loading and spectrum on Doppler feedback cannot be ranked against HALEU designs without a validated lattice calculation and comparable reference cases.

Typical range for HTGR designs: −2 to −5 × 10⁻⁵ Δk/k per °C.

### Moderator Temperature Coefficient

**Small and slightly positive for graphite at operating temperatures.** As graphite heats up, the average thermal neutron energy shifts slightly higher (hardening), reducing parasitic capture in graphite and marginally increasing fission probability. This effect is small compared to Doppler.

The combined fuel and moderator temperature coefficient is unknown until calculated across relevant states. No walk-away safety conclusion follows from an assumed coefficient sign.

### Helium Void Coefficient

**Void-only estimate: close to zero.** This is a screening estimate for the change in helium density taken by itself. It is not a calculation for this core, and it is not the response of the reactor to a loss of cooling.

Helium at 4 MPa is expected to contribute little to neutron moderation or absorption because its density is low. On that basis, removing the helium by depressurisation should change reactivity little through the void effect alone.

Compare:
- Water-cooled reactors: loss of water moderator inserts large negative reactivity (generally good) but loss of water coolant at the same time is the LOCA scenario
- Sodium-cooled fast reactors: positive sodium void coefficient is a fundamental safety concern
- **This design: the void-only estimate is ≈ 0**, which says nothing about the other changes that accompany a loss of cooling

A loss of cooling also raises temperatures and may change geometry and leakage. The response of the whole system, including whether and when the reactor shuts down, is open until it has been calculated. A proposed feedback sequence is set out [below](#contrast-with-historic-graphite-moderated-reactors).

### Contrast with Historic Graphite-Moderated Reactors

This design shares graphite moderation with the Soviet **RBMK**, involved in the 1986 Chernobyl accident. A comparison of the reactor types can illustrate differences in coolant and moderator roles, but does not establish the reactivity or safety behaviour of this concept.

**Why the RBMK had a positive void coefficient:**

In the RBMK, graphite was the moderator and water was the coolant. These were physically separate roles. At operating conditions the water was partially boiling, and crucially, the water acted as a *neutron absorber* — it captured neutrons that the graphite had already thermalised. When coolant voids formed (more steam, less liquid water):

```
More steam → less neutron absorption by water → more neutrons available for fission
           → positive reactivity insertion → more heat → more steam → runaway
```

The graphite continued moderating throughout; losing the water only removed its absorbing function. The result was a positive feedback loop — the reactor accelerated when it should have shut down.

**Why the coolant comparison does not establish this core's response:**

Helium has low neutron absorption compared with many coolant materials, but its effect in this core depends on isotope composition, spectrum, density and geometry. NIST tabulates a thermal absorption cross-section of 0.00747 barn for natural helium and zero for helium-4 at 2,200 m/s. This does not establish that helium has no meaningful reactivity effect in the proposed core.

The reactivity response to loss of helium cooling or pressure requires a neutronics calculation coupled to the changing thermal-hydraulic state.

The proposed feedback sequence, separate from the void-only estimate, is:

```
Coolant flow stops → fuel temperature rises → Doppler broadening of U-238 resonances
                  → reactivity response requires calculation
```

The feedback sequence proposed for this concept has not been calculated. The direction, timing and extent of reactivity changes during an accident, including shutdown-system response, must be established by neutronics analysis.

**The architectural lesson:**

The use of helium avoids the water-density change mechanism found in the RBMK, but reactivity remains coupled to temperature, geometry, leakage and material changes. Helium's low absorption does not make this core's neutronics independent of thermal-hydraulic accident progression. The feedbacks and safety case remain to be calculated.

### Xenon and Samarium Poisoning

The [DOE reactor theory handbook](https://www.energy.gov/documents/doe-hdbk-1019-93vol2) describes how iodine decay and neutron absorption affect xenon inventories. The time and magnitude of a xenon peak after shutdown depend on the initial state and power history. Neither those quantities nor the restart conditions have been calculated for this core.

The summary uses a provisional xenon worth of about 3-5% Δk/k for screening. The contributions of Xe-135 and Sm-149 require a time-dependent calculation.

## k-effective and Criticality

**Target: k-effective ≥ 1.05 at beginning-of-life (BOL), fresh core**, providing sufficient reactivity to:
- Overcome xenon equilibrium poisoning (~4% Δk/k)
- Accommodate burnup reactivity swing over the cycle (~3–6% Δk/k; see batch analysis below)
- Maintain shutdown margin with all rods inserted and maximum stuck rod

A full Monte Carlo calculation is required to evaluate the proposed geometry. The following inputs are preliminary.
- TRISO particle geometry: 500 μm kernel, standard coating stack (§02)
- Packing fraction: 35% (starting point; may be adjusted based on C/U result)
- Block geometry: hexagonal prism, compact and TPMS coolant arrangement (§03)
- Helium coolant at 4 MPa, 520–950 °C temperature range
- Graphite: IG-110 properties (density, scattering cross-sections)
- Annular core geometry with inner and outer reflectors (§03)

LEU HTGRs provide design context, but they do not establish that this proposed geometry can reach or maintain criticality. A lattice and full-core calculation is required; feasibility is unresolved until then.

## Burnup and Reactivity Management

### Reactivity Swing Over Cycle

As fuel burns, U-235 is depleted and k-effective decreases. Partially compensated by Pu-239 buildup from U-238 capture — Pu-239 is also fissile and contributes to the chain reaction.

In a multi-batch core (the analysis below concludes 6–10 batches are required):
- Fresh batch: highest reactivity
- Middle batches: moderate reactivity
- Oldest batch (approaching discharge): lowest reactivity
- Net core reactivity relatively flat over the cycle compared to single-batch loading

**Estimated BOC/EOC reactivity swing:** 3–6% Δk/k — manageable with control rods and/or burnable poison if needed.

### Burnable Poison Option

If the beginning-of-cycle k-effective is too high for the control rod system to manage gracefully, a small amount of burnable poison (e.g. erbium oxide Er₂O₃ mixed into the graphite matrix) can be incorporated. Erbium absorbs neutrons at BOC, reducing excess reactivity; as it burns out, it compensates for fuel depletion. This is a routine tool in HTGR design and does not require additional components.

### Confirming the 12-Month Cycle

The 12-month cycle is a design requirement driven by the annual service visit model. Whether it is achievable with our fuel loading depends on:

1. Fissile inventory per batch (set by fuel loading and packing fraction)
2. Specific power (MW(th) per tonne heavy metal in the batch)
3. The discharge burnup target (80–100 GWd/tHM)

**Bounding estimate:**

If specific power in the fuel region is ~15–25 MW(th)/tHM (typical for LEU HTGR, lower than HALEU designs due to lower enrichment diluted over more uranium mass), then:

- Burnup added per year = specific power × 365 days
- At 20 MW(th)/tHM: 20 × 365 = 7,300 MWd/tHM ≈ 7.3 GWd/tHM per year
- With 3-batch management (batch stays in core 3 years): discharge burnup ≈ 21.9 GWd/tHM

This is below the 80–100 GWd/tHM target. To reach higher burnup, we need either higher specific power (fewer tonnes HM in the core) or more batches.

**The implication:** achieving 80–100 GWd/tHM with a 12-month cycle likely requires **6–10 batch management** rather than 3-batch. At 12 months per cycle and 10 batches, a fuel assembly spends 10 years in the core — reaching 73 GWd/tHM at 20 MW(th)/tHM specific power, or 80+ GWd/tHM at slightly higher specific power.

This is an important finding that needs the neutronics calculation to resolve. The number of batches trades against:
- Refuelling complexity (more zones to manage at each outage)
- Spent fuel quantity (more batches = each discharge is smaller = more visits before accumulating a significant spent fuel volume)
- Burnup uniformity

**The 12-month visit model is not threatened** — each annual visit still refuels one batch. The number of active batches in the core is an internal design variable; it doesn't change the operational cadence.

## Power Distribution

### Radial Power Profile

In the annular core, neutron flux peaks in the fuel annulus and is lower in the reflectors. Radial power peaking factor (ratio of maximum to average power density in the fuel) depends on the fuel loading pattern and enrichment zoning.

With uniform enrichment (as specified), the radial power peaks at the inner and outer faces of the fuel annulus where neutron flux is augmented by the reflectors. A modest enrichment reduction at these faces (or burnable poison at the periphery) can flatten the radial profile — this is an optimisation for the detailed design phase.

### Axial Power Profile

In a bare cylindrical core, the axial flux follows a cosine shape, peaking at the mid-plane. In our design, the top and bottom reflectors perturb this slightly. The control rods (inserted from the top in normal operation) introduce an axial asymmetry that must be managed.

The **axially graded TPMS unit cell** (§03) — denser surface structure at the mid-plane where flux peaks, coarser at top and bottom — is directly informed by this axial power profile. The thermal-hydraulic design (§05) must match the cooling intensity to the local power generation rate.

### Peaking Factors

- **Radial peak-to-average:** target < 1.3 (achievable with mild enrichment zoning)
- **Axial peak-to-average:** ~1.2–1.4 (cosine profile, perturbed by control rods)
- **Combined peak-to-average:** target < 1.6 overall

Power peaking affects local heat generation. Translating it into a peak temperature requires a thermal model and local coolant conditions.

## Control Rod System

Control rods are located in the inner reflector (§03), keeping them out of the fuel annulus. This avoids local flux depression in the fuel and simplifies fuel block geometry.

**Required rod worth:**
- Xenon override at peak xenon: ~5% Δk/k
- Cold shutdown from hot full power: ~8–10% Δk/k (including temperature defect)
- Shutdown margin with maximum stuck rod: ≥ 1% Δk/k subcritical

Control rods use B₄C absorber sections on SiC composite spine assemblies (consistent with the design's materials strategy). B₄C is highly effective: thermal neutron capture cross-section ~760 barns for natural boron, ~3840 barns for B-10.

The proposed reserve shutdown system uses gravity-fed B₄C balls in the outer reflector. Its independent worth, cold-shutdown capability, actuation and failure modes have not been calculated.

## Calculation Requirements

The following calculations are required to confirm the design:

| Calculation | Tool | Input | Output |
|---|---|---|---|
| Lattice k-infinity | Serpent 2 / OpenMC | TRISO cell geometry, enrichment, packing fraction | Optimal C/U ratio, confirm criticality |
| Full-core k-effective | OpenMC Monte Carlo | Core geometry, reflector, control rods | Confirm BOL/EOL k, shutdown margin |
| Burnup calculation | Serpent + ORIGEN | Fuel loading, specific power | Discharge burnup, Pu inventory, cycle length |
| Power distribution | Coupled neutronics | Core geometry, fuel zoning | Radial/axial peaking factors |
| Doppler coefficient | Parametric T sweep | Temperature-dependent cross-sections | Confirm negative coefficient, magnitude |
| Control rod worth | Rodded vs. unrodded comparison | Rod geometry, position | Confirm shutdown margin |

All calculations use established nuclear data libraries (ENDF/B-VIII.0 or JEFF-3.3) and are standard practice for HTGR design. No novel calculation methods are required.

## Open Questions

- [ ] Full Monte Carlo criticality calculation — confirm k-effective and optimal packing fraction
- [ ] Burnup calculation — confirm discharge burnup and required number of batches for 12-month cycle
- [ ] Optimal enrichment zoning (radial/axial) — uniform enrichment starting point, refine if peaking factors exceed targets
- [ ] Xenon worth calculation — confirm control rod system can override xenon peak at shutdown
- [ ] Fuel and moderator temperature coefficients - calculate sign and magnitude over relevant operating and accident states

---

*Previous: [03 · Core Design](03-core.md) | Next: [05 · Thermal-Hydraulics](05-thermal-hydraulics.md)*
