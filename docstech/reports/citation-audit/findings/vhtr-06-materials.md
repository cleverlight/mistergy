# VHTR 06 · Materials

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/06-materials.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- NIST's evaluated tabulation gives effectively zero absorption for pure helium-4 and 0.00747 barns for natural helium at the stated neutron speed; line 7 attributes the natural-abundance value to helium-4.
- The square-root term at line 68 evaluates to ~0.756. That is the pressure-only ratio, and 24% is the reduction. Tritium partial pressure and chemical form are separate model inputs, so the projected reduction is conditional.
- The vendor pages identify graphite grades, and §00 carries a design acceptance specification. I found no public vendor values for the exact batch-specific lithium limits asserted in the grade table. The same applies to commercial helium impurity and graphite service-life figures without a lot certificate or defined irradiation programme.
- The materials list mixes design targets, nuclear data and projections. The summary does not carry the trace for the detailed impurity, monitoring, inventory or grade-property entries.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 7 | Helium-4 thermal neutron capture | wrong | In the NIST table, 0.00747 b applies to natural helium at 2,200 m/s. The He-4 isotope row gives zero. [NIST neutron scattering/capture table](https://www.ncnr.nist.gov/resources/n-lengths/list.html) |
| 11-29 | Activation products and half-lives | unverifiable | No evaluated library release, parent abundance or spectrum is pin-pointed in the text. The draft gives rounded radionuclide values without a reproducible source-term calculation. [NNDC library registry](https://www.nndc.bnl.gov/endf/) |
| 35-37 | Graphite chemistry onset approximations | unverifiable | ORNL found material-dependent oxidation kinetics. The manuscript does not state gas partial pressures, graphite grade in the measurements or a threshold convention. [ORNL graphite oxidation study](https://www.osti.gov/servlets/purl/1843702) |
| 91 | Commercial He/Ar impurity specification | unverifiable | The generic supplier claim cites no grade, provider, datasheet revision or certificate of analysis. |
| 152-156 | Toyo Tanso IG-110/IG-430 and SGL NBG-18 | unverifiable | Toyo Tanso documents product grades and physical properties; no cited lot chemistry substantiates the grade-specific lithium table. A design acceptance limit does not establish supplier conformance. [Toyo Tanso property table](https://www.toyotanso.com/Products/Special_graphite/data.html) |
| 156, 176 | HTTR/HTR-10 graphite use and irradiation heritage | verified | The operators document nuclear graphite use; the design document does not compare fluence, irradiation temperature, grade, purity and lot limits. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf), [Tsinghua design paper](https://www.gen-4.org/gif/upload/docs/application/pdf/2022-11/the-design-features-of-the-htr-10_2002_nuclear-engineering-and-design.pdf) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 7 | Helium-4 has a neutron capture cross-section of approximately 0.007 barns - orders of magnitude smaller than any structural metal or competing coolant. A helium atom passing through the reactor core does not become radioactive. This is a fundamental advantage, not an incidental one: | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 9 | Coolant  /  Primary activation product  /  Half-life  /  Consequence | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 11 | Helium-4  /  None (He-4 → He-5 unstable, immediate decay)  /  -  /  Coolant itself is non-radioactive | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 12 | Sodium  /  Na-24  /  15 hr  /  Strong gamma source; circuit highly radioactive | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 14 | Water  /  O-16 → N-16 (in coolant)  /  7.1 s  /  Short-lived but high-energy gamma | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 24 | Impurity  /  Reaction  /  Product  /  Half-life  /  Concern | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 26 | Oxygen (trace)  /  O-16(n,p)  /  N-16  /  7.1 s  /  High-energy gamma during operation; gone in seconds after shutdown | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 27 | Argon (trace)  /  Ar-40(n,γ)  /  Ar-41  /  1.83 hr  /  Circulates in helium; shielding needed around turbomachine | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 28 | Lithium in graphite  /  Li-6(n,α)  /  Tritium (H-3)  /  12.3 yr  /  Enters helium; long-lived contamination management concern | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 29 | TRISO failure (fission gas)  /  -  /  Kr-85, Xe-133  /  Days-years  /  Early warning signal; normal TRISO integrity keeps this near zero | External evaluated nuclear data and S43,174,213 for design context; He-4 attribution discrepancy |
| 35 | Moisture (H₂O)  /  C + H₂O → CO + H₂  /  Significant above ~700 °C | External graphite kinetics and S31; threshold source untraced |
| 36 | Carbon dioxide (CO₂)  /  C + CO₂ → 2CO (Boudouard)  /  Significant above ~700 °C | External graphite kinetics and S31; threshold source untraced |
| 37 | Oxygen (O₂)  /  Direct graphite oxidation  /  Significant above ~400 °C | External graphite kinetics and S31; threshold source untraced |
| 39 | At 950 °C core outlet, even trace moisture will attack graphite. The purification system is therefore a primary safety system, not a secondary utility. | External graphite kinetics and S31; threshold source untraced |
| 43 | A continuous slip-stream purification loop processes ~1-5% of the main helium flow at all times. It operates at reduced temperature and pressure, treating the helium before returning it to the primary circuit. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 46 | PRIMARY CIRCUIT (4 MPa, up to 950 °C) | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 48 | ├──── 1-5% slip-stream ────► PURIFICATION TRAIN ────► return | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 50 | └──── 95-99% main flow ─────────────────────────────────────► | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 55 | Cooler - brings slip-stream from circuit temperature to ~40 °C; most moisture condenses | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 59 | Cryogenic charcoal trap (~−180 °C) - adsorbs Ar, Kr, Xe, N₂; this is where Ar-41 and fission gases are captured | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 62 | The cryogenic trap is periodically regenerated (warmed, impurities vented to a hold-up tank for decay). Ar-41 decays to stable K-41 (potassium) within ~24 hours of being held. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 66 | Reduce generation at source - graphite specification. Tritium in this reactor is produced primarily by the reaction Li-6(n,α)T, where Li-6 is a trace impurity in the graphite moderator. Li-6 is 7.6% of natural lithium. By specifying graphite with lithium content below 0.1 ppm, tritium generation is reduced to a very small fraction of what standard graphite would produce. This is the primary control - addressed in the graphite section below. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 68 | Lower operating pressure. At 4 MPa (vs. a higher-pressure alternative), tritium partial pressure in the circuit is lower, reducing the driving force for permeation through metal walls by ~√(4/7) ≈ 24% compared to 7 MPa. Additionally, the smaller total helium inventory means less total tritium dissolved in the circuit. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 70 | Cold trap (cryogenic charcoal, ~−180 °C). Tritium as HT or T₂ adsorbs onto activated charcoal at liquid nitrogen temperatures. The purification system cryogenic stage captures a fraction of the tritium on each pass through the slip-stream. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 72 | Periodic monitored purge. A small fraction of the helium inventory is periodically purged to a tritium hold-up and decay tank. Given the 12.3-year half-life, purged inventory is managed by dilution and decay rather than treatment. | S43,174,202-213 and local purification proposal; detailed factors untraced |
| 84 | H₂O  /  < 0.1 ppm (vol)  /  Graphite oxidation prevention | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 85 | O₂  /  < 0.1 ppm  /  Graphite oxidation prevention | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 86 | CO₂  /  < 0.5 ppm  /  Boudouard reaction prevention | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 87 | N₂  /  < 1 ppm  /  N-16 and C-14 activation precursor | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 88 | Ar  /  < 0.1 ppm  /  Ar-41 activation limitation | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 89 | Hydrocarbons (total)  /  < 0.1 ppm  /  Pyrolysis deposit prevention | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 91 | Ultra-pure helium meeting these specifications is commercially available from major industrial gas suppliers. The argon specification in particular - standard commercial helium contains ~5 ppm Ar - requires specifying a purified grade, which is available. | Helium spec and vendor assertion; S174 addresses graphite impurity only |
| 104 | Even with intact TRISO coatings, a small statistical fraction of fuel particles (typically < 10⁻⁵ of all particles) may have coating defects or fail at high burnup. Fission gases (primarily Kr-85 and Xe-133) released from these particles appear in the helium circuit. | Local operations and inventory assumptions, S43 and S50 for pressure/density conditions |
| 107 | Rising Kr-85 or Xe-133 activity → indicates increasing TRISO failure fraction | Local operations and inventory assumptions, S43 and S50 for pressure/density conditions |
| 115 | At 4 MPa, the primary circuit helium inventory is approximately 57% of what it would be at 7 MPa for the same circuit volume - a direct consequence of the lower operating pressure. This reduces the cost of the initial helium charge, the volume of high-pressure storage required, and the total tritium inventory dissolved in the circuit at any time. | Local operations and inventory assumptions, S43 and S50 for pressure/density conditions |
| 120 | High-pressure storage cylinders (~30 MPa) for compressed helium storage during shutdown | Local operations and inventory assumptions, S43 and S50 for pressure/density conditions |
| 125 | This system is located above grade in the main building. The helium in storage is cool and has had time for Ar-41 to decay before personnel access is required. | Local numerical context or label. Canonical or external derivation not established. |
| 133 | Neutron moderator - thermalises fast fission neutrons to the thermal energies where U-235 fissions efficiently | Local numerical context or label. Canonical or external derivation not established. |
| 140 | Lithium content: < 0.1 ppm (by mass) | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 142 | This is the primary tritium control measure. Tritium generation in the core is dominated by the Li-6(n,α)T reaction: | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 145 | Li-6 + n → He-4 + T (thermal cross-section: 940 barns) | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 148 | Li-6 is 7.6% of natural lithium. Reducing graphite lithium content from a typical ~0.5 ppm to < 0.1 ppm reduces tritium generation by a factor of ~5. Commercially available nuclear graphite grades can meet this specification: | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 152 | IG-110  /  Toyo Tanso (Japan)  /  < 0.1 ppm  /  Used in HTTR and HTR-10; well-characterised | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 153 | IG-430  /  Toyo Tanso  /  < 0.1 ppm  /  Higher strength variant | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 154 | NBG-18  /  SGL Carbon (Germany)  /  ~0.1-0.2 ppm  /  Large-grain, good isotropy | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 156 | IG-110 is the baseline candidate - it has the most extensive irradiation database from HTTR and HTR-10 operation, directly applicable to this design. | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 162 | Boron (strong neutron absorber): < 0.5 ppm - high boron content would significantly parasitically absorb neutrons and reduce k-effective | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 176 | Detailed irradiation behaviour data for IG-110 up to high fluence is available from HTTR operation - a key reason it is the preferred grade. | S174,213, §00 graphite grade; actual supplier lithium and detailed irradiation values untraced |
| 180 | Fast neutron irradiation displaces carbon atoms from their lattice positions, storing energy (Wigner energy). Below ~300 °C, this energy accumulates. Above ~300 °C, it anneals continuously. Since our graphite operates well above 300 °C throughout the core, Wigner energy is not a concern during normal operation - it continuously anneals. It is a relevant consideration only for the outer reflector blocks that run at lower temperatures, and for storage and disposal of removed graphite blocks. | Local grade and vessel/material references; S174-180 partial |
| 190 | Recuperator (PCHE): material selection for high-pressure He-He service at ~195-600 °C | Local grade and vessel/material references; S174-180 partial |

## Figure trace

This section has no linked SVG. Inline sketches or show-your-work blocks begin at lines 45, 144. Their quantitative labels are included in the line ledger.
