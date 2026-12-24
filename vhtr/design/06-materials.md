# 06 · Materials

## Helium Chemistry and Purification

### Helium Activation

At a neutron speed of 2,200 m/s, [NIST tabulates](https://www.ncnr.nist.gov/resources/n-lengths/list.html) a thermal absorption cross-section of zero for helium-4 and 0.00747 barn for natural helium. The isotope composition and neutron spectrum matter; these tabulated values do not establish total activation of the coolant circuit. A source-term and shielding analysis must include impurities, activated materials and operating conditions.

### What Does Activate: Impurities

Activation products can arise from impurities and materials in the circuit. Their contribution and required impurity controls need a design-specific source-term analysis.

**Examples of radioactive species.** Half-lives in this screening table are approximate working values. Release fractions, transport and activity in the circuit have yet to be calculated.

| Impurity | Reaction | Product | Half-life | Concern |
|---|---|---|---|---|
| Oxygen (trace) | O-16(n,p) | N-16 | 7.1 s | Short-lived gamma activity |
| Argon (trace) | Ar-40(n,γ) | Ar-41 | 1.83 hr | Circulates in helium; shielding needed around turbomachine |
| Lithium in graphite | Li-6(n,α) | Tritium (H-3) | 12.3 yr | Enters helium; long-lived contamination management concern |
| Fuel defects (fission gas) | Various | Kr-85, Xe-133 | Days to years | Possible indicators of release |

**Chemical impurities (not radioactive, but material-attack risks):**

| Impurity | Reaction of interest |
|---|---|
| Moisture (H₂O) | C + H₂O → CO + H₂ |
| Carbon dioxide (CO₂) | C + CO₂ → 2CO (Boudouard) |
| Oxygen (O₂) | Direct graphite oxidation |

Moisture, oxygen and carbon dioxide can react with hot graphite. Reaction rates and acceptable impurity levels depend on temperature, concentration, exposure time and graphite grade. The proposed purification system is an important design function, but its safety classification and required performance have not been established.

### Helium Purification System

The design assumes a continuous slip-stream purification loop processing ~1-5% of the primary helium flow. Required flow, operating pressure, regeneration and return conditions need a mass-balance and component design.

```
  PRIMARY CIRCUIT (4 MPa, up to 950 °C)
         │
         ├──── 1–5% slip-stream ────►  PURIFICATION TRAIN  ────► return
         │
         └──── 95–99% main flow ─────────────────────────────────────►
```

**Purification train stages, in order:**

1. **Cooler** - reduces slip-stream temperature; condensation depends on pressure, impurity partial pressure and outlet temperature
2. **Catalytic oxidiser** — converts CO, H₂, and hydrocarbons to CO₂ and H₂O over a Pd/Al₂O₃ catalyst
3. **Molecular sieve dryer** — adsorbs H₂O and CO₂ (regenerable)
4. **Activated charcoal trap (ambient)** — removes heavy hydrocarbons
5. **Cryogenic charcoal trap** - candidate capture stage for specified impurities; capture fractions and breakthrough capacity are unverified
6. **Return to circuit** — purified helium at circuit pressure

Regeneration, off-gas handling, shielding, hold-up and release controls require a design basis. Ar-41 activity decreases by decay, but storage time and release criteria have not been specified.

**Tritium management** requires a source-term and permeation analysis. Candidate controls include:

1. **Reduce generation at source.** Lithium isotope composition and tritium production from graphite, fuel and other materials require a neutron-transport and activation model. The proposed low-lithium graphite limit is not tied to a quantified source-term reduction.

2. **Operating pressure.** The effect of a 4 MPa pressure on tritium inventory and permeation cannot be inferred from total pressure alone. Partial pressures, materials, temperature and diffusion coefficients are needed.

3. **Possible capture stage.** Tritium capture on a selected medium and operating temperature requires experimental evidence and a capture-efficiency model.

4. **Periodic monitored purge.** A small fraction of the helium inventory is periodically purged to a tritium hold-up and decay tank. Given the 12.3-year half-life, purged inventory is managed by dilution and decay rather than treatment.

5. **Continuous monitoring.** Tritium-specific sensors (ionisation chambers or liquid scintillation sampling) at the purification outlet and in the building atmosphere provide ongoing measurement and early warning of elevated levels.

The relative contribution of fuel, graphite, coolant and materials to the tritium source term is unknown. Source reduction and circuit controls require a quantified inventory model.

### Helium Specification

The following are provisional impurity targets, not a validated helium specification:

| Impurity | Maximum allowable | Rationale |
|---|---|---|
| H₂O | < 0.1 ppm (vol) | Graphite oxidation prevention |
| O₂ | < 0.1 ppm | Graphite oxidation prevention |
| CO₂ | < 0.5 ppm | Boudouard reaction prevention |
| N₂ | < 1 ppm | N-16 and C-14 activation precursor |
| Ar | < 0.1 ppm | Ar-41 activation limitation |
| Hydrocarbons (total) | < 0.1 ppm | Pyrolysis deposit prevention |

Supply availability and achievable impurity levels require dated supplier quotations and a defined procurement specification.

### Helium Purity and the Turbomachine

Because the turbomachine is inside the primary helium circuit (direct Brayton), every component wetted by helium must be compatible with the purity requirements:

- **Bearing system** - selection depends on turbomachine layout, loads, contamination controls and safety analysis; no bearing type is established as mandatory.
- **Shaft seals** — labyrinth seals with a purified helium buffer gas seal prevent leakage both inward (air) and outward (radioactive helium) without introducing a seal fluid.
- **Ceramic blisk surface** - whether the blisk needs surface treatment or a coating remains open. See [section 08 on coating requirements](08-power-conversion.md#coating-requirements).
- **No lubricants, adhesives, or polymers** in the primary circuit — all materials are metals, ceramics, or carbon-based materials specifically qualified for helium service.

### Fission Gas Monitoring: Early Warning System

Fuel defects may release fission gases into the helium circuit. The failure fraction and background activity for this fuel have yet to be established.

Continuous **on-line gas sampling and gamma spectrometry** at the purification slip-stream outlet monitors for:
- Rising Kr-85 or Xe-133 activity → indicates increasing TRISO failure fraction
- Sudden step-change → potential fuel block damage or handling accident
- Isotopic ratios → can indicate whether release is from fresh or aged failures

Monitoring capability, detection limits, sample representativeness, response time and links to operating decisions require an instrumentation design and analysis.

### Helium Inventory Management

At the same temperature and volume, ideal-gas helium inventory at 4 MPa would be about 57% of that at 7 MPa. This comparison does not establish actual circuit inventory, storage requirements, cost or tritium inventory.

During refuelling, the circuit is depressurised — helium must be recovered rather than vented (both economic and radiological reasons).

The **helium inventory system** consists of:
- High-pressure storage cylinders (~30 MPa) for compressed helium storage during shutdown
- A recovery compressor to transfer helium from primary circuit to storage
- Re-pressurisation path back to primary circuit at restart
- Make-up supply for topping-up losses and providing fresh helium after purging

The storage system is proposed for the confinement building above grade. Conditions for personnel access require a site-specific radiological assessment.

## Graphite

### Role

Nuclear-grade graphite performs four functions simultaneously in this design:

1. **Neutron moderator** — thermalises fast fission neutrons to the thermal energies where U-235 fissions efficiently
2. **Structural material** — fuel blocks, reflector blocks, and core support are all graphite
3. **Heat storage.** The graphite heat capacity affects the rate of temperature change during transients.
4. **Impurity control.** Lithium in graphite is one potential source of tritium.

### Specification: Low-Lithium Nuclear Grade

**Lithium content: < 0.1 ppm (by mass)**

This target is intended to limit one contribution to tritium production. Its share of the total source term is unknown.

```
  Li-6  +  n  →  He-4  +  T        (thermal cross-section: 940 barns)
```

At fixed isotope composition and flux, reducing an assumed 0.5 ppm lithium content to 0.1 ppm would reduce that contribution by a factor of five. This comparison applies only to lithium in the graphite.

IG-110 is a candidate material. A grade name alone does not establish lithium content or irradiation performance. The proposal requires batch-specific measurements and evidence under the intended service conditions.

### Other Impurity Concerns

Beyond lithium, nuclear graphite purity matters for neutron economy and activation:

- **Boron** (strong neutron absorber): < 0.5 ppm — high boron content would significantly parasitically absorb neutrons and reduce k-effective
- **Nitrogen**: low N content reduces ¹⁴C production
- **Sulphur, chlorine**: avoid — activate to produce problematic radioisotopes or attack graphite at high temperature

Nuclear-grade graphite specifications address all of these. The lithium limit is the additional constraint beyond standard nuclear graphite requirements.

### Irradiation Behaviour

Graphite undergoes dimensional changes under fast neutron irradiation — initially shrinking, then expanding at higher fluence. The change depends on temperature and fast neutron dose. This must be accounted for in:

- Fuel block and reflector block clearances (gaps must accommodate dimensional change without jamming)
- Stress analysis of restrained components
- Reflector replacement schedule (outer reflector blocks see lower flux and change slowly; inner reflector blocks see higher flux)

The exposure history, temperature and grade-specific measurements needed to assess this candidate have yet to be established.

### Wigner Energy

Fast neutron irradiation displaces carbon atoms from their lattice positions, storing energy (Wigner energy). Below ~300 °C, this energy accumulates. Above ~300 °C, it anneals continuously. Since our graphite operates well above 300 °C throughout the core, **Wigner energy is not a concern during normal operation** — it continuously anneals. It is a relevant consideration only for the outer reflector blocks that run at lower temperatures, and for storage and disposal of removed graphite blocks.

## Other Materials (Stub)

The following material topics remain to be developed:

- **Graphite:** irradiation behaviour detail, reflector replacement schedule (grade selection above)
- **TRISO coatings:** SiC layer integrity at high burnup and temperature
- **Reactor pressure vessel:** material selection and temperature limits for an air-cooled vessel (vessel outer surface is cooler than in water-cooled designs — this is an advantage)
- **Control rods and reserve shutdown:** B₄C absorber, graphite sleeve, SiC composite spine
- **Recuperator (PCHE):** material selection for high-pressure He-He service at ~195–600 °C

---

*Previous: [05 · Thermal-Hydraulics](05-thermal-hydraulics.md) | Next: [07 · Safety](07-safety.md)*
