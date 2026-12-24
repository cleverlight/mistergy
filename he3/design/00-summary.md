# He-3 Programme - Design Summary

**All key numbers consolidated. Start here.** Every figure quoted anywhere in `he3/design/` comes from this page. If a section disagrees with this page, this page is wrong or the section is - either way it is a defect, so report it rather than reconciling it locally.

Companion to the VHTR set's [`../../vhtr/design/00-summary.md`](../../vhtr/design/00-summary.md).

---

## 1. What this programme is

**It is a gamma-ray source and photonuclear instrument programme, built on a coherently combined laser array whose alignment is maintained by a learned controller.**

It did not start that way. It began as a scheme to produce helium-3 by photodisintegrating helium-4, and that mission has been assessed, reassigned and then closed outright on 2026-09-11. At the array's power the energy balance does not close: even with every efficiency at its physical maximum, 5 kW leaves a factor of 7.6 × 10⁴. [03-feasibility](03-feasibility.md) carries the argument and [11-alternative-routes](11-alternative-routes.md) carries the lithium-6 scenario, which is now a recorded finding rather than work this programme takes on. The production claim is the thing that failed; the array, the control problem and the gamma source it can drive are what the programme is now for, and none of them are weakened by the failure.

Ranked by confidence that the work is worth doing:

1. **AI-driven coherent beam alignment.** An unsolved problem at scale and valuable to any coherent array. The plan is to build a simulator, generate a synthetic training set and train a network to estimate beam phases. The bill of materials still needs finalising. The reference bench estimate comes in under the $20k cap.
2. **A high-flux quasi-monochromatic gamma source** driven by a fibre-laser-driven wakefield stage.
3. **Independently checking the published ⁴He(γ,n)³He cross-section spread.** At 26.5 MeV the cited laser-Compton active-target central values differ by 2.26 / 0.8 = 2.825; a new measurement would need to state how it checks the existing data.
4. **Helium-3 production.** Not by this route.

## 2. The reaction

| Quantity | Value | Note |
|---|---|---|
| Target reaction | ⁴He(γ,n)³He | helium-4 plus a photon gives helium-3 plus a free neutron |
| **(γ,n) separation energy** | **20.578 MeV** | mass difference for the reaction; stationary-target photon threshold is about 20.635 MeV after recoil |
| (γ,p) separation energy | 19.814 MeV | competing channel, gives **tritium** plus a proton, not helium-3; stationary-target photon threshold is about 19.867 MeV |
| (γ,d) separation energy | 23.847 MeV | competing channel, two deuterons; stationary-target photon threshold is about 23.923 MeV |
| Energy per reaction at the (γ,n) separation energy | 3.297 × 10⁻¹² J | 20.578 MeV; the recoil-corrected stationary-target threshold is slightly higher |
| Measured (γ,n) central values, 26-28 MeV | **0.8 mb to 2.26 mb** | Shima et al., EXFOR M0680003, 0.8 mb at 26.5 MeV, and Murata et al., EXFOR K2755002, 2.26 mb at 26.5 MeV. 2.26 / 0.8 = 2.825. [02](02-nuclear-physics.md) §4.3 |
| Working (γ,n) cross-section | **1.3 mb** | inside the measured range. Every rate table multiplies by this. It is not itself an EXFOR point |
| Absolute photon-flux and spectrum precision requirement | **better than a factor of two** | [01-overview](01-overview.md) G-6. The measured discrepancy of 2.825 does not relax this requirement |
| Recommended operating band | **25-27 MeV**, design point 26 MeV | [02-nuclear-physics](02-nuclear-physics.md) §5 |
| Products | ³He (stable) + 1 neutron | the neutron is a shielding and activation problem, not a free good |

**Two corrections to the originating concept note, both load-bearing.** It gave the helium-3 channel's separation energy as 19.8 MeV and the peak cross-section as 8 mb. 19.814 MeV is the *proton-channel separation energy*, which produces tritium rather than helium-3; the helium-3 channel's separation energy is 20.578 MeV, with a stationary-target photon threshold near 20.635 MeV after recoil. Helium-4 is also anomalously *weak* in the giant dipole resonance region. The measured central values there run from 0.8 mb to 2.26 mb, and the rate tables use 1.3 mb as a working value inside that range. The concept note's 8 mb sits above it: 8 / 1.3 = 6.15 against the working value, and 8 / 2.26 = 3.54 at the highest central value. The evaluated helium-4 data and the reported measurements are listed in [references](../references.md).

**There is no photon energy at which only the helium-3 channel is open.** The proton channel opens 0.764 MeV lower in separation energy and stays open everywhere above it, so tritium is always co-produced and the design variable is the tritium-to-helium-3 branching ratio, never its elimination. Section 02's phase-space model estimates roughly 5 tritium per helium-3 at 21 MeV, falling to about 1.2 near the cross-section peak. These are model estimates, not measured branching ratios.

## 3. Laser array specification

**The originating array reference case is retained as the roadmap's illustrative budget basis.** It is not an established or priced cost floor. [04-laser-array](04-laser-array.md) records route (a) as an unadopted technical recommendation for fibre. The programme closed the channel-count decision on 25 November 2026 and dropped the restaging work.

| Parameter | Reference case (unpriced budget basis) | Technical recommendation ([04](04-laser-array.md) route (a)) |
|---|---|---|
| Channel count | 100-500 | **~10,000-50,000** |
| Per-channel pulse energy | 0.10 J | **~1 mJ** |
| Per-channel average power | 10 W | ~0.1 W |
| Total average power | 1-5 kW | 1-5 kW (unchanged) |
| Repetition rate | 100 Hz | 100 Hz |
| Pulse duration | 100 fs | 100 fs |
| Array pulse energy | 10 J (100 ch) / 50 J (500 ch) | 10 J (10,000 ch) / 50 J (50,000 ch) |
| Peak power | 100 TW / 500 TW | 100 TW / 500 TW |
| Fibre feasibility | **Above the estimated per-channel limit** | Per-channel pulse energy is in the range assessed for fibre. Array arrangement and alignment remain unverified |

