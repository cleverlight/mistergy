# 08 · Power Conversion

## Architecture: Direct Brayton Cycle

The same helium that cools the reactor core flows directly through the turbomachine. There is no intermediate heat exchanger and no secondary working fluid. This is the defining simplicity decision of the design.

![Direct helium Brayton cycle schematic](../diagrams/brayton-cycle.svg)

The recuperator is intended to transfer heat from turbine exhaust to helium returning to the core. Its effectiveness, pressure losses, material limits and contribution to net efficiency are preliminary design assumptions.

## Key Cycle Parameters (Preliminary)

| Parameter | FOAK | Target | Notes |
|---|---|---|---|
| Turbine inlet temperature | 850 °C | 950 °C | Matches core outlet; see phased strategy below |
| Compressor inlet temperature | 35 °C | 35 °C | After air-cooled precooler |
| Primary pressure (high side) | 4 MPa | 4 MPa | |
| Pressure ratio | ~2.5 | ~2.5 | Preliminary assumption |
| Recuperator effectiveness | ~95% | ~95% | Target |
| Net cycle efficiency assumption | ~43% | ~47% | Subject to a full cycle calculation |
| Working fluid | He | He | γ = 1.667, Cp = 5.19 kJ/kg·K |

Helium's heat-capacity ratio affects Brayton-cycle calculations. The selected pressure ratio and net efficiency require a complete cycle model with component maps, pressure losses, heat-exchanger limits and auxiliary loads.

*The schematic shows the 950 °C concept. Section 05 compares the assumed temperatures for both variants.*

## Phased Turbine Strategy

The proposed phased strategy changes the turbine inlet-temperature target. Other components may also change after detailed thermal, structural, safety and licensing analyses. The core has not been shown capable of sustained 950 °C outlet operation.

### FOAK: Metallic Turbine at 850 °C

The first-unit concept assumes a nickel-alloy turbine at 850 °C inlet. Alloy selection, helium compatibility, blade metal temperature, creep life, rotor design, sealing, component maps and qualification have not been established for this service.

| Parameter | 850 °C FOAK | 950 °C Target |
|---|---|---|
| Turbine material | Ni superalloy (IN-738 / CM-247) | SiC/SiC CMC blisk |
| Turbine inlet temperature | 850 °C | 950 °C |
| Net cycle efficiency | ~43% | ~47% |
| Electrical output (100 MW(th)) | ~43 MWe | ~47 MWe |
| Electrical output (150 MW(th)) | ~65 MWe | ~70 MWe |
| Recuperator material | 316H stainless steel | Alloy 617 or equivalent |
| Peak fuel temperature | ~1,140 °C | ~1,240 °C |
| Nominal difference from the 1,600 °C fuel test temperature | ~460 °C | ~360 °C |

The preliminary cycle assumptions give about 8% less electrical output at 850 °C than at 950 °C for the same thermal power. This comparison is not a validated performance result:

- **Potentially reduced material development scope** - the complete turbine remains a new design for this helium service
- Recuperator materials and costs require design analysis and supplier quotations
- The nominal difference to a 1,600 °C test condition is ~460 °C versus ~360 °C, not a validated accident margin
- Schedule impact has not been estimated

The proposed first-unit configuration is intended to avoid making a CMC rotor a prerequisite. It does not establish lower development risk, buildability or a schedule advantage.

### Target: Ceramic Blisk at 950 °C

The 950 °C CMC rotor is a long-term concept. Any temperature upgrade could affect the reactor, fuel, materials, safety analysis and licence; no turbomachine-only upgrade has been established.

The two-stage proposal is not a deployment schedule. The CMC rotor's development, qualification and effect on the integrated plant are unknown.

## Turbomachine Design

### Single-Shaft Layout

The turbine, compressor and generator would share a vertical shaft. The proposed layout needs a rotordynamic assessment.

```
   ┌─────────────┐
   │   TURBINE   │  ← hot end, top
   ├─────────────┤
   │  GENERATOR  │
   ├─────────────┤
   │  COMPRESSOR │  ← cold end, bottom
   └─────────────┘
```

Magnetic bearings are preferred over oil-lubricated bearings to avoid helium contamination.

### Plant Arrangement

