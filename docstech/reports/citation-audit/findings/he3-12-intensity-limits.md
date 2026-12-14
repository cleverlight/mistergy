# He-3 12 Intensity limits

Audit of [the design section](../../../../he3/design/12-intensity-limits.md) at repository revision `c505211374eb`. The cited line numbers refer to that revision.

## Findings

- The 2021 CoReLS result is an experimental benchmark. The section's factor-of-2-to-4 estimate is an inference from the quoted focus, power scenarios and recorded peak intensity, as stated.
- The opening says the model is four orders ahead in photons per second. The worked comparison at §4.2 and summary §12 actually establish a 10,000-fold shot-rate ratio from 1 kHz versus 0.1 Hz. They give no per-shot photon figure for a like-for-like photon-flux ratio.
- The TRUMPF variants reproduce catalogue maxima. These are separate maxima across operating configurations. The 1 J Dira 1000-1 option also lists 1,000 W on request on the current page, whereas §3.1 shows only 500 W. The 500 mJ, 500 W nominal model is documented.
- The wording that cycle-averaged temperatures are about 40% lower than Wilks reverses the percentage denominator. 18.83 MeV is 29.8% lower than 26.83 MeV. 26.83 MeV is about 42.5% above 18.83 MeV.
- The 5 kW point-source collection factor and derived output agree with summary §12. The isotropic case is a geometric model. The converter's actual energy-resolved collection and conversion remain unverified.
- The continuum branching ratio is model-only, consistent with its qualification in summary §12. The catalogued M² values are omitted in the ideal focus comparison, which is a bound.

