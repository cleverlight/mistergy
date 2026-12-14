# VHTR 02 · Fuel Design

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/02-fuel.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The particle stack closes geometrically: 500 + 2 × (100 + 40 + 35 + 40) = 930 µm. The compact-cylinder volume multiplied by 35% and divided by the coated sphere volume gives approximately 5,000 particles. The stated aspect ratio is 49/12.5 = 3.92.
- The printed uranium loading is an approximate estimate. The local compact section gives no kernel density, stoichiometric mass multiplier or tolerance. For the quoted enrichment, 3.0 g × 0.048 is 0.144 g.
- The 425 µm heritage value is fuel-family specific. AGR-1 and other programmes use multiple kernel sizes and forms. The demonstrated fuel envelope cannot be transferred without matching composition, coating, irradiation and accident conditions.
- The 1,600 °C label is a design/safety test condition. Post-irradiation heating results show species-dependent release, including silver, and do not turn it into a step-function threshold or establish this design's accident safety.
- Three coated diameters are 2.79 mm before graphite allowance, consistent with the rounded ~3 mm drafting target. The alternate Gen 2 unit-cell target is not carried in the summary and remains a proposal.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 19 | 425 µm HALEU kernel heritage | unverifiable | A source covering the claimed fuel families is missing. The AGR tests document candidate fuel systems, not one universal HALEU geometry. [EPRI qualification topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 34 | NRC-qualified US TRISO (BWXT), ~170 GWd/tHM | unverifiable | AGR-1 reports a measured high-burnup irradiation range for its UCO compacts. The text does not identify the BWXT fuel specification, limit definition or regulatory approval that supports the exact wording and transfer. [AGR-1 paper](https://www.sciencedirect.com/science/article/pii/S0029549315004136), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 44-45 | GT-MHR heritage dimensions | unverifiable | The General Atomics comparison verifies fuel compacts in hexagonal blocks. The precise 12.5 × 49 mm attribution requires the design fuel table or drawing. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 29-34, 114-116 | TRISO temperature/retention test heritage | unverifiable | Original safety tests at selected temperatures report species- and time-dependent release. They do not support unconditional retention for this fuel or demonstrate the DLOFC peak. [AGR-1 post-irradiation heating tests](https://www.sciencedirect.com/science/article/abs/pii/S0029549316300590) |
| 129 | BWXT, INET/Tsinghua and NFI qualified manufacturers | unverifiable | HTR-10 and AGR are real programmes. No common qualification basis or supplier certificates are provided for the three names and this design. [Tsinghua institute](https://www.inet.tsinghua.edu.cn/ineten/ResearchNew/kpj/HTR_10.htm), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 5 | TRISO (TRi-structural ISOtropic) is a coated fuel particle: a uranium oxide kernel surrounded by four concentric coating layers, each with a distinct function. The complete particle is ~0.93 mm in diameter - smaller than a grain of rice. | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 13 | Kernel  /  UO₂  /  500 μm diameter  /  500 μm | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 14 | Buffer  /  Porous PyC  /  100 μm  /  700 μm | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 15 | IPyC  /  Dense PyC  /  40 μm  /  780 μm | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 16 | SiC  /  β-SiC (CVD)  /  35 μm  /  850 μm | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 17 | OPyC  /  Dense PyC  /  40 μm  /  930 μm | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 19 | Kernel diameter: 500 μm. Larger than the 425 μm kernel used in HALEU designs, specifically to compensate for the lower enrichment of LEU. A larger kernel provides more uranium and more U-235 per particle at the same enrichment. This is the correct direction of adjustment for LEU fuel. | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 21 | Enrichment: 4.8% ²³⁵U. Approaching the 5% LEU limit to maximise fissile loading while maintaining the non-proliferation constraint. This is a deliberate choice - every fraction of a percent of enrichment below the limit is useful fissile material left on the table. | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 23 | Buffer layer: 100 μm. Slightly thicker than some heritage designs to accommodate the increased fission gas production from the larger kernel over the target burnup of 80-100 GWd/tHM. The buffer absorbs fission gases (Kr, Xe) released from the kernel and accommodates kernel swelling without stressing the SiC layer. | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 25 | SiC layer: 35 μm of β-SiC deposited by CVD. This is the same material as the turbine blisk - SiC is a consistent material choice across the design, from fuel particle pressure vessel to power conversion rotor. The material knowledge base built for one application directly informs the other. | S68-76,108,175 and coating geometry; non-design heritage see citations |
| 29 | At 80-100 GWd/tHM and peak fuel temperatures well below 1600 °C (the design maintains substantial margin): | S108,156 and irradiation bibliography; accident assertion conditional |
| 34 | The US NRC-qualified TRISO programme (BWXT) has demonstrated coating integrity to ~170 GWd/tHM in irradiation tests - our target burnup has significant margin below this demonstrated limit. | S108,156 and irradiation bibliography; accident assertion conditional |
| 44 | Diameter  /  12.5 mm  /  GT-MHR heritage; compatible with standard handling | S76-88 and compact geometry; practical maximum untraced |
| 45 | Length  /  49 mm  /  GT-MHR heritage; ~3.9:1 aspect ratio | S76-88 and compact geometry; practical maximum untraced |
| 46 | TRISO packing fraction  /  35% by volume  /  Well within fabrication limits; ~40% is practical max | S76-88 and compact geometry; practical maximum untraced |
| 47 | Matrix material  /  Nuclear-grade graphite  /  IG-110 equivalent; same low-Li spec as moderator | S76-88 and compact geometry; practical maximum untraced |
| 49 | At 35% packing fraction with 500 μm kernels at 4.8% enrichment: | S76-88 and compact geometry; practical maximum untraced |
| 50 | ~5,000 TRISO particles per compact | S76-88 and compact geometry; practical maximum untraced |
| 51 | U-235 per compact: ~0.14 g | S76-88 and compact geometry; practical maximum untraced |
| 52 | U (total) per compact: ~3.0 g | S76-88 and compact geometry; practical maximum untraced |
| 58 | ## Fuel Block: Two-Generation Design | Local numerical context or label. Canonical or external derivation not established. |
| 60 | The fuel compact sits within the graphite fuel block. This is where the TPMS design philosophy applies - and where a clear two-generation development path is defined. | Local numerical context or label. Canonical or external derivation not established. |
| 82 | Manufacturing route: Additive graphite block (binder jetting of IG-110 grade powder, sintered) with the TPMS coolant void and compact seat geometry defined in the print. Compact insertion at fuel fabrication. | §03 concepts; S85,87,98 cover baseline only. Gen 2 target lacks summary |
| 95 | at 35% packing fraction | §03 concepts; S85,87,98 cover baseline only. Gen 2 target lacks summary |
| 106 | Peak fuel temperature in Gen 2 is lower than Gen 1 for the same thermal power, because the maximum distance from any fuel particle to the nearest coolant surface is set by the TPMS unit cell size (Gen 2 target: ~10-15 mm, smaller than the Gen 1 baseline of 15-20 mm), not by the compact diameter (12.5 mm) plus the graphite land between compact and coolant channel. | §03 concepts; S85,87,98 cover baseline only. Gen 2 target lacks summary |
| 114 | Under normal operating conditions (peak fuel temperature ~1,140-1,240 °C depending on core outlet temperature - well below the 1,600 °C limit), TRISO coatings retain essentially all fission products within the particle. The SiC layer is the primary barrier for metallic fission products (Cs, Sr, Ag); the PyC layers contain fission gases. | S31,35-37,156 and §05 thermal sum; accident margin unverified |
| 116 | The design margin - ~1,240 °C peak fuel temperature (at 950 °C outlet) vs. 1,600 °C failure threshold - gives 360 °C of headroom; at the FOAK 850 °C outlet the margin is 460 °C. This is the margin that justifies the walk-away safety case: even in a depressurised loss-of-forced-cooling accident, the graphite thermal mass and RCCS ensure peak temperatures never approach the failure threshold (§07). | S31,35-37,156 and §05 thermal sum; accident margin unverified |
| 134 | Confirm peak fuel temperature at 4 MPa with TPMS coolant geometry → thermal-hydraulics (§05) | S43,98 and §05:142-145; trial constraints |
| 135 | Optimal TPMS unit cell size: minimum wall thickness must accommodate ≥ 3 particle diameters (~3 mm) while maximising surface area density | S43,98 and §05:142-145; trial constraints |

## Figure trace

### triso-particle

[triso-particle.svg](../../../../vhtr/diagrams/triso-particle.svg)

The five material layers, all thicknesses, 4.8% enrichment and ~930 µm OD agree with §02:11-25 and S68-76. 1,600 °C is the selected criterion; generic intact/retention wording still requires particle-family and test-condition qualifications.

<details>
<summary>Numeric label text</summary>

- 4.8% ²³⁵U
- 500 μm diameter
- 100 μm · Porous PyC
- 40 μm · Dense PyC
- 35 μm · β-SiC (CVD)
- 40 μm · Dense PyC
- Intact to 1,600 °C
- Total OD ≈ 930 μm

</details>