The recommended range is the channel count [04](04-laser-array.md) §2.3 already gives for the two array energies. At the nominal ~1 mJ per channel and 100 Hz, 10,000 channels supply 1 kW, not 5 kW:

```
  10,000 × 0.001 J = 10 J
  10 J × 100 Hz = 1,000 W
  50,000 × 0.001 J = 50 J
  50 J × 100 Hz = 5,000 W
```

**Why the reference case fails.** 0.10 J in 100 fs per element is roughly 100× more pulse energy than fibre chirped-pulse amplification delivers. Section 04 works the B-integral and facet-damage limits independently and both land near ~0.6 mJ. That is a design estimate, not a demonstrated physical ceiling. Both cases have the same total average power and give the same feasibility figures. Channel count is expected to be a major capital driver, though neither case is priced, and the alignment problem gets harder at 10⁴ independent phases, which makes the control work more valuable.

Section 04 also records that the obvious escape - lengthening the compressed pulse - does not work: the amplifier sees the stretched nanosecond pulse, so it relieves only the compressor, and it hurts the wakefield stage by forcing lower plasma density and higher matched power.

| Focal intensity, reference case | 1 µm spot | 3 µm spot |
|---|---|---|
| 100 channels | 1.3 × 10²² W/cm² | 1.4 × 10²¹ W/cm² |
| 500 channels | 6.4 × 10²² W/cm² | 7.1 × 10²¹ W/cm² |

**Third correction to the concept note.** It quoted ~10²⁴ W/cm². The stated power, repetition rate, pulse duration and diffraction-limited 1 µm spot give 1.3 × 10²² W/cm² for the 100-channel case, about 80× lower. The N² comparison is against one beamlet filling one sub-aperture. Against one ideal beam filling the same full aperture at equal total power, the ideal gain is unity; coherent combining does not add available power.

## 4. Production rate

### 4.1 Absolute ceiling

Assumes **100% conversion of laser light into threshold-energy gammas and 100% of those gammas causing a reaction**. Neither is approachable; this is a bound, not an estimate.

| Gamma power at threshold | Reactions/s | He-3 out |
|---|---|---|
| 1 kW | 3.03 × 10¹⁴ | 0.131 mg/day (0.048 g/yr) |
| 5 kW | 1.52 × 10¹⁵ | 0.656 mg/day (0.240 g/yr) |

### 4.2 Canonical conditional rate

Chain: array average power × laser-to-gamma conversion × target reacting fraction, into a liquid He-II target (reacting fraction 2.83 × 10⁻³).

| Array | Conversion | Reactions/s | He-3 out |
|---|---|---|---|
| 1 kW | 10⁻⁴ | 8.58 × 10⁷ | 1.36 × 10⁻⁸ g/yr (13.6 ng/yr) |
| **5 kW** | **10⁻⁴** | **4.29 × 10⁸** | **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)** |
| 5 kW | 10⁻⁵ | 4.29 × 10⁷ | 6.78 × 10⁻⁹ g/yr (6.8 ng/yr) |

**The 5 kW, 10⁻⁴ row is the canonical conditional case.** It assumes the 20.578 MeV separation-energy photon basis, 1.3 mb working cross-section, 10⁻⁴ laser-to-gamma energy conversion and the listed He-II reacting fraction. It gives 4.29 × 10⁸ reactions/s and 6.78 × 10⁻⁸ g/yr. This is a model estimate, not a measured rate or an expected facility output.

**Correction, recorded because it was wrong in this set's first draft.** Several sections stated the conditional output as "~10⁻⁹ of the ceiling", giving 0.24 ng/yr and 3.03 × 10⁵ reactions/s. That applied the shortfall against the 50-100 g/day *target* to the *ceiling* instead, which is the wrong denominator and wrong by a factor of about 280. The canonical conditional rate is **2.83 × 10⁻⁷ of the ceiling**. The verdict does not move: the shortfall against the target is unchanged at 2.7 × 10¹¹.

### 4.3 Against the originating target

| Target | Reactions/s needed | Absorbed power on the separation-energy basis |
|---|---|---|
| 50 g/day | 1.16 × 10²⁰ | **381 MW** |
| 100 g/day | 2.31 × 10²⁰ | **762 MW** |

A 1-5 kW array is short of its stated 50-100 g/day target by roughly 10⁵ **at the separation-energy floor**, before any efficiency. The **canonical conditional** shortfall is **2.7 × 10¹¹**, using the assumptions above and the 50 g/day lower target. At the upper measured central value, 2.26 mb, the same case and the separately labelled optimistic case (10⁻² conversion efficiency in [03-feasibility](03-feasibility.md)) are:

```
  8 / 1.3 = 6.15
  8 / 2.26 = 3.54
  2.26 / 0.8 = 2.825
  2.7 × 10¹¹ × 1.3 / 2.26 = 1.55 × 10¹¹
  2.7 × 10⁹ × 1.3 / 2.26 = 1.55 × 10⁹
  2.26 + 0.25 + 0.25 = 2.76
  2.7 × 10¹¹ × 1.3 / 2.76 = 1.27 × 10¹¹
  2.7 × 10⁹ × 1.3 / 2.76 = 1.27 × 10⁹
```

The 2.76 mb line adds Murata's statistical 0.25 mb and positive systematic 0.25 mb in a straight line as a sensitivity envelope, not a combined confidence interval. These cross-section sensitivities retain the separation-energy photon-count basis. At the 26 MeV design point, replacing 20.578 MeV with 26 MeV in the photon count gives 67.8 ng/yr × 20.578 / 26 = **53.7 ng/yr** and a lower-target shortfall of about **3.4 × 10¹¹**. This is a separate energy sensitivity; it does not replace the canonical conditional figure of 2.7 × 10¹¹ or the clearly optimistic 2.7 × 10⁹ case.

### 4.4 Conversion efficiency: which figure is canonical

