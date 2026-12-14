# VHTR 08 · Power Conversion

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/08-power-conversion.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The target cycle schematic reflects §05's target state table and §00's phase-level targets. The constant-Cp thermodynamic check and absent cycle loss budget are recorded in the section 05 findings.
- Line 29 describes the turbine as the only changed component, while the table on line 42 also changes the recuperator alloy. The FOAK/target distinction matters when reading all temperatures, power and lifecycle cost.
- GT-MHR supports historical single-shaft design heritage. No turbine map, creep-life calculation, shaft critical-speed calculation or qualified blisk evidence establishes the detailed component targets.
- Helium environment can avoid the water-vapour recession mechanism discussed for combustion engines. Absolute corrosion/degradation language overlooks impurities that are themselves monitored in §06, and GE's static shroud or test rotating component experience does not qualify an integrated helium blisk.
- The enthalpy comment on molecular weight is incomplete. At the same nondimensional temperature rise and pressure ratio, helium has high specific heat and high enthalpy change per unit mass. Stage loading must be discussed against speed, blade geometry and aerodynamic coefficients.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 65 | GT-MHR single vertical shaft | verified | The design contractor describes the combined helium power-conversion train. The reference is a design study. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 89-119 | IN-738 / CM-247 / CMSX-4 and SiC/SiC table | unverifiable | Material names and the family-level durability issues are identifiable, but allowable service temperature and properties depend on form, atmosphere, grade, stress, time and basis. No datasheet or component test is pinned. [UC Santa Barbara CMC article record](https://labs.materials.ucsb.edu/zok/frank/publications/1153) |
| 153 | Lithoz CeraFab sub-100 µm / materials | verified | The S65 supplier sheet gives 40 µm lateral pixel pitch. That is a printer specification, distinct from minimum finished feature, part accuracy and SiC performance. [Lithoz S65 specification](https://lithoz.com/wp-content/uploads/2024/10/Lithoz_CeraFab_S65_WEB-1.pdf) |
| 192 | ISO ambient 15 °C | verified | ISO 3977-2 supplies gas-turbine standard reference conditions. The manuscript does not show whether the rating standard's inlet conventions apply to the 15 °C outdoor air / 35 °C helium design pair. [ISO catalogue entry](https://www.iso.org/cms/%20render/live/es/sites/isoorg/contents/data/standard/08/00/80055.html) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 15 | Turbine inlet temperature  /  850 °C  /  950 °C  /  Matches core outlet; see phased strategy below | S19-21,28-34,43-44,56-58 and §05 state points |
| 16 | Compressor inlet temperature  /  35 °C  /  35 °C  /  After air-cooled precooler | S19-21,28-34,43-44,56-58 and §05 state points |
| 17 | Primary pressure (high side)  /  4 MPa  /  4 MPa | S19-21,28-34,43-44,56-58 and §05 state points |
| 18 | Pressure ratio  /  ~2.5  /  ~2.5  /  Optimal for He at this temperature ratio | S19-21,28-34,43-44,56-58 and §05 state points |
| 19 | Recuperator effectiveness  /  ~95%  /  ~95%  /  Target | S19-21,28-34,43-44,56-58 and §05 state points |
| 20 | Net cycle efficiency  /  ~43%  /  ~47%  /  vs. ~33% for LWR steam Rankine | S19-21,28-34,43-44,56-58 and §05 state points |
| 21 | Working fluid  /  He  /  He  /  γ = 1.667, Cp = 5.19 kJ/kg·K | S19-21,28-34,43-44,56-58 and §05 state points |
| 23 | Helium's high γ (1.667 vs 1.4 for air) makes it thermodynamically favorable for Brayton cycles. A pressure ratio of only ~2.5 achieves efficiencies that would require much higher ratios in air or CO₂. | S19-21,28-34,43-44,56-58 and §05 state points |
| 25 | The cycle schematic above shows the target (950 °C) configuration. The 850 °C FOAK variant uses identical components with a lower core outlet temperature; see temperature chain comparison in §05. | S19-21,28-34,43-44,56-58 and §05 state points |
| 29 | The turbine is the only component that changes between FOAK and target configurations. The nuclear island - core, fuel, graphite, vessel, RCCS, confinement building - is identical at both temperatures. The core is capable of 950 °C outlet from day one; the FOAK variant simply does not exploit the full temperature capability. | Local numerical context or label. Canonical or external derivation not established. |
| 31 | ### FOAK: Metallic Turbine at 850 °C | S17-21,31-37,176-180 and §12 component projection |
| 33 | The first units use a conventional nickel superalloy turbine (IN-738 or CM-247) operating at 850 °C inlet. At this temperature, Ni superalloys are well within their proven operating envelope - no film cooling, no thermal barrier coatings, no novel materials. The turbomachine is a known quantity with an established supply chain. | S17-21,31-37,176-180 and §12 component projection |
| 35 | Parameter  /  850 °C FOAK  /  950 °C Target | S17-21,31-37,176-180 and §12 component projection |
| 37 | Turbine material  /  Ni superalloy (IN-738 / CM-247)  /  SiC/SiC CMC blisk | S17-21,31-37,176-180 and §12 component projection |
| 38 | Turbine inlet temperature  /  850 °C  /  950 °C | S17-21,31-37,176-180 and §12 component projection |
| 39 | Net cycle efficiency  /  ~43%  /  ~47% | S17-21,31-37,176-180 and §12 component projection |
| 40 | Electrical output (100 MW(th))  /  ~43 MWe  /  ~47 MWe | S17-21,31-37,176-180 and §12 component projection |
| 41 | Electrical output (150 MW(th))  /  ~65 MWe  /  ~70 MWe | S17-21,31-37,176-180 and §12 component projection |
| 42 | Recuperator material  /  316H stainless steel  /  Alloy 617 or equivalent | S17-21,31-37,176-180 and §12 component projection |
| 43 | Peak fuel temperature  /  ~1,140 °C  /  ~1,240 °C | S17-21,31-37,176-180 and §12 component projection |
| 44 | Margin to TRISO limit  /  ~460 °C  /  ~360 °C | S17-21,31-37,176-180 and §12 component projection |
| 46 | The 850 °C variant delivers ~8% less electrical output at the same thermal power. In exchange: | S17-21,31-37,176-180 and §12 component projection |
| 49 | Lower recuperator cost - 316H stainless steel at ~540 °C hot-side temperature vs. Alloy 617 at ~600 °C | S17-21,31-37,176-180 and §12 component projection |
| 50 | Larger safety margin - ~460 °C to the TRISO 1,600 °C limit instead of ~360 °C | S17-21,31-37,176-180 and §12 component projection |
| 55 | ### Target: Ceramic Blisk at 950 °C | S17-21,31-37,176-180 and §12 component projection |
| 57 | Once the SiC/SiC CMC blisk is industrialised (see manufacturing trajectory below), subsequent units upgrade to 950 °C operation. The upgrade is a turbomachine swap - the reactor vessel is never opened. The nuclear island, fuel qualification, safety case, and operating licence are unaffected. | S17-21,31-37,176-180 and §12 component projection |
| 81 | Helium's low molecular weight (4 g/mol) means low enthalpy drop per turbine stage. To achieve the required pressure ratio without an impractical number of stages, the shaft runs at high speed - likely 3,000-6,000 RPM for this power class. A frequency converter decouples shaft speed from grid frequency (50/60 Hz), avoiding a gearbox. | S192 and GT-MHR heritage; shaft speed/stage counts are local targets |
| 85 | Preliminary estimate: 4-6 turbine stages and 4-6 compressor stages. Exact count depends on final pressure ratio and allowable tip speed, which are set by blade material limits. | S192 and GT-MHR heritage; shaft speed/stage counts are local targets |
| 89 | ### Why Nickel Superalloys Work at 850 °C but Not 950 °C | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 91 | At 850 °C turbine inlet, blade metal temperatures of ~820-840 °C are within the proven envelope of high-performance Ni superalloys (IN-738, CM-247). Creep life is adequate, no film cooling is required, and helium's inert chemistry eliminates hot corrosion. This is why the FOAK variant uses a metallic turbine. | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 93 | At 950 °C, blade metal temperatures approach 900-930 °C. Nickel superalloys are at their absolute limit here, and the standard mitigation - internal film cooling - is not available because the working fluid is helium. There is no separate cooling stream to bleed through blade passages. Creep life at sustained 930 °C with no cooling margin is the fundamental objection to Ni alloys at the target temperature. | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 107 | Property  /  SiC/SiC CMC  /  Ni superalloy (CMSX-4) | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 109 | Max service temperature  /  ~1350 °C  /  ~950 °C (uncooled) | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 110 | Density  /  ~2.7 g/cm³  /  ~8.9 g/cm³ | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 111 | Creep rate at 950 °C  /  Negligible  /  Significant - limiting factor | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 113 | Fracture toughness  /  ~15-25 MPa√m  /  ~80+ MPa√m | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 115 | The density advantage is significant: CMC blades are ~70% lighter than equivalent Ni blades, reducing centrifugal stress on the rotor disk and enabling higher tip speeds if needed. | S176-177, §06 impurity limits; materials table and creep envelope need grade/qualification basis |
| 128 | Traditional: [blade] ──fir-tree root──► [disk] ← two parts, joint is the failure mode | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 129 | Blisk: [blade + disk] ← one part, no joint | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 134 | The low density of SiC (~2.7 g/cm³ vs ~8.9 for Ni superalloy) means centrifugal stress on the rotor at a given tip speed is approximately 3× lower than an equivalent metal blisk. This creates design margin that can be used in two ways: | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 138 | A smaller stage count simplifies the turbomachine and reduces its axial length - consistent with fitting inside the 20 m envelope. | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 142 | The ceramic blisk attaches to a metallic shaft. This ceramic-to-metal interface is the one remaining mechanical joint that requires careful design: SiC has a coefficient of thermal expansion (CTE) of ~4 × 10⁻⁶ /°C, while typical shaft steels are ~11-13 × 10⁻⁶ /°C. The joint design must accommodate this differential without generating damaging stresses on heat-up and cool-down. Options include a metallic hub insert with controlled interference fit, or a compliant coupling layer. This is a well-understood problem in ceramic engineering - it does not require novel solutions. | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 150 | The blisk geometry - complex 3D airfoil surfaces, internal structure, precise dimensional tolerances - is ideally suited to additive manufacturing rather than traditional subtractive processes. | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 152 | Current capability (2025): | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 153 | High-resolution ceramic stereolithography (SLA/DLP): systems such as Lithoz CeraFab produce dense, complex alumina and zirconia parts at sub-100 µm resolution. SiC variants are in active development. | S177,188 and local scaling; supplier claims and detailed properties need evidence |
| 171 | ¹⁶N (t½ = 7.1 s, high-energy γ): produced from trace oxygen/moisture impurities. Controlled by helium purity. | S201,209 and §06; activation and eliminated-system claims qualitative |
| 172 | ⁴¹Ar (t½ = 1.83 hr, β/γ): from trace ⁴⁰Ar impurity in the helium supply. Managed by helium specification. | S201,209 and §06; activation and eliminated-system claims qualitative |
| 174 | Biological shielding is required around the turbomachine during operation. Maintenance access requires a shutdown and short hold time for ¹⁶N decay (essentially immediate) and Ar-41 (hours). This is a manageable operational constraint, not a fundamental barrier. | S201,209 and §06; activation and eliminated-system claims qualitative |
| 192 | Baseline design assumption: ISO standard conditions, ~15 °C ambient air temperature. The standard 20 m × 20 m × 20 m envelope is designed around this baseline. | S28,188 and §11 hot variant; ambient figure traces to ISO conditions only |

## Figure trace

### brayton-cycle

[brayton-cycle.svg](../../../../vhtr/diagrams/brayton-cycle.svg)

Matches the six target-phase temperature labels and nominal turbine/compressor/recuperator figures in S28-34 and S56-58, plus 4 MPa and PR 2.5 in S43-44. The underlying state calculation and net loss budget remain unresolved in §05. The numbered nodes are diagram indices.

<details>
<summary>Numeric label text</summary>

- Target configuration (950 °C) · FOAK operates at 850 °C with metallic turbine
- ΔT = 370 °C
- η = 0.90 · SiC/SiC CMC
- η = 0.88
- ε = 0.95 · PCHE
- Hot: 600 → 215 °C ↓
- Cold: 195 → 580 °C ↑
- 1
- 950 °C
- 2
- 600 °C
- 3
- 215 °C
- 4
- 35 °C
- 5
- 195 °C
- 6
- 580 °C
- ~47%
- 4 MPa
- Pressure ratio: 2.5
- Working fluid: He (γ = 1.667)
- 950
- 580
- 35
- 4
- 5
- 6
- 1
- 2
- 3

</details>
