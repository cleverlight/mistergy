# VHTR Design Summary

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/00-summary.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The summary's electrical output, normal fuel peak and temperature margins reproduce the labelled estimates in §§05 and 08. Their agreement establishes transcription. The state points and net loss allowances still need the common cycle calculation described in the section 05 findings.
- The particle and compact dimensions trace to §02. The compact loading is a rounded geometry-based estimate. The core-average C/U, TRISO design criterion and shutdown-response estimates are design inputs or conditional estimates in §§04 and 07.
- The economics headline directly reproduces §12. The mature-fleet LCOE depends on a capital recovery term inconsistent with the printed financing assumptions.
- The pressure requirement's comparison to 7 MPa traces to §§04-06. The advertised TPMS margin and pressure-penalty recovery on line 204 lack a matched experimental source and a same-duty calculation.
- The empty-water claim applies to baseline nuclear-island cooling. The hydrogen product mode requires water, as the section 09 flowsheet itself states.
- The assertion that every value has a derivation is too broad. Several cited lines state inputs, targets or estimates. Summary rows without named local section links are traced by topic in the occurrence ledger.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 178 | Unspecified nuclear vessel code | unverifiable | A plausible code family is [ASME BPVC III.5](https://www.asme.org/codes-standards/find-codes-standards/bpvc-section-iii-rules-for-construction-of-nuclear-facility-components-division-5-high-temperature-reactors); the manuscript does not state an edition, jurisdiction or chosen vessel code case. |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 9 | A Very High Temperature Reactor (VHTR) - helium-cooled, graphite-moderated, TRISO-fuelled - sized to fit inside a 20 m × 20 m × 20 m envelope, installed below grade, and connected directly to the grid. The same helium that cools the core drives the turbine. No intermediate heat exchanger; no secondary loop; no cooling water. | 01:5-28 and 11:9-16 |
| 17 | Parameter  /  FOAK (850 °C)  /  Target (950 °C)  /  Source | 03:149-169, 08:11-25 and 09:55-61 |
| 19 | Thermal power  /  ~100-150 MW(th)  /  ~100-150 MW(th)  /  §03 | 03:149-169, 08:11-25 and 09:55-61 |
| 20 | Net electrical output  /  ~43-65 MW(e)  /  ~47-70 MW(e)  /  §08 | 03:149-169, 08:11-25 and 09:55-61 |
| 21 | Cycle efficiency (Brayton)  /  ~43%  /  ~47%  /  §08 | 03:149-169, 08:11-25 and 09:55-61 |
| 22 | Hydrogen output (full H₂ mode, at ~130 MW(th))  /  ~35,000 kg/day  /  ~38,000 kg/day  /  §09 | 03:149-169, 08:11-25 and 09:55-61 |
| 26 | Location  /  FOAK (850 °C)  /  Target (950 °C)  /  Source | 05:23-61 and 159-181 |
| 28 | Compressor inlet (precooler outlet)  /  35 °C  /  35 °C  /  §05 | 05:23-61 and 159-181 |
| 29 | Compressor outlet (recuperator cold inlet)  /  ~190 °C  /  ~195 °C  /  §05 | 05:23-61 and 159-181 |
| 30 | Core inlet (recuperator cold outlet)  /  ~520 °C  /  ~580 °C  /  §05 | 05:23-61 and 159-181 |
| 31 | Core outlet / turbine inlet  /  850 °C  /  950 °C  /  §01 | 05:23-61 and 159-181 |
| 32 | Turbine outlet (recuperator hot inlet)  /  ~540 °C  /  ~600 °C  /  §05 | 05:23-61 and 159-181 |
| 33 | Recuperator hot outlet (precooler inlet)  /  ~210 °C  /  ~215 °C  /  §05 | 05:23-61 and 159-181 |
| 34 | Core temperature rise (ΔT)  /  330 °C  /  370 °C  /  §05 | 05:23-61 and 159-181 |
| 35 | Peak fuel temperature (normal operation)  /  ~1,140 °C  /  ~1,240 °C  /  §05 | 05:23-61 and 159-181 |
| 36 | TRISO failure limit  /  1,600 °C  /  1,600 °C  /  §02 | 05:23-61 and 159-181 |
| 37 | Temperature margin (normal operation)  /  460 °C  /  360 °C  /  §05 | 05:23-61 and 159-181 |
| 43 | Primary pressure  /  4 MPa  /  §01 | 01:24 and 05:9-17, 63-77, 241-252 |
| 44 | Pressure ratio  /  2.5  /  §08 | 01:24 and 05:9-17, 63-77, 241-252 |
| 45 | Mass flow rate (100 MW(th))  /  ~52 kg/s (target) / ~58 kg/s (FOAK)  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 46 | Mass flow rate (150 MW(th))  /  ~78 kg/s (target) / ~87 kg/s (FOAK)  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 47 | Core pressure drop (target)  /  < 0.15 MPa  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 48 | Total circuit pressure drop  /  ~0.30 MPa  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 49 | Helium density at core inlet (4 MPa, 580 °C)  /  ~2.3 kg/m³  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 50 | Helium density at core outlet (4 MPa, 950 °C)  /  ~1.6 kg/m³  /  §05 | 01:24 and 05:9-17, 63-77, 241-252 |
| 56 | Turbine isentropic efficiency  /  0.90  /  §08 | 08:11-25 design inputs |
| 57 | Compressor isentropic efficiency  /  0.88  /  §08 | 08:11-25 design inputs |
| 58 | Recuperator effectiveness  /  0.95  /  §08 | 08:11-25 design inputs |
| 68 | Kernel  /  UO₂  /  500 μm diameter  /  500 μm | 02:11-25, 44-56; diameter and loading calculations |
| 69 | Buffer  /  Porous PyC  /  100 μm  /  700 μm | 02:11-25, 44-56; diameter and loading calculations |
| 70 | IPyC  /  Dense PyC  /  40 μm  /  780 μm | 02:11-25, 44-56; diameter and loading calculations |
| 71 | SiC  /  β-SiC (CVD)  /  35 μm  /  850 μm | 02:11-25, 44-56; diameter and loading calculations |
| 72 | OPyC  /  Dense PyC  /  40 μm  /  930 μm | 02:11-25, 44-56; diameter and loading calculations |
| 76 | Enrichment  /  4.8% ²³⁵U | 02:11-25, 44-56; diameter and loading calculations |
| 77 | Particles per compact  /  ~5,000 | 02:11-25, 44-56; diameter and loading calculations |
| 78 | U-235 per compact  /  ~0.14 g | 02:11-25, 44-56; diameter and loading calculations |
| 79 | Total uranium per compact  /  ~3.0 g | 02:11-25, 44-56; diameter and loading calculations |
| 85 | Diameter  /  12.5 mm | 02:40-52 |
| 86 | Length  /  49 mm | 02:40-52 |
| 87 | TRISO packing fraction  /  35% by volume | 02:40-52 |
| 88 | Matrix material  /  IG-110 nuclear-grade graphite | 02:40-52 |
| 95 | Height  /  ~793 mm | 03:13-19 and 05:131-145 |
| 96 | Width across flats  /  ~360 mm | 03:13-19 and 05:131-145 |
| 98 | TPMS unit cell size  /  15-20 mm | 03:13-19 and 05:131-145 |
| 99 | Coolant void fraction  /  ~50% | 03:13-19 and 05:131-145 |
| 100 | Hydraulic diameter  /  ~6-8 mm | 03:13-19 and 05:131-145 |
| 101 | Channel Reynolds number  /  ~30,000-80,000 | 03:13-19 and 05:131-145 |
| 107 | Enrichment limit  /  < 5% ²³⁵U (LEU) | 10:31-75; core-specific feasibility pending |
| 108 | Target discharge burnup  /  80-100 GWd/tHM | 10:31-75; core-specific feasibility pending |
| 109 | Refuelling interval  /  12 months | 10:31-75; core-specific feasibility pending |
| 110 | Batch management  /  6-10 batches | 10:31-75; core-specific feasibility pending |
| 111 | Cycle length (per batch in core)  /  6-10 years | 10:31-75; core-specific feasibility pending |
| 120 | Inner reflector radius  /  0.8 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 121 | Fuel annulus thickness  /  1.0 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 122 | Outer fuel radius  /  1.8 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 123 | Outer reflector thickness  /  0.5 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 124 | Core outer radius (incl. reflectors)  /  2.3 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 125 | Reactor vessel OD  /  ~5.5 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 126 | Fuel annulus cross-section  /  ~8.2 m²  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 127 | Active height (100 MW(th))  /  ~3.0 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 128 | Active height (150 MW(th))  /  ~4.6 m  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 129 | Graphite mass (core + reflector)  /  ~150-250 tonnes  /  §05 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 130 | Power density (fuel annulus)  /  ~4 MW(th)/m³  /  §03 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 131 | Core C/U ratio (core-average)  /  ~180-250  /  §04 | 03:142-170, 04:24-46 and 05:79-99, 197-211 |
| 141 | k-effective target (BOL, fresh)  /  ≥ 1.05  /  §04 | 04:48-75, 113-150 and 197-203 |
| 142 | Doppler coefficient  /  −2 to −5 × 10⁻⁵ Δk/k per °C  /  §04 | 04:48-75, 113-150 and 197-203 |
| 143 | Helium void coefficient  /  ≈ 0  /  §04 | 04:48-75, 113-150 and 197-203 |
| 144 | BOC/EOC reactivity swing  /  ~3-6% Δk/k  /  §04 | 04:48-75, 113-150 and 197-203 |
| 145 | Xenon equilibrium worth  /  ~3-5% Δk/k  /  §04 | 04:48-75, 113-150 and 197-203 |
| 146 | Radial peaking factor (target)  /  < 1.3  /  §04 | 04:48-75, 113-150 and 197-203 |
| 147 | Axial peaking factor  /  ~1.2-1.4  /  §04 | 04:48-75, 113-150 and 197-203 |
| 148 | Combined peak-to-average (target)  /  < 1.6  /  §04 | 04:48-75, 113-150 and 197-203 |
| 156 | Safety criterion  /  Peak fuel T < 1,600 °C, no operator action  /  §07 | 05:185-237, 07:19-84 and 11:9-20 |
| 157 | Mechanism 1  /  Doppler coefficient → immediate shutdown on temperature rise  /  §04 | 05:185-237, 07:19-84 and 11:9-20 |
| 158 | Mechanism 2  /  Graphite thermal mass → hours of buffering time  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 159 | Mechanism 3  /  Air-cooled RCCS → removes long-term decay heat passively  /  §07 | 05:185-237, 07:19-84 and 11:9-20 |
| 161 | Effective chimney height  /  ~20 m (below-grade installation)  /  §11 | 05:185-237, 07:19-84 and 11:9-20 |
| 162 | Decay heat at shutdown (t = 0)  /  6.5 MW (6.5% of rated)  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 163 | Decay heat at t = 1 hour  /  ~1.8 MW  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 164 | Decay heat at t = 24 hours  /  ~0.6 MW  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 165 | Graphite thermal capacitance  /  ~3.6 × 10⁸ J/°C  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 166 | Time to heat graphite mass 100 °C (initial decay heat)  /  ~1.5 hours  /  §05 | 05:185-237, 07:19-84 and 11:9-20 |
| 174 | Moderator / reflector  /  IG-110 nuclear graphite, Li < 0.1 ppm  /  Low neutron absorption; low tritium generation | 02:11-25, 06:138-156 and 08:29-119 |
| 175 | TRISO SiC layer  /  β-SiC, CVD deposited, 35 μm  /  Primary fission product barrier; 1600 °C rated | 02:11-25, 06:138-156 and 08:29-119 |
| 176 | Turbine rotor (FOAK)  /  Ni superalloy (IN-738 / CM-247)  /  Proven at 850 °C; off-the-shelf supply chain | 02:11-25, 06:138-156 and 08:29-119 |
| 177 | Turbine rotor (target)  /  Full ceramic blisk, SiC/SiC CMC  /  No blade cooling required at 950 °C inlet; additive manufacture | 02:11-25, 06:138-156 and 08:29-119 |
| 179 | Recuperator (FOAK)  /  PCHE, 316H stainless steel  /  Hot side ~540 °C; lower cost | 02:11-25, 06:138-156 and 08:29-119 |
| 180 | Recuperator (target)  /  PCHE, Alloy 617 or equivalent  /  Hot side ~600 °C; compact, high-effectiveness | 02:11-25, 06:138-156 and 08:29-119 |
| 188 | Total envelope  /  20 m × 20 m × 20 m  /  §01 | 01:53-59, 03:149-169, 08:63-85 and 11:9-16 |
| 189 | Below-grade depth  /  ~12 m  /  §11 | 01:53-59, 03:149-169, 08:63-85 and 11:9-16 |
| 190 | Above-grade height  /  ~8 m  /  §11 | 01:53-59, 03:149-169, 08:63-85 and 11:9-16 |
| 191 | Reactor vessel OD  /  ~5.5 m  /  §03 | 01:53-59, 03:149-169, 08:63-85 and 11:9-16 |
| 192 | Turbomachine vessel OD  /  ~2.5 m  /  §08 | 01:53-59, 03:149-169, 08:63-85 and 11:9-16 |
| 202 | Primary pressure  /  4 MPa  /  Thinner vessel, lower tritium permeation vs 7 MPa | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 204 | Coolant channel geometry  /  TPMS gyroid  /  20-40% higher Nu; recovers 4 MPa pressure drop penalty | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 205 | Fuel form  /  TRISO in graphite  /  1600 °C rated; robust waste form | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 206 | Fuel enrichment  /  LEU < 5% U-235  /  Non-proliferation; standard supply chain | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 207 | Turbine rotor  /  Phased: Ni superalloy FOAK / ceramic blisk target  /  De-risk with proven 850 °C turbine; upgrade to 950 °C CMC blisk | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 208 | Fuel management  /  6-10 batch, 12-month cycle  /  High burnup with annual site visits | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 213 | Graphite specification  /  Li < 0.1 ppm  /  Tritium source term reduction ~5× | 01:9-30, 05:103-145, 06:64-74 and 138-156, 08:27-59, 09:3-17, 10:47-75 |
| 219 | Metric  /  FOAK 850 °C  /  FOAK 950 °C  /  NOAK  /  Mature Fleet | 12:37-79 and 141-163; mature recovery discrepancy |
| 221 | Capital cost  /  ~$326M  /  ~$349M  /  ~$218M  /  ~$180M | 12:37-79 and 141-163; mature recovery discrepancy |
| 222 | $/kW(e)  /  ~5,900  /  ~5,800  /  ~3,600  /  ~3,000 | 12:37-79 and 141-163; mature recovery discrepancy |
| 223 | LCOE ($/MWh)  /  ~88  /  ~85  /  ~56  /  ~42 | 12:37-79 and 141-163; mature recovery discrepancy |
| 225 | The 850 °C FOAK has similar $/kW(e) to the 950 °C FOAK despite lower output - the turbine and recuperator savings roughly offset the output penalty. The real advantage is risk: the metallic turbine is off-the-shelf, and total capital is $23M less. Full analysis in §12 · Economics. | 12:37-79 and 141-163; mature recovery discrepancy |

## Figure trace

### master-cutaway-section-portrait

[master-cutaway-section-portrait.svg](../../../../vhtr/diagrams/master-cutaway-section-portrait.svg)

The repeated temperature, fuel geometry, operating-margin, power, site and pressure labels are drawn from S19-58, S68-108 and S119-192. Unique labels trace to §03 sizing, §05:187-229, §08:63-85 and §11:30-87. The 43-70 MW(e) label mixes phases in the 950 °C view; the 2 yr store is §11 capacity rather than the §10 normal inventory. Draft fuel-retention claim remains unsupported. Cavity removal capacity and exhaust claims are conditional. Portrait numeric-label inventory compared with landscape by exact normalised label text: 25 portrait-only label occurrences and 29 landscape-only label occurrences. Reflow, axes, annotation indices and callout wording can yield differences; the caption evidence below keeps actual labels visible.

<details>
<summary>Numeric label text</summary>

- 20 × 20 × 20 m
- 950 °C @ 4 MPa
- A 20-metre cube. Twelve metres of it sit below grade, and that depth is not spare
- volume - it is the chimney that makes the cooling passive. Helium at 4 MPa leaves the
- core at 950 °C, turns the turbine directly, and comes back through a recuperator to
- 20 × 20 m footprint · cut on A-A
- ~30 × 30 m, including the exclusion zone
- ~12-14 m into rock or firm soil
- one visit a year; 6-10 fuel batches
- two years' discharge, dry, air-cooled
- LOW-LEAKAGE CONFINEMENT ENCLOSURE - NOT PRESSURE-RATED (FUNCTIONAL CONTAINMENT, SECY-18-0096)
- REFUELLING · 12 mo
- DRY STORE · 2 yr · NO POOL
- UPPER PLENUM · 580 °C IN
- r = 0.8 m
- HOT PLENUM 950 °C
- 5.5 m OD
- 2.5 m OD
- PCHE · ε = 0.95
- Alloy 617
- air-cooled · → 35 °C
- +8.0
- +6.0
- +4.0
- +2.0
- −2.0
- −4.0
- −6.0
- −8.0
- −10.0
- −12.0
- 0.0 GL
- +8 m ABOVE GRADE
- −12 m BELOW GRADE
- 20 m TOTAL ENVELOPE = RCCS EFFECTIVE CHIMNEY HEIGHT
- 20 m FOOTPRINT
- 1
- 2
- 3
- 4
- 5
- 6
- 950 °C
- 600 °C
- 195 °C
- 215 °C
- 35 °C
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- Louvred discharge at EL. +8.0 m,
- in situ. Cavity built in 2-3 weeks.
- liner, ε > 0.85 both faces.
- Takes 6.5 MW decay heat at t = 0.
- 5.5 m OD × ~11 m, 4 MPa helium.
- than a 7 MPa circuit.
- Inner reflector r = 0.8 m, fuel
- annulus 1.0 m, outer reflector
- 0.5 m → core OR 2.3 m. Active
- height 3.0-4.6 m. Helium flows
- top-down, 580 → 950 °C.
- EL. −12.0 m. Embedded services and
- 11
- 12
- 13
- 14
- 15
- 16
- 17
- 18
- 19
- 20
- 43-70 MW(e) net to the grid.
- shaft speed from 50/60 Hz - no
- Two years' discharge in shielded,
- - no oil. 3,000-6,000 rpm.
- PCHE, ε = 0.95, Alloy 617. Puts
- the core feed - the reason 47%
- is reachable at PR 2.5.
- Air-cooled to a 35 °C compressor
- 35 °C back to the compressor. The
- 950 °C inside, 580 °C outside.
- 360 mm A/F
- unit cell 15-20 mm · ~793 mm tall
- compact ⌀12.5
- He · D_h 6-8 mm
- ~50 % coolant void · Re 30,000-80,000
- Nu +20-40 % vs. drilled circular channels
- machined, only additively built, and it is what recovers the pressure-drop penalty of running at 4 MPa.
- ~5,000 particles per compact
- OPyC 40 µm
- dense PyC → 930 µm OD
- SiC 35 µm - the barrier
- β-SiC, CVD → 850 µm
- IPyC 40 µm
- dense PyC → 780 µm
- Buffer PyC 100 µm
- porous - takes fission gas → 700 µm
- UO₂ kernel 500 µm
- 4.8 % ²³⁵U · ~5,000 per compact
- TRISO PARTICLE - 930 µm OD
- five layers, drawn to relative scale
- 930 µm OD
- SiC intact to 1,600 °C - peak fuel ~1,240 °C
- DETAIL B - THE FIRST THREE BARRIERS
- Kernel, coatings and graphite matrix retain > 99.99 % of fission products. The SiC layer is the real
- pressure vessel of this reactor; the steel one only contains the coolant. 80-100 GWd/tHM discharge.
- 4 MPa · PR 2.5 · 52-78 kg/s · γ = 1.667 · Cp 5.19 kJ/kg·K
- 4
- compressor · η_is 0.88
- 35 °C
- 5
- 195 °C
- 6
- core · ΔT = 370 °C · 100-150 MW(th)
- 580 °C
- 1
- turbine · η_is 0.90 · CMC blisk
- 950 °C
- 2
- recuperator, hot side · ε = 0.95
- 600 °C
- 3
- 215 °C
- 100-150
- ~4 MW/m³ in the fuel annulus
- 43-70
- or ~38,000 kg/day H₂ via SOEC
- ~47 %
- against ~33 % for an LWR Rankine
- 950 °C
- CORE OUTLET AT 4 MPa
- core ΔT 370 °C, inlet 580 °C
- 4.8 % ²³⁵U
- below the 5 % proliferation line
- 80-100
- 6-10 batches, 12-month cycle
- 1,240 / 1,600
- 360 °C margin, no operator action
- 35
- 195
- 580
- 950 °C
- IG-110 nuclear graphite
- 0
- 2
- 4
- 6
- 8
- 10 m
- Section drawn at a true 1:1 aspect ratio, vertical = horizontal.
- Numbered callouts 1-20; cycle state points shown as diamonds 1-6.
- FOAK VARIANT - 850 °C core outlet with a nickel superalloy turbine: ~43 % cycle, ~43-65 MW(e), peak fuel ~1,140 °C, 460 °C margin. The nuclear island is identical; only the turbomachine and recuperator alloy change.

</details>

### master-cutaway-section

[master-cutaway-section.svg](../../../../vhtr/diagrams/master-cutaway-section.svg)

The repeated temperature, fuel geometry, operating-margin, power, site and pressure labels are drawn from S19-58, S68-108 and S119-192. Unique labels trace to §03 sizing, §05:187-229, §08:63-85 and §11:30-87. The 43-70 MW(e) label mixes phases in the 950 °C view; the 2 yr store is §11 capacity rather than the §10 normal inventory. Draft fuel-retention claim remains unsupported. Cavity removal capacity and exhaust claims are conditional.

<details>
<summary>Numeric label text</summary>

- A 20-metre cube. Twelve metres of it sit below grade, and that depth is not spare volume - it is the chimney that makes the cooling passive.
- Helium at 4 MPa leaves the core at 950 °C, turns the turbine directly, and comes back through a recuperator to that same core: no intermediate
- VHTR DESIGN PROJECT · MASTER SET · SHEET 1 OF 4
- 20 × 20 × 20 m
- 950 °C @ 4 MPa
- CONFINEMENT BUILDING - FUNCTIONAL CONTAINMENT (SECY-18-0096)
- REFUELLING · 12 mo
- DRY STORE · 2 yr
- UPPER PLENUM · 580 °C IN
- r = 0.8 m
- HOT PLENUM 950 °C
- 5.5 m OD
- 2.5 m OD
- PCHE · ε = 0.95
- Alloy 617
- air-cooled · → 35 °C
- +8.0
- +6.0
- +4.0
- +2.0
- −2.0
- −4.0
- −6.0
- −8.0
- −10.0
- −12.0
- 0.0 GL
- +8 m ABOVE GRADE
- −12 m BELOW GRADE
- 20 m TOTAL ENVELOPE = RCCS EFFECTIVE CHIMNEY HEIGHT
- 20 m FOOTPRINT
- 1
- 2
- 3
- 4
- 5
- 6
- 950 °C
- 600 °C
- 195 °C
- 215 °C
- 35 °C
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- Louvred discharge at EL. +8.0 m,
- in situ. Cavity built in 2-3 weeks.
- liner, ε > 0.85 both faces.
- Takes 6.5 MW decay heat at t = 0.
- 5.5 m OD × ~11 m, 4 MPa helium.
- than a 7 MPa circuit.
- Inner reflector r = 0.8 m, fuel
- annulus 1.0 m, outer reflector
- 0.5 m → core OR 2.3 m. Active
- height 3.0-4.6 m. Helium flows
- top-down, 580 → 950 °C.
- EL. −12.0 m. Embedded services and
- 11
- 12
- 13
- 14
- 15
- 16
- 17
- 18
- 19
- 20
- 43-70 MW(e) net to the grid.
- shaft speed from 50/60 Hz - no
- Two years' discharge in shielded,
- - no oil. 3,000-6,000 rpm.
- PCHE, ε = 0.95, Alloy 617. Puts
- the core feed - the reason 47%
- is reachable at PR 2.5.
- Air-cooled to a 35 °C compressor
- 35 °C back to the compressor. The
- 950 °C inside, 580 °C outside.
- 360 mm A/F
- unit cell 15-20 mm · ~793 mm tall
- compact ⌀ 12.5 mm
- helium channel · D_h 6-8 mm
- 360 mm across flats · ~50 % void
- Re 30,000-80,000 · Nu +20-40 % versus
- pressure-drop penalty of running at 4 MPa.
- DETAIL B - TRISO PARTICLE, 930 µm OD
- OPyC 40 µm
- dense PyC → 930 µm OD
- SiC 35 µm ★
- β-SiC, CVD → 850 µm - primary fission-product barrier
- IPyC 40 µm
- dense PyC → 780 µm
- Buffer PyC 100 µm
- porous - takes fission gas → 700 µm
- UO₂ kernel 500 µm
- 4.8 % ²³⁵U · ~5,000 per compact
- 930 µm OD
- · five layers, drawn to relative scale
- THE FIRST THREE BARRIERS
- SiC intact to 1,600 °C - peak fuel ~1,240 °C
- Kernel, coatings and graphite matrix retain > 99.99 % of fission products. The SiC layer
- is the true fission-product boundary; the reactor vessel only holds the coolant. 80-100 GWd/tHM.
- ~5,000 particles per compact
- 4 MPa · PR 2.5 · 52-78 kg/s · γ = 1.667 · Cp 5.19 kJ/kg·K
- 4
- compressor · η_is 0.88
- 35 °C
- 5
- 195 °C
- 6
- core · ΔT = 370 °C · 100-150 MW(th)
- 580 °C
- 1
- turbine · η_is 0.90 · SiC/SiC CMC blisk
- 950 °C
- 2
- recuperator, hot side · ε = 0.95
- 600 °C
- 3
- 215 °C
- 100-150
- ~4 MW/m³ in the fuel annulus
- 43-70
- or ~38,000 kg/day H₂ via SOEC
- ~47 %
- against ~33 % for an LWR Rankine
- 950 °C
- CORE OUTLET AT 4 MPa
- core ΔT 370 °C, inlet 580 °C
- 4.8 % ²³⁵U
- below the 5 % proliferation line
- 80-100
- 6-10 batches, 12-month cycle
- 20 × 20 × 20 m
- ENVELOPE, 12 m BELOW GRADE
- the full 20 m height is the RCCS chimney
- 1,240 / 1,600 °C
- 360 °C margin, no operator action
- HELIUM TEMPERATURE · 0-1,000 °C
- 35
- 195
- 580
- 950
- IG-110 nuclear graphite
- 20 × 20 m footprint,
- ~30 × 30 m, including the exclusion zone
- ~12-14 m into rock or firm soil
- one visit a year; 6-10 fuel batches
- two years' discharge, dry, air-cooled
- 0
- 2
- 4
- 6
- 8 m
- True 1:1 aspect ratio - 36 px = 1 m in both axes.
- Callouts 1-20; cycle state points are diamonds 1-6.
- FOAK VARIANT - 850 °C core outlet with a nickel superalloy turbine: ~43 % cycle, ~43-65 MW(e), peak fuel ~1,140 °C, 460 °C margin. The nuclear island is identical; only the turbomachine and recuperator alloy change.
- Preliminary design - every value is an estimate awaiting calculation. All values traced to design/00-summary.md and the linked sections.

</details>

### master-isometric-explode-portrait

[master-isometric-explode-portrait.svg](../../../../vhtr/diagrams/master-isometric-explode-portrait.svg)

Repeats the common programme values in S19-58, S68-108 and S119-192. The 15 × 12 m footprint and ~30 × 30 m plot trace to §11 assumptions, not a resolved exclusion boundary. The ~13 m vessel height is within the elevation figure's 11-13 m allowance, while the cutaway calls it ~11 m. Normal fuel-temperature margin is not a proof of passive accident cooling. Portrait numeric-label inventory compared with landscape by exact normalised label text: 37 portrait-only label occurrences and 52 landscape-only label occurrences. Reflow, axes, annotation indices and callout wording can yield differences; the caption evidence below keeps actual labels visible.

<details>
<summary>Numeric label text</summary>

- 20 m UNIT
- 100-150
- 43-70
- ~47%
- 950 °C
- 4 MPa
- 2.5
- 20 × 20 × 20 m
- 0 litres
- 1,240 / 1,600 °C
- ground floor · EL. 0.0 m
- 15 × 12 m plan
- 8 m to roof
- 3.0-4.6 m
- GRADE EL. 0.0 m
- 950 °C
- 600 °C
- 215 °C
- 35 °C
- 195 °C
- 580 °C
- 360 mm across flats · 793 mm tall · IG-110 graphite
- 15-20 mm cell (drawn ~3×) · ~50% void · dₕ 6-8 mm · Re 30-80k
- 12.5 × 49 mm
- ~5,000 TRISO
- 35% packing
- 3.0 g U · 4.8% ²³⁵U
- 500 µm diameter
- 100 µm · gas void
- 40 µm
- 35 µm · FP barrier
- 40 µm · 930 µm OD
- TRISO PARTICLE · 930 µm OD
- coatings intact to 1,600 °C - the first barrier
- DETAIL A · TURBOMACHINE ×2
- ~2.5 m OD · 3,000-6,000 rpm · 4-6 stages
- one of a few hundred blocks
- EXPLODED IN FIVE LAYERS
- THE 20 m ENVELOPE
- +8 m
- 0
- −12 m
- ~20 m
- touches the helium. Plot ~30 × 30 m. Water required: none.
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- 11
- 12
- 13
- 14
- 15
- 16
- 17
- 18
- 19
- 20
- 21
- 22
- 1
- 15 × 12 m plan, 8 m tall, ghosted here. No cooling towers, no
- 2
- Outlet of the ~20 m natural-draught chimney formed by the
- 3
- 4
- Two years of discharge in shielded air-cooled casks. No pool
- 5
- 6
- 12-month cycle; blocks out and in from above. The machine stays
- 7
- Bolted flange, ~5.5 m OD; control-rod drive housings penetrate
- 8
- ~5.5 m OD, ~13 m tall. High-temperature ferritic/austenitic
- steel; the 4 MPa boundary.
- 9
- Inner reflector r 0.8 m · fuel annulus 1.0 m thick (outer fuel
- r 1.8 m) · outer reflector 0.5 m · core OR 2.3 m · ~8.2 m²
- annulus · 150-250 t graphite.
- 10
- 11
- 580 °C in at the top, 950 °C out to the hot plenum. ΔT 370 °C,
- core drop under 0.15 MPa.
- 12
- 360 mm across flats, ~793 mm tall, IG-110 nuclear graphite, Li
- under 0.1 ppm.
- 13
- 15-20 mm unit cell, ~50% void, hydraulic dia 6-8 mm. Additively
- 14
- 12.5 × 49 mm, ~5,000 TRISO particles at 35% packing by volume.
- 15
- 930 µm OD. UO₂ 500 / buffer 100 / IPyC 40 / SiC 35 / OPyC 40
- 16
- The only hot duct in the plant: 950 °C helium, core to turbine.
- 17
- ~2.5 m OD. Turbine (hot, top) / generator / compressor (cold,
- 18
- Printed-circuit heat exchanger, ε 0.95, Alloy 617 hot side.
- 19
- Returns helium to 35 °C at compressor inlet. Zero water: no
- 20
- Cavity assembled in 2-3 weeks.
- 21
- 22
- Cavity floor ~12 m below grade: chimney height, seismic
- HELIUM TEMPERATURE · 4 MPa · PR 2.5
- 35
- 195
- 215
- 580
- 600
- 950
- True isometric projection, 30° axes; every horizontal circle
- is an ellipse of constant 1 : √3 minor-to-major ratio.
- Assembly at one common scale; details 12-15 and DETAIL A enlarged.
- Doppler shuts the core down, 150-250 t of graphite buys hours, and the air RCCS carries the rest away indefinitely.
- Peak fuel ~1,240 °C in normal operation against a 1,600 °C TRISO limit - 360 °C of margin, with no operator action, no power and no water.

</details>

### master-isometric-explode

[master-isometric-explode.svg](../../../../vhtr/diagrams/master-isometric-explode.svg)

Repeats the common programme values in S19-58, S68-108 and S119-192. The 15 × 12 m footprint and ~30 × 30 m plot trace to §11 assumptions, not a resolved exclusion boundary. The ~13 m vessel height is within the elevation figure's 11-13 m allowance, while the cutaway calls it ~11 m. Normal fuel-temperature margin is not a proof of passive accident cooling.

<details>
<summary>Numeric label text</summary>

- the five layers separate along an isometric ground axis rather than the vertical stack axis;
- true elevation is restored in the 20 m envelope inset, top right
- VHTR · 20 m UNIT
- VHTR DESIGN PROJECT · MASTER SET · SHEET 4 OF 4
- 100-150
- 43-70
- ~47 %
- 950 °C
- CORE OUTLET AT 4 MPa
- 4.8 % ²³⁵U
- 80-100
- 20 × 20 × 20 m
- ENVELOPE, 12 m BELOW GRADE
- 1,240 / 1,600 °C
- 15 × 12 m plan
- 8 m to roof
- ground floor · EL. 0.0 m
- 3.0-4.6 m
- GRADE EL. 0.0 m
- 950 °C
- 600 °C
- 215 °C
- 35 °C
- 195 °C
- 580 °C
- 360 mm across flats · 793 mm tall · IG-110 nuclear graphite
- TPMS gyroid coolant network - helium in at 580 °C
- true computed section · 15-20 mm cell (drawn ~3×)
- ~50% void · dₕ 6-8 mm · Re 30-80k
- 12.5 × 49 mm
- ~5,000 TRISO
- 35% packing
- 3.0 g U · 4.8% ²³⁵U
- 500 µm diameter
- 100 µm · gas void
- 40 µm
- 35 µm · primary fission-product barrier
- 40 µm · 930 µm OD
- TRISO PARTICLE · 930 µm OD
- coatings intact to 1,600 °C - the first barrier
- DETAIL A · TURBOMACHINE ×2
- single vertical shaft · no gearbox · ~2.5 m OD · 3,000-6,000 rpm
- 4-6 stages · magnetic bearings - no oil in the helium
- one of a few hundred blocks
- THE 20 m ENVELOPE
- +8 m
- 0
- −12 m
- ~20 m
- 20 × 20 × 20 m plot · nothing above 8 m
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- 11
- 12
- 13
- 14
- 15
- 16
- 17
- 18
- 19
- 20
- 21
- 22
- 1
- 15 × 12 m plan, 8 m tall, ghosted here.
- 2
- Outlet of the ~20 m natural-draught
- 3
- 4
- Two years of discharge in shielded
- 5
- 6
- 12-month cycle; blocks out and in from
- 7
- Bolted flange, ~5.5 m OD; control-rod
- 8
- ~5.5 m OD, ~13 m tall. High-temperature
- ferritic/austenitic steel; the 4 MPa
- 9
- Inner reflector r 0.8 m · fuel annulus
- 1.0 m thick (outer fuel r 1.8 m) ·
- outer reflector 0.5 m · core OR 2.3 m ·
- ~8.2 m² annulus · 150-250 t graphite.
- 10
- 11
- 580 °C in at the top, 950 °C out to the
- hot plenum. ΔT 370 °C, core drop under
- 0.15 MPa.
- 12
- 360 mm across flats, ~793 mm tall,
- IG-110 nuclear graphite, Li under 0.1
- 13
- 15-20 mm unit cell, ~50% void,
- hydraulic dia 6-8 mm. Additively
- 14
- 12.5 × 49 mm, ~5,000 TRISO particles at
- 35% packing by volume.
- 15
- 930 µm OD. UO₂ 500 / buffer 100 / IPyC
- 40 / SiC 35 / OPyC 40 µm.
- 16
- The only hot duct in the plant: 950 °C
- 17
- ~2.5 m OD. Turbine (hot, top) /
- 18
- Printed-circuit heat exchanger, ε 0.95,
- Alloy 617 hot side. Without it the
- 19
- Returns helium to 35 °C at compressor
- 20
- in 2-3 weeks.
- 21
- 22
- Cavity floor ~12 m below grade: chimney
- True isometric projection, 30° axes; every horizontal circle is an ellipse of
- constant 1 : √3 minor-to-major ratio. Assembly at one common scale;
- details 12-15 and DETAIL A enlarged, each with its own stated dimensions.
- HELIUM TEMPERATURE · 4 MPa · PR 2.5
- working fluid · 0-1,000 °C domain
- 35
- 195
- 215
- 580
- 600
- 950
- helium. Plot ~30 × 30 m. Water required: none.
- Doppler shuts the core down, 150-250 t of graphite buys hours, and the air RCCS carries the rest away indefinitely.
- Peak fuel ~1,240 °C in normal operation against a 1,600 °C TRISO limit - 360 °C of margin, with no operator action, no power and no water.
- Preliminary design - every value is an estimate awaiting calculation. All values traced to design/00-summary.md and the linked sections.

</details>

### master-scale-cascade-portrait

[master-scale-cascade-portrait.svg](../../../../vhtr/diagrams/master-scale-cascade-portrait.svg)

The zoom-column fields and magnifications are illustration geometry. Its stage fields 30 m to 1 mm span 30,000× (4.48 decades), while the introductory six decades uses the separate 35 µm SiC endpoint (5.93 decades). The local state numbering assigns 1 to the 35 °C state and 4 to 950 °C, unlike §05 and the other cycle figures. Core, fuel and target-state numeric labels otherwise trace to §§02/03/05 and S; section findings record conditional TPMS, chimney and thermal margin claims. The ~80 °C exhaust and 102 columns need a stated basis. Portrait numeric-label inventory compared with landscape by exact normalised label text: 35 portrait-only label occurrences and 70 landscape-only label occurrences. Reflow, axes, annotation indices and callout wording can yield differences; the caption evidence below keeps actual labels visible.

<details>
<summary>Numeric label text</summary>

- - a 950 °C VHTR resolved across six decades
- Every stage is the highlighted region of the one before it. Follow the amber wedges: 30 m of plot down to a 35 µm silicon-carbide shell - and the path the heat takes through all of it.
- 35
- 195
- 580
- 950
- 1240
- 1600
- ×1.5
- ×3.3
- ×14
- ×7.6
- ×55
- 100-150
- 43-70
- ~47 %
- 4.8 %
- 80-100
- 12
- 0
- 1,600 °C
- 1
- exhaust air ≈ 80 °C
- FIELD 30 m · ×1 base scale
- unit 2
- SITE BOUNDARY · 30 × 30 m
- CAVITY 20 × 20 m · 12 m deep
- 15 × 12 m · 8 m tall
- 0
- 10 m
- 2
- 35 → 950 °C direct Brayton
- FIELD 20 m · ×1.5
- ⌀5.5 m
- 1
- 2
- 3
- 4
- 5
- 6
- +8
- 0
- −12
- 5 m
- 20 m of chimney height comes free with the
- direct helium · 4 MPa
- 1
- 35 °C
- 2
- 195 °C
- 3
- 580 °C
- 4
- 950 °C
- 5
- 600 °C
- 6
- 215 °C
- core ΔT 370 °C
- ṁ 52-78 kg/s
- 3
- Annular prismatic · 102 fuel columns
- 580 → 950 °C over 3.0-4.6 m
- FIELD 6 m · ×3.3
- CTRL RODS ×6
- FUEL 8.2 m²
- 0.8
- 1.8
- 2.3
- 2.75 m
- Graphite thermal flywheel: 150-250 t, 3.6 × 10⁸ J/°C -
- 6.5 MW of decay heat raises it just 100 °C in 1.5 hours.
- top plenum · 580 °C
- hot plenum · 950 °C
- 3.0-4.6 m
- 4
- 580 → 950 °C · wall ΔT ≈ 60 °C
- FIELD 0.42 m · ×14
- 360 mm A/F
- ≈ 20 gyroid unit cells across the block
- HELIUM IN · 580 °C
- HELIUM OUT · 950 °C
- 793 mm
- fuel compact columns (Gen 1)
- 793 × 360 mm hexagonal prism, IG-110 graphite.
- ×12.5
- VOID: helium, ≈ 50 %
- 17.5 mm - one unit cell
- Nusselt number 20-40 % above a circular
- tube; j/f ratio 15-30 % better.
- That surplus is what buys a 4 MPa primary
- circuit instead of 7 MPa.
- 15-20 mm
- 6-8 mm
- 30,000-80,000
- 7.5 mm · needs ≥ 3 mm
- 5
- 12.5 × 49 mm · ~5,000 TRISO
- surface ≈ 1,110 °C
- FIELD 55 mm · ×7.6
- 49 mm
- 12.5 mm
- 10 mm
- speck is a 0.93 mm coated pressure vessel.
- 12.5 mm
- 49 mm
- ≈ 5,000
- 35 % vol.
- IG-110 graphite
- 3.0 g
- ²³⁵U at 4.8 %
- 0.14 g
- 0.14 g of ²³⁵U per compact, split
- 5,000 ways. Every particle is its
- bulk helium ≈ 910 °C
- graphite surface ≈ 990 °C
- TRISO surface ≈ 1,110 °C
- kernel centre ≈ 1,240 °C
- 6
- 930 µm · five layers
- 1,240 °C now · 1,600 °C limit
- FIELD 1.0 mm · ×55
- 4.8 % ²³⁵U
- OPyC 40 µm
- SiC 35 µm ★
- IPyC 40 µm
- Buffer 100 µm
- Kernel ⌀500 µm
- UO₂, 4.8 % ²³⁵U
- LAYER STACK - TRUE PROPORTION, 0 → 465 µm RADIUS
- UO₂ kernel · 250 µm radius
- 100 µm
- IPyC 40
- SiC 35
- OPyC 40
- 465 µm radius · ⌀930 µm particle
- 35 µm of CVD β-SiC, intact to 1,600 °C
- 360 °C margin
- 1,240 °C
- 1,600 °C
- 360 °C of headroom - with no operator action, ever.

</details>

### master-scale-cascade

[master-scale-cascade.svg](../../../../vhtr/diagrams/master-scale-cascade.svg)

The zoom-column fields and magnifications are illustration geometry. Its stage fields 30 m to 1 mm span 30,000× (4.48 decades), while the introductory six decades uses the separate 35 µm SiC endpoint (5.93 decades). The local state numbering assigns 1 to the 35 °C state and 4 to 950 °C, unlike §05 and the other cycle figures. Core, fuel and target-state numeric labels otherwise trace to §§02/03/05 and S; section findings record conditional TPMS, chimney and thermal margin claims. The ~80 °C exhaust and 102 columns need a stated basis.

<details>
<summary>Numeric label text</summary>

- A 950 °C VHTR resolved across six decades - one continuous zoom, left to right.
- Every stage is the highlighted region of the one before it: 30 m of plot down to a 35 µm silicon-carbide shell - and the path the heat takes through all of it.
- VHTR DESIGN PROJECT · MASTER SET · SHEET 2 OF 4
- TEMPERATURE KEY · °C · 35-1,600 DOMAIN
- 35
- 195
- 580
- 950
- 1,240
- 1,600
- Preliminary design - every value is an estimate awaiting calculation. All values traced to design/00-summary.md and the linked sections.
- 100-150
- 43-70
- ~47 %
- 950 °C
- 4.8 % ²³⁵U
- 80-100
- 20 × 20 × 20 m
- 1,240 / 1,600 °C
- CORE OUTLET AT 4 MPa
- ENVELOPE, 12 m BELOW GRADE
- ×1.5
- ×3.3
- ×14
- ×7.6
- ×55
- 1
- exhaust air ≈ 80 °C
- FIELD 30 m · ×1 base scale
- SITE BOUNDARY · 30 × 30 m
- CAVITY 20 × 20 m
- 12 m deep
- 15 × 12 m · 8 m tall
- 10 m
- 0
- unit 1
- unit 2
- unit 3
- 10 m
- 1 m
- 100 mm
- 10 mm
- 1 mm
- 1
- 30 m
- 2
- 20 m
- ×1.5
- 3
- 6 m
- ×3.3
- 4
- 0.42 m
- ×14
- 5
- 55 mm
- ×7.6
- 6
- 1.0 mm
- ×55
- overall ×30,000 · 4.5 decades
- 2
- 35 → 950 °C direct Brayton
- FIELD 20 m · ×1.5
- 15 × 12 m · 8 m tall
- ⌀5.5 m
- +8
- 0
- −12
- 5 m
- 20 m of chimney height comes free with the excavation -
- 100-150 MW(th)
- direct helium · 4 MPa
- core ΔT 370 °C
- ṁ 52-78 kg/s
- 1
- 2
- 3
- 4
- 5
- 6
- 1
- 35 °C
- 2
- 195 °C
- 3
- 580 °C
- 4
- 950 °C
- 5
- 600 °C
- 6
- 215 °C
- 3
- Annular prismatic core · 102 columns
- 580 → 950 °C over 3.0-4.6 m
- FIELD 6 m · ×3.3
- CTRL RODS ×6
- FUEL 8.2 m²
- 0.8
- 1.8
- 2.3
- 2.75 m radius
- top plenum · 580 °C
- hot plenum · 950 °C
- 3.0-4.6 m
- Graphite thermal flywheel: 150-250 t,
- 3.6 × 10⁸ J/°C - 6.5 MW of decay heat
- raises it just 100 °C in 1.5 hours.
- 4
- 580 → 950 °C · wall ΔT ≈ 60 °C
- FIELD 0.42 m · ×14
- 360 mm A/F
- ≈ 20 gyroid unit cells across the block -
- 17.5 mm pitch, drawn at true density.
- 793 × 360 mm hexagonal prism, IG-110 nuclear
- HELIUM IN · 580 °C
- HELIUM OUT · 950 °C
- 793 mm
- fuel compact columns (Gen 1)
- DETAIL A - GYROID CELL, ×13.7
- VOID: helium, ≈ 50 %
- 17.5 mm - one gyroid unit cell
- Nusselt number 20-40 % above a circular tube; j/f ratio 15-30 % better.
- That surplus is what buys a 4 MPa primary circuit instead of 7 MPa.
- 15-20 mm
- 6-8 mm
- 30,000-80,000
- 7.5 mm · needs ≥ 3 mm
- 5
- 12.5 × 49 mm · ~5,000 TRISO
- surface ≈ 1,110 °C
- FIELD 55 × 28 mm · ×7.6
- 49 mm
- 12.5 mm
- 10 mm
- size: each speck is a 0.93 mm
- 12.5 mm
- 49 mm
- ≈ 5,000
- 35 % vol.
- IG-110 nuclear graphite
- 3.0 g
- ²³⁵U at 4.8 %
- 0.14 g
- 0.14 g of ²³⁵U per compact,
- split 5,000 ways. Every particle
- bulk helium ≈ 910 °C
- graphite surface ≈ 990 °C
- TRISO surface ≈ 1,110 °C
- kernel centre ≈ 1,240 °C
- 6
- 930 µm · five layers
- 1,240 °C now · 1,600 °C limit
- FIELD 1.0 mm · ×55
- 4.8 % ²³⁵U
- ⌀930 µm · sectioned to the kernel
- FIVE LAYERS, OUTSIDE IN
- OPyC 40 µm
- SiC 35 µm ★
- IPyC 40 µm
- Buffer 100 µm
- Kernel ⌀500 µm
- UO₂, 4.8 % ²³⁵U
- UO₂ kernel · 250 µm
- 100 µm
- IPyC 40 µm
- SiC 35 µm
- OPyC 40 µm
- 465 µm radius · ⌀930 µm particle
- 35 µm of CVD β-SiC, intact to 1,600 °C
- 360 °C margin
- 0 °C - fuel domain
- 1,240 °C · peak fuel
- 1,600 °C · TRISO limit
- 360 °C of headroom - with no operator

</details>

### master-systems-board-portrait

[master-systems-board-portrait.svg](../../../../vhtr/diagrams/master-systems-board-portrait.svg)

The temperatures, nominal pressures and loss targets trace to S and §§05/08. The graphic's constant high/low plateau suppresses the plotted circuit losses and the drawn entropy path is approximate. The ratio-based side densities are ideal-gas examples. The decay-heat fit gives ~0.306 MW at 168 h instead of §05's ~0.25 MW. The hydrogen bar changes from the adjacent 100 MW(th) to the ~130 MW(th) case; cost trajectory repeats the unresolved mature recovery term. The 2-year buffer is §11 capacity and does not match §10's normal one-batch description. The external comparator values lack common cost boundaries. Portrait numeric-label inventory compared with landscape by exact normalised label text: 59 portrait-only label occurrences and 68 landscape-only label occurrences. Reflow, axes, annotation indices and callout wording can yield differences; the caption evidence below keeps actual labels visible.

<details>
<summary>Numeric label text</summary>

- VHTR DESIGN PROJECT · MASTER SYSTEMS BOARD · SHEET 1 OF 1
- Target configuration 950 °C, 100 MW(th) reference case. FOAK 850 °C variant overlaid as a ghost throughout. All values traceable to design/00-summary.md.
- 100-150
- 47-70
- 47%
- 950 °C
- 20×20×20
- MW(e) · 43-65 at 850 °C
- 43% at 850 °C
- 4 MPa · PR 2.5
- metres, 12 m below grade
- 01 PRIMARY CIRCUIT - DIRECT HELIUM BRAYTON
- 100 MW(th) · 52 kg/s He
- TOP (COLD) PLENUM · 580 °C
- ⌀ 1.6 m
- FUEL ANNULUS 1.0 m
- BOTTOM (HOT) PLENUM · 950 °C
- RPV ⌀ 5.5 m · core ⌀ 4.6 m · active height 3.0 m · ~200 t IG-110
- TRISO 4.8% LEU · 4 MW(th)/m³ · core ΔT = 370 °C
- PCHE · true counter-flow · ε = 0.95
- COLD 195 → 580 °C
- HOT 600 → 215 °C
- Each stream changes by exactly 385 K
- - this is what makes 47% possible.
- air-cooled · 215 → 35 °C · no water, no cooling tower
- ~15 °C ISO
- η = 0.90 · 4-6 stages
- SiC/SiC CMC blisk (Ni at 850 °C)
- 3,000-6,000 rpm · freq. converter
- η = 0.88 · pressure ratio 2.5
- 4-6 stages
- ⌀ 2.5 m · single vertical shaft
- total circuit ΔP ~0.30 MPa
- = 7.5% of 4 MPa; core < 0.15
- 950 °C
- 4.00 MPa · core out
- 1
- 600 °C
- 1.60 MPa · turbine out
- 2
- 215 °C
- 1.60 MPa · recup. hot out
- 3
- 35 °C
- 1.60 MPa · compressor in
- 4
- 195 °C
- 4.00 MPa · compressor out
- 5
- 580 °C
- 4.00 MPa · core in
- 6
- 47 MW(e) primary
- A PWR’s secondary side and safety systems are 30-40% of plant cost. Here they
- 0
- 200
- 400
- 600
- 800
- 1000 °C
- 11 px ≡ 59 m³/s - turbine exhaust, 600 °C at 1.6 MPa
- 7 px ≡ 23 m³/s - core inlet, 580 °C at 4 MPa
- 5 px ≡ 12.6 m³/s - compressor discharge, 195 °C at 4 MPa
- crossing, no connection · ① state point (T, P) · ṁ = 52 kg/s everywhere
- 02 T-s DIAGRAM
- s from s = cp ln(T/T4) − R ln(P/P4), cp = 5,193 J/kg·K, R = 2,077 J/kg·K
- 0
- 200
- 400
- 600
- 800
- 1000
- 0
- 1000
- 2000
- 3000
- 4000
- 5000
- 1
- 2
- 3
- 4
- 5
- 6
- 950 °C target · η = 47%
- 850 °C FOAK · η = 43%
- recuperated heat, ε = 0.95
- cold stream +385 K ≡ hot stream −385 K
- Compression 4→5 and expansion 1→2 are drawn between real endpoints, so the
- rightward tilt of each is the actual irreversibility (ηc = 0.88, ηt = 0.90).
- 03 TEMPERATURE MARGIN
- Peak fuel T is a first-principles resistance sum (§05); design target is < 1,200 °C.
- 35 °C
- 200
- 400
- 600
- 800
- 1000
- 1200
- 1400
- 1600
- TRISO COATING FAILURE LIMIT - 1,600 °C
- 360 °C
- 1,240 °C
- 950 °C target
- 460 °C
- 1,140 °C
- 850 °C FOAK
- core outlet 950 °C
- core outlet 850 °C
- core inlet 580 °C
- compressor inlet 35 °C
- Trading 100 °C of core
- outlet buys 100 °C of
- margin and costs 4
- 04 DECAY HEAT vs PASSIVE REMOVAL
- Fit P = 1.8 t−0.346 MW (t in hours) through the §05 values, clamped to 6.5 MW at shutdown.
- 1.8
- 0.9
- 0.6
- 0.25
- 6.5 MW at shutdown (6.5%)
- RCCS passive removal ≈ 2.4 MW (radiative)
- 1.5 h - 200 t graphite +100 °C
- at the initial 6.5 MW
- 0.01
- 0.1
- 1
- 10
- 100
- 0
- 2
- 4
- 6
- time after shutdown - hours, log scale (0.01 h = 36 s; 168 h = 1 week)
- 05 PASSIVE SAFETY - THREE INDEPENDENT MECHANISMS, EACH ON ITS OWN TIMESCALE
- log time, 0.1 s → 1 year
- −2 to −5 ×10⁻⁵ Δk/k per °C
- 1 · DOPPLER
- hours of buffering - 3.6 × 10⁸ J/°C over 150-250 t of graphite
- 36 GJ per 100 °C; the core cannot heat quickly even with zero cooling
- 2 · GRAPHITE
- indefinite - natural draft, 20 m chimney
- 3 · AIR RCCS
- 1.5 h
- 1 s
- 1 min
- 1 hour
- 1 day
- 1 week
- 1 month
- 1 year
- 06 COST TRAJECTORY
- 8% WACC · 40 yr · 92% CF
- Bars: specific capital, $/kW(e), left scale. Line: LCOE, $/MWh, right scale 0-100.
- 5,900
- 5,800
- 3,600
- 3,000
- $326M
- $349M
- $218M
- $180M
- $88
- $85
- $56
- $42
- 0
- 50
- 100
- 0
- 2,000
- 4,000
- 6,000
- 850 °C, Ni
- 950 °C, CMC
- 10th-20th unit
- 50th+ unit
- Context: Vogtle AP1000 ~$13,000/kW(e); Hinkley C ~$12,000; APR1400 (UAE) ~$4,500.
- The 850 °C FOAK costs $23M less than the 950 °C FOAK and carries no blisk risk.
- 07 ENVELOPE
- 20 m
- 20 m
- CONFINEMENT BUILDING - +8 m
- GRADE - human figure 1.8 m
- PRE-CAST CAVITY - −12 m
- REACTOR VESSEL ⌀ 5.5 m
- TURBOMACHINE ⌀ 2.5 m
- RCCS chimney ≈ 20 m - the full
- 08 FUEL CYCLE
- 4.8% LEU
- TRISO, ⌀ 930 μm
- ≈5,000 per compact
- 6-10 BATCHES IN CORE
- 12-month refuel interval
- 6-10 years resident
- 80-100 GWd/tHM
- ~0.41 t HM per year
- 2 years’ buffer
- 45-55
- 80-100 - about 2× an LWR
- 170 (BWXT)
- 0
- 50
- 100
- 150
- Discharge Pu is 30-35%
- Pu-240 - reactor grade,
- 09 OUTPUT
- 47 MW(e) · 47%
- 53 MW rejected to air
- precooler, 215 → 35 °C, no water
- 0
- 25
- 50
- 75
- 100
- 100 MW(th) core, drawn to scale - the whole plate is one bar wide
- 100% of output to the grid
- 43-70 MW(e) across the range
- ~38,000
- kg H₂ per day (950 °C)
- 60,000 kW × 24 h ÷ 38 kWh/kg
- = 37,900 kg/day
- ~35,000 kg/day at 850 °C FOAK
- SOEC 35-40 kWh/kg vs ~50 for PEM;
- S-I thermochemical was rejected: it needs ~850 °C process heat through an intermediate heat exchanger - the
- annular prismatic, ⌀ 4.6 m
- TPMS gyroid, 15-20 mm cell
- TRISO, 4.8% LEU (< 5%)
- phased Ni 850 → SiC/SiC blisk
- All values from design/00-summary.md and the linked sections (§03 core, §04 neutronics, §05 thermal-hydraulics, §07 safety, §08 power conversion, §09 hydrogen, §10 fuel cycle, §11 siting, §12 economics). Preliminary design - every number is an estimate awaiting calculation.

</details>

### master-systems-board

[master-systems-board.svg](../../../../vhtr/diagrams/master-systems-board.svg)

The temperatures, nominal pressures and loss targets trace to S and §§05/08. The graphic's constant high/low plateau suppresses the plotted circuit losses and the drawn entropy path is approximate. The ratio-based side densities are ideal-gas examples. The decay-heat fit gives ~0.306 MW at 168 h instead of §05's ~0.25 MW. The hydrogen bar changes from the adjacent 100 MW(th) to the ~130 MW(th) case; cost trajectory repeats the unresolved mature recovery term. The 2-year buffer is §11 capacity and does not match §10's normal one-batch description. The external comparator values lack common cost boundaries.

<details>
<summary>Numeric label text</summary>

- Whole-design plate · 950 °C, 100 MW(th) reference case; 850 °C FOAK ghosted
- VHTR DESIGN PROJECT · MASTER SET · SHEET 3 OF 4
- 100-150
- 43-70
- ~47 %
- 950 °C
- 4.8 % ²³⁵U
- 80-100
- 20 × 20 × 20 m
- 1,240 / 1,600 °C
- CORE OUTLET AT 4 MPa
- ENVELOPE, 12 m BELOW GRADE
- 01 PRIMARY CIRCUIT - DIRECT HELIUM BRAYTON
- 100 MW(th) · 52 kg/s He
- TOP (COLD) PLENUM · 580 °C
- ⌀ 1.6 m
- FUEL ANNULUS 1.0 m
- BOTTOM (HOT) PLENUM · 950 °C
- Reactor vessel ⌀ 5.5 m · core ⌀ 4.6 m · active height 3.0 m
- ~200 t IG-110 nuclear graphite · TRISO 4.8% LEU · 4 MW(th)/m³ · core ΔT = 370 °C
- PCHE · true counter-flow · ε = 0.95
- COLD 195 → 580 °C
- HOT 600 → 215 °C
- exactly 385 K - this is
- what makes 47% possible.
- air-cooled · 215 → 35 °C · no water, no cooling tower
- ~15 °C ISO
- η = 0.90 · 4-6 stages
- SiC/SiC CMC blisk (Ni at 850 °C)
- 3,000-6,000 rpm · freq. converter
- η = 0.88 · pressure ratio 2.5
- 4-6 stages
- ⌀ 2.5 m · single vertical shaft
- total circuit ΔP ~0.30 MPa
- = 7.5% of 4 MPa; core < 0.15
- 950 °C
- 4.00 MPa · core out
- 1
- 600 °C
- 1.60 MPa · turbine out
- 2
- 215 °C
- 1.60 MPa · recup. hot out
- 3
- 35 °C
- 1.60 MPa · compressor in
- 4
- 195 °C
- 4.00 MPa · compressor out
- 5
- 580 °C
- 4.00 MPa · core in
- 6
- 47 MW(e) primary
- A PWR’s secondary side and safety systems are 30-40% of plant cost. Here they
- 0
- 200
- 400
- 600
- 800
- 1000 °C
- 11 px ≡ 59 m³/s - turbine exhaust, 600 °C at 1.6 MPa
- 7 px ≡ 23 m³/s - core inlet, 580 °C at 4 MPa
- 5 px ≡ 12.6 m³/s - compressor discharge, 195 °C at 4 MPa
- crossing, no connection · ① state point (T, P) · ṁ = 52 kg/s everywhere
- 02 T-s DIAGRAM
- s from s = cp ln(T/T4) − R ln(P/P4), with
- cp = 5,193 J/kg·K and R = 2,077 J/kg·K
- 0
- 200
- 400
- 600
- 800
- 1000
- 0
- 1000
- 2000
- 3000
- 4000
- 5000
- 1
- 2
- 3
- 4
- 5
- 6
- 950 °C target · η = 47%
- 850 °C FOAK · η = 43%
- recuperated heat, ε = 0.95
- cold stream +385 K ≡
- hot stream −385 K
- Compression 4→5 and expansion 1→2 are drawn
- (ηc = 0.88, ηt = 0.90).
- 03 TEMPERATURE MARGIN
- resistance sum (§05); design target is < 1,200 °C.
- Column is linear in fuel temperature, 0 - 1,600 °C.
- TRISO COATING FAILURE LIMIT - 1,600 °C
- 0
- 200
- 400
- 600
- 800
- 1000
- 1200
- 1400
- 1600
- 360 °C
- 1,240 °C
- 950 °C
- 460 °C
- 1,140 °C
- 850 °C
- core outlet 950 °C
- core outlet 850 °C
- core inlet 580 °C
- compressor inlet 35 °C
- Trading 100 °C of
- 100 °C of margin
- and costs 4 points
- 04 DECAY HEAT vs RCCS
- RCCS = Reactor Cavity Cooling System. Fit P = 1.8 t−0.346
- MW (t in hours) through §05, clamped to 6.5 MW at shutdown.
- 1.8
- 0.9
- 0.6
- 0.25
- 6.5 MW at shutdown (6.5%)
- RCCS passive removal ≈ 2.4 MW
- 1.5 h - 200 t
- graphite +100 °C at
- the initial 6.5 MW
- 0.01
- 0.1
- 1
- 10
- 100
- 0
- 2
- 4
- 6
- (0.01 h = 36 s; 168 h = 1 week)
- 06 COST TRAJECTORY
- 8% WACC · 40 yr · 92% CF. Bars: specific capital,
- $/kW(e), left scale. Line: LCOE, $/MWh, right scale 0-100.
- 5,900
- 5,800
- 3,600
- 3,000
- $326M
- $349M
- $218M
- $180M
- $88
- $85
- $56
- $42
- 0
- 50
- 100
- 0
- 2,000
- 4,000
- 6,000
- 850 °C, Ni
- 950 °C, CMC
- 10th-20th
- 50th+ unit
- Context: Vogtle AP1000 ~$13,000/kW(e); Hinkley C
- ~$12,000; APR1400 (UAE) ~$4,500. The 850 °C FOAK
- costs $23M less than the 950 °C FOAK and carries no
- 05 PASSIVE SAFETY
- three mechanisms · log time, 0.1 s → 1 year
- 1 · DOPPLER
- −2 to −5 × 10⁻⁵ Δk/k per °C - a material response, not a system
- 2 · GRAPHITE
- 3.6 × 10⁸ J/°C over 150-250 t of graphite = 36 GJ per 100 °C;
- 3 · AIR RCCS
- 20 m chimney; no pumps, no valves, no power - air is always available
- 1.5 h
- 1 s
- 1 hour
- 1 week
- 1 year
- 1 min
- 1 day
- 1 month
- 07 ENVELOPE
- elevation, 6.2 px/m
- 20 × 20 × 20 m envelope, 12 m below grade.
- 20 m
- 20 m
- +8 m; low-leakage, not
- GRADE - figure is 1.8 m
- PRE-CAST CAVITY, −12 m
- REACTOR VESSEL ⌀ 5.5 m
- ⌀ 2.5 m
- RCCS chimney ≈ 20 m
- 08 FUEL CYCLE
- 4.8% LEU
- TRISO, ⌀ 930 μm
- ≈5,000 per compact
- 6-10 BATCHES IN CORE
- 12-month refuel interval
- 6-10 years resident
- 80-100 GWd/tHM
- ~0.41 t HM per year
- 2 years’ buffer
- 45-55
- 80-100 - about 2× an LWR
- 170 (BWXT)
- 0
- 50
- 100
- 150
- Discharge Pu is 30-35% Pu-240
- SiC on millions of sub-mm
- Twice an LWR’s burnup on less than half its enrichment headroom: a 12-month
- cycle, ~0.41 t of heavy metal a year, and no wet handling anywhere in the chain.
- 09 OUTPUT
- 100 MW(th) core, drawn to scale - the whole panel is one bar wide
- 47 MW(e) · 47%
- 53 MW rejected to air
- precooler, 215 → 35 °C, no water
- 0
- 25
- 50
- 75
- 100
- 100% of output to the grid
- 43-70 MW(e); 43-65 at the 850 °C FOAK
- ~38,000
- (950 °C)
- 60,000 kW × 24 h ÷ 38 kWh/kg = 37,900 kg/day
- ~35,000 kg/day at 850 °C FOAK
- SOEC 35-40 kWh/kg vs ~50 for PEM; precooler
- S-I thermochemical was rejected: it needs ~850 °C process heat through an
- annular prismatic core, ⌀ 4.6 m
- gyroid, 15-20 mm cell
- TRISO, 4.8% LEU (< 5%)
- phased Ni 850 → SiC/SiC CMC blisk
- Preliminary design - every value is an estimate awaiting calculation. All values traced to design/00-summary.md and the linked sections. (§03 core, §04 neutronics, §05 thermal-hydraulics, §07 safety, §08 power conversion, §09 hydrogen, §10 fuel cycle, §11 siting, §12 economics.)

</details>
