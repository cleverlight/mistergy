# VHTR 05 · Thermal-Hydraulics

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/05-thermal-hydraulics.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- Using the printed ideal-gas inputs, 4 MPa helium densities are approximately 6.25, 2.26 and 1.57 kg/m³ at 35, 580 and 950 °C. The 6.4 kg/m³ entry is high for its stated ideal-gas equation. The other entries round consistently.
- The stated pressure ratio, efficiencies, gamma and base inlet produce roughly 612/190/591/211 °C for target turbine outlet/compressor outlet/core inlet/precooler inlet in a constant-Cp lossless model. The printed table gives 600/195/580/215 °C. The same no-loss model gives roughly 51% target and 47% FOAK gross idealised cycle efficiency, before pressure drop and generator/auxiliary losses. The reported ~47% and ~43% net figures therefore need a loss budget and common state-point source.
- The mass-flow values follow the printed core-rise estimates and Cp. The peak temperature sum 910 + 80 + 60 + 60 + 20 + 110 = 1,240 °C closes, but each resistance term remains conditional on geometry and flux.
- The cited 20-40% Nu gain and 15-30% j/f gain do not alone show that a 1.75× same-geometry pressure penalty is offset. The comparison changes the heat-transfer geometry and needs paired absolute pressure/heat-transfer curves and boundary conditions.
- Substitution into line 220's stated radiation equation gives roughly 14.8 kW/m², or 2.96 MW for 200 m², using its stated effective ε = 0.85. The text's ~12 kW/m² and 2.4 MW need a stated additional view/emissivity factor, and the printed expression confuses flux and total heat units. The air-side removal and peak fuel temperature require distinct checks.
- The 100 MW(t) decay-heat curve lacks a selected model and irradiation history. Its initial percentage is not a universal instantaneous heat value for the whole power range; §§07 and 11 make different claims about what the RCCS must handle immediately and what the graphite first buffers.
- HTTR's published LOFC test retained pressure. It does not verify the quoted depressurised test or validate the proposed air RCCS.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 9-17 | Helium properties and Prandtl comparison | unverifiable | The manuscript supplies an ideal-gas formula. The property values lack evaluated state points, property model and uncertainty. NIST provides a route to a marked calculation. [NIST helium property calculator](https://webbook.nist.gov/cgi/fluid.cgi?ID=C7440597&Action=Page) |
| 81 | HTTR / GT-MHR top-down active-core path | verified | The heritage design reports show cooling through active channels from upper to lower core after inlet routing. Downflow does not make all plenums and internals equivalent. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf), [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 122-129 | Published gyroid TPMS performance ranges | unverifiable | The named bibliography includes a lattice-frame study and several mismatched or unpinned entries. A recent original gyroid study exists, but no cited matched set establishes both stated performance bands over the full Reynolds window in nuclear graphite/helium. [Original study](https://www.sciencedirect.com/science/article/pii/S135943112400070X), [Lattice-frame study](https://www.sciencedirect.com/science/article/pii/S0017931016342429) |
| 140, 166 | Dittus-Boelter and unspecified TPMS correlation | unverifiable | The name identifies a developed turbulent tube correlation. The report does not give the particular version, coefficient/hydraulic-diameter convention or a justified gyroid correction. |
| 229 | HTTR DLOFC no-TRISO-failure demonstration | wrong | JAEA's published LOFC description is for a retained-pressure test with user-specific cooling-system boundary conditions. This does not confirm the claimed depressurised experiment. [JAEA experimental summary](https://www.jaea.go.jp/04/o-arai/nhc/en/research/httr/httr_research02.html), [JAEA 100% power result](https://jopss.jaea.go.jp/search/servlet/search?5084656=&language=1) |
| 229 | RELAP5 / THERMIX tools | verified | RELAP5-3D is a documented thermal-hydraulics family. No exact code version or transient file was reported, and the named alternative has no selected version. [INL RELAP5-3D](https://inl.gov/relap53d/relap5-3d-faq/) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 9 | Specific heat Cp  /  5,193 J/(kg·K)  /  Constant; independent of T and P | S49-50 and ideal gas or property correlations; other properties local |
| 10 | Prandtl number Pr  /  ~0.66  /  Weakly temperature-dependent; close to air (0.71) | S49-50 and ideal gas or property correlations; other properties local |
| 11 | Density at 4 MPa, 35°C  /  6.4 kg/m³  /  ρ = PM/RT; M = 4.003 g/mol | S49-50 and ideal gas or property correlations; other properties local |
| 12 | Density at 4 MPa, 580°C  /  2.3 kg/m³  /  Core inlet condition | S49-50 and ideal gas or property correlations; other properties local |
| 13 | Density at 4 MPa, 950°C  /  1.6 kg/m³  /  Core outlet condition | S49-50 and ideal gas or property correlations; other properties local |
| 14 | Dynamic viscosity at 700°C  /  ~4.1 × 10⁻⁵ Pa·s  /  Increases with temperature (kinetic theory) | S49-50 and ideal gas or property correlations; other properties local |
| 15 | Thermal conductivity at 700°C  /  ~0.37 W/(m·K)  /  High for a gas; aids convective heat transfer | S49-50 and ideal gas or property correlations; other properties local |
| 17 | The Prandtl similarity with air (Pr_He ≈ 0.66 vs Pr_air ≈ 0.71) means heat transfer measurements from air-flow test rigs translate directly to helium service with a correction factor of (0.66/0.71)^0.4 ≈ 0.97 - essentially unity. This is the physical basis for air-loop validation of core thermal-hydraulic designs (§03). | S49-50 and ideal gas or property correlations; other properties local |
| 27 | 1  /  Core outlet / turbine inlet  /  950 °C  /  Design requirement | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 28 | 2  /  Turbine outlet / recuperator hot inlet  /  ~600 °C  /  η_turbine = 0.90, PR = 2.5 | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 29 | 3  /  Recuperator hot outlet / precooler inlet  /  ~215 °C  /  ε_recuperator = 0.95 | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 30 | 4  /  Precooler outlet / compressor inlet  /  35 °C  /  Air-cooled precooler target | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 31 | 5  /  Compressor outlet / recuperator cold inlet  /  ~195 °C  /  η_compressor = 0.88, PR = 2.5 | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 32 | 6  /  Recuperator cold outlet / core inlet  /  ~580 °C  /  ε_recuperator = 0.95 | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 34 | Core temperature rise: 950 − 580 = 370 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 38 | ### FOAK Variant: 850 °C Core Outlet | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 40 | The FOAK units operate with a metallic turbine at 850 °C (see §08 phased strategy). The nuclear island is identical; only the turbomachine and recuperator material differ. The temperature chain recalculates as: | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 42 | Point  /  Location  /  950 °C Target  /  850 °C FOAK | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 44 | 1  /  Core outlet / turbine inlet  /  950 °C  /  850 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 45 | 2  /  Turbine outlet / recuperator hot inlet  /  ~600 °C  /  ~540 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 46 | 3  /  Recuperator hot outlet / precooler inlet  /  ~215 °C  /  ~210 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 47 | 4  /  Precooler outlet / compressor inlet  /  35 °C  /  35 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 48 | 5  /  Compressor outlet / recuperator cold inlet  /  ~195 °C  /  ~190 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 49 | 6  /  Recuperator cold outlet / core inlet  /  ~580 °C  /  ~520 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 50 | Core ΔT  /  370 °C  /  330 °C | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 51 | Net cycle efficiency  /  ~47%  /  ~43% | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 55 | Thermal power  /  950 °C mass flow  /  850 °C mass flow | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 57 | 100 MW(th)  /  52 kg/s  /  58 kg/s | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 58 | 125 MW(th)  /  65 kg/s  /  73 kg/s | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 59 | 150 MW(th)  /  78 kg/s  /  87 kg/s | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 61 | The higher mass flow at 850 °C increases Reynolds number and heat transfer coefficient, partially offsetting the narrower temperature margin. Peak fuel temperature at 850 °C outlet is ~1,140 °C, giving a margin of ~460 °C to the TRISO 1,600 °C limit - substantially more comfortable than the 360 °C margin at 950 °C. | S19-21,28-37,45-46,56-58 and §08; intermediate row arithmetic; cycle discrepancy |
| 73 | 100 MW(th)  /  52 kg/s | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 74 | 125 MW(th)  /  65 kg/s | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 75 | 150 MW(th)  /  78 kg/s | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 81 | Cool helium (580 °C) enters the top plenum, flows downward through the fuel channels, and exits via the bottom hot plenum at 950 °C. This keeps the vessel top head (and its penetrations, instrumentation, and control rod drive mechanisms) at the cooler inlet temperature - a significant engineering advantage for sealing and materials. The same flow configuration is used in the HTTR and GT-MHR. | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 84 | TOP HEAD (cool, ~580°C) ← helium inlet | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 89 | │ TOP REFLECTOR │ 580°C | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 92 | │ │ FUEL ANNULUS │ │ 580→950°C | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 97 | │ BOTTOM REFLECTOR │ 950°C | S30-34,45-46,132 and mass flow equation; heritage citations below |
| 105 | ### The 4 MPa Challenge | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 107 | At 4 MPa (vs. 7 MPa), helium density is lower by a factor of 4/7 = 0.57. For the same mass flux G = ṁ/A through a given channel cross-section, the velocity is higher and the Reynolds number (Re = GD/μ) is unchanged - meaning the Nusselt number and heat transfer coefficient are the same. However: | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 111 | ΔP/L ∝ f × G² / (2ρD) | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 114 | At the same mass flux and channel geometry, lower density → 1.75× higher pressure drop than at 7 MPa. This is the thermal-hydraulic cost of the lower operating pressure. For a given pumping power budget, we must either: | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 118 | The TPMS approach addresses this directly. It is not cosmetic - it is the mechanism that makes 4 MPa operation thermally and hydraulically viable within the 20 m envelope. | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 122 | Published experimental and computational data on gyroid TPMS channels in turbulent flow (Re = 10,000-100,000) consistently show: | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 124 | Nusselt number 20-40% higher than a circular tube at the same Reynolds number | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 125 | Colburn j-factor / friction factor ratio (j/f) 15-30% better than circular tubes - meaning more heat transfer per unit pumping power | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 129 | The net effect at 4 MPa: the TPMS geometry recovers the pressure-drop penalty of lower density, and delivers better heat transfer per unit core volume than conventional circular channels would at 7 MPa. The 4 MPa + TPMS combination is thermally superior to 7 MPa + circular channels. | S43,204 and provisional scaling equation; external ranges lack matched evidence |
| 137 | TPMS unit cell size L  /  15-20 mm  /  Sets hydraulic scale; must fit ≥ 3 TRISO diameters across solid walls | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 138 | Hydraulic diameter D_h  /  ~6-8 mm  /  Approximately 0.4L for gyroid at 50% void fraction | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 139 | Void fraction (helium domain)  /  ~50%  /  Balanced against fuel loading requirement | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 140 | Reynolds number at design flow  /  ~30,000-80,000  /  Turbulent; Dittus-Boelter / TPMS correlation applies | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 141 | Core pressure drop (target)  /  < 0.15 MPa  /  < 4% of circuit pressure; minimises pumping loss | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 143 | The unit cell size of 15-20 mm is set by the TRISO particle size constraint from §02: minimum solid wall thickness must accommodate at least 3 particle diameters (~3 mm) with adequate graphite coverage around each particle. A unit cell of 15 mm gives wall thickness ~7.5 mm - comfortable margin. | S47,98-101 and §02:135; hydraulic and wall geometry assumptions |
| 161 | At the axial and radial hot spot (core mid-plane, outer face of fuel annulus), with local power peaking factor ~1.5: | S35-37 and local resistance sum; separate constituent values not summarised |
| 165 | Bulk helium at hot spot  /  910 °C  /  Helium outlet 950°C, hot spot near outlet | S35-37 and local resistance sum; separate constituent values not summarised |
| 166 | Helium film (TPMS surface to bulk)  /  ~80 °C  /  From TPMS Nu correlation at design Re | S35-37 and local resistance sum; separate constituent values not summarised |
| 167 | TPMS graphite wall to compact surface  /  ~60 °C  /  k_graphite ~15 W/(m·K), wall thickness ~7 mm | S35-37 and local resistance sum; separate constituent values not summarised |
| 168 | Matrix graphite (compact)  /  ~60 °C  /  k_matrix ~10 W/(m·K), path to nearest TRISO | S35-37 and local resistance sum; separate constituent values not summarised |
| 169 | TRISO coatings (OPyC + SiC + IPyC)  /  ~20 °C  /  Thin layers, reasonable conductivity | S35-37 and local resistance sum; separate constituent values not summarised |
| 170 | Buffer + UO₂ kernel  /  ~110 °C  /  Buffer is porous PyC, lower conductivity | S35-37 and local resistance sum; separate constituent values not summarised |
| 171 | Total - peak fuel temperature  /  ~1,240 °C  /  Sum of above | S35-37 and local resistance sum; separate constituent values not summarised |
| 173 | Margin to TRISO failure limit: 1600 − 1,240 = 360 °C | S35-37 and local resistance sum; separate constituent values not summarised |
| 175 | This is a substantial margin. The first-principles estimate of ~1,240 °C is conservative - the design target is to push peak fuel temperature below 1,200 °C through TPMS geometry optimisation that reduces the film and wall ΔT terms. Even at the pre-optimisation estimate, the 360°C residual margin provides confidence for the accident analysis. | S35-37 and local resistance sum; separate constituent values not summarised |
| 181 | Reducing the helium film ΔT from ~80°C to ~50°C (achievable with better TPMS geometry) reduces peak fuel temperature by 30°C. Reducing graphite wall thickness (finer TPMS unit cell) reduces the wall conduction ΔT. Both improvements are within reach of the computational optimisation programme, pushing the normal-operation peak below 1,200°C with margin. | S35-37 and local resistance sum; separate constituent values not summarised |
| 189 | Time after shutdown  /  Decay heat (100 MW(th) core) | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 191 | 0 s (immediate)  /  ~6.5 MW (6.5%) | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 192 | 1 hour  /  ~1.8 MW | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 193 | 8 hours  /  ~0.9 MW | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 194 | 24 hours  /  ~0.6 MW | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 195 | 1 week  /  ~0.25 MW | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 199 | The core graphite mass is approximately 150-250 tonnes (fuel blocks + reflector blocks). At a specific heat of ~1,800 J/(kg·K) at operating temperature, the thermal capacitance is: | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 202 | C = 200,000 kg × 1,800 J/(kg·K) = 3.6 × 10⁸ J/°C | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 205 | To raise this mass by 100 °C requires 3.6 × 10¹⁰ J = 36 GJ. At the initial decay heat rate of 6.5 MW, the time to heat the graphite mass by 100 °C is: | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 208 | t = 36 × 10⁹ / 6.5 × 10⁶ = ~5,500 s ≈ 1.5 hours | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 211 | The graphite mass buys hours of time before temperatures rise significantly. By the time the core has heated by 200-300°C, the decay heat has dropped to ~1-2 MW - well within the passive RCCS removal capacity. | S129 and 162-166, with local time sequence and thermal mass arithmetic |
| 221 | With vessel outer wall at ~500°C (773K) and liner at ~200°C (473K), emissivity 0.85: | S156,161 and local cavity radiation equation; printed result differs |
| 222 | Q_rad ≈ 5.67×10⁻⁸ × 0.85 × A × (773⁴ − 473⁴) ≈ 12,000 × A W/m² | S156,161 and local cavity radiation equation; printed result differs |
| 223 | For a vessel outer surface area of ~200 m²: Q_rad ≈ 2.4 MW | S156,161 and local cavity radiation equation; printed result differs |
| 225 | Natural convection in the RCCS air annulus - rises with temperature difference and chimney height (20 m effective chimney, see §07 and §11) | S156,161 and local cavity radiation equation; printed result differs |
| 229 | The combination is sufficient to limit peak fuel temperature below 1,600°C. Quantitative confirmation requires a transient thermal-hydraulic simulation (RELAP5, THERMIX, or equivalent). The HTTR has demonstrated this experimentally: DLOFC tests confirmed no TRISO failures with the passive cooling system operating. | S156,161 and local cavity radiation equation; printed result differs |
| 244 | Core pressure drop: target < 0.15 MPa | S43,47-48 and local loss budget |
| 245 | Cross-vessel duct losses: ~0.02 MPa | S43,47-48 and local loss budget |
| 246 | Recuperator pressure drop: ~0.05 MPa (each side) | S43,47-48 and local loss budget |
| 247 | Precooler pressure drop: ~0.03 MPa | S43,47-48 and local loss budget |
| 249 | Total circuit pressure drop (excluding turbomachine): ~0.30 MPa | S43,47-48 and local loss budget |
| 250 | This represents ~7.5% of the 4 MPa circuit pressure - acceptable but should be minimised. Each 0.01 MPa of unnecessary pressure drop reduces net electrical output slightly. | S43,47-48 and local loss budget |
| 252 | The TPMS channel optimisation (§03) specifically targets minimising pressure drop while maximising heat transfer - this is the j/f ratio optimisation that makes the 4 MPa design work. | S43,47-48 and local loss budget |
| 270 | DLOFC transient simulation - confirm peak fuel temperature below 1,600°C with time-accurate decay heat and RCCS model | Local numerical context or label. Canonical or external derivation not established. |
| 272 | Core pressure drop optimisation - TPMS geometry iteration to meet < 0.15 MPa target | Local numerical context or label. Canonical or external derivation not established. |

## Figure trace

This section has no linked SVG. Inline sketches or show-your-work blocks begin at lines 67, 83, 110, 151, 201, 207. Their quantitative labels are included in the line ledger.