**10⁻⁴ is the canonical conditional conversion assumption used in the rate table above.** In [05-gamma-source](05-gamma-source.md), §6.3 uses the photon count from §6.2 to estimate a full-array conversion efficiency near **10⁻⁵**. Section 6.3 also gives an illustrative extrapolation of 10⁻⁴ to 10⁻³ if several improvements work together. None of these efficiencies has been demonstrated for the proposed source.

The **optimistic** 10⁻² stress test in [03-feasibility](03-feasibility.md) assumes ten times the upper end of that extrapolation and 100 times the canonical assumption. Its optimistic shortfall of 2.7 × 10⁹ and the canonical conditional shortfall of 2.7 × 10¹¹ describe separate scenarios. They must not be combined into a range.

## 5. Target interaction

| Configuration | Number density | Path | Fraction of gammas reacting |
|---|---|---|---|
| He-4 gas, 10 bar, 300 K | 2.41 × 10²⁰ /cm³ | 10 cm | 3.14 × 10⁻⁶ |
| **Liquid He-4 (He-II, ~2 K)** | **2.18 × 10²² /cm³** | 100 cm | **2.83 × 10⁻³** |
| Liquid He-4 (He-I, 4.2 K, 1 atm) | 1.88 × 10²² /cm³ | 100 cm | 2.44 × 10⁻³ |

Computed as n·σ·L at the assumed working value σ = 1.3 mb. With the stated 100 cm liquid path and 10 cm gas path, the liquid case's modelled reacting fraction is about 900 times larger. This is a scenario comparison; pressure, path and target engineering remain unvalidated.

**The reference target case is superfluid He-II at about 2 K.** The 2.18 × 10²² /cm³ density is a design input for this scenario; normal liquid at 4.2 K and one atmosphere is represented by 1.88 × 10²² /cm³. The assumed density and target path have not been validated in an engineered cell. He-II offers a higher density and may offer heat-transport and isotope-separation advantages, at the cost of refrigeration near 2 K rather than 4.2 K.

## 6. Neutron source term

One neutron per reaction, so the neutron rate equals the reaction rate.

| Case | Neutron rate | Use it for |
|---|---|---|
| 1 kW ceiling | 3.03 × 10¹⁴ n/s | stating the bound only |
| 5 kW ceiling | 1.52 × 10¹⁵ n/s | stating the bound only |
| **Canonical conditional** | **4.29 × 10⁸ n/s** | **preliminary target-source scenario only** |

The ceiling assumes 100% conversion and absorption and is not an expected source term. The 4.29 × 10⁸ n/s row is conditional on the photon-rate and target assumptions. It does not size a facility: the electron beam dump, collimator, activation, source geometry and complete shielding assessment remain unresolved. Section 06 gives only a point-source screening calculation and does not establish shielding thickness.

At 4.29 × 10⁸ n/s the conditional model produces a large neutron rate. Detector response, pulse saturation, background subtraction and beam-dump contributions are unresolved, so the figure does not establish a working measurement system.

## 7. The missing subsystem: a GeV electron accelerator

Reaching 20-27 MeV photons from a 1.03 µm laser by inverse Compton scattering needs relativistic electrons, because the backscattered photon energy goes as ~4γ²E_laser.

| Photon target | Lorentz factor γ | Electron beam energy |
|---|---|---|
| about 20.635 MeV (stationary-target threshold including nuclear recoil) | about 2,070 | **1.06 GeV** |
| 27 MeV (near cross-section peak) | 2,368 | **1.21 GeV** |

These are idealised two-body estimates. The stationary-target threshold includes nuclear recoil; the separate inverse-Compton recoil correction raises the required electron energy by about 1% near the top of the band. **The reference envelope is about 1.06-1.21 GeV ideal, and 1.25 GeV is a preliminary accelerator design allowance**, not a validated specification. The recommended 25-27 MeV operating band is about 1.16-1.21 GeV before the inverse-Compton recoil correction.

The originating architecture diagram showed the infrared-to-gamma step as a single block labelled "Compton backscatter converter", as though it were an optical component. It is a GeV-class particle accelerator, with its own beam transport, shielding and beam dump. Its share of the system's cost and footprint has not been established.

**This is also where the programme's strongest idea lives.** The array's 100-500 TW peak power is squarely in laser-wakefield-acceleration territory, and a laser-wakefield stage can reach 1 GeV in centimetres rather than the tens of metres a conventional linac needs. That makes the coherently combined fibre array a candidate driver rather than an incidental power source, which is the rationale of the ICAN and XCAN programmes. Whether this array can supply the beam conditions remains unverified.

## 8. Comparison with the lithium-6 scenario

All laser figures below are the **5 kW** case, for consistency.

| Route | Yield | Maturity |
|---|---|---|
| Laser photodisintegration, ceiling | 0.240 g/yr at unreachable 100% efficiency | concept |
| Laser photodisintegration, canonical conditional | **6.78 × 10⁻⁸ g/yr (68 ng/yr)** | concept |
| **Li-6(n,α)T → ³He in a proposed 100 MW(th) VHTR** | **12-60 g/yr** at assumed 1-5% neutron capture | reaction is established; reactor-hosted output is a conditional estimate |
| Tritium decay from weapons stockpiles | route discussed in [11](11-alternative-routes.md) | current global output and trend are not established by this summary |

The lithium route's estimated output is **50 to 250×** the laser route's idealised ceiling and **eight to nine orders of magnitude** above its canonical conditional scenario. This is a comparison between modelled routes, not a measured supply result or the laser route's production shortfall verdict.

**It is not shown to be a fusion-fuel supply.** A hypothetical D-³He plant would require about 90 kg of helium-3 per GWe-year under the assumptions in [01-overview](01-overview.md) §1.4. At the conditional 12 g/yr estimate, a 100 MW(th) VHTR would supply 1.3 × 10⁻⁴ of that hypothetical annual requirement; the arithmetic does not establish reactor deployment, customer demand, or a market size.

## 9. Economics reference values

One set of figures, so sections 10 and 11 cannot tell different stories.

