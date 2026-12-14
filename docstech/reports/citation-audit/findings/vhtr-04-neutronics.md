# VHTR 04 · Neutronics

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/04-neutronics.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- C/U ratios, coefficient, peaking and k-effective values are targets or estimates. The summary and section agree on the commonly repeated figures. Specific assignments of spectrum and the sign of a comparative Doppler benefit wait on a reconciled matched neutronics case.
- JAEA's HTTR heritage spans enrichment and design options outside the proposed 4.8% case. It establishes prismatic feasibility, but does not establish criticality for the proposed graphite/uranium inventory and geometry.
- The DOE xenon chapter supports the generic isotope/poison mechanism and approximate half-lives. Its example peaks around 10-11 hours, so the quoted 6-8 hours is unsupported as a generic result and needs a design-specific transient. Equilibrium and restart time depend on flux and history.
- INSAG-7 supports the historical RBMK comparison. The inference that helium voiding has exactly zero contribution, or that thermal feedback alone guarantees permanent shutdown, extends beyond the reference and this document's own pending calculations.
- Section 04 flags core-specific calculation as pending. The inventory in §12, burnup in §10, and 100-150 MW(th) in §03 need to be reconciled against the section's specific-power band before claiming an annual fuel strategy.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 44, 136 | HTTR enrichment and precedent | verified | The operator's published description confirms critical low-enriched coated fuel and its design report identifies enrichment zoning. The heritage range and spectrum are approximations, and the comparison does not demonstrate this design's criticality. [JAEA outline](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html), [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf) |
| 81-111 | RBMK and 1986 Chernobyl comparison | verified | INSAG-7 reports graphite moderation, water coolant and accident-specific positive void reactivity. The report does not predict this core's feedback. [IAEA INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf) |
| 115-119 | Xe-135, I-135 and Sm-149 values | unverifiable | The handbook supports approximate half-lives, absorptive role and equilibrium order of magnitude. Its post-shutdown example gives 10-11 hours to peak, leaving 6-8 hours unsubstantiated as a selected design value. [DOE Reactor Theory handbook, Xenon chapter](https://www.energy.gov/documents/doe-hdbk-1019-93vol2) |
| 128, 224-225 | OpenMC and Serpent 2 | verified | These refer to Monte Carlo codes. No repository input model, code version, transport settings or output is supplied by this section. [OpenMC evaluated library documentation](https://openmc.org/data/) |
| 231 | ENDF/B-VIII.0 / JEFF-3.3 | verified | Both releases have authoritative library records. A library name does not define processed temperatures, graphite thermal-scattering inputs or benchmark conditions. [NNDC ENDF](https://www.nndc.bnl.gov/endf/), [OECD NEA JEFF-3.3](https://www.oecd-nea.org/dbdata/jeff/jeff33/) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 5 | This is a thermal/epithermal neutron spectrum reactor. Fast fission neutrons (~2 MeV) from U-235 and Pu-239 fission are thermalised by elastic scattering in the graphite moderator. Thermalised neutrons (~0.025 eV) are far more likely to cause fission in U-235 than to be captured by U-238, sustaining the chain reaction. | Local numerical context or label. Canonical or external derivation not established. |
| 15 | ├── Fission in U-235, Pu-239 → sustains reaction (desired) | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 16 | ├── Capture in U-238 → produces Pu-239 (useful) | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 18 | ├── Capture in graphite (C-12) → very low; why graphite is chosen | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 30 | Optimum: ~200-400 C atoms per U atom for graphite-moderated thermal systems | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 34 | HALEU designs (19.9% enrichment) typically achieve C/U ≈ 250-300 and sit near the thermal optimum. Our LEU design at 4.8% enrichment contains ~4× more total uranium per unit fissile material - which at the same TRISO packing fraction gives a much lower C/U ratio. | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 40 | Within fuel compact alone  /  ~15-20  /  Matrix graphite vs. TRISO uranium | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 41 | Fuel block (compacts + graphite land + coolant channels)  /  ~100-150  /  Block geometry estimate | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 42 | Fuel block + inter-block graphite + reflector contribution  /  ~180-250  /  Core-average, reflector-augmented | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 44 | The core-average C/U of ~180-250 puts this design in the thermal-to-epithermal boundary - harder spectrum than a deeply thermal HALEU HTGR, but well within the operating envelope of demonstrated LEU HTGR designs. The HTTR operates successfully in this regime at LEU enrichments of 2-10%. | S107,131,140 and §02; ingredient ratios and heritage ranges require work |
| 54 | As fuel temperature rises, the U-238 neutron absorption resonances broaden (Doppler broadening). More neutrons are captured parasitically in U-238, reducing the fission rate and decreasing reactivity. This effect acts immediately as fuel temperature changes - no time delay, no moving parts. | S43,142-143 and 05:183-229; comparative and moderator feedback are estimates |
| 58 | Typical range for HTGR designs: −2 to −5 × 10⁻⁵ Δk/k per °C. | S43,142-143 and 05:183-229; comparative and moderator feedback are estimates |
| 70 | Helium at 4 MPa contributes negligibly to neutron moderation (low atomic mass, but very low density and essentially zero neutron absorption cross-section). Loss of helium coolant - whether by depressurisation or loss of flow - produces essentially no reactivity change from the void effect alone. | S43,142-143 and 05:183-229; comparative and moderator feedback are estimates |
| 75 | This design: helium void coefficient ≈ 0 - neither a safety benefit nor a hazard; the safety case does not depend on it | S43,142-143 and 05:183-229; comparative and moderator feedback are estimates |
| 81 | This design shares graphite moderation with a class of historic reactors - most notoriously the Soviet RBMK, the reactor type involved in the 1986 Chernobyl accident. The comparison is instructive because the RBMK also had graphite as its moderator, yet had a strongly positive void coefficient. Understanding why reveals why this design architecture is fundamentally different. | INSAG-7 comparator; unsupported claim of zero coupling |
| 96 | Helium plays no absorbing or moderating role in this reactor. At 4 MPa and operating temperature, helium density is ~2.3 kg/m³; its thermal neutron absorption cross-section is ~0.007 barns. For comparison, water at PWR conditions has a cross-section of ~0.66 barns at roughly 300× higher density - roughly 28,000× more neutron absorption per unit volume. | INSAG-7 comparator; unsupported claim of zero coupling |
| 103 | Coolant flow stops → fuel temperature rises → Doppler broadening of U-238 resonances | INSAG-7 comparator; unsupported claim of zero coupling |
| 115 | Xe-135 (t½ = 9.2 hr) is produced both directly as a fission product (~0.3% yield) and from decay of I-135 (from Te-135 fission product chain, t½ = 6.6 hr). Xe-135 has an enormous thermal neutron absorption cross-section (~2.6 × 10⁶ barns). At full power, xenon builds to equilibrium in ~40-50 hours and represents a significant negative reactivity worth (~3-5% Δk/k for thermal reactors). | S145 and DOE handbook; design-specific poison transient untraced |
| 117 | Xenon peak (post-shutdown): After shutdown, I-135 continues decaying to Xe-135 while Xe burnup stops. Xenon concentration peaks ~6-8 hours after shutdown, then decays away over ~2 days. This "xenon precluded" period means the reactor cannot restart for several hours after shutdown without sufficient excess reactivity. This is managed by the control rod design - sufficient worth must be available to overcome the xenon peak. | S145 and DOE handbook; design-specific poison transient untraced |
| 119 | Sm-149 builds to equilibrium more slowly (~100 hours) and represents a smaller reactivity worth (~0.6% Δk/k). Relevant for startup physics after extended shutdown. | S145 and DOE handbook; design-specific poison transient untraced |
| 123 | Target: k-effective ≥ 1.05 at beginning-of-life (BOL), fresh core, providing sufficient reactivity to: | S76,87,107,131,141 and §§02/03; unverified criticality |
| 124 | Overcome xenon equilibrium poisoning (~4% Δk/k) | S76,87,107,131,141 and §§02/03; unverified criticality |
| 125 | Accommodate burnup reactivity swing over the cycle (~3-6% Δk/k; see batch analysis below) | S76,87,107,131,141 and §§02/03; unverified criticality |
| 128 | A full Monte Carlo calculation (OpenMC or Serpent 2) is required to confirm k-effective for our specific geometry. The calculation inputs are now fully defined: | S76,87,107,131,141 and §§02/03; unverified criticality |
| 129 | TRISO particle geometry: 500 μm kernel, standard coating stack (§02) | S76,87,107,131,141 and §§02/03; unverified criticality |
| 130 | Packing fraction: 35% (starting point; may be adjusted based on C/U result) | S76,87,107,131,141 and §§02/03; unverified criticality |
| 132 | Helium coolant at 4 MPa, 520-950 °C temperature range | S76,87,107,131,141 and §§02/03; unverified criticality |
| 133 | Graphite: IG-110 properties (density, scattering cross-sections) | S76,87,107,131,141 and §§02/03; unverified criticality |
| 136 | Expected result based on heritage: LEU HTGR designs in this enrichment range have been demonstrated critical at reasonable packing fractions. The HTTR at 2-10% LEU is the closest reference. No fundamental barrier to criticality is anticipated; the calculation confirms the specific geometry. | S76,87,107,131,141 and §§02/03; unverified criticality |
| 142 | As fuel burns, U-235 is depleted and k-effective decreases. Partially compensated by Pu-239 buildup from U-238 capture - Pu-239 is also fissile and contributes to the chain reaction. | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 144 | In a multi-batch core (the analysis below concludes 6-10 batches are required): | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 150 | Estimated BOC/EOC reactivity swing: 3-6% Δk/k - manageable with control rods and/or burnable poison if needed. | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 156 | ### Confirming the 12-Month Cycle | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 158 | The 12-month cycle is a design requirement driven by the annual service visit model. Whether it is achievable with our fuel loading depends on: | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 162 | The discharge burnup target (80-100 GWd/tHM) | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 166 | If specific power in the fuel region is ~15-25 MW(th)/tHM (typical for LEU HTGR, lower than HALEU designs due to lower enrichment diluted over more uranium mass), then: | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 168 | Burnup added per year = specific power × 365 days | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 169 | At 20 MW(th)/tHM: 20 × 365 = 7,300 MWd/tHM ≈ 7.3 GWd/tHM per year | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 170 | With 3-batch management (batch stays in core 3 years): discharge burnup ≈ 21.9 GWd/tHM | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 172 | This is below the 80-100 GWd/tHM target. To reach higher burnup, we need either higher specific power (fewer tonnes HM in the core) or more batches. | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 174 | The implication: achieving 80-100 GWd/tHM with a 12-month cycle likely requires 6-10 batch management rather than 3-batch. At 12 months per cycle and 10 batches, a fuel assembly spends 10 years in the core - reaching 73 GWd/tHM at 20 MW(th)/tHM specific power, or 80+ GWd/tHM at slightly higher specific power. | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 181 | The 12-month visit model is not threatened - each annual visit still refuels one batch. The number of active batches in the core is an internal design variable; it doesn't change the operational cadence. | S108-111,144-145 and §10; fuel residence estimates need common inventory |
| 199 | Radial peak-to-average: target < 1.3 (achievable with mild enrichment zoning) | S146-148 and local profile assumptions |
| 200 | Axial peak-to-average: ~1.2-1.4 (cosine profile, perturbed by control rods) | S146-148 and local profile assumptions |
| 201 | Combined peak-to-average: target < 1.6 overall | S146-148 and local profile assumptions |
| 203 | These peaking factors multiply directly into peak fuel temperature. Keeping them low is key to maintaining temperature margin below the 1600 °C TRISO limit. | S146-148 and local profile assumptions |
| 210 | Xenon override at peak xenon: ~5% Δk/k | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 211 | Cold shutdown from hot full power: ~8-10% Δk/k (including temperature defect) | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 212 | Shutdown margin with maximum stuck rod: ≥ 1% Δk/k subcritical | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 214 | Control rods use B₄C absorber sections on SiC composite spine assemblies (consistent with the design's materials strategy). B₄C is highly effective: thermal neutron capture cross-section ~760 barns for natural boron, ~3840 barns for B-10. | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 224 | Lattice k-infinity  /  Serpent 2 / OpenMC  /  TRISO cell geometry, enrichment, packing fraction  /  Optimal C/U ratio, confirm criticality | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 231 | All calculations use established nuclear data libraries (ENDF/B-VIII.0 or JEFF-3.3) and are standard practice for HTGR design. No novel calculation methods are required. | §03:124-134 and local proposed control and code model inputs; further numbers untraced |
| 236 | Burnup calculation - confirm discharge burnup and required number of batches for 12-month cycle | S142-148 and local calculations pending |

## Figure trace

This section has no linked SVG. Inline sketches or show-your-work blocks begin at lines 9, 87, 102. Their quantitative labels are included in the line ledger.
