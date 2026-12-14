# He-3 05 Gamma Source audit

Source [he3/design/05-gamma-source.md](../../../../he3/design/05-gamma-source.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The electron energy, illustrative Compton flux and exact timing trace to the local derivations and summary. The facility analogy confuses a current storage-ring design with a predecessor linac.

## Findings

- Lines 62-115 and summary §7 carry the approximate electron energies and distinguish the Thomson values from a recoil correction. The photon energies inherited from chapter 02 use separation energies at the lower limit. [NewSUBARU report, equation 1](https://www.lasti.u-hyogo.ac.jp/LASTI/publication/annualreport/2016/LASTI_Annual_Report_vol_18_2016.pdf)
- Lines 209 and 218 misidentify HIgS as a conventional linac. HIgS is a storage ring with a FEL. VEGA is also a storage-ring design, while the former EuroGammaS GBS proposal used a linac. Line 589 already describes HIgS as a ring. The comparison may retain a linac as a design option independently of these precedents. [HIgS](https://tunl.duke.edu/research/our-facilities), [VEGA](https://indico.jlab.org/event/722/contributions/13769/), [EuroGammaS](https://arxiv.org/abs/1407.3669)
- Line 669's claim that only HIgS and ELI-NP do this work is contradicted by NewSUBARU BL01, which conducted one of the chapter 02 comparison measurements and publishes 1-40 MeV Compton operation. [NewSUBARU BL01](https://www.lasti.u-hyogo.ac.jp/NS/facility/bl01/), [Murata](https://doi.org/10.1103/PhysRevC.107.064317)
- Lines 328-338 trace the proof of principle of GeV-scale LWFA to BELLA. The quoted representative project repetition rate, current and stability require separate evidence. [BELLA experiment](https://doi.org/10.1103/PhysRevLett.122.084801)
- Lines 515-540 are illustrative. The 4.1 × 10⁻⁵ and 0.05 W trace to summary §§4.4 and 14, but the design provides no measured flux. Total photons/s, photons/s within a band and photons/eV/s require a common band definition before comparison.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [two-arm drawing](../../../../he3/diagrams/two-arm-synchronisation.svg) has ~10 fs RMS, 3 µm path and 100 fs scattering pulse, which correspond to 05 §5.4 and summary §10.2. Its timing axis ticks are 860, 1030, 1190, 1350 and 1510 for equally spaced 50 fs increments, so the first interval is visually stretched by ten drawing units. Its common figure header uses the 1-30 MeV user band and the 1.06-1.21 GeV test band as distinct envelopes.

## Numeric occurrence ledger

275 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 4 | array depends on turning 1.03 µm infrared into photons above the 20.578 MeV (γ,n) threshold, and there | summary §§2 and 7 and originating concept note |  |
| 7 | 12-intensity-limits §6 and is not a second route. 00-summary | summary §§2 and 7 and originating concept note |  |
| 8 | §11 does not carry it. It serves no mission in this section: the cross-section measurement needs the | summary §§2 and 7 and originating concept note |  |
| 26 | (infrared → 2.35 MeV hard X-rays) | summary §§2 and 7 and originating concept note |  |
| 41 | \| 2.35 MeV (the concept note's own figure) \| 699 \| 357 MeV \| | summary §§2 and 7 and originating concept note |  |
| 42 | \| **20.578 MeV** ((γ,n) threshold) \| **2,067** \| **1.06 GeV** \| | summary §§2 and 7 and originating concept note | 1.06 GeV → 234 |
| 43 | \| **27 MeV** (near the cross-section peak) \| **2,368** \| **1.21 GeV** \| | summary §§2 and 7 and originating concept note | 27 MeV → 235, 1.21 GeV → 235 |
| 45 | Even taking the concept note's own 2.35 MeV at face value, the block labelled "converter" is a | summary §§2 and 7 and originating concept note |  |
| 46 | 357 MeV accelerator. Taking the corrected threshold from 02-nuclear-physics, | summary §§2 and 7 and originating concept note |  |
| 47 | it is a 1.06 GeV accelerator. The bottom two rows are the canonical figures from | summary §§2 and 7 and originating concept note | 1.06 GeV → 234 |
| 48 | 00-summary §7 and are derived in §2.1 below. | summary §§2 and 7 and originating concept note |  |
| 50 | The third block, "hard X-ray focusing optics", is not buildable at all at these energies. §7 explains | summary §§2 and 7 and originating concept note |  |
| 54 | reason developed in §4: 100-500 TW at 100 Hz is squarely in laser-wakefield territory, and 100 Hz at | summary §§2 and 7 and originating concept note | 100-500 TW → 247 |
| 66 | energy in the electron rest frame is small compared with m_e c², the on-axis backscattered energy is: | summary §7 and local inverse-Compton derivation |  |
| 69 | E_γ ≈ 4 γ² E_L | summary §7 and local inverse-Compton derivation |  |
| 72 | The two Doppler shifts, one into the electron frame and one back out, each contribute a factor of | summary §7 and local inverse-Compton derivation |  |
| 73 | approximately 2γ. Working the relation backwards gives the required electron energy. | summary §7 and local inverse-Compton derivation |  |
| 76 | Laser wavelength λ = 1.03 µm | summary §7 and local inverse-Compton derivation |  |
| 77 | Laser photon energy E_L = hc/λ = 1239.84 eV·nm / 1030 nm = 1.204 eV | summary §7 and local inverse-Compton derivation | 1.204 eV → 603 |
| 79 | γ = √( E_γ / 4E_L ) | summary §7 and local inverse-Compton derivation |  |
| 80 | E_e = γ · m_e c² with m_e c² = 0.511 MeV | summary §7 and local inverse-Compton derivation |  |
| 82 | For E_γ = 20.578 MeV: | summary §7 and local inverse-Compton derivation |  |
| 83 | γ = √( 20.578e6 / (4 × 1.204) ) = √( 4.274 × 10⁶ ) = 2,067 | summary §7 and local inverse-Compton derivation |  |
| 84 | E_e = 2,067 × 0.511 MeV = 1,056 MeV = 1.06 GeV | summary §7 and local inverse-Compton derivation | 1.06 GeV → 234 |
| 86 | For E_γ = 27 MeV: | summary §7 and local inverse-Compton derivation | 27 MeV → 235 |
| 87 | γ = √( 27e6 / (4 × 1.204) ) = √( 5.607 × 10⁶ ) = 2,368 | summary §7 and local inverse-Compton derivation |  |
| 88 | E_e = 2,368 × 0.511 MeV = 1,210 MeV = 1.21 GeV | summary §7 and local inverse-Compton derivation | 1.21 GeV → 235 |
| 95 | E_γ = 4γ²E_L / ( 1 + 4γE_L/(m_e c²) ) | summary §7 and local inverse-Compton derivation |  |
| 97 | At γ = 2,067: 4γE_L = 9,955 eV, and 9,955 / 511,000 = 0.0195 | summary §7 and local inverse-Compton derivation |  |
| 100 | So the recoil correction is about 2%, and reaching 20.578 MeV in practice needs γ ≈ 2,087 rather than | summary §7 and local inverse-Compton derivation |  |
| 101 | 2,067, an electron energy of about 1.07 GeV. That is a 1% adjustment, well inside the tuning range of | summary §7 and local inverse-Compton derivation |  |
| 102 | any accelerator that can reach 1 GeV at all, and the canonical figures in 00-summary | summary §7 and local inverse-Compton derivation | 1 GeV → 248, 548 |
| 103 | §7 are quoted in the Thomson limit for consistency. It is recorded here so a reader checking the | summary §7 and local inverse-Compton derivation |  |
| 104 | arithmetic does not think the 2% has been missed. | summary §7 and local inverse-Compton derivation |  |
| 107 | values are **1.06 GeV at the 20.578 MeV threshold and 1.21 GeV at 27 MeV**, and the recoil correction | summary §7 and local inverse-Compton derivation | 1.06 GeV → 234, 1.21 GeV → 235, 27 MeV → 235 |
| 108 | above raises the top of the band to about 1.22 GeV. The recommended 25-27 MeV operating band is | summary §7 and local inverse-Compton derivation | 1.22 GeV → 238, 25-27 MeV → 48, 240, 373 |
| 109 | 1.16-1.21 GeV ideal, or about 1.18-1.22 GeV with recoil. **An accelerator for this programme should be | summary §7 and local inverse-Compton derivation | 1.16-1.21 GeV → 241, 1.18-1.22 GeV → 241 |
| 110 | specified to 1.25 GeV**, which reaches the whole 20.578-27 MeV band with margin. Those are the figures | summary §7 and local inverse-Compton derivation | 1.25 GeV → 239, 377, 20.578-27 MeV → 240 |
| 111 | in 00-summary §7 and in 02-nuclear-physics §5.4, and the | summary §7 and local inverse-Compton derivation |  |
| 112 | 1.06-1.21 GeV pair is what every other section of this set quotes. | summary §7 and local inverse-Compton derivation | 1.06-1.21 GeV → 239, 377, 527 |
| 114 | **The energy is tuned by the electron beam, not by the laser.** E_γ ∝ γ², so a 1% change in electron | summary §7 and local inverse-Compton derivation |  |
| 115 | energy moves the photon energy by 2%. This is how HIgS and ELI-NP tune their gamma beams, and it is | summary §7 and local inverse-Compton derivation |  |
| 117 | ⁴He(γ,n)³He cross-section across the giant dipole resonance region: the same machine sweeps 20 to 30 | summary §7 and local inverse-Compton derivation |  |
| 126 | E_γ(θ) ≈ 4γ²E_L / ( 1 + γ²θ² ) | summary §7 and local inverse-Compton derivation |  |
| 129 | The energy is highest exactly on axis and drops to half at γθ = 1, that is at θ = 1/γ. At γ = 2,067 | summary §7 and local inverse-Compton derivation |  |
| 130 | that is **484 µrad**, so essentially the whole emission is inside half a milliradian. An inverse | summary §7 and local inverse-Compton derivation |  |
| 138 | ΔE/E ≈ γ²θ_c² and the flux inside the aperture scales roughly as (γθ_c)² | summary §7 and local inverse-Compton derivation |  |
| 146 | \| 484 µrad (= 1/γ) \| 1.0 \| ~50% \| ~1.0 \| | summary §7 and local inverse-Compton derivation |  |
| 147 | \| 153 µrad \| 0.32 \| 10% \| ~0.10 \| | summary §7 and local inverse-Compton derivation |  |
| 148 | \| **48 µrad** \| **0.10** \| **1%** \| **~0.01** \| | summary §7 and local inverse-Compton derivation |  |
| 149 | \| 15 µrad \| 0.032 \| 0.1% \| ~0.001 \| | summary §7 and local inverse-Compton derivation |  |
| 151 | At 48 µrad the collimator aperture is 0.5 mm in radius at 10 m from the interaction point. That is a | summary §7 and local inverse-Compton derivation |  |
| 153 | at the collimator rather than a beam (§8). | summary §7 and local inverse-Compton derivation |  |
| 162 | \| **Electron energy spread** \| ΔE_γ/E_γ = **2** · Δγ/γ \| 0.2% for an RF linac, 2-20% for LWFA \| | summary §7 and local inverse-Compton derivation |  |
| 163 | \| Collimation half-angle \| γ²θ_c² \| chosen, per the table above \| | summary §7 and local inverse-Compton derivation |  |
| 165 | \| Laser bandwidth \| ΔE_L/E_L directly \| ~1.6% for a 100 fs pulse at 1.03 µm \| | summary §7 and local inverse-Compton derivation | 100 fs → 80, 95, 347 |
| 167 | **The factor of two on the electron energy spread is the decisive number in this whole section.** | summary §7 and local inverse-Compton derivation |  |
| 168 | Because E_γ ∝ γ², a spread in electron energy is doubled in the photon spectrum, and no amount of | summary §7 and local inverse-Compton derivation |  |
| 173 | \| 0.1% \| 0.2% \| RF linac \| | summary §7 and local inverse-Compton derivation |  |
| 174 | \| 1% \| 2% \| an exceptionally good LWFA result \| | summary §7 and local inverse-Compton derivation |  |
| 175 | \| 5% \| 10% \| typical LWFA \| | summary §7 and local inverse-Compton derivation |  |
| 176 | \| 10% \| 20% \| ordinary LWFA without energy selection \| | summary §7 and local inverse-Compton derivation |  |
| 183 | 02-nuclear-physics. The three photodisintegration channels open at 19.814 MeV | summary §7 and local inverse-Compton derivation | 19.814 MeV → 42, 52 |
| 184 | ((γ,p), giving tritium), 20.578 MeV ((γ,n), giving helium-3) and 23.847 MeV ((γ,d)). They are 0.76 MeV | summary §7 and local inverse-Compton derivation | 23.847 MeV → 43, 0.76 MeV → 53 |
| 185 | and 3.3 MeV apart. A beam with 20% bandwidth centred at 27 MeV spans roughly 24 to 30 MeV and opens | summary §7 and local inverse-Compton derivation | 27 MeV → 235 |
| 186 | every channel at once. A beam with 1% bandwidth centred at 21 MeV spans about 20.9 to 21.2 MeV and | summary §7 and local inverse-Compton derivation | 21 MeV → 63 |
| 188 | reaction channel mix and therefore how much tritium the target breeds alongside the helium-3.** There | summary §7 and local inverse-Compton derivation |  |
| 191 | containment problem for 06-target-and-capture. | summary §7 and local inverse-Compton derivation |  |
| 199 | \| Accelerating gradient \| 20-40 MV/m (normal conducting), up to ~30 MV/m superconducting \| 10-100 GV/m \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 200 | \| Length for 1.1 GeV \| 30-50 m of structure, plus injector and beam transport \| **1-10 cm** of plasma \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 202 | \| Energy spread \| 0.1% or better, routinely \| 1-10%, a few percent in the best results \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 205 | \| Bunch charge \| nC routinely, high average current \| 10-500 pC typical \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 206 | \| Normalised emittance \| ~1 mm·mrad, controlled and measured \| can be sub-mm·mrad at source, degrades on extraction \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 208 | \| Maturity \| decades of routine operation \| roughly two decades of research \| | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 214 | the objective is a working quasi-monochromatic gamma beam that can measure the ⁴He(γ,n)³He | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 215 | cross-section, which 00-summary §1 ranks as a genuine contribution, then the beam has | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 216 | to have a known, narrow and reproducible spectrum. §2.3 shows that a several-percent LWFA energy spread | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 217 | gives a ten-percent-plus photon bandwidth, which is too wide to resolve structure across a resonance | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 229 | so much as different answers to different questions, and 09-roadmap should carry them | summary §7 and facility documents; generic numerical comparison is approximate |  |
| 240 | supports an accelerating field orders of magnitude beyond what a metal structure can hold. Three | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 243 | **Normalised vector potential a₀** measures how relativistic the laser drives the plasma electrons. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 244 | The blowout regime that produces good beams needs a₀ of roughly 2-4: | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 247 | a₀ = 0.855 · λ[µm] · √( I / 10¹⁸ W/cm² ) | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 250 | **The cold wave-breaking field E₀** sets the scale of the accelerating gradient, and depends only on | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 254 | E₀ [V/m] = 96 · √( n_e [cm⁻³] ) → 96 GV/m at n_e = 10¹⁸ cm⁻³ | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 256 | Accelerating field in blowout: E_z ≈ ½ √a₀ · E₀ | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 264 | L_d ≈ (4/3) · γ_p² · √a₀ · (c/ω_p) with γ_p = ω_0/ω_p | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 271 | ΔW [GeV] ≈ 1.7 · (P[TW]/100)^(1/3) · (10¹⁸/n_e[cm⁻³])^(2/3) · (0.8/λ[µm])^(4/3) | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 276 | - **Energy gain rises only as the cube root of power.** Doubling the final energy needs **eight times** | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 277 | the peak power at fixed density. This is why the difference between 100 TW and 500 TW is a factor of | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 TW → 82, 500 TW → 82 |
| 278 | 1.7 in energy, not a factor of five, and why the 100-laser configuration is already sufficient. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 279 | - **Lowering the plasma density raises the energy gain** as n_e^(-2/3), because dephasing takes longer. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 281 | as n_e^(-1/2), so more power is needed to reach the same a₀. Lower density buys energy and costs | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 283 | - **Shorter wavelength helps strongly**, as λ^(-4/3). The 1.03 µm of an ytterbium fibre array is a | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 284 | ~29% penalty against the 0.8 µm of a titanium-sapphire system, which is visible as the factor 0.714 | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 289 | Both assume the 100-laser configuration, 10 J in 100 fs, with the whole pulse used as the drive. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 10 J → 81, 89, 90, 100 fs → 80, 95, 347 |
| 290 | Section 5 revisits this when the array is split between the drive and scattering arms. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 292 | \| \| **Point A: high density** \| **Point B: matched to 100 fs** \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 fs → 80, 95, 347 |
| 294 | \| Plasma density n_e \| 1 × 10¹⁸ cm⁻³ \| 2 × 10¹⁷ cm⁻³ \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 295 | \| Plasma skin depth c/ω_p \| 5.3 µm \| 11.9 µm \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 296 | \| Plasma wavelength λ_p \| 33.4 µm \| 74.8 µm \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 297 | \| Wave-breaking field E₀ \| 96 GV/m \| 43 GV/m \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 298 | \| Matched spot radius w₀ \| ~18 µm \| ~30 µm \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 30 µm → 361 |
| 299 | \| Focal intensity \| ~1 × 10¹⁹ W/cm² \| ~3.5 × 10¹⁸ W/cm² \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 300 | \| Normalised amplitude a₀ \| ~2.8 \| ~1.7 \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 301 | \| Accelerating field E_z \| ~80 GV/m \| ~28 GV/m \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 302 | \| Dephasing length L_d \| **~1.3 cm** \| **~11 cm** \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 303 | \| Rayleigh range z_R \| ~1.0 mm \| ~2.8 mm \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 304 | \| Guiding needed \| ~13 z_R \| ~39 z_R \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 305 | \| **Energy gain (scaling)** \| **~1.2 GeV** \| **~3.5 GeV** \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 306 | \| Energy gain (E_z × L_d check) \| ~1.0 GeV \| ~3.0 GeV \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 307 | \| Drive pulse vs matched duration \| 100 fs is ~1.7× the blowout-matched ~60 fs \| matched \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 fs → 80, 95, 347 |
| 311 | **Point A hits the requirement directly.** 100 TW at 10¹⁸ cm⁻³ over about 1.3 cm gives roughly | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 TW → 82 |
| 312 | 1.2 GeV, which is what §2.1 asks for to reach 27 MeV. The two independent estimates, the published | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 27 MeV → 235 |
| 313 | scaling and the crude E_z × L_d product, agree to within about 20%, which is the level of confidence | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 314 | such scalings carry. The compromise at point A is that a 100 fs pulse is roughly 1.7 times longer than | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 fs → 80, 95, 347 |
| 319 | **Point B overshoots, which is a good problem.** At the density where a 100 fs pulse is properly | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 fs → 80, 95, 347 |
| 320 | matched, the same 100 TW reaches roughly 3.5 GeV in an 11 cm channel. That is three times more energy | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 TW → 82 |
| 329 | centimetre-to-decimetre-scale plasma channels, and the 1-11 cm lengths in the table are within that | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 333 | is 18-30 µm in radius, giving 3.5 × 10¹⁸ to 1 × 10¹⁹ W/cm². That is a **thousand times lower** than | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 334 | the 1.3 × 10²² W/cm² a diffraction-limited 1 µm focus would give at the same power. Focusing harder | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 1.3 × 10²² W → 108, 112, 1 µm → 106, 112 |
| 335 | does not help: it violates the matching condition k_p w₀ ≈ 2√a₀, the pulse diffracts within a fraction | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 336 | of the required length, and the wake becomes unstable. The array's job is to deliver 100 TW into a | summary §§3, 7 and 14; local scaling, BELLA and Apollon context | 100 TW → 82 |
| 337 | 20-30 µm spot with a good wavefront, not to reach the highest intensity it can. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 342 | petawatt-class system is 100 Hz. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 346 | \| Flashlamp-pumped Ti:sapphire, PW class \| 10-30 J \| 0.05-1 Hz \| thermal load in the crystal, flashlamp duty \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 347 | \| Diode-pumped Ti:sapphire \| 1-5 J \| 1-10 Hz \| crystal thermal management \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 348 | \| Thin-disk / slab, diode-pumped \| 0.1-1 J \| 100 Hz to kHz \| achievable, see 04-laser-array §2.3 route (b) \| | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 352 | second is a physics experiment. One that fires at 100 Hz to kHz is an instrument, and at 10 kHz it is | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 358 | channels. That is the ICAN thesis, and it is why 04-laser-array §2.4 recommends | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 364 | bolted onto the end of it, which 03-feasibility rejects. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 366 | **The 100 Hz problem is not only the laser, and this is routinely underestimated.** Everything else at | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 367 | the interaction point must also run at 100 Hz: | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 369 | - **The plasma source.** A gas jet at 100 Hz needs high-throughput differential pumping to keep the | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 370 | chamber at vacuum. A capillary discharge at 100 Hz needs electrode lifetime measured in tens of | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 372 | - **Debris and optic lifetime.** The final focusing optic sees the plasma. At 1 Hz a protective | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 373 | pellicle lasts a day; at 100 Hz it lasts fifteen minutes. | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 374 | - **The beam dump and shielding.** Dose accumulates a hundred times faster (§8). | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 375 | - **Diagnostics and data.** Shot-tagged electron spectra, pointing and charge at 100 Hz is a real data | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 380 | Stated plainly, because §3 already gives the verdict and this is the evidence behind it: | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 382 | - **Energy spread.** Several percent is normal, giving a photon bandwidth above 10% by the factor of | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 383 | two in §2.3. Energy selection with a magnetic chicane and a slit recovers narrow bandwidth at a | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 388 | - **Bunch charge.** 10-500 pC against the nanocoulombs a linac delivers routinely. Flux scales | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 389 | linearly with charge (§6). | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 390 | - **Pointing.** Milliradian-class fluctuation against the tens of microradians the collimation in §2.2 | summary §§3, 7 and 14; local scaling, BELLA and Apollon context |  |
| 409 | beam would carry 10-50 J at 100 fs, which is exactly the full-energy optic that | summary §§7 and 10.2; drawing comparison below | 100 fs → 80, 95, 347 |
| 410 | 04-laser-array §4.3 exists to avoid. Assigning whole groups of channels to each | summary §§7 and 10.2; drawing comparison below |  |
| 414 | An illustrative split for the 100-laser configuration: | summary §§7 and 10.2; drawing comparison below |  |
| 418 | \| Drive \| 80% \| 8 J \| 80 TW \| wakefield acceleration to ~1.1 GeV \| | summary §§7 and 10.2; drawing comparison below |  |
| 419 | \| Scattering \| 20% \| 2 J \| 20 TW \| collision at the interaction point \| | summary §§7 and 10.2; drawing comparison below |  |
| 421 | At 80 TW the point A energy gain becomes 1.7 × (0.8)^(1/3) × 0.714 = **1.12 GeV**, still above the | summary §§7 and 10.2; drawing comparison below |  |
| 422 | 1.06 GeV needed for threshold photons. The cube-root scaling that makes power expensive to add also | summary §§7 and 10.2; drawing comparison below | 1.06 GeV → 234 |
| 423 | makes it cheap to give away, which is why an 80/20 split costs only 7% of the electron energy. | summary §§7 and 10.2; drawing comparison below |  |
| 427 | The scattering pulse cannot simply be focused as hard as possible. If its normalised amplitude a₀ | summary §§7 and 10.2; drawing comparison below |  |
| 428 | approaches 1, the electron quivers relativistically during the interaction, which produces | summary §§7 and 10.2; drawing comparison below |  |
| 431 | **a₀ ≲ 0.3** in the scattering arm, which caps the intensity: | summary §§7 and 10.2; drawing comparison below |  |
| 434 | a₀ = 0.855 · λ[µm] · √(I/10¹⁸) = 0.3 → I ≈ 1.16 × 10¹⁷ W/cm² | summary §§7 and 10.2; drawing comparison below |  |
| 436 | 2 J in 100 fs = 2 × 10¹³ W | summary §§7 and 10.2; drawing comparison below | 100 fs → 80, 95, 347 |
| 437 | Required area = 2 × 10¹³ / 1.16 × 10¹⁷ = 1.7 × 10⁻⁴ cm² → spot radius ≈ 74 µm | summary §§7 and 10.2; drawing comparison below |  |
| 440 | So the scattering pulse is deliberately defocused to about 74 µm, roughly four times larger than the | summary §§7 and 10.2; drawing comparison below |  |
| 443 | 10 µm of pointing rather than 1 µm. The flux penalty is real and unavoidable, and it is one of the | summary §§7 and 10.2; drawing comparison below | 1 µm → 106, 112 |
| 444 | reasons the conversion efficiency in §6 is as low as it is. | summary §§7 and 10.2; drawing comparison below |  |
| 450 | away from head-on costs energy only at second order: | summary §§7 and 10.2; drawing comparison below |  |
| 453 | E_γ(α) ≈ 4γ²E_L · (1 − α²/4) | summary §§7 and 10.2; drawing comparison below |  |
| 455 | α = 100 mrad → 0.25% energy loss | summary §§7 and 10.2; drawing comparison below |  |
| 458 | **A 100 mrad crossing angle costs a quarter of a percent in photon energy and removes an entire class | summary §§7 and 10.2; drawing comparison below |  |
| 460 | some luminosity, so the design point is a small crossing angle of order 10-100 mrad rather than either | summary §§7 and 10.2; drawing comparison below |  |
| 465 | The two pulses must meet. The interaction window is set by the scattering pulse duration, 100 fs, so | summary §§7 and 10.2; drawing comparison below | 100 fs → 80, 95, 347 |
| 466 | **timing jitter must be well below that: of order 10 fs RMS is the working requirement, which is 3 µm | summary §§7 and 10.2; drawing comparison below |  |
| 467 | of optical path**. A 100 fs error does not degrade the collision, it misses it entirely. | summary §§7 and 10.2; drawing comparison below | 100 fs → 80, 95, 347 |
| 470 | Because both arms are derived from the **same seed oscillator** (04-laser-array | summary §§7 and 10.2; drawing comparison below |  |
| 471 | §5), there is no independent oscillator jitter between them. What remains is **differential path | summary §§7 and 10.2; drawing comparison below |  |
| 473 | an interferometric stabilisation problem on a metre-to-hundred-metre scale, and stabilised optical | summary §§7 and 10.2; drawing comparison below |  |
| 487 | 100 Hz has 10 ms per shot to act, comfortable for a piezo delay stage but only if the measurement | summary §§7 and 10.2; drawing comparison below |  |
| 506 | \| Electron bunch charge N_e \| linear \| not chosen; 10-500 pC is the LWFA range \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 507 | \| Laser pulse energy at the interaction point \| linear, through photon number \| set by the array split (§5.1) \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 508 | \| Laser spot size at the interaction point \| inverse, through photon areal density \| capped by the a₀ ≲ 0.3 constraint (§5.2) \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 510 | \| Crossing angle \| reduces overlap length \| 10-100 mrad recommended (§5.3) \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 511 | \| Repetition rate \| linear \| 100 Hz \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 512 | \| Collimation half-angle \| flux ∝ (γθ_c)², bandwidth ∝ (γθ_c)² \| a design choice, §2.2 \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 517 | Assumptions: 100 pC bunch (6.24 × 10⁸ electrons), the 2 J scattering arm from §5.1, focused to the | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 518 | 74 µm spot the a₀ ≲ 0.3 constraint forces, perfect head-on overlap, and the Thomson cross-section | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 519 | σ_T = 6.652 × 10⁻²⁵ cm². Perfect overlap makes this an **upper bound**. | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 523 | N_L = 2 J / (1.204 eV × 1.602e-19 J/eV) = 1.04 × 10¹⁹ photons | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 1.204 eV → 603 |
| 526 | A = π (74 µm)² = 1.72 × 10⁻⁴ cm² | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 529 | P_e = N_L σ_T / A = (1.04e19 × 6.652e-25) / 1.72e-4 = 0.040 (4%) | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 532 | P_L = N_e σ_T / A = (6.24e8 × 6.652e-25) / 1.72e-4 = 2.4 × 10⁻¹² (2 in a trillion) | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 535 | N_γ = N_e × P_e = 6.24e8 × 0.040 = 2.5 × 10⁷ | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 2.5 × 10⁷ → 538 |
| 537 | At 100 Hz, into the full 1/γ cone: 2.5 × 10⁹ photons/s | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 538 | Collimated to 1% bandwidth (×0.01): 2.5 × 10⁷ photons/s | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 2.5 × 10⁷ → 538 |
| 546 | Gamma energy per shot = 2.5 × 10⁷ × 3.297 × 10⁻¹² J = 8.2 × 10⁻⁵ J | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 2.5 × 10⁷ → 538, 3.297 × 10⁻¹² J → 44 |
| 548 | As a fraction of the 2 J scattering arm: 4.1 × 10⁻⁵ | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 4.1 × 10⁻⁵ → 537 |
| 549 | As a fraction of the 10 J array pulse: 8.2 × 10⁻⁶ | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 10 J → 81, 89, 90 |
| 552 | This lands at roughly **10⁻⁵ of the array's pulse energy**, and the relationship to the figure used | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 553 | elsewhere in this set needs stating precisely rather than glossed. **10⁻⁵ is about an order of | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 554 | magnitude worse than the 10⁻⁴ used in 03-feasibility Part 2, Step 5, not | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 562 | \| **10⁻⁴** \| **the canonical optimistic bound**, used by every rate in this set \| 00-summary §4.2 and §4.4 \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 563 | \| **~10⁻⁵** \| this section's illustrative calculation for this specific machine \| §6.2 above \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 564 | \| 10⁻⁴ to 10⁻³ \| this section's own ceiling, with all three improvements below applied at once \| end of §6.3 \| | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 566 | So 10⁻⁴ should be read as the best defensible case rather than an expectation, and this calculation | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 568 | 03-feasibility's verdict moves, because the correction runs in the pessimistic | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 569 | direction: at 10⁻⁵ the realistic output falls from 68 ng/yr to 6.8 ng/yr and the shortfall against the | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 570 | 50 g/day target rises from 2.7 × 10¹¹ to 2.7 × 10¹². 00-summary §4.4 records which | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 571 | figure is canonical and carries the 10⁻⁵ row for sections that need the pessimistic case. | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 575 | 6.652 × 10⁻²⁵ cm², an electron presents an area roughly 10⁻²⁰ of the 74 µm spot the light is spread | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 576 | across, and even 6 × 10⁸ of them together intercept only a couple of parts per trillion of the beam. | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 580 | Three things could raise it, and none by orders of magnitude: | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 582 | - **More charge.** Flux is linear in N_e, so a nanocoulomb bunch buys a factor of ten. This is one of | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 584 | - **Tighter focus.** Flux goes as 1/A, but the a₀ ≲ 0.3 constraint (§5.2) caps how tight the focus can | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 585 | be without destroying the monochromaticity. There is perhaps a factor of two here, bought against | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 590 | much harder for a 100 fs pulse than for a continuous-wave or picosecond one, because the cavity must | summary §§4.4 and 14, local luminosity and geometry model, CODATA | 100 fs → 80, 95, 347 |
| 593 | Even taking all three, the conversion stays in the 10⁻⁴ to 10⁻³ region. **That is the ceiling, and it | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 594 | is worth noticing that the canonical 10⁻⁴ sits at the bottom of it**: the figure the rest of this set | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 596 | been applied simultaneously. Anything above 10⁻³ is outside this section's estimate entirely, which is | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 597 | why the 10⁻² row in 03-feasibility Part 2, Step 6 is labelled there as an upper | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 600 | production verdict in 03-feasibility, the other being the fraction of gammas that | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 601 | react in the target (06-target-and-capture). | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 605 | Two useful consequences of §2.2 for the target design: | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 607 | - The gamma beam leaves the interaction point with a half-angle of about 484 µrad, so at 1 m it is | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 608 | roughly 1 mm across and at 10 m roughly 1 cm. The electron beam spot at the interaction point, | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 609 | 10-20 µm, contributes negligibly to that. | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 610 | - The beam is therefore **naturally small and naturally collimated**, and a liquid helium-4 target of | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 611 | the kind 06-target-and-capture specifies can be a narrow column a metre | summary §§4.4 and 14, local luminosity and geometry model, CODATA |  |
| 620 | incidence)", cannot be built at 20-27 MeV, and the correction is worth recording because it also | summary §§6 and 14, local shielding estimates and facility references | 20-27 MeV → 229 |
| 624 | 1/E. At 10 keV the critical angle for a gold surface is of order 10 mrad; scaling to 20 MeV puts it | summary §§6 and 14, local shielding estimates and facility references |  |
| 625 | below 10 µrad, at which point no realisable mirror length intercepts a useful solid angle. Worse, above | summary §§6 and 14, local shielding estimates and facility references |  |
| 626 | about 1 MeV the photon interaction is dominated by Compton scattering and pair production rather than | summary §§6 and 14, local shielding estimates and facility references |  |
| 628 | perhaps 100 keV. Laue lenses using Bragg diffraction in bent crystals reach the MeV region in | summary §§6 and 14, local shielding estimates and facility references |  |
| 629 | astrophysics instruments. **Nothing focuses 20 MeV photons.** | summary §§6 and 14, local shielding estimates and facility references |  |
| 631 | This does not matter, because the source does not need it. The beam is already collimated to 484 µrad | summary §§6 and 14, local shielding estimates and facility references |  |
| 632 | by the kinematics (§2.2), and the target sits a metre or so downstream where the beam is about a | summary §§6 and 14, local shielding estimates and facility references |  |
| 635 | radiation problem rather than an optical one (§8). | summary §§6 and 14, local shielding estimates and facility references |  |
| 641 | **A GeV electron accelerator, a 20-27 MeV gamma beam and a target designed to emit neutrons is a | summary §§6 and 14, local shielding estimates and facility references | 20-27 MeV → 229 |
| 644 | 09-roadmap has since put numbers on it inside stage 3 - $10-30M for a new-build | summary §§6 and 14, local shielding estimates and facility references |  |
| 645 | shielded facility, $2-5M to fit out an existing host, and $2-6M for licensing and radiation | summary §§6 and 14, local shielding estimates and facility references |  |
| 646 | protection - and those lines are most of why stage 3 costs $12-100M against the concept note's | summary §§6 and 14, local shielding estimates and facility references |  |
| 647 | $3.075M. What follows is the technical content those numbers stand in for. | summary §§6 and 14, local shielding estimates and facility references |  |
| 653 | \| Electron beam dump \| ~11 W of beam power (100 pC × 100 Hz × 1.06 GeV), but a full electromagnetic shower \| high-Z dump of ~25 radiation lengths, in a concrete enclosure \| | summary §§6 and 14, local shielding estimates and facility references | 1.06 GeV → 234 |
| 655 | \| Collimator \| rejects roughly 99% of the gamma beam to get 1% bandwidth (§2.2) \| the collimator is a second beam dump and must be shielded as one \| | summary §§6 and 14, local shielding estimates and facility references |  |
| 656 | \| Gamma beam, 20-27 MeV \| above the (γ,n) threshold of essentially every nuclide it strikes \| anything in or near the beam becomes a neutron source and becomes activated \| | summary §§6 and 14, local shielding estimates and facility references | 20-27 MeV → 229 |
| 657 | \| Target neutrons \| **produced by design**: ⁴He(γ,n)³He emits a neutron per reaction \| 06-target-and-capture owns this \| | summary §§6 and 14, local shielding estimates and facility references |  |
| 658 | \| **Tritium** \| the competing (γ,p) channel at 19.814 MeV makes tritium in the helium target, at any beam bandwidth (§2.3) \| a regulated radionuclide with a 12.32 year half-life; the target loop is a tritium containment problem \| | summary §§6 and 14, local shielding estimates and facility references | 19.814 MeV → 42, 52, 12.32 → 578 |
| 660 | \| Air activation \| Ar-41, N-13, O-15 in the beam enclosure \| controlled ventilation with hold-up, not direct discharge \| | summary §§6 and 14, local shielding estimates and facility references |  |
| 661 | \| Laser hazards \| class 4 throughout, plus a vacuum system at 10¹⁹ W/cm² focus \| conventional laser safety, interlocked with the radiation enclosure \| | summary §§6 and 14, local shielding estimates and facility references |  |
| 677 | facility to measure the ⁴He(γ,n)³He cross-section, which | summary §§6 and 14, local shielding estimates and facility references |  |
| 678 | 00-summary §1 ranks as the third-most-valuable thing this programme could do, avoids | summary §§6 and 14, local shielding estimates and facility references |  |
| 686 | - [ ] **Particle-in-cell simulation of both operating points in §4.2 has not been done.** The scaling | open engineering questions and planned measurements |  |
| 687 | law and the E_z × L_d check agree to ~20%, which is enough to say the energy is reachable and not | open engineering questions and planned measurements |  |
| 688 | enough to design a stage. In particular the penalty for running a 100 fs pulse at 10¹⁸ cm⁻³, | open engineering questions and planned measurements | 100 fs → 80, 95, 347 |
| 689 | where it is ~1.7× the matched duration, is unquantified. | open engineering questions and planned measurements |  |
| 690 | - [ ] **Electron bunch charge is not chosen.** Flux is linear in it (§6.1), it spans 10-500 pC across | open engineering questions and planned measurements |  |
| 691 | the LWFA literature, and the whole flux estimate in §6.2 scales directly with it. | open engineering questions and planned measurements |  |
| 692 | - [ ] **Achievable energy spread from this specific stage is unknown**, and by the factor of two in | open engineering questions and planned measurements |  |
| 693 | §2.3 it sets the photon bandwidth and therefore the reaction channel mix (§2.3, and | open engineering questions and planned measurements |  |
| 694 | 02-nuclear-physics). Whether energy selection with a chicane is worth | open engineering questions and planned measurements |  |
| 697 | §5.4 identifies it, rather than laser timing, as the limiting synchronisation problem. | open engineering questions and planned measurements |  |
| 698 | - [ ] **The linac versus wakefield decision is recorded in §3 as "both, in order", which is a | open engineering questions and planned measurements |  |
| 700 | 09-roadmap carries a conventional GeV linac inside its stage 3 costing as a | open engineering questions and planned measurements |  |
| 701 | **fallback** line at $25-60M, taken only if the wakefield stage cannot deliver the beam quality | open engineering questions and planned measurements |  |
| 704 | separate lines §3 asks for: a fallback is a branch of the wakefield plan, whereas §3's | open engineering questions and planned measurements |  |
| 706 | remains genuinely uncosted anywhere is the third option §3 names, **buying beam time on an | open engineering questions and planned measurements |  |
| 707 | existing licensed facility**, which §8 identifies as the only route to the ⁴He(γ,n)³He | open engineering questions and planned measurements |  |
| 710 | - [ ] **Recirculating the scattering pulse in an optical cavity (§6.3) has not been assessed.** It is | open engineering questions and planned measurements |  |
| 711 | the only one of the three flux improvements that could be worth an order of magnitude, and it is | open engineering questions and planned measurements |  |
| 712 | substantially harder for 100 fs pulses than for the picosecond pulses at storage-ring sources. | open engineering questions and planned measurements | 100 fs → 80, 95, 347 |
| 713 | - [ ] **Plasma source engineering at 100 Hz is unspecified** (§4.3): capillary electrode lifetime, | open engineering questions and planned measurements |  |
| 715 | 100 Hz problems that are independent of the laser. | open engineering questions and planned measurements |  |
| 716 | - [ ] **The shielding design is not done** (§8). The *cost* is no longer unestimated: | open engineering questions and planned measurements |  |
| 717 | 09-roadmap now carries $10-30M for a new-build shielded facility, $2-5M for | open engineering questions and planned measurements |  |
| 718 | fit-out within an existing host, and $2-6M for licensing and the radiation protection programme, | open engineering questions and planned measurements |  |
| 719 | which between them are the reason stage 3 is a $12-100M item rather than the concept note's | open engineering questions and planned measurements |  |
| 720 | $3.075M. What has not been done is the design those numbers stand in for: thicknesses, | open engineering questions and planned measurements |  |
| 722 | modest 4.29 × 10⁸ n/s (02-nuclear-physics §6), so the design is set by | open engineering questions and planned measurements |  |
| 727 | 06-target-and-capture. | open engineering questions and planned measurements |  |
| 731 | *Previous: 04-laser-array \| Next: 06-target-and-capture* | open engineering questions and planned measurements |  |