The turbine sits above grade, with the generator and compressor on the same shaft below it, in a turbomachine vessel of ~2.5 m outer diameter. The recuperator and precooler stand beside that vessel, below grade, not inside it. The [coaxial cross-vessel](05-thermal-hydraulics.md#coaxial-cross-vessel) carries the core outlet and return helium. With a 4 MPa high side and a pressure ratio of 2.5, the nominal low side is 4 ÷ 2.5 = 1.6 MPa before circuit losses; the pressure at each cycle point awaits calculation.

### Shaft Speed

Helium's low molecular weight (4 g/mol) means low enthalpy drop per turbine stage. To achieve the required pressure ratio without an impractical number of stages, the shaft runs at high speed — likely 3,000–6,000 RPM for this power class. A frequency converter decouples shaft speed from grid frequency (50/60 Hz), avoiding a gearbox.

### Number of Stages

Preliminary estimate: 4–6 turbine stages and 4–6 compressor stages. Exact count depends on final pressure ratio and allowable tip speed, which are set by blade material limits.

## Turbine Blade Materials

### Nickel-Alloy Temperature Assessment

At 850 °C turbine inlet, blade metal temperatures and creep life depend on the turbomachine design and heat transfer. Evidence for these alloys in other service does not qualify a rotor for this helium cycle; component-specific material limits and life analysis are needed.

At 950 °C, blade metal temperature, cooling options, creep life and material suitability require a design-specific analysis. This document has not established a universal temperature limit for nickel alloys or a qualified CMC alternative.

### Candidate Material: SiC/SiC Ceramic Matrix Composite (CMC)

SiC fibres in a SiC matrix, typically manufactured by chemical vapour infiltration (CVI) of the SiC matrix around woven SiC fibre preforms.

**Service-environment comparison:**

Aircraft CMC applications experience combustion products and environmental conditions that differ from a helium cycle. Those differences do not establish the degradation mechanisms, coating needs or service life of a reactor component.

The primary fluid is intended to be helium, but impurities and ingress conditions have not been specified. Oxidation, corrosion, irradiation, creep, fatigue, joining and coating requirements need evaluation for the actual fluid chemistry and component. Jet-engine experience does not establish a coating-free service life in this reactor.

**Relevant properties of SiC/SiC:**

| Property | SiC/SiC CMC | Ni superalloy (CMSX-4) |
|---|---|---|
| Design allowable at proposed service condition | Not established | Not established |
| Density | Material-specific; not a rotor stress analysis | Alloy and product-form dependent |
| Creep and fatigue at proposed condition | Require component-specific data | Require component-specific data |
| Helium compatibility | Requires impurity and exposure specification | Requires impurity and exposure specification |
| Fracture and damage tolerance | Requires a component qualification basis | Requires a component qualification basis |

Density alone does not establish rotor mass, centrifugal stress, stage count or allowable tip speed; these depend on geometry and component design.

**The TRISO connection:**

SiC is used as a coating in some TRISO fuel designs. That use does not qualify a SiC/SiC rotating turbine component, which has different architecture, loads, manufacturing and failure criteria.

### Rotor Architecture: Full Ceramic Blisk

The blade root attachment problem is eliminated entirely by co-manufacturing blades and disk as a single integrated ceramic component — a **blisk** (bladed disk). There are no attachment interfaces, no stress concentration at a root joint, no differential thermal expansion between blade and disk material.

An integral ceramic rotor is one concept. Manufacturability, inspection, defect tolerance, attachment, repair and rotor-dynamics performance are unverified.

```
  Traditional:  [blade] ──fir-tree root──► [disk]   ← two parts, joint is the failure mode
  Blisk:        [blade + disk]                       ← one part, no joint
```

**Potential mechanical effect of an all-ceramic blisk:**

The lower density of SiC-based composites could reduce centrifugal loading in a geometrically comparable rotor. The magnitude and design benefit require stress and rotor-dynamics analyses:
- Lower loading at the same tip speed could affect fatigue life
- Higher tip speed could affect stage count and pressure ratio

A smaller stage count simplifies the turbomachine and reduces its axial length — consistent with fitting inside the 20 m envelope.

**Shaft interface:**

If a ceramic rotor is selected, the shaft interface, thermal expansion mismatch, joining method and transient stresses require design and qualification. Candidate coupling concepts are not assessed here.

**Containment:**

A ceramic blade liberation event produces different fragment characteristics than a metal blade liberation. The containment ring surrounding the turbine stage must be designed for ceramic fragment ballistics — typically higher velocity, smaller fragments than metal. This drives the containment casing design but is not a fundamental barrier.

### Manufacturing Trajectory: Additive Ceramics

The blisk geometry — complex 3D airfoil surfaces, internal structure, precise dimensional tolerances — is ideally suited to additive manufacturing rather than traditional subtractive processes.

**Manufacturing routes to assess:**
- High-resolution ceramic stereolithography (SLA/DLP): systems such as Lithoz CeraFab produce dense, complex alumina and zirconia parts at sub-100 µm resolution. SiC variants are in active development.
- Binder jetting of SiC: near-net-shape parts, post-process sintering. Suitable for complex geometry; surface finish and density improving rapidly.
- Both routes produce **monolithic SiC** or **short-fibre reinforced SiC** — not continuous-fibre CMC.

**Near-term route:** Monolithic or short-fibre SiC blisk by ceramic binder jetting or SLA, sintered to near-full density. Lower fracture toughness than continuous-fibre CMC, but adequate for this application given the low centrifugal stress and benign (no oxidation, no corrosion) helium environment.

**Medium-term route:** Continuous-fibre SiC/SiC blisk by additive lay-up of SiC fibre tows with ceramic matrix infiltration. Several research programmes are pursuing fibre-reinforced ceramic additive manufacturing. This route recovers the full toughness of CMC in an additively manufactured form.

Continuous-fibre additive manufacture is not established as a production route for this blisk. Prototype feasibility, inspection and qualification remain open.

### Coating Requirements

Coating requirements depend on the selected material, fluid chemistry, temperature, manufacturing route and lifetime. No coating decision has been validated for this concept.

## Radioactivity of the Helium Circuit

With direct Brayton, the turbomachine is inside the primary helium circuit and will be mildly activated:

- **¹⁶N** (t½ = 7.1 s, high-energy γ): produced from trace oxygen/moisture impurities. Controlled by helium purity.
- **⁴¹Ar** (t½ = 1.83 hr, β/γ): from trace ⁴⁰Ar impurity in the helium supply. Managed by helium specification.

Biological shielding is required around the turbomachine during operation. Maintenance access requires a shutdown and short hold time for ¹⁶N decay (essentially immediate) and Ar-41 (hours). This is a manageable operational constraint, not a fundamental barrier.

## What This Architecture Eliminates

Compared to an indirect cycle with an IHX:

- ❌ Intermediate heat exchanger (most challenging high-T component)
- ❌ Secondary working fluid loop and all associated piping
- ❌ Secondary circulators / pumps
- ❌ Secondary loop chemistry and inventory management
- ❌ IHX tube failure as a loss-of-coolant pathway

## Precooler

**Proposed: air-cooled.** This avoids a power-cycle cooling-water circuit. It does not establish performance at all ambient conditions or eliminate water use for other plant functions.

The precooler rejects heat from the helium stream before it enters the compressor. Compressor inlet temperature is the primary variable — the colder the inlet, the lower the compression work and the higher the net cycle efficiency.

It holds primary helium in tubes cooled by outside air, so a tube leak goes straight outdoors, past the [confinement building](07-safety.md#bypasses-the-sealed-ducts-do-not-close). This is an open design problem.

**Baseline model assumption:** 15 °C ambient air. A site envelope, hot-weather rating and plant output curve have not been calculated.

**Hot-climate variant:** Higher ambient temperature can constrain air-cooled heat rejection and affect compressor inlet conditions. A larger precooler is one option to study; its footprint, output, auxiliary load and effect on the integrated plant are unknown.

The hot-climate module is an uncosted option. Its effect on footprint, output, parasitic power and plant integration remains to be assessed.

## Open Questions

- [ ] Final pressure ratio and number of stages (requires thermodynamic optimisation)
- [x] **Rotor: full ceramic blisk** — SiC/SiC CMC, additive manufacturing target; eliminates root attachment problem
- [x] **Precooler: air-cooled** — baseline for ISO conditions; hot-climate bolt-on defined
- [ ] Magnetic bearing design and redundancy for safety case
- [ ] Partial-load control strategy: bypass valve, variable speed, or inventory control?
- [ ] Precooler tube leak: it bypasses the confinement building. Isolation valves and an intermediate loop are options; neither is chosen

---

*Previous: [07 · Safety](07-safety.md) | Next: [09 · Hydrogen Production](09-hydrogen.md)*