## Citation checks

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 110-125 | Yoon et al. 2021 CoReLS intensity | verified | Author copy reports approximately 1.1 × 10²³ W/cm² and the focus and apparatus parameters. This establishes the reported result, not indefinite record status. [Optica paper](https://doi.org/10.1364/OPTICA.420520) |
| 129-145 | Schwinger critical electric field and intensity | verified | The quoted field and cycle-averaged single plane-wave intensity follow from the stated expression and SI constants. [NIST CODATA](https://www.nist.gov/programs-projects/codata-values-fundamental-physical-constants) |
| 157 | Amplitude Satsuma X | verified | Manufacturer publishes the 50 W and 500 µJ model. Wavelength and rate are configuration maxima and the table needs a dated revision. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2023/01/A4-SATSUMA-X_ref-1603-E-1.pdf) |
| 158 | Amplitude Tangor 100 | verified | Published Tangor sheet supplies the 100 W and pulse/rate family. It describes configuration-dependent outputs. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2018/11/Tangor.pdf) |
| 159 | Amplitude Tangor 300 | verified | Manufacturer's 300 W, 1 mJ family supports the model identity and separate maxima. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2021/12/Tangor300-12-2022-Ref1589-B-v2.pdf) |
| 160 | Light Conversion CARBIDE-CB3 | verified | Manufacturer identifies 2 mJ, 120 W, 250 fs-10 ps and up to 10 MHz. [CARBIDE](https://lightcon.com/products/carbide-femtosecond-lasers/) |
| 161 | Light Conversion PHAROS PH2-5mJ | verified | Manufacturer model and 5 mJ option confirmed. The operating curve is the relevant source for simultaneously achievable power, energy and rate. [PHAROS model](https://lightcon.com/products/pharos-femtosecond-lasers/performance/pharos-ph2-5mj/) |
| 162-164 | TRUMPF Dira 200-100, 500-10, 200-1 | verified | Published columns match the quoted catalogue fields. [Dira technical data](https://www.trumpf-scientific-lasers.com/products/dira-series/) |
| 165 | TRUMPF Dira 1000-1 nominal and optional configurations | verified | The nominal 500 mJ, 500 W at 1 kHz matches. The current web table also gives optional 1,000 mJ and 1,000 W. [Dira technical data](https://www.trumpf-scientific-lasers.com/products/dira-series/) |
| 269 | Wilks et al. 1992 ponderomotive temperature | verified | Publisher confirms the study and the simulated characteristic temperature scale. The paper's accessible abstract does not display the precise equation or polarisation convention. [Wilks et al.](https://doi.org/10.1103/PhysRevLett.69.1383) |
| 424-433 | PDG §34.3 multiple scattering | verified | Eq. 34.16 supports the projected scale under the stated single-material approximation. Its small-angle qualification and the difference between electron angle and photon angular distribution remain material. [PDG §34.3](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-passage-particles-matter.pdf) |
| 435-437 | Geant4 bremsstrahlung angular model | verified | The manuals describe generators that retain photon energy and electron trajectory at emission. The citation does not demonstrate any particular converter result. [Geant4 manual](https://geant4.web.cern.ch/documentation/pipelines/master/prm_html/PhysicsReferenceManual/electromagnetic/electron_incident/bremsstrahlung/livermore_bremsstrahlung.html) |
| 582-585 | 107-beam coherent combining result | verified | The paper reports phase control with 107 channels and fringe contrast above 96%. It does not verify the thin-disk configuration or a continuing record. [Primary article](https://www.researching.cn/ArticlePdf/m00072/2020/8/12/12001943.pdf) |

## Diagram comparison

No drawing is linked from this section. Its local catalogue, focusing and bremsstrahlung tables are included in the ledger.

## Numeric occurrence ledger

Each row preserves the design line in context. The trace column points to the relevant source group below. Matching quantities in the summary are listed as search leads. A blank lead means the matcher found no qualifying summary line. Repeated quantities can occur in different model cases. Text integers and mathematical literals are included for coverage, so some rows contain counts, labels or indexing. The manually assessed conclusions appear above.

### Trace groups

| Group | Design lines | Source or derivation and status |
|---|---|---|
| T1 | 1-93 | Local energy and coherence argument; [04 Laser array](../../../../he3/design/04-laser-array.md) §3; [00 Summary](../../../../he3/design/00-summary.md) §§3, 12. |
| T2 | 94-147 | CoReLS primary paper and local Airy scaling; critical field follows the local equation and physical constants. See source register. |
| T3 | 148-202 | Vendor model rows in citation register; §12.3.2 evaluates an ideal lens with those reported maxima. |
| T4 | 203-325 | [00](../../../../he3/design/00-summary.md) §12; §12.4-5 local example, with 0.6 combining efficiency and analytic temperatures as assumptions. |
| T5 | 326-407 | [00](../../../../he3/design/00-summary.md) §12 and [03 Feasibility](../../../../he3/design/03-feasibility.md) canonical case. §12.6 applies provisional energy factors and cross-section estimates. |
| T6 | 408-491 | [06 Target](../../../../he3/design/06-target-and-capture.md) gives geometry, [14 Surviving mission](../../../../he3/design/14-surviving-mission.md) gives the Compton cone and local §12.6.4 is a geometric reference. |
| T7 | 492-594 | [02 Nuclear physics](../../../../he3/design/02-nuclear-physics.md) §2.2 branch model and [00](../../../../he3/design/00-summary.md) §12. The continuum ratio is model-only. |

### Occurrences

| Design line | Trace | Numeric text | Summary leads |
|---:|---|---|---|
| 3 | T1 | This section answers three questions that the rest of the set assumes rather than derives. What does |  |
| 7 | T1 | point in space until helium-4 comes apart? |  |
| 12 | T1 | 3.7 x 10²¹ W/cm², which is about thirty times below the single-shot world record set by one | L489, L415 |
| 13 | T1 | conventional petawatt laser in 2021, and about ten thousand times above it in photons per second. |  |
| 14 | T1 | And the temperature is **sufficient**: a hundred purchasable amplifiers, coherently combined, put the |  |
| 15 | T1 | hot-electron temperature at the focus at 18.83 MeV against a 20.578 MeV threshold, and a | L418, L234 |
| 16 | T1 | five-hundred-channel version clears it outright. |  |
| 19 | T1 | fails on rate, and the distinction matters because they are fixed by different quantities and only one |  |
| 22 | T1 | Companion to 03-feasibility, which owns the verdict, and |  |
| 23 | T1 | 04-laser-array, which owns the array specification. Nothing here changes either. |  |
| 31 | T1 | and it is worth less than the arithmetic suggests. Three statements, in order of how often they are |  |
| 36 | T1 | Constructive interference at one point requires destructive interference elsewhere. Integrated over |  |
| 42 | T1 | why 03-feasibility Part 2 is a bound rather than an estimate: the reaction rate |  |
| 43 | T1 | is set by delivered power divided by 20.578 MeV, and superposition does not change delivered power. | L534, L418 |
| 50 | T1 | the ensemble is exactly the radiance of one beam. **An incoherent array of N lasers cannot be focused |  |
| 51 | T1 | to a smaller spot than one of its own members.** Pointing N ordinary lasers at a common target puts N |  |
| 54 | T1 | as one aperture. |  |
| 57 | T1 | a single optical mode occupying the full tiled aperture, so the ensemble diffracts as one aperture of |  |
| 61 | T1 | **This is the whole justification for the architecture, and it is a strong one.** Coherent combining |  |
| 63 | T1 | ordinary sources can be made to behave as one extraordinary source. The instinct behind this programme |  |
| 68 | T1 | 04-laser-array §3.3 works this through and nothing here restates it. The result, |  |
| 73 | T1 | &#124; Coherent array against **one beamlet** at the same sub-aperture &#124; N² &#124; |  |
| 75 | T1 | &#124; Total power, all three cases &#124; N x P, always &#124; |  |
| 80 | T1 | problem, and this programme exists because the control problem is the easier of the two. |  |
| 100 | T2 | I₀ = P A / (λ² f²)  =  (π/4) P / (λ² (f/#)²)        with A = πD²/4,  f/# = f/D |  |
| 103 | T2 | The tightest useful focusing is of order f/1, so the practical statement is that **the ceiling on |  |
| 104 | T2 | focused intensity is about 0.79 P/λ²**, and at 1.03 µm that is 7.4 x 10⁷ W/cm² per watt of peak power. | L389, L603 |
| 111 | T2 | two-stage adaptive optical system onto an f/1.1 (f = 300 mm) off-axis parabola, reached a 1.1 µm FWHM | L394 |
| 112 | T2 | spot, and measured **(1.1 ± 0.2) x 10²³ W/cm²** over 80 consecutive shots at 0.1 Hz. | L394 |
| 114 | T2 | Running the formula at 800 nm and f/1.1 against the plausible range of CoReLS peak powers gives: | L394 |
| 116 | T2 | &#124; Assumed peak power &#124; Ideal I₀ &#124; Implied Strehl against the measured 1.1 x 10²³ &#124; |  |
| 118 | T2 | &#124; 2 PW &#124; 2.03 x 10²³ W/cm² &#124; 0.54 &#124; |  |
| 119 | T2 | &#124; 3 PW &#124; 3.04 x 10²³ W/cm² &#124; 0.36 &#124; |  |
| 120 | T2 | &#124; 4 PW &#124; 4.06 x 10²³ W/cm² &#124; 0.27 &#124; |  |
| 122 | T2 | **A factor of two to four below the ideal Airy value is what a state-of-the-art system with adaptive |  |
| 126 | T2 | losses, which is where the 0.6 combining efficiency used below comes from | L399 |
| 127 | T2 | (04-laser-array §3.2 and §3.3). |  |
| 135 | T2 | E_S = m_e² c³ / (e ħ) = 1.323 x 10¹⁸ V/m |  |
| 136 | T2 | I_S = ½ c ε₀ E_S²     = 2.32 x 10²⁹ W/cm²   (single plane wave convention) | L395 |
| 139 | T2 | Conventions differ by a factor of about two depending on whether one or two counter-propagating waves |  |
| 140 | T2 | are counted, so 2.3 x 10²⁹ and 4.6 x 10²⁹ both appear in the literature and mean the same thing. |  |
| 142 | T2 | The 2021 record sits **2.1 x 10⁶** below it. That gap is the entire remaining headroom in laser |  |
| 157 | T3 | &#124; Amplitude Satsuma X &#124; 500 µJ &#124; &lt; 500 fs &#124; 50 W &#124; to 40 MHz &#124; 1030 nm &#124; &lt; 1.3 &#124; |  |
| 158 | T3 | &#124; Amplitude Tangor 100 &#124; 500 µJ &#124; &lt; 500 fs &#124; 100 W &#124; to 40 MHz &#124; 1030 ± 5 nm &#124; &lt; 1.3 &#124; |  |
| 159 | T3 | &#124; Amplitude Tangor 300 &#124; 1 mJ &#124; &lt; 500 fs &#124; 300 W &#124; to 40 MHz &#124; 1030 ± 5 nm &#124; &lt; 1.5 &#124; |  |
| 160 | T3 | &#124; Light Conversion CARBIDE CB3 &#124; 2 mJ &#124; 250 fs to 10 ps &#124; 120 W &#124; to 10 MHz &#124; 1030 nm &#124; - &#124; |  |
| 161 | T3 | &#124; Light Conversion PHAROS PH2-5mJ &#124; 5 mJ &#124; 290 fs to 10 ps &#124; 20 W &#124; single shot to 1 MHz &#124; 1030 ± 10 nm &#124; &lt; 1.3 &#124; |  |
| 162 | T3 | &#124; TRUMPF Dira 200-100 &#124; 2 mJ &#124; ≤ 1000 fs &#124; 200 W &#124; 50 to 400 kHz &#124; 1030 nm &#124; ≤ 1.4 &#124; |  |
| 163 | T3 | &#124; TRUMPF Dira 500-10 &#124; 50 mJ &#124; ≤ 600 fs &#124; 500 W &#124; 10 to 100 kHz &#124; 1030 nm &#124; ≤ 1.5 &#124; |  |
| 164 | T3 | &#124; TRUMPF Dira 200-1 &#124; 200 mJ &#124; ≤ 600 fs &#124; 200 W &#124; 1 to 100 kHz &#124; 1030 nm &#124; ≤ 1.5 &#124; |  |
| 165 | T3 | &#124; **TRUMPF Dira 1000-1** &#124; **500 mJ, 1 J on request** &#124; **≤ 600 fs** &#124; **500 W** &#124; **1 kHz** &#124; **1030 nm** &#124; **≤ 1.5** &#124; | L398 |
| 167 | T3 | Three observations that matter more than the individual rows. |  |
| 169 | T3 | **Every one of these is at 1030 nm.** Ytterbium has taken over the industrial ultrafast market |  |
| 174 | T3 | **The pulse energy spread across the catalogue is a factor of 2000, and it maps onto gain medium.** |  |
| 175 | T3 | Fibre systems (Satsuma, Tangor) top out below 1 mJ, exactly as 04-laser-array §2.1 |  |
| 177 | T3 | actually for sale. Thin-disk systems (Dira) reach 1 J, three orders of magnitude higher, by putting the |  |
| 180 | T3 | **This is 04-laser-array route (b) sitting in a catalogue.** Section 04 lists |  |
| 181 | T3 | "change the gain medium, thin-disk or slab amplifiers at 0.1 to 1 J per element" as route (b), |  |
| 183 | T3 | gamma source, the correct engineering decision would be to buy a commercial system". The Dira 1000-1 |  |
| 189 | T3 | At f/1, single channel, with no combining and the ideal Airy formula derated by nothing: |  |
| 191 | T3 | &#124; System &#124; Peak power &#124; Focused intensity, f/1 &#124; |  |
| 193 | T3 | &#124; Amplitude Tangor 300 &#124; 2.0 x 10⁹ W &#124; 1.5 x 10¹⁷ W/cm² &#124; |  |
| 194 | T3 | &#124; Light Conversion PHAROS PH2-5mJ &#124; 1.7 x 10¹⁰ W &#124; 1.3 x 10¹⁸ W/cm² &#124; |  |
| 195 | T3 | &#124; TRUMPF Dira 200-1 &#124; 3.3 x 10¹¹ W &#124; 2.5 x 10¹⁹ W/cm² &#124; |  |
| 196 | T3 | &#124; TRUMPF Dira 1000-1 at 1 J &#124; 1.7 x 10¹² W &#124; 1.2 x 10²⁰ W/cm² &#124; |  |
| 198 | T3 | A single Dira 1000-1 is already a relativistic-optics instrument. It is the array that is in question, |  |
| 205 | T4 | Configuration: N channels, tiled aperture, f/1 focusing, combining efficiency 0.6 (fill factor times | L399 |
| 206 | T4 | residual-phase Strehl, from 04-laser-array §3.2). Dira 1000-1 operated at 500 mJ | L398, L490 |
| 207 | T4 | and 1 kHz, which is the combination consistent with its stated 500 W average power ceiling. |  |
| 211 | T4 | &#124; 10 &#124; 8.3 x 10¹² W &#124; 3.7 x 10²⁰ W/cm² &#124; 16.9 &#124; 5.6 MeV &#124; 5 kW &#124; |  |
| 212 | T4 | &#124; **100** &#124; **8.3 x 10¹³ W** &#124; **3.7 x 10²¹ W/cm²** &#124; **53.5** &#124; **18.83 MeV** &#124; **50 kW** &#124; | L489, L415 |
| 213 | T4 | &#124; 1,000 &#124; 8.3 x 10¹⁴ W &#124; 3.7 x 10²² W/cm² &#124; 169 &#124; 60.6 MeV &#124; 500 kW &#124; |  |
| 214 | T4 | &#124; 10,000 &#124; 8.3 x 10¹⁵ W &#124; 3.7 x 10²³ W/cm² &#124; 535 &#124; 193 MeV &#124; 5 MW &#124; |  |
| 218 | T4 | A 500 mJ compressed pulse at 600 fs run at 0.3 J/cm² on the last dielectric optic needs a 1.5 cm |  |
| 219 | T4 | beam. One hundred of those on a hexagonal grid, at a pitch of two to three beam diameters for mounts |  |
| 220 | T4 | and clearance, gives an array 36 to 53 cm across, focused by an off-axis parabola of the same |  |
| 221 | T4 | diameter at f/1. |  |
| 223 | T4 | **The record-setting CoReLS experiment used a 28 cm beam on a 30 cm focal length parabola.** The |  |
| 229 | T4 | &#124; &#124; 100 x Dira 1000-1, coherently combined &#124; CoReLS PW, 2021 record &#124; |  |
| 231 | T4 | &#124; Focused intensity &#124; 3.7 x 10²¹ W/cm² &#124; 1.1 x 10²³ W/cm² &#124; | L405, L489 |
| 232 | T4 | &#124; Shot rate &#124; 1 kHz &#124; 0.1 Hz &#124; | L394 |
| 233 | T4 | &#124; Average power at the focus &#124; 50 kW &#124; order of watts &#124; | L406 |
| 234 | T4 | &#124; Shots per day &#124; 8.6 x 10⁷ &#124; order of 10⁴ &#124; |  |
| 236 | T4 | **The array loses on peak intensity by a factor of about thirty and wins on shot rate by a factor of |  |
| 237 | T4 | ten thousand.** That is the honest comparison and it should replace any framing in which the array is |  |
| 242 | T4 | This is the same conclusion 04-laser-array §2.4 reaches from the fibre side, and |  |
| 245 | T4 | 10²⁴ W/cm² is the artefact of assuming otherwise. |  |
| 251 | T4 | The originating idea is thermal: heat a point hard enough and helium-4 comes apart. This section takes |  |
| 260 | T4 | a₀ = e E / (m_e ω c) = 0.854 sqrt(I λ² / 10¹⁸)      I in W/cm², λ in µm, linear polarisation | L410 |
| 263 | T4 | with a₀ = 1 marking the onset of relativistic electron motion. The hot-electron temperature follows |  |
| 264 | T4 | from ponderomotive scaling. Two forms appear in the literature and they differ by a factor of two |  |
| 268 | T4 | T_pond = m_e c² [ sqrt(1 + a₀²/2) - 1 ]        cycle-averaged, linear polarisation |  |
| 269 | T4 | T_Wilks = m_e c² [ sqrt(1 + a₀²)   - 1 ]        Wilks et al. 1992, as originally written |  |
| 272 | T4 | **This section quotes T_pond throughout**, which is the lower of the two by about 40% at the |  |
| 273 | T4 | intensities of interest, on the principle that the conservative figure is the one that should carry an |  |
| 280 | T4 | &#124; 10¹⁸ W/cm² &#124; 2.7 x 10¹² V/m &#124; 0.9 &#124; 0.099 MeV &#124; 0.09 MeV &#124; 0.17 MeV &#124; 1.0 x 10⁹ K &#124; |  |
| 281 | T4 | &#124; 10²⁰ W/cm² &#124; 2.7 x 10¹³ V/m &#124; 8.8 &#124; 9.9 MeV &#124; 2.71 MeV &#124; 4.01 MeV &#124; 3.1 x 10¹⁰ K &#124; |  |
| 282 | T4 | &#124; **3.7 x 10²¹ W/cm²** &#124; **1.7 x 10¹⁴ V/m** &#124; **53.5** &#124; **366 MeV** &#124; **18.83 MeV** &#124; **26.83 MeV** &#124; **2.2 x 10¹¹ K** &#124; | L415, L489 |
| 283 | T4 | &#124; 10²² W/cm² &#124; 2.7 x 10¹⁴ V/m &#124; 88.0 &#124; 990 MeV &#124; 31.28 MeV &#124; 44.44 MeV &#124; 3.6 x 10¹¹ K &#124; |  |
| 284 | T4 | &#124; 2.2 x 10²² W/cm² &#124; 4.1 x 10¹⁴ V/m &#124; 130.5 &#124; 2178 MeV &#124; 46.63 MeV &#124; 66.16 MeV &#124; 5.4 x 10¹¹ K &#124; | L416 |
| 288 | T4 | **At 100 catalogue channels the hot-electron temperature is 18.83 MeV against a 20.578 MeV | L418, L489 |
| 289 | T4 | threshold, and 500 channels clears it outright at 42.7 MeV** (1.85 x 10²² W/cm², a₀ = 120). On the |  |
| 290 | T4 | Wilks form 100 channels already clears it, at 26.83 MeV. The reference fibre case in |  |
| 291 | T4 | 00-summary §3, at 500 channels and η = 0.6, lands in the same place: 46.63 MeV. | L416 |
| 292 | T4 | Two hundred billion kelvin is a real number produced by hardware that can be ordered, and the |  |
| 295 | T4 | It is worth stating why this does not contradict 03-feasibility Part 1, which |  |
| 296 | T4 | rejects multi-photon absorption. Part 1 rejects the *mechanism* of climbing a ladder of nuclear states |  |
| 297 | T4 | with 2.35 MeV photons, and that rejection stands: helium-4 has no ladder. What the temperature above |  |
| 300 | T4 | is real, it is used in laser-driven photonuclear experiments, and Part 1 says nothing against it. |  |
| 304 | T4 | Three reasons, and the third is decisive. |  |
| 307 | T4 | mass, so a helium-4 nucleus responds about 7300 times more weakly than an electron and experiences the |  |
| 309 | T4 | 03-feasibility Part 1 makes this point and it is unchanged: the residual coupling |  |
| 310 | T4 | to the nuclear dipole is the 0.53 eV figure computed there. |  |
| 312 | T4 | **The focal volume is tiny.** A 1 µm³ focus holds of order 10¹⁰ helium nuclei at liquid density. Even |  |
| 313 | T4 | a per-nucleus reaction probability of 10⁻⁶ per shot at 1 kHz is 10⁷ reactions per second, which is |  |
| 314 | T4 | 8.77 x 10⁸ / 10⁷ = 88 times below the isotropic reference rate of §6, and thirteen below what | L435 |
| 315 | T4 | 50 g/day needs. Concentration is |  |
| 319 | T4 | **The rate is set by average power, and average power is the one quantity superposition cannot |  |
| 320 | T4 | increase.** This is §1.1 restated where it bites. A hundred catalogue amplifiers deliver 50 kW whether |  |
| 321 | T4 | they are phase-locked or scattered across a car park. Phase-locking changes where those 50 kW land, not |  |
| 322 | T4 | how many there are, and 03-feasibility Part 2 depends only on how many there are. |  |
| 330 | T5 | than the inverse Compton route the programme designs around**, by about two orders of magnitude. |  |
| 340 | T5 | &#124; Absorption into hot electrons &#124; 0.30 &#124; laser-solid interaction at a₀ &gt;&gt; 1; 10 to 50% is the observed band, 0.30 is mid-range &#124; | L423 |
| 341 | T5 | &#124; Hot electrons to bremsstrahlung &#124; 0.50 &#124; thick high-Z converter; generous &#124; | L424 |
| 342 | T5 | &#124; Fraction of bremsstrahlung **energy** above 20.578 MeV &#124; exp(-E_th / T_hot) &#124; see below &#124; | L44, L534 |
| 344 | T5 | &#124; Fraction of photons reacting in the target &#124; 2.83 x 10⁻³ &#124; liquid He-II over 1 m at the 1.3 mb working value, from 03-feasibility Step 5 &#124; | L466, L194 |
| 346 | T5 | The third row is the one worth deriving. The working spectrum here is the analytic approximation |  |
| 355 | T5 | exp(-k_th/T_hot)**. At T_hot = 18.83 MeV and k_th = 20.578 MeV that is 0.33, which is remarkably | L418, L534 |
| 357 | T5 | neither it nor a constant 1.3 mb cross-section is an integral over the actual emitted spectrum. | L46, L466 |
| 361 | T5 | &#124; Route &#124; Average power &#124; Reactions/s &#124; He-3 per year &#124; Shortfall vs 50 g/day &#124; | L432, L469 |
| 363 | T5 | &#124; Inverse Compton, canonical (03) &#124; 5 kW &#124; 4.29 x 10⁸ &#124; 6.78 x 10⁻⁸ g &#124; 2.7 x 10¹¹ &#124; | L434, L137 |
| 364 | T5 | &#124; Bremsstrahlung, every above-threshold photon traverses 1 m &#124; 5 kW &#124; 1.12 x 10¹¹ &#124; 1.78 x 10⁻⁵ g &#124; 1.0 x 10⁹ &#124; | L140 |
| 365 | T5 | &#124; Bremsstrahlung, isotropic point-source reference (§6.4) &#124; 5 kW &#124; 8.77 x 10⁸ &#124; 1.39 x 10⁻⁷ g &#124; 1.28 x 10¹¹ &#124; | L435, L500 |
| 366 | T5 | &#124; Bremsstrahlung, same isotropic reference at the 50 kW array &#124; 50 kW &#124; 8.77 x 10⁹ &#124; 1.39 x 10⁻⁶ g &#124; 1.28 x 10¹⁰ &#124; | L502, L472 |
| 369 | T5 | is 1. The third and fourth rows additionally assume isotropic emission from the centre of the |  |
| 373 | T5 | **The mechanism, before collection, is about 260 times more efficient than inverse Compton |  |
| 374 | T5 | scattering at equal average power**, because it skips the wakefield stage and the 10⁻⁴ scattering |  |
| 375 | T5 | conversion entirely, within the working estimates of §6.1. Against the thermodynamic ceiling of 03-feasibility |  |
| 376 | T5 | Step 2 that step runs at 7.3 x 10⁻⁵, which is consistent: |  |
| 377 | T5 | 0.30 x 0.50 x 0.33 x 0.52 x 2.83 x 10⁻³. Collection multiplies it by 7.83 x 10⁻³, so the delivered | L428 |
| 378 | T5 | fraction of the ceiling is 7.3 x 10⁻⁵ x 7.83 x 10⁻³ = 5.7 x 10⁻⁷, about twice the canonical |  |
| 379 | T5 | 2.83 x 10⁻⁷ rather than two orders above it, under that isotropic reference alone. |  |
| 386 | T5 | - **The spectrum is broad.** Bremsstrahlung is a continuum from zero to the electron energy. |  |
| 387 | T5 | 02-nuclear-physics already records why that is unacceptable for the |  |
| 391 | T5 | quasi-monochromatic gamma source, and this route cannot produce one.** |  |
| 393 | T5 | same p-wave factors as 02-nuclear-physics §2.2 and gets 1.15 tritium per | L440 |
| 394 | T5 | helium-3, against about 1.2 on the 26 MeV line. The pure-tritium window is real and it is where the | L440, L63 |
| 397 | T5 | - **The geometry remains a calculation to do.** §6.4 gives 7.83 x 10⁻³ for an isotropic point |  |
| 401 | T5 | In the isotropic reference the shortfall is 1.28 x 10¹¹, the same order as the | L435 |
| 402 | T5 | canonical 2.7 x 10¹¹, not the 1.0 x 10⁹ of the collection-equals-1 step. The levers analysis in | L434, L157 |
| 403 | T5 | 03-feasibility Part 3 is unaffected because the bounded levers are bounded for |  |
| 405 | T5 | read as moving it. The production target in that verdict is unreachable by 2.7 x 10¹¹ at the | L147 |
| 410 | T6 | The cell this set specifies is the one in 06-target-and-capture: a |  |
| 411 | T6 | one-metre column of 20 mm bore, 314 cm³. The converter sits on the entrance window. A ray from the | L428 |
| 412 | T6 | centre of that window at angle θ to the axis travels 1/cos θ metres in the liquid if it clears the |  |
| 413 | T6 | far window, and (10 mm)/sin θ metres if it hits the wall first. The full metre is available only |  |
| 417 | T6 | bore radius / length = 10 mm / 1,000 mm = 0.010 |  |
| 420 | T6 | which is 10.0 mrad. An inverse Compton beam at threshold is 0.48 mrad (14), |  |
| 423 | T6 | The converter in §6.1 is thick, which is where the assumed factor 0.50 comes from. The | L424 |
| 425 | T6 | §34.3 gives a projected electron angular width, approximately 13.6 MeV/(βcp) at one radiation |  |
| 426 | T6 | length for a relativistic electron. Taking pc = 20 MeV gives the illustrative scale |  |
| 429 | T6 | 13.6 MeV / 20 MeV = 0.68 rad |  |
| 430 | T6 | 0.68 rad / 0.010 rad = 68 |  |
| 433 | T6 | Sixty-eight times the full-path aperture, but **that does not establish isotropic photon |  |
| 440 | T6 | For a point source at the centre of the entrance, let q = R/L = 0.010 and θ_c = arctan(q). |  |
| 444 | T6 | G(E) = ∫ p(E,Ω) min(sec θ, q / sin θ) dΩ, over 0 &lt;= θ &lt; π/2 |  |
| 447 | T6 | Backward photons contribute zero. A real converter also needs its spatial emission distribution, |  |
| 451 | T6 | An **isotropic point-source reference**, p = 1/(4π), can still be calculated exactly. Its |  |
| 455 | T6 | G_iso = (1/2) ∫[0,θ_c] tan θ dθ + (q/2) ∫[θ_c,π/2] dθ |  |
| 456 | T6 | = (1/2) ln(sec θ_c) + (q/2)(π/2 - θ_c) |  |
| 457 | T6 | θ_c ≈ 0.00999967 rad at q = 0.010 |  |
| 458 | T6 | (1/2) ln(sec θ_c) = 0.0000249988 |  |
| 459 | T6 | (0.010/2)(π/2 - θ_c) = 0.00780398 |  |
| 460 | T6 | 0.0000249988 + 0.00780398 = 7.83 x 10⁻³ |  |
| 463 | T6 | The first term integrates the cap rays' actual sec θ path rather than treating every one as |  |
| 464 | T6 | exactly 1 m. The second is every steeper forward ray, weighted by its path to the wall. |  |
| 465 | T6 | **The isotropic reference factor is 7.83 x 10⁻³; the actual converter factor is awaiting | L428 |
| 466 | T6 | calculation.** Applied to the working collection-equals-1 row, this reference gives |  |
| 469 | T6 | 1.12 x 10¹¹ x 7.83 x 10⁻³ = 8.77 x 10⁸ |  |
| 470 | T6 | 1.78 x 10⁻⁵ x 7.83 x 10⁻³ = 1.39 x 10⁻⁷ |  |
| 471 | T6 | 1.0 x 10⁹ / 7.83e-3 = 1.28 x 10¹¹ |  |
| 472 | T6 | 8.77 x 10⁸ / 4.29 x 10⁸ = 2.04 |  |
| 473 | T6 | 260 x 7.83 x 10⁻³ = 2.04 |  |
| 476 | T6 | **About 2.04 times the canonical inverse Compton rate in this isotropic reference.** The 50 kW row is the same |  |
| 477 | T6 | factor of ten on average power: 8.77 x 10⁸ x 10 = 8.77 x 10⁹ reactions/s, and the shortfall divides |  |
| 478 | T6 | by ten, 1.28 x 10¹¹ / 10 = 1.28 x 10¹⁰. |  |
| 480 | T6 | For this isotropic reference at small R/L, the factor scales as (R/L) times about π/4: |  |
| 483 | T6 | 3.1416 / 4 = 0.7854 |  |
| 484 | T6 | 0.10 / 0.7854 = 0.1273 |  |
| 485 | T6 | 0.1273 x 2 x 1,000 mm = 254.6 mm |  |
| 488 | T6 | The leading small-R/L approximation would put a 10% factor at a bore of 254.6 mm on a 1 m |  |
| 494 | T7 | 02-nuclear-physics §2.2 gives about 4.8 tritium per helium-3 at 21 MeV and | L63 |
| 495 | T7 | about 1.2 at 26 MeV, from ((E - 19.814)/(E - 20.578)) raised to 3/2. A continuum is not one row of | L440, L441 |
| 496 | T7 | that table. The weight at each energy is the product of three things already in the set: the photon |  |
| 497 | T7 | spectrum of §6.1, proportional to (1/k) exp(-k/18.83 MeV); that same p-wave factor on each channel; | L489, L418 |
| 498 | T7 | and a dipole envelope of width 10 MeV centred at 26 MeV, the width section 02 uses for its sum-rule |  |
| 499 | T7 | estimate, 25/((k - 26)² + 25). |  |
| 508 | T7 | &#124; 19.814-20.578 &#124; 0.0013 &#124; 0 &#124; |  |
| 509 | T7 | &#124; 20.578-22 &#124; 0.0205 &#124; 0.0068 &#124; |  |
| 510 | T7 | &#124; 22-24 &#124; 0.1072 &#124; 0.0710 &#124; |  |
| 511 | T7 | &#124; 24-26 &#124; 0.2408 &#124; 0.1896 &#124; |  |
| 512 | T7 | &#124; 26-28 &#124; 0.3271 &#124; 0.2763 &#124; |  |
| 513 | T7 | &#124; 28-32 &#124; 0.5373 &#124; 0.4780 &#124; |  |
| 514 | T7 | &#124; 32-40 &#124; 0.4278 &#124; 0.3979 &#124; |  |
| 515 | T7 | &#124; 40-60 &#124; 0.1939 &#124; 0.1866 &#124; |  |
| 516 | T7 | &#124; 60-100 &#124; 0.0283 &#124; 0.0278 &#124; |  |
| 519 | T7 | 0.0013 + 0.0205 + 0.1072 + 0.2408 + 0.3271 + 0.5373 + 0.4278 + 0.1939 + 0.0283 = 1.884 |  |
| 520 | T7 | 0.0068 + 0.0710 + 0.1896 + 0.2763 + 0.4780 + 0.3979 + 0.1866 + 0.0278 = 1.634 |  |
| 521 | T7 | 1.884 / 1.634 = 1.15 |  |
| 524 | T7 | **The model gives 1.15 tritium nuclei per helium-3 nucleus**, against about 1.2 on the 26 MeV | L440, L63 |
| 530 | T7 | 0.0013 / 1.884 = 6.9 x 10⁻⁴ |  |
| 533 | T7 | of the proton column. A wider envelope would weight the high-energy tail, where the two channels |  |
| 534 | T7 | converge toward 1, and still would not reproduce the threshold-band ratio of about 5. The estimate |  |
| 535 | T7 | sits with the 26 MeV row, not with the 21 MeV row. |  |
| 540 | T7 | 02-nuclear-physics §2.3 and §4.2, and it is unchanged. |  |
| 546 | T7 | The production mission is closed, and the isotropic reference rate is still short by 1.28 x 10¹¹, | L435 |
| 550 | T7 | 05-gamma-source does not gain a second mission from it. The key-decisions |  |
| 559 | T7 | &#124; Coherent combining is the only way to raise the radiance of many ordinary sources &#124; **New here.** Strengthens the architecture argument in 04 §3 &#124; |  |
| 560 | T7 | &#124; The array's advantage is repetition rate, not peak intensity &#124; Confirms 04 §2.4 reason 3, now with a measured comparison &#124; |  |
| 561 | T7 | &#124; A 100-channel array of catalogue thin-disk amplifiers reaches 3.7 x 10²¹ W/cm² &#124; **New here.** Route (b) of 04 §2.3, quantified &#124; | L489, L415 |
| 562 | T7 | &#124; Hot-electron temperature at that intensity is 18.83 MeV, at the nuclear scale &#124; **New here.** The originating thermal intuition is vindicated &#124; | L418, L489 |
| 563 | T7 | &#124; Multi-photon absorption is rejected &#124; Unchanged. 03 Part 1 &#124; |  |
| 564 | T7 | &#124; Direct bremsstrahlung is ~260x before collection in the working chain, and 2.04x in the isotropic cell reference &#124; **Conditional model in §6.4.** Actual collection is awaiting calculation &#124; |  |
| 565 | T7 | &#124; Production shortfall is 10⁹ to 10¹¹ &#124; Unchanged. That range is the feasibility bound. The isotropic bremsstrahlung reference is 1.28 x 10¹¹ short &#124; | L435 |
| 575 | T7 | paths with σ(E). The 7.83 x 10⁻³ isotropic point-source reference is not that calculation. | L428 |
| 577 | T7 | supplier-quotation work was dropped on 24 November 2026, and the architecture choice remains open. |  |
| 578 | T7 | - [ ] **The 0.6 combining efficiency is inherited, not derived for thin-disk beams.** It comes from | L399 |
| 579 | T7 | 04-laser-array §3.2 for a fibre array with small beamlets. A 100-element |  |
| 580 | T7 | array of 1.5 cm beams has a different fill factor and a different pointing-stability budget, and |  |
| 583 | T7 | the p-wave factors of 02-nuclear-physics §2.2 and a 10 MeV envelope. |  |
| 584 | T7 | Evaluated curves would replace the 1.15; the midpoint sum is what this section can check. |  |
| 585 | T7 | - [ ] **Whether 100 thin-disk amplifiers can be phase-locked at all is unestablished.** Every |  |
| 586 | T7 | demonstration in the record, including the 107-beam result that holds the channel-count record, |  |
| 589 | T7 | - [ ] **The Wilks versus ponderomotive factor of two is unresolved here** and has been handled by |  |
| 594 | T7 | applied to the one number this section is built on. |  |

235 candidate lines. The summary leads refer to [00 Summary](../../../../he3/design/00-summary.md).
