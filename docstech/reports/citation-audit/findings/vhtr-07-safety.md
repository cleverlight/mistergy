# VHTR 07 · Safety

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/07-safety.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The NRC paper assesses the required containment functions with design-specific evidence and does not prescribe the draft's blanket >99.99% fuel-barrier claim. Neither licensing acceptance nor tolerance of a barrier failure follows from the document.
- The 1,600 °C criterion and nominal geometry agree with §§00 and 03. The governing DLOFC peak and cavity design remain uncalculated. Normal-operation margin does not verify an accident maximum.
- The decay heat bands encompass the §05 100 MW(th) point estimates but do not reproduce them exactly. The draft asks for instantaneous removal of 6-7 MW and elsewhere credits graphite storage and reduced early removal. The different physical functions and capacity basis need clarification.
- The reactor-cavity air path has inconsistent inlet descriptions. The low point of the heated riser may be at cavity floor, while outdoor air inlets can be at grade if a downcomer is present. The drawings and analysis need a single path, with loss terms.
- The graphite oxidation temperature callouts are approximate reaction conditions rather than sharp onset thresholds. Material grade, catalysts, flow and gas composition affect the onset and kinetics.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 17, SVG | SECY-18-0096 and >99.99% retention | wrong | The NRC entry identifies performance-based functional containment. An expected release fraction for a particular fuel and accident sequence must be demonstrated. The general quantitative guarantee and single-barrier consequence claim are absent from that policy basis. [NRC resolved policy issue](https://www.nrc.gov/facilities-safety/new-reactors/advanced-reactors/modernizing-how-we-regulate/policy-development/resolved-policy-issues) |
| 23 | Demonstrated TRISO 1,600 °C limit | unverifiable | A 1,600 °C heating condition appears in experimental work, with release varying by nuclide and history. A universal no-release threshold is not established. [AGR-1 heating tests](https://www.sciencedirect.com/science/article/abs/pii/S0029549316300590) |
| 84 | PBMR air-cooled RCCS modelling | unverifiable | The PBMR designs and cooling safety case exist. The section provides no identified study matching its air-side and cavity geometry. [IAEA design compendium containing PBMR provenance](https://aris.iaea.org/publications/smr_book_2020.pdf) |
| 106-126 | Graphite oxidation/reaction thresholds | unverifiable | The study establishes dependence on graphite grade and oxidation conditions. The 400/700/900 °C thresholds as applied here have no selected source conditions. [ORNL study](https://www.osti.gov/servlets/purl/1843702) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 9 | The five barriers, from innermost to outermost: | S36,95-96,156 and 02:11-25 show physical barriers; NRC percentage attribution wrong |
| 12 | TRISO coatings - the SiC layer is the primary pressure vessel for fission products, intact to 1,600 °C | S36,95-96,156 and 02:11-25 show physical barriers; NRC percentage attribution wrong |
| 17 | This is the NRC functional containment model (SECY-18-0096): the first three barriers - all within the fuel itself - retain >99.99% of fission products under normal and accident conditions. No single barrier failure leads to a public radiological consequence. The design is tolerant of any one barrier failing. | S36,95-96,156 and 02:11-25 show physical barriers; NRC percentage attribution wrong |
| 21 | The peak fuel temperature must remain below 1600 °C under any credible accident scenario, with no operator action, no active systems, and no external power - indefinitely. | S36,121,156 and §03 geometry; transient pending |
| 23 | 1600 °C is the demonstrated limit for TRISO coating integrity. Below this temperature, fission products are retained within the fuel particles regardless of what happens to the rest of the reactor. The safety case does not rely on any active cooling system - it relies only on the physics of heat conduction and radiation. | S36,121,156 and §03 geometry; transient pending |
| 25 | This criterion is the governing constraint on core geometry. It is why the fuel annulus is limited to ~1 m thickness (see §03): beyond this width, the conduction path to the vessel wall becomes too long and peak fuel temperature in a fully depressurised, no-flow accident exceeds the limit. | S36,121,156 and §03 geometry; transient pending |
| 59 | The reactor is installed below grade (see §11), with the cavity floor ~12 m below grade and the RCCS exhaust at ~+8 m above grade. Effective chimney height: ~20 m - the full vertical span of the 20 m envelope. This is an inherent benefit of the below-grade layout; no additional stack structure is required to achieve good RCCS performance. | S159-161,188-190 and §11; intake boundary discrepancy |
| 65 | Decay heat from a ~100 MW(th) core follows approximately: | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 69 | Immediate (0 s)  /  ~6-7 MW (~6.5% of full power) | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 70 | 1 hour  /  ~1.5-2 MW | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 71 | 24 hours  /  ~0.5-0.8 MW | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 72 | 1 week  /  ~0.2-0.3 MW | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 75 | The RCCS must be sized to remove the peak ~6-7 MW while keeping peak fuel temperature below 1600 °C. This is the governing design case. Because the graphite core has enormous thermal mass, the temperature rise after shutdown is slow - the system has hours, not seconds, to respond, which a passive air system handles comfortably. | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 80 | Cavity liner emissivity: high-emissivity coating (ε > 0.85) on both surfaces maximises radiation heat transfer across the gap | S156,162-164 and 05:185-229; different decay-heat ranges and duty assumptions |
| 97 | The peak must remain below 1600 °C | S156-166 and §05 DLOFC; asserted thermal endpoint unverified |
| 108 | C + O₂ → CO₂ (above ~400 °C) | External graphite kinetics; S31 only supports nominal temperature context |
| 109 | C + CO₂ → 2CO (Boudouard reaction, above ~700 °C) | External graphite kinetics; S31 only supports nominal temperature context |
| 122 | Water ingress is more reactive than air above ~900 °C: | External graphite kinetics; S31 only supports nominal temperature context |

## Figure trace

### defence-in-depth

[defence-in-depth.svg](../../../../vhtr/diagrams/defence-in-depth.svg)

The five physical barriers and ~930 µm / 360 mm / ~20 m scales correspond to §07:7-17 and S72, S96, S188. The labelled 1,600 °C is a design criterion. The >99.99% retention language repeats an unsupported attribution.

<details>
<summary>Numeric label text</summary>

- Defence in Depth - Five Barriers to Fission Product Release
- ~930 μm total diameter
- 360 mm block width
- ~20 m envelope
- Walk-away safe: peak fuel T < 1,600 °C · No operator action · No active systems
- First three barriers retain >99.99% of fission products (NRC functional containment model)

</details>