| Quantity | Canonical value | Note |
|---|---|---|
| Historical US He-3 allocation price | $1,000/L in 2011 for commercial and nonfederal customers | [GAO, table 3](https://www.gao.gov/assets/gao-11-472.pdf#page=19). About $7,400/g at the [assumed gas conditions](10-economics.md). Current price unknown. |
| Electricity sale scenario | $50/MWh, 47 MW(e), 90% capacity factor | Revenue illustration in [section 11](11-alternative-routes.md), independent of the VHTR cost cases |
| Reference proof-of-concept bench | **$16,700** hardware on the original ten-source allowance; about $16,900 with one seed split ten ways | The estimate in [section 08](08-proof-of-concept.md) includes the piezo stage. The bill of materials remains open and the study excludes hardware purchases. |
| Stage 3 facility | $19-43M hosted, $27-68M standalone | [Section 09](09-roadmap.md) includes personnel and the wakefield stage. The conventional accelerator alternative is excluded. |
| Lunar regolith grade assumption | 4-10 ppb by mass | **100-250 t of regolith per gram** at full recovery |

The concept note's "~$12,000" bench figure is superseded: its eight rows sum to $12,200 and omit fine phase actuation entirely, without which the experiment cannot demonstrate phase locking at all. See [08-proof-of-concept](08-proof-of-concept.md) §5.

## 10. Phase and delay criteria

Phase and delay are **separate quantities with separate bars**, and the sensor that measures one does not see the other. Nothing here is in conflict and none of it should be quoted without saying which bar it is.

### 10.1 Phase

| Bar | Value | Applies to |
|---|---|---|
| **Full-system combining requirement** | **λ/20 RMS** (51.5 nm at 1.03 µm), target λ/40 | the 100-500 or 10⁴ channel array; gives 0.91 combining efficiency |
| **Reference bench acceptance** | **< 1 rad RMS, target π/4 rad (λ/8)** | the 5-10 beam bench in [08](08-proof-of-concept.md) |
| **Per-edge sensing requirement, two-edge idealisation** | **0.222 rad RMS (λ/28)** | one top-tier edge and one local edge, [07](07-ai-control.md) §9.4; not established for the built two-tier graph |

The third bar is derived from the first, not independent of it. Measurement errors accumulate as √d along a sensing graph of depth d, so the topology sets how good each individual measurement has to be: an idealised two-edge path needs λ/28 per edge, a single-reference star needs λ/20, and a chain of 500 would need λ/447, which is why [07](07-ai-control.md) §9.4 disqualifies chaining outright.

**The two-edge idealisation is shallower than the recommended graph.** With nearest-neighbour links inside each cluster, even the most favourable tree of 26 routed edges leaves 299 of the 500 sites three hops from the reference, and no tree gives a smaller maximum. On a single path the same √d rule then gives 0.181 rad per edge. A phase estimator that weighs the redundant edges could relax this, and none has been chosen or analysed, so neither figure is an established requirement for the built graph. The photon, pick-off, read-noise and advantage figures below that start from 0.222 rad, or from its 20.3-photon count, are conditional on the two-edge idealisation.

**The sensing topology and its photon budget**, from [07](07-ai-control.md) §9. These are the figures the per-edge bar above depends on, so they belong here rather than only in the section.

| Quantity | Value | Where |
|---|---|---|
| Photons per edge to reach 0.222 rad | **20.3 detected**, a shot-noise bound at unit visibility | §9.1 |
| Spectral elements across the 2 ps delay range | **17.6** | §9.7 |
| Photons in one 0.10 J channel | **5.185 × 10¹⁷** | §9.7 |
| Pick-off fraction for 20.3 photons in each of those elements at unit quantum efficiency | **6.89 × 10⁻¹⁶** | §9.7 |
| Detected electrons in the unit-visibility shot-plus-read-noise model | **213.1**, 10.5 times the shot-noise floor, with 45 electrons RMS read noise | §9.7 |
| Detector-input fraction at 0.75 quantum efficiency for that illustrative count in 1,024 pixels | **5.611 × 10⁻¹³**, before upstream transmission loss | §9.7 |
| Candidate sensor format, 1280SCICAM | **1,280 × 1,024 InGaAs pixels** | §9.7; pinned v6 brochure below |
| Candidate sensor full-frame rate | **93 frames/s** at 14 bits | §9.7; pinned v6 brochure below |
| Candidate sensor minimum full well | **38,000 electrons** | §9.7; pinned v6 brochure below |
| Advantage over a global metric at N = 500 | **1.5 x 10⁶** | §9.1 |
| Recommended topology | **14 clusters of 19 and 13 of 18, at least three hops deep**, 1,121 edges instrumented | §9.4, §9.6 |
| Routed top-tier edges carrying non-common-path error | **26** | §9.6 |
| All-neighbour edges on the compact 500-site aperture | **1,422** (923 closure loops) | §9.5 |

**The 3N nearest-neighbour count in §9.5 is the interior formula, not the recommended graph.** It is exactly 1,500. The compact 500-site aperture has 1,422 edges and 923 closure loops. The 27-cluster topology instruments 1,121 edges and has no top-tier closures. The 20.3-photon figure is the shot-noise bound: using the 1280SCICAM v6 brochure's maximum read noise of 45 electrons at 20 °C, the unit-visibility shot-plus-read-noise model gives 213.1 detected electrons per sample. That model omits dark-current noise, background and estimator losses. Visibility loss at the worked points in §9.7 stays in the tens of photons, and the per-edge error a real bench achieves is unmeasured. The phase bars in the table above do not move. Pixel count alone does not validate the one-row-per-edge optical layout, and edge count alone does not establish the least-squares noise improvement.

The candidate sensor specifications are published values from Princeton Infrared Technologies' [1280SCICAM brochure, 3110-0006 v6, 30 January 2020](https://s3.amazonaws.com/jo.www.bucket/princetonirtech/ckeditor_assets/data/76/3110-0006_1280scicam_v6.pdf), not measured performance of an acquired camera. The format covers 1,121 edges only under the one-row-per-edge assumption; cross-talk, row separation, bad pixels and the optical layout remain unverified. The 93 frames/s rate does not guarantee a frame for every 100 Hz shot.

### 10.2 Delay

Two delay requirements, both of order **10 fs RMS**, both equal to **3 µm of optical path**, and both arising from the same cause: a tenth of the 100 fs pulse duration. They constrain different things and conflating them is a defect.

| Bar | Value | Applies to |
|---|---|---|
| **Inter-channel group delay** | **~10 fs RMS (3 µm of OPD)** | envelope arrival time between the array's own channels; [04](04-laser-array.md) §3.2, [07](07-ai-control.md) §2.1 |
| **Inter-arm timing jitter** | **~10 fs RMS (3 µm of OPD)** | differential path drift between the drive and scatter arms at the interaction point; [05](05-gamma-source.md) §5.4 |

**Group delay is not a looser version of the piston bar.** It is 60× looser in absolute path terms, and that comparison misleads: piston is the carrier phase modulo 2π, group delay is the absolute envelope arrival time. A channel can be perfectly piston-locked and still be 500 fs late.

The companion figure to both is the **68.0 µm synthetic wavelength** of the pulse spectrum's two edges, which is the unambiguous range of the dispersed pairwise read proposed in [07](07-ai-control.md) §9.7. It exceeds the 30 µm envelope length, so it covers the fringe-order ambiguity while the envelopes overlap. It is a proposal rather than a specification, and it does **not** substitute for the 10 fs RMS requirement: it says which fringe order you are in, not that the envelopes have been brought together.

## 11. Key decisions made

| Topic | Decision |
|---|---|
| Programme mission | Gamma-ray source and photonuclear instrument |
| Production mission | **Closed** (operator decision 2026-09-11). The Li-6 breeding route in [11-alternative-routes](11-alternative-routes.md) is a recorded finding, not work this programme takes on |
| Reaction channel | **Decision retired** when the production mission closed on 2026-09-11. The single-photon ⁴He(γ,n)³He reference case has a separation energy of 20.578 MeV and a stationary-target photon threshold of about 20.635 MeV including nuclear recoil. [13-neutron-free-routes](13-neutron-free-routes.md) records two alternatives. Neither was adopted. |
| Multi-photon absorption | **Rejected.** He-4 has no bound excited state below breakup; there is no ladder to climb |
| Operating band | 25-27 MeV, design point 26 MeV |
| Tritium co-production | Unavoidable; managed as a branching ratio, never eliminated |
| Gamma generation | Proposed inverse Compton scattering off a laser-wakefield electron beam |
| Bremsstrahlung route | **Not carried.** It does not replace inverse Compton |
| Electron energy | About 1.06-1.21 GeV under ideal conditions. The 1.25 GeV figure is a preliminary design allowance pending validation of the accelerator specification. |
| Target | He-II at ~2 K is the reference scenario; its modelled reacting fraction is about 900 times the stated 10 bar, 10 cm gas case |
| Array architecture | Coherently combined, tiled aperture, actively phase-locked |
| **Channel count** | The roadmap uses 100-500 × 0.10 J for its illustrative budget. The alternative in [04](04-laser-array.md) remains unpriced. |
| Alignment control | Learned controller. Camera feedback and no wavefront sensor at PoC scale; **pairwise pick-off sensing on a two-tier graph at full scale**, because a global metric carries only a 1/N share of the information about any one channel. [07](07-ai-control.md) §9 |

## 12. Intensity, temperature and the commercial ceiling

From [12-intensity-limits](12-intensity-limits.md). These are the figures that section introduces and they exist nowhere else in the set.

**Focusing.** On-axis Airy irradiance I₀ = (π/4) P / (λ² (f/#)²), which at f/1 and 1.03 µm is 7.4 x 10⁷ W/cm² per watt of peak power. The loss for an actual system depends on its aperture, wavefront, beam profile and optical train; the cited 2021 experiment does not establish a transferable factor for this design.

| Benchmark | Value |
|---|---|
| Reported focused intensity (CoReLS, 2021) | (1.1 ± 0.2) x 10²³ W/cm², f/1.1, 1.1 µm FWHM, **at 0.1 Hz** |
| Schwinger intensity (single plane wave) | 2.32 x 10²⁹ W/cm² |
| That result as a fraction of Schwinger | 4.7 x 10⁻⁷ |

**Illustrative array configuration.** 100 x TRUMPF Dira 1000-1 at 500 mJ and 1 kHz, tiled aperture, f/1, combining efficiency 0.6. This is [04-laser-array](04-laser-array.md) route (b) quantified. A system-level design, integration and performance have not been demonstrated.

| Parameter | Value |
|---|---|
| Peak power | 8.3 x 10¹³ W |
| **Focused intensity** | **3.7 x 10²¹ W/cm²** |
| Array average power | 50 kW |
| Array aperture | 36 to 53 cm, focused by an OAP of the same diameter |
| Against the 2021 reported result | **30x lower intensity, 10⁴x higher shot rate** |

**Temperature at the focus.** The table uses a₀ = 0.854 sqrt(I λ² / 10¹⁸) and the more conservative of the two forms in [12](12-intensity-limits.md) §5, T_pond = m_e c² [sqrt(1 + a₀²/2) - 1].

| Focused intensity | a₀ | T_pond | In kelvin |
|---|---|---|---|
| 3.7 x 10²¹ W/cm² (100 catalogue channels) | 53.5 | **18.83 MeV** | 2.2 x 10¹¹ K |
| 1.85 x 10²² W/cm² (500 catalogue channels) | 119.6 | 42.72 MeV | 5.0 x 10¹¹ K |
| 2.2 x 10²² W/cm² (reference case, 500 ch, η = 0.6) | 130.5 | 46.63 MeV | 5.4 x 10¹¹ K |

**The temperature comparison gives an idealised electron-energy scale.** At 100 catalogue channels, the 18.83 MeV estimate falls below the 20.578 MeV separation energy. The alternative Wilks form gives 26.83 MeV for the same intensity ([12](12-intensity-limits.md) §5.2). Both 500-channel cases exceed the separation energy even with the conservative form. A thermal energy parameter does not by itself specify a photon spectrum, reaction rate or threshold yield. The production shortfall remains governed by the conditional photon-rate calculation, and coherent combination does not increase total average power.

**Direct bremsstrahlung, costed, and not carried.** Laser to hot electrons (0.30) to thick-target bremsstrahlung (0.50), of which the fraction of energy above threshold is exp(-E_th / T_hot). That chain, using the working photon-energy and constant-cross-section approximations and letting every above-threshold photon traverse 1 m of liquid, is about 260x the canonical inverse Compton rate. [12](12-intensity-limits.md) §6.4 derives an illustrative isotropic point source at the entrance of the 1 m, 20 mm bore, with path-weighted collection 7.83 x 10⁻³. The actual converter's energy-resolved collection and delivered rate are awaiting calculation; a broad source is not necessarily isotropic.

| Route | Average power | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|---|
| Inverse Compton, canonical (§4.2) | 5 kW | 4.29 x 10⁸ | 6.78 x 10⁻⁸ g | 2.7 x 10¹¹ |
| Bremsstrahlung, isotropic point-source reference | 5 kW | 8.77 x 10⁸ | 1.39 x 10⁻⁷ g | 1.31 x 10¹¹ |
| Bremsstrahlung, isotropic point-source reference | 50 kW | 8.77 x 10⁹ | 1.39 x 10⁻⁶ g | 1.31 x 10¹⁰ |

**About 2x the canonical rate at 5 kW under the isotropic reference, with the production verdict unchanged.** The continuum requires spectral unfolding rather than a directly swept line, which is why §11 does not carry the route. The p-wave model with equal channel normalisations and a shared dipole envelope gives a continuum tritium-to-helium-3 ratio of 1.15, against about 1.2 on the 26 MeV line (§6.5 of that section). Neither is a measured branching ratio; the continuum result also omits energy-dependent collection.

## 13. Neutron-free routes and array electrical supply

From [13-neutron-free-routes](13-neutron-free-routes.md) and [04-laser-array](04-laser-array.md) §4.5. The mass comparisons use AME atomic masses. The photon reactions below list separation energies. Recoil raises the incident-photon thresholds.

**The current route cannot be made neutron-free.** ⁴He(γ,n)³He yields one neutron per reaction by construction, and the ⁴He(γ,p)³H channel has a separation energy 0.764 MeV lower, so a helium-4 target has no clean window in either neutron or tritium.

**Two candidate reactions emit no neutron directly.** Neutron-free operation requires checking the full source spectrum against competing channels and accounting for target impurities.

| Route | Separation energy or Q | Products | Neutron | Tritium |
|---|---|---|---|---|
| ⁷Li(γ,t)⁴He | 2.468 MeV | ³H then ³He, plus ⁴He | None directly. The operating window remains unverified. | product |
| **⁶Li(p,α)³He** | **Q = +4.020 MeV, exothermic** | **³He + ⁴He** | **none** | **none** |
| ⁶Li(γ,t)³He, two ³He per photon | 15.794 MeV | ³He + ³H then ³He | ⁶Li(γ,n)⁵Li has separation energy 5.665 MeV | product |

**Separation energies.** ⁷Li(γ,n)⁶Li 7.251 MeV, ⁶Li(γ,d)⁴He 1.474 MeV and ⁶Li(γ,n)⁵Li 5.665 MeV. **Laboratory proton thresholds.** ⁶Li(p,n)⁶Be 5.920 MeV and **⁷Li(p,n)⁷Be 1.880 MeV**. **Reaction energy.** ⁶Li(n,α)³H Q = +4.783 MeV.

**⁶Li(p,α)³He rate scenario.** The quoted σ ≈ 200 to 250 mb is inferred from the assumed S(0) = 3.52 MeV·b; that S-factor input has not been verified here. The TNSA conversion efficiency below is also an assumed scenario input, not a demonstrated value. The resulting thick-target yield, 3.0 x 10⁻⁴ per 3 MeV proton in enriched ⁶Li metal, is therefore an estimate, not a measured output.

| Configuration | TNSA η | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|---|
| **5 kW array** | **5%** | **1.56 x 10¹¹** | **2.47 x 10⁻⁵ g** | **7.4 x 10⁸** |
| 50 kW array | 5% | 1.56 x 10¹² | 2.47 x 10⁻⁴ g | 7.4 x 10⁷ |

**364x the canonical inverse Compton rate at equal average power, the highest modelled laser-route figure in this repository, and the production shortfall remains.** The 2011 allocation price reported by GAO corresponds to about $7,400/g ([§9](#9-economics-reference-values)). At that historical price, the modelled 5 kW yield of 2.47 x 10⁻⁵ g/yr would amount to roughly $0.18/yr. A comparable current market price remains unknown. The lithium-breeding scenario remains about five orders of magnitude higher under the stated assumptions.

**The proposed lithium-7 window remains unverified.** The bremsstrahlung continuum of §12 extends above the neutron threshold. An inverse Compton source would still need a full spectrum check against recoil-corrected thresholds.

**The array's design focus is 60x too intense for the proton route.** TNSA proton spectra are quasi-exponential with a slope of order the hot-electron temperature, so focal intensity sets the proton spectrum, and ⁶Li(p,n)⁶Be at 5.920 MeV caps it. Fractions are 1 - exp(-E_th / T_p) with T_p taken as T_hot.

| Configuration | Focused intensity | a₀ | T_hot | Protons below 5.920 MeV |
|---|---|---|---|---|
| 100 channels combined, f/1 | 3.7 x 10²¹ W/cm² | 53.5 | 18.83 MeV | 27% |
| **One channel at 500 mJ and f/1, or the array at f/7.8** | **6.2 x 10¹⁹ W/cm²** | **6.9** | **2.04 MeV** | **95%** |

Correcting it is optically free, being a longer focal length, and costs about 30% of the yield per unit beam energy through the softer spectrum plus an unquantified fall in TNSA conversion efficiency.

**Coherent combining is not required by the proton route.** It buys radiance (§12), and this route wants average power while actively not wanting focal intensity, so the array reduces to N independent lasers on a common target. That removes helium-3 production as a justification for the phase control of §07 but not the gamma-source mission of §03, which still requires it.

**Expressed as a current the array is a sub-milliamp proton source**, 83 µA at 5 kW and 833 µA at 50 kW, against 61.7 kA at 3 MeV needed for 50 g/day. A 1 mA radio-frequency quadrupole reaches 2.96 x 10⁻⁴ g/yr and so outproduces the 50 kW array. The route costs 10 GeV of beam energy per helium-3 atom whatever supplies the protons, which is why the source choice moves the instrument and not the verdict.

**Array electrical supply.** The pulsed-power question is decided by pulse period divided by upper-state lifetime (Yb:YAG, 0.95 ms). The thin-disk example (100 × Dira 1000-1) runs at 1 kHz, where that ratio is 1.05, so CW diode pumping is near-optimal and the mains load is smooth. The fibre reference case and route (a) run at 100 Hz, where the same screening lifetime gives 10.5, so they need pulsed pumping whose driver storage and mains draw are not designed. The facility and energy figures below belong to the thin-disk example only.

| | Value |
|---|---|
| Ratio for the thin-disk example at 1 kHz | 1.05, **no capacitor bank** |
| Ratio for the fibre cases at 100 Hz | 10.5, pulsed pumping, not designed |
| Ratio for NIF | 3.8 x 10⁶, ~400 MJ bank |
| Wall-plug efficiency, thin-disk CPA example | 10 to 16.5% |
| **100-channel thin-disk facility, heads plus chillers** | **387 to 650 kW**, 559 to 938 A at 400 V three-phase |
| Optical energy stored per thin-disk channel | ~1.7 J in the Yb:YAG upper level, refilled by ~1.7 kW of pump |

The binding requirement is power **quality**, not quantity: pump current ripple feeds directly into optical phase against a λ/20 = 51.5 nm budget.

## 14. The surviving mission

The proposed gamma instrument has a 1-30 MeV tuning target. The learned alignment controller is a separate research question. [Section 14](14-surviving-mission.md) describes the possible applications and [section 05](05-gamma-source.md) gives two different energy budgets.

| Model | Energy conversion basis | Gamma power | Photon rate using 20.578 MeV |
|---|---|---|---|
| Canonical conditional case, 5 kW | 10⁻⁴ of the whole array | 0.5 W | 1.5 × 10¹¹ γ/s before collection |
| Illustrative pulse calculation, 10 J at 100 Hz | 8.2 × 10⁻⁶ of the full pulse, or 4.1 × 10⁻⁵ of its 2 J scattering arm | 0.0082 W | 2.5 × 10⁹ γ/s in the full cone |
| Same pulse calculation, 1% bandwidth | Assumed 1% acceptance | Not used | 2.5 × 10⁷ γ/s in band |

Facility figures are not directly comparable without matching photon energy, bandwidth, acceptance and duty conditions. TUNL publishes energy-dependent HIgS beam parameters; ELI-NP's VEGA storage-ring design is specified up to 19.5 MeV, while the earlier EuroGammaS linac design is distinct; NewSUBARU BL01 documents laser-Compton operation in the relevant energy range. The rate rows above are model estimates with different assumptions, not a record comparison. Total flux, flux inside a selected energy band and spectral density are distinct quantities; this set has no verified head-to-head measurement at the proposed operating point.

The proposed wakefield stage could shorten the accelerator section, but no facility footprint or delivered performance follows from that length alone. Radiation shielding, beam dump, collimator, laser and user infrastructure remain uncosted or preliminary. This programme has not established that it can deliver national-facility performance at university scale, or that no comparable wakefield-driven Compton source exists.

**Applications, ranked, unchanged from §03 Part 4.**

| Rank | Application | Band | Binding constraint |
|---|---|---|---|
| 1 | Photonuclear cross-section measurement | 8-30 MeV | none serious; it is what the instrument is for |
| 1b | Nuclear astrophysics, the gamma process | 5-15 MeV | same measurement, better-defined demand |
| 2 | Nuclear resonance fluorescence assay | 2-8 MeV | average flux limits scan throughput |
| 3 | Photofission studies | 6-20 MeV | actinide licensing, not the beam |
| 4 | Medical isotope production | 12-25 MeV | throughput and economics require an isotope-specific, matched comparison |

Potential users include nuclear data programmes, university groups and safeguards agencies. Demand, procurement, and commercial viability have not been established. NRF assay and medical isotope applications require application-specific throughput and economics; this design has not demonstrated the required average flux.

## 15. Kilogram-scale closure

The figures behind the assessment at fusion-fuel scale, from [15-kilogram-scale-closure](15-kilogram-scale-closure.md). Section 8 compares the routes with each other; this compares the cases assessed there with what a customer actually needs.

| Quantity | Canonical value | Note |
|---|---|---|
| D-³He fuel demand | **90 kg of ³He per GW(e)-yr** | [01-overview](01-overview.md) §1.4 |
| Mission band tested | **3 to 30 kg/yr** | fuels 33 to 333 MW(e) of D-³He plant |
| Tritium decay constant | **0.0563 /yr** | from ln2 over the 12.32 yr half-life; nuclear data |
| Mean tritium holding time | **17.8 yr** | the reciprocal of the decay constant |
| Cumulative helium-3 recovery at 1% capture | **23.5% after 10 yr**, **39.9% after 20 yr** | Fraction of the cumulative yield if decay were instantaneous, from the rounded masses in [section 11](11-alternative-routes.md) §2.3 |
| Tritium held at the mission floor | **53.4 kg** | At 3 kg/yr. For scale, the [ITER safety FAQ](https://www.iter.org/faqs?thematic=75) gives a prospective site maximum of 4 kg. It does not establish a licence condition. |
| D-D fusion power for the mission floor | **22.2 MW** | The comparison with Q(D-T) = 17.5 uses a provisional power-density ratio based on unverified reactivities at 50 keV. It does not establish equivalent confinement. |
| ⁶Li(p,α)³He beam cost | **10.6 GeV per atom** | The thick-target yield near 10⁻⁴ and 32 GW for 3 kg/yr assume constant stopping power of 100 MeV cm²/g and a constant cross-section of 100 mb. Both inputs are unverified. |
| Modelled world helium stream processed for 3 kg/yr | **14%** | Assumes a helium-3 abundance of 10⁻⁶. At 10⁻⁷ the required share exceeds 100%. Global abundance and recovery are unverified. |

Tritium held in kg is the helium-3 production rate in kg/yr multiplied by 17.8, because the two nuclides share a molar mass of 3.016 g/mol to four figures.

**No route assessed here is demonstrated to deliver 3 kg/yr of helium-3.** Natural-helium extraction depends on field-specific isotope abundance, recoverable feed and separation performance. For routes through tritium, the decay constant limits how much helium-3 a given inventory can supply.

## 16. Hafnium isomer propulsion

The figures that close the hafnium-178m2 rocket, a considered idea recorded as disproved in [16-hafnium-isomer-propulsion](16-hafnium-isomer-propulsion.md). The hafnium estimates use the isomer data below. The XE-Prime figure comes from NASA's test history.

| Quantity | Canonical value | Note |
|---|---|---|
| Isomer excitation energy | **2.446 MeV** | spin 16⁺, half-life 31 yr; nuclear data |
| Energy stored | **1.33 GJ/g** | about 317 kg of TNT per gram |
| Gap to one 1.03 µm laser photon | **2.03 × 10⁶** | 1.204 eV per photon; plus a spin gap of 16 units |
| Natural line width | **4.66 × 10⁻²⁵ eV** | from the 31 yr half-life; why stimulated emission fails |
| Fraction of rest mass released | **1.476 × 10⁻⁵** | 2.446 MeV over 1.6575 × 10⁵ MeV |
| **Specific impulse, ideal directed photon exhaust** | **451 s** | 4,425 m/s effective exhaust velocity |
| Specific impulse, NERVA XE-Prime | **710 s** | Overall at rated conditions for the ground-test engine, [NASA test history, PDF page 123](https://ntrs.nasa.gov/api/citations/19920005899/downloads/19920005899.pdf#page=123) |
| Thrust advantage of matter at 10 km/s over photons | **6.0 × 10⁴** | 2c/v at equal exhaust power |
| Spontaneous decay power | **0.939 W/g** | calculated from the stated isomer mass and half-life |
| Radioisotope thermal rocket thrust | **0.23 N/kg** | per kilogram of isomer, at an assumed 8 km/s exhaust speed and 100% conversion |

**The idea fails three times over** because the array cannot charge the isomer, the release cannot be triggered or directed, and an ideal photon exhaust has a low effective exhaust velocity. Section 16 does not provide a matched comparison with chemical engines. The version that works in principle absorbs the gammas in hydrogen and needs no trigger. Fission heating remains preferable because the isomer is unavailable in quantity. The XE-Prime engine rating alone cannot establish how the two vehicles would perform.

## 17. Sections

| # | Section | Summary |
|---|---|---|
| 00 | This page | All key numbers |
| 01 | [Overview](01-overview.md) | Mission, architecture, what changed from the concept note |
| 02 | [Nuclear Physics](02-nuclear-physics.md) | Thresholds, cross-sections, why He-4 is uniquely hard |
| 03 | [Feasibility](03-feasibility.md) | The energy balance, the multi-photon assessment, the verdict |
| 04 | [Laser Array](04-laser-array.md) | Sources, coherent combining, thermal management, pulse energy |
| 05 | [Gamma Source](05-gamma-source.md) | Wakefield acceleration and inverse Compton scattering |
| 06 | [Target and Capture](06-target-and-capture.md) | Helium-4 target, product separation, neutron handling |
| 07 | [AI Control](07-ai-control.md) | Alignment as a learning problem; pairwise sampling at full scale |
| 08 | [Proof of Concept](08-proof-of-concept.md) | Planned simulation and training, unfinished bill of materials. The bench specification and test criteria are retained for reference. |
| 09 | [Roadmap](09-roadmap.md) | Reference staged path and the decision gate |
| 10 | [Economics](10-economics.md) | Budget, cost per gram, the gamma-source framing |
| 11 | [Alternative Routes](11-alternative-routes.md) | Li-6 breeding, VHTR coupling, spallation, lunar regolith |
| 12 | [Intensity Limits](12-intensity-limits.md) | What superposition buys, the focusing ceiling, the commercial laser survey, the temperature question |
| 13 | [Neutron-Free Routes](13-neutron-free-routes.md) | Why the current route cannot be clean, the Li-7 window, and the proton route that needs no accelerator |
| 14 | [The Surviving Mission](14-surviving-mission.md) | What the gamma source is for, why inverse Compton, the applications and the market |
| 15 | [Kilogram-Scale Closure](15-kilogram-scale-closure.md) | The 3-30 kg/yr mission, the four origins of a helium-3 nucleus, and why none is shown to reach it |
| 16 | [Hafnium Isomer Propulsion](16-hafnium-isomer-propulsion.md) | A considered idea, disproved: why a laser-triggered hafnium-178m2 gamma rocket fails three times over |
| - | [References](../references.md) | Nuclear data, coherent combining, wakefield sources |

---

**Document status:** research and design proposal. This set distinguishes evaluated nuclear data, published measurements, calculations, internal assumptions, design targets and forecasts; numerical results are conditional on the evidence class and inputs stated beside them. The 20.578 MeV separation energy is distinct from the stationary-target photon threshold, about 20.635 MeV after recoil. Design performance and cost figures are estimates or targets awaiting validation, and no full system has been demonstrated. The [independent rederivation audit](../../docstech/reports/rederivation-audit/audit.md) reports which derivations it checked; arithmetic agreement does not establish that an input or model is correct.
