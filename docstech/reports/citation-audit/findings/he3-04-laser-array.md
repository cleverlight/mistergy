# He-3 04 Laser Array audit

Source [he3/design/04-laser-array.md](../../../../he3/design/04-laser-array.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The channel-count story separates a documented historical cost floor from a technically proposed fibre layout. The specification and the proposal retain equal array power through different counts and per-channel energies.

## Findings

- Lines 19-40 and 129-174 agree with summary §3 on the 100-500 reference channels, ~0.10 J per element and 1-5 kW. The alternative ~1 mJ and ~10,000-50,000 count retain the same aggregate power. The fibre feasibility and alignment at that scale are design estimates.
- Lines 47-93 give the approximations behind a sub-mJ material and phase limit. The 0.6 mJ number is sensitive to the assumed beam area, nonlinear length, material parameters and damage threshold. A named fibre and source for the damage and nonlinearity values are absent.
- Lines 214-259 agree with summary §10 on λ/20 RMS, λ/40 target and ~10 fs RMS group delay. The prose sometimes uses round descriptions where chapter 00 repeats a nominal number.
- Line 484's Dira 1000-1 frequency agrees with the manufacturer flyer. The 1.05 power ratio and no-bank statement are a proposed electrical design assessment, with no manufacturer transient data for the array. [Dira specifications](https://www.trumpf-scientific-lasers.com/filestorage/TRUMPF_Master/Products/Lasers/Scientifical_lasers/TRUMPF-Scientific-Lasers-flyer-Dira.pdf)
- Lines 383-537 describe thermal and electrical assumptions whose component-level power and control figures often have no summary counterpart. The worked local cooling and supply calculations, where given, remain the trace.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [system architecture drawing](../../../../he3/diagrams/system-architecture.svg) repeats aggregate array power and wavelength from 04 §1 and the λ/20 bar from §3.2, without asserting a channel count. The [two-arm drawing](../../../../he3/diagrams/two-arm-synchronisation.svg) distinguishes the two delay quantities as §3.2 does.

## Numeric occurrence ledger

273 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 4 | phase-locked ultrafast laser system delivering 10-50 J per pulse at 100 Hz in 100 fs, and it is the | summary §§3 and 7 | 100 fs → 80, 95, 347 |
| 5 | driver for the wakefield stage in 05-gamma-source. This section takes the | summary §§3 and 7 |  |
| 6 | specification from 00-summary at face value, finds the one number in it that cannot | summary §§3 and 7 |  |
| 10 | all of this together is 07-ai-control; this section defines the plant that | summary §§3 and 7 |  |
| 17 | Straight from 00-summary §3. Nothing here is recomputed. | summary §§3 and 7 |  |
| 21 | \| Laser sources \| 100-500 \| design range \| | summary §§3 and 7 |  |
| 22 | \| Per-laser average power \| 10 W \| infrared, ~1.03 µm \| | summary §§3 and 7 | 10 W → 77 |
| 23 | \| Total average power \| 1-5 kW \| 100-500 × 10 W \| | summary §§3 and 7 | 1-5 kW → 78, 156, 10 W → 77 |
| 24 | \| Repetition rate \| 100 Hz \| \| | summary §§3 and 7 |  |
| 25 | \| Pulse duration \| 100 fs \| \| | summary §§3 and 7 | 100 fs → 80, 95, 347 |
| 26 | \| Pulse energy, whole array \| 10 J (100 lasers) / 50 J (500) \| average power ÷ rep rate \| | summary §§3 and 7 | 10 J → 81, 89, 90, 50 J → 81, 91, 92 |
| 27 | \| **Pulse energy per laser** \| **0.10 J** \| the number this section is about \| | summary §§3 and 7 |  |
| 28 | \| Peak power, whole array \| 100 TW (100) / 500 TW (500) \| pulse energy ÷ duration \| | summary §§3 and 7 | 100 TW → 82, 500 TW → 82 |
| 29 | \| Focal intensity, 1 µm spot \| 1.3 × 10²² W/cm² (100) / 6.4 × 10²² (500) \| \| | summary §§3 and 7 | 1 µm → 106, 112, 1.3 × 10²² W → 108, 112 |
| 30 | \| Focal intensity, 3 µm spot \| 1.4 × 10²¹ W/cm² (100) / 7.1 × 10²¹ (500) \| \| | summary §§3 and 7 | 1.4 × 10²¹ W → 108 |
| 31 | \| Coherent peak-intensity gain \| N² relative to one beam at the same aperture \| N× the total power, not N² \| | summary §§3 and 7 |  |
| 34 | as ~10²⁴ W/cm², and the correction is arithmetic rather than physics: 100 TW into a diffraction-limited | summary §§3 and 7 | 10²⁴ W → 111, 100 TW → 82 |
| 35 | 1 µm spot is 1.3 × 10²² W/cm², about 80× lower. §3.3 below spells out where the N² framing comes from | summary §§3 and 7 | 1 µm → 106, 112, 1.3 × 10²² W → 108, 112 |
| 38 | A further note on the intensity rows, developed in 05-gamma-source §4: the | summary §§3 and 7 |  |
| 39 | wakefield stage does not want a 1 µm spot. Its matched focal spot is of order 20-30 µm radius and its | summary §§3 and 7 | 1 µm → 106, 112 |
| 40 | working intensity is of order 10¹⁹ W/cm², roughly a thousand times lower than the diffraction limit of | summary §§3 and 7 |  |
| 49 | 0.10 J in 100 fs from a device described as a 10 W fibre laser is the specification's real difficulty, | summary §3 and local B-integral, damage and pulse energy derivations | 100 fs → 80, 95, 347, 10 W → 77 |
| 50 | and it is worth being precise about how far off it is. 0.10 J in 100 fs is 1 TW of peak power out of a | summary §3 and local B-integral, damage and pulse energy derivations | 100 fs → 80, 95, 347 |
| 53 | Single-channel femtosecond fibre chirped-pulse amplification in the 100 fs class delivers of order | summary §3 and local B-integral, damage and pulse energy derivations | 100 fs → 80, 95, 347 |
| 54 | 0.1-1 mJ, with research rod-type and large-pitch fibres reaching a few mJ at reduced repetition rate. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 55 | Taking the optimistic end, 1 mJ, the specification asks for **roughly 100× more pulse energy per | summary §3 and local B-integral, damage and pulse energy derivations | 1 mJ → 76, 86 |
| 57 | factors of a few, not by two orders of magnitude. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 65 | B = (2π/λ) ∫ n₂ I(z) dz | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 68 | with n₂ ≈ 2.6 × 10⁻¹⁶ cm²/W for silica. Pulse quality after compression degrades once B exceeds a few | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 69 | radians. Working backwards at B = 3, λ = 1.03 µm: | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 72 | I · L_eff = B λ / (2π n₂) = 3 × 1.03e-4 cm / (6.283 × 2.6e-16) = 1.9 × 10¹¹ W/cm | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 75 | For a large-mode-area fibre with 5,000 µm² (5 × 10⁻⁵ cm²) mode area and an effective interaction | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 76 | length of ~30 cm (shorter than the physical fibre, because the power only builds up towards the | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 77 | output end), that permits a peak power of ~3 × 10⁵ W in the amplifier. Stretched to 2 ns before | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 81 | E_max ≈ 3 × 10⁵ W × 2 × 10⁻⁹ s ≈ 0.6 mJ | summary §3 and local B-integral, damage and pulse energy derivations | 0.6 mJ → 97 |
| 84 | **Optical damage at the facet.** That same 0.6 mJ over 5,000 µm² is a fluence of ~13 J/cm² in a 2 ns | summary §3 and local B-integral, damage and pulse energy derivations | 0.6 mJ → 97 |
| 85 | stretched pulse. Fused silica surface damage at nanosecond duration sits in the 10-20 J/cm² region. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 86 | The two limits land within a factor of two of each other, which is the signature of a technology | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 89 | Stretching further helps both limits linearly, and 2 ns is not the maximum; but the stretcher and | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 91 | most damage-limited component (§4.3). This is a trade with a few times of headroom in it, not a | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 92 | hundred times. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 96 | The whole problem fits in two lines. With N channels, per-channel pulse energy E_ch and repetition | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 104 | The specification fixes **four** quantities: P_avg = 1-5 kW, f = 100 Hz, N = 100-500, and per-channel | summary §3 and local B-integral, damage and pulse energy derivations | 1-5 kW → 78, 156 |
| 105 | average power 10 W (hence E_ch = 0.10 J). Only three are independent. Something has to give, and the | summary §3 and local B-integral, damage and pulse energy derivations | 10 W → 77 |
| 112 | \| Change \| keep fibre at E_ch ≈ 1 mJ, raise N \| thin-disk or slab amplifiers at 0.1-1 J per element \| lengthen the compressed pulse from 100 fs \| | summary §3 and local B-integral, damage and pulse energy derivations | 1 mJ → 76, 86, 100 fs → 80, 95, 347 |
| 113 | \| N required for 10 J \| ~10,000 \| ~10-100 \| unchanged \| | summary §3 and local B-integral, damage and pulse energy derivations | 10 J → 81, 89, 90 |
| 114 | \| N required for 50 J \| ~50,000 \| ~50-500 \| unchanged \| | summary §3 and local B-integral, damage and pulse energy derivations | 50 J → 81, 91, 92 |
| 115 | \| Per-channel average power at 100 Hz \| 0.1 W \| 10-100 W \| unchanged \| | summary §3 and local B-integral, damage and pulse energy derivations | 0.1 W → 77 |
| 117 | \| Effect on the compressor \| per-channel compression, ~1 mJ each, trivial \| one large compressor at full energy \| lower peak intensity on the final gratings, genuine relief \| | summary §3 and local B-integral, damage and pulse energy derivations | 1 mJ → 76, 86 |
| 118 | \| Effect on the wakefield stage (05) \| none \| none \| **negative**: longer pulse means lower plasma density, which raises the matched power requirement \| | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 119 | \| Effect on the alignment problem \| far harder: 10⁴ independent phases \| far easier: 10-100 phases \| neutral \| | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 121 | \| 100 Hz average-power handling \| excellent, fibre is surface-area rich \| good for thin-disk, harder for slabs \| neutral \| | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 123 | \| Capital cost \| dominated by channel count, very high at 10⁴ \| dominated by amplifier heads and the compressor \| negligible on its own \| | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 126 | The amplifier chain sees the **stretched** pulse, typically 1-3 ns, so the compressed duration does not | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 127 | enter the B-integral or the facet fluence at all. Relaxing 100 fs to 300 fs buys nothing at the | summary §3 and local B-integral, damage and pulse energy derivations | 100 fs → 80, 95, 347 |
| 129 | having, but it is a second-order benefit. Worse, it hurts the stage it is meant to serve: in the | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 132 | normalised amplitude a₀. Lengthening the pulse makes the wakefield stage more demanding, not less. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 133 | See 05-gamma-source §4.2. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 137 | **Keep fibre, hold P_avg at 1-5 kW and E_pulse at 10-50 J, and let the channel count float to about | summary §3 and local B-integral, damage and pulse energy derivations | 1-5 kW → 78, 156 |
| 138 | 10,000-50,000.** The 10 W per element is the figure that gives way; at 100 Hz and ~1 mJ each channel delivers | summary §3 and local B-integral, damage and pulse energy derivations | 10 W → 77, 1 mJ → 76, 86 |
| 139 | 0.1 W average, and the array's total average power is preserved by having 100× more channels. | summary §3 and local B-integral, damage and pulse energy derivations | 0.1 W → 77 |
| 141 | **The originating reference case stands as the cost floor.** 00-summary §3 carries | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 142 | it alongside route (a), which remains a technical recommendation. Sections 09 and 10 use the | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 143 | reference case as their baseline. The two cases have the same total average power of 1-5 kW, so | summary §3 and local B-integral, damage and pulse energy derivations | 1-5 kW → 78, 156 |
| 146 | Five reasons, in order of weight. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 148 | 1. **It preserves what the programme is actually good at.** 00-summary §1 ranks | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 150 | valuable as N grows, not less: at N ≈ 100 a conventional dithering scheme is adequate and a learned | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 151 | controller is a convenience, whereas at N ≈ 10⁴ the convergence time of hand-tuned schemes becomes | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 154 | 2. **It has a lineage.** ICAN proposed precisely this, of order 10⁴ coherently combined fibre channels | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 158 | 3. **Fibre is the gain medium whose average-power scaling permits 100 Hz at this pulse energy.** That | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 159 | is exactly the gap the gamma source needs filled: most petawatt-class systems fire once a second or | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 160 | less, and 100 Hz at joule class is the specific capability an array buys. See | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 161 | 05-gamma-source §4.3. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 162 | 4. **It keeps the compressor problem small.** Compressing per channel at ~1 mJ is routine. Route (b) | summary §3 and local B-integral, damage and pulse energy derivations | 1 mJ → 76, 86 |
| 163 | puts 10-50 J through one compressor, which is a metre-class grating problem (§4.3). | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 164 | 5. **Redundancy is free.** Losing one channel of 10,000 is a 0.02% loss of combined intensity (§6). | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 165 | Losing one thin-disk head of twenty is a 10% loss. | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 168 | and slab amplifiers reach joule class at 100 Hz today, in tens of elements rather than tens of | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 175 | 10-economics.** The concept note budgeted ~$3.1M for a 100-beam prototype. A 10⁴-channel | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 176 | array is two orders of magnitude more channels, and even at an aggressive per-channel cost it does not | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 177 | land anywhere near that figure. Three things soften it without removing it: per-channel cost falls | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 179 | array can be built and useful in stages, so a 10³-channel machine at 1 J is a real instrument on the | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 180 | way to 10 J; and the proof-of-concept in 08-proof-of-concept is 5-10 channels | summary §3 and local B-integral, damage and pulse energy derivations | 10 J → 81, 89, 90 |
| 182 | estimate. 09-roadmap and 10-economics retain the reference case | summary §3 and local B-integral, damage and pulse energy derivations |  |
| 197 | \| Efficiency into the main lobe \| 60-80% typical for a hexagonal array, set by fill factor \| 90-95%+ achievable \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 199 | \| Scaling in N \| trivially good, add more tiles \| needs a tree (log₂N stages) or a bespoke DOE; each element sees the full combined power \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 200 | \| Power on the combining element \| none: nothing sees the full energy until the focus, which is in vacuum \| the last element carries the full 10-50 J, at 100 fs \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 201 | \| Femtosecond suitability \| good: each channel compresses its own ~1 mJ pulse, and combining happens on already-short pulses \| harder: either combine before compression, putting the full energy through one compressor, or match dispersion perfectly through the combiner \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 1 mJ → 76, 86 |
| 206 | final combining element and the compressor both carry the full 10-50 J at 100 fs, which is a | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 207 | metre-class optic problem (§4.3). In a tiled design nothing sees more than one channel's ~1 mJ until | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 1 mJ → 76, 86 |
| 208 | the beams meet in vacuum at the focus, where there is no material to damage. The price is the 60-80% | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 209 | fill-factor efficiency and a harder alignment problem, and the harder alignment problem is the one | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 212 | This is also the architecture 00-summary §11 already records as decided. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 216 | Phase-locking a continuous-wave array requires one thing per channel: **piston phase**, the optical | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 221 | η ≈ exp(−σ²) | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 226 | \| λ/10 \| 0.628 \| 0.67 \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 227 | \| λ/20 \| 0.314 \| 0.91 \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 0.91 → 299 |
| 228 | \| λ/40 \| 0.157 \| 0.98 \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 229 | \| λ/60 \| 0.105 \| 0.99 \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 231 | So **λ/20 RMS is the working requirement** and λ/40 is the target. At 1.03 µm, λ/20 is 52 nm of | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 235 | the phase requirement gets tighter; it is that two further quantities have to be matched | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 239 | falls once the delay mismatch approaches the pulse duration, so for 100 fs pulses the requirement is | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 240 | of order 10 fs RMS, which is **3 µm of optical path**. Note that this is 60× looser than the piston | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 242 | 2π, group delay is the absolute envelope arrival time. A channel can be perfectly piston-locked and | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 243 | still be 500 fs late, and the sensor that measures one does not see the other. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 500 fs → 357 |
| 245 | **Spectral phase (dispersion matching).** A 100 fs transform-limited pulse at 1.03 µm has a bandwidth | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 249 | Δν ≈ 0.44 / 100 fs = 4.4 THz | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 250 | Δλ = λ²Δν/c = (1.03 µm)² × 4.4 THz / c ≈ 16 nm | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 253 | Every channel must present the same spectral amplitude and the same spectral phase across those 16 nm. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 254 | Mismatched second- or third-order dispersion between channels produces pulses of different duration | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 259 | **Carrier-envelope phase.** At 100 fs the pulse contains about 29 optical cycles at 1.03 µm, so the | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 100 fs → 80, 95, 347 |
| 260 | carrier-envelope offset is a second-order effect for combining efficiency: matching piston phase and | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 261 | group delay implicitly constrains it. It becomes a first-order requirement only if the pulses are | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 262 | compressed below roughly 10 fs, and it matters separately for shot-to-shot reproducibility of | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 263 | wakefield injection (05-gamma-source §4.4). | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 265 | **The summary that matters:** CW combining is a one-dimensional-per-channel control problem. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 266 | Femtosecond combining is at least three-dimensional per channel (piston, group delay, spectral phase), | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 277 | spot area of a beam filling aperture area A at approximately λ²f²/A, so the peak focal intensity of a | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 281 | I_peak ∝ P_tot · A / (λ² f²) | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 288 | I₁ ∝ P · a | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 292 | broad spot of area ∝ λ²f²/a; N of them overlap in intensity: | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 293 | I_inc ∝ N · P · a = N · I₁ | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 296 | the array diffracts as one aperture of area N·a, giving a spot N times smaller | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 298 | I_coh ∝ (N·P) · (N·a) = N² · P · a = N² · I₁ = N · I_inc | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 305 | \| Coherent array vs **one beamlet** at the same sub-aperture \| **N²** \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 309 | Coherence buys focal *concentration*, not energy. The N² figure is the ratio to a single small beam, | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 311 | ones. But it does not add a joule. The energy budget in 03-feasibility is | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 313 | concept note's 10²⁴ W/cm². | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 10²⁴ W → 111 |
| 315 | Two corrections to the ideal N² figure in practice. The fill factor of a tiled array is below 1 | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 316 | (hexagonal close packing of circular beams gives about 0.9 geometrically, and apodised Gaussian | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 318 | 60-80% into the central lobe is the realistic figure. And residual piston error multiplies through | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 319 | exp(−σ²) from §3.2 on top of that. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 328 | \| Thermal drift in fibre, mounts and enclosure \| DC to 0.1 Hz \| tens to hundreds of rad \| &gt; 40 dB \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 0.1 Hz → 394 |
| 329 | \| Air currents, enclosure convection \| 0.1-10 Hz \| ~1 rad \| &gt; 30 dB \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 1 rad → 300 |
| 330 | \| Structural and acoustic vibration \| 10 Hz to 1 kHz \| 0.1-1 rad \| 20-30 dB \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates | 1 kHz → 398, 507, 512 |
| 331 | \| Pump-diode noise, amplifier index fluctuation \| up to a few kHz \| &lt; 0.1 rad \| 10-20 dB \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 332 | \| Mount creep, per-shot pointing \| at the 100 Hz shot rate \| varies \| detect and correct shot to shot \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 335 | gain, so **rejecting to a few kHz calls for a closed-loop unity-gain bandwidth of order 10 kHz**, and | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 337 | That drives a two-stage actuator per channel: | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 342 | \| Electro-optic phase modulator (LiNbO₃) \| a few waves \| MHz, effectively unlimited here \| the fast loop, everything above ~100 Hz \| | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 346 | 07-ai-control and 08-proof-of-concept.** | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 348 | First, **the concept note's stepper motors cannot do phase.** A stepper with 10-50 µm resolution | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 349 | moving once per second is between 200× and 1,000× too coarse for a λ/20 = 52 nm requirement and three | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 350 | to four decades too slow. The concept note's own phase-to-displacement conversion computes a correction | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 355 | Second, **a 10 Hz camera loop cannot do phase either.** It can do beam pointing, fill-factor | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 359 | Third, the correct architecture is therefore a **two-rate loop**: a fast, local, per-channel | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 364 | pick-off sensing on the two-tier graph of 07-ai-control §9 rather than camera | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 365 | imagery, which §9.1 shows carries only a 1/N share of the information about any one channel; a camera | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 366 | remains the right sensor for the slow non-common-path calibration of §9.6 and for the bench. The | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 367 | "two-rate" name is deliberate here, because §9.4's "two-tier" names the sensing graph's depth and the | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 370 | can reach, and a second layer beneath it is not optional. | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 374 | per-channel loop bandwidth falls roughly as 1/N. Gradient-descent schemes converge in a number of | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 375 | iterations that grows at least linearly with N. At N ≈ 100 both are comfortable. At the N ≈ 10⁴ that | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 376 | §2.4 recommends, both are the binding constraint, and a controller that can predict rather than search | summary §§3 and 10, 07 §§1-2; local optics and disturbance estimates |  |
| 385 | Wall-plug efficiency for continuous-wave ytterbium fibre lasers reaches 20-30%. Taking **30% as an | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 388 | \| Optical output \| Electrical input at 30% \| Heat to remove \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 390 | \| 1 kW (100-laser configuration) \| 3.3 kW \| 2.3 kW \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 391 | \| 5 kW (500-laser configuration) \| 16.7 kW \| 11.7 kW \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 393 | **30% is optimistic here for a specific reason worth stating.** A femtosecond CPA chain loses | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 394 | efficiency at the stretcher, the pulse picker and the compressor, and at 100 Hz the pulse picker | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 396 | while the amplifiers deliver 100 pulses per second, the real wall-plug efficiency is far below 30% and | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 405 | \| Specification as written \| 100 \| 10 W \| 23 W \| liquid cooling per channel \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 10 W → 77 |
| 406 | \| Specification as written \| 500 \| 10 W \| 23 W \| liquid cooling per channel \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 10 W → 77 |
| 407 | \| Route (a), 10 J array \| ~10,000 \| 0.1 W \| 0.23 W \| conduction to a cooled chassis, air or water at rack level \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 10 J → 81, 89, 90, 0.1 W → 77 |
| 408 | \| Route (a), 50 J array \| ~50,000 \| 0.1 W \| 0.23 W \| as above, at five times the density \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 50 J → 81, 91, 92, 0.1 W → 77 |
| 410 | Route (a) converts a per-channel cooling problem into an aggregate packaging problem. 0.23 W per | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 411 | channel is trivial in isolation; 2.3 kW spread across ten thousand channels in a hall, each of which | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 414 | "remove 2.3 kW". | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 421 | **Damage fluence.** Multilayer dielectric gratings for sub-picosecond pulses damage at roughly 0.5-1 | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 422 | J/cm². Operating at 0.3 J/cm² for margin: | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 424 | \| Combined pulse energy \| Illuminated grating area required \| Beam diameter at 72° grazing incidence \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 426 | \| 10 J \| ~33 cm² \| ~3.6 cm \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 10 J → 81, 89, 90 |
| 427 | \| 50 J \| ~167 cm² \| ~8 cm \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 50 J → 81, 91, 92 |
| 429 | The grazing incidence geometry stretches the footprint along the dispersion axis by 1/cos(72°) ≈ 3.2, | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 430 | so the 50 J case needs gratings of order half a metre long. Metre-class gratings are the dominant cost | summary §§3 and 13, and local heat, electrical and emitter estimates | 50 J → 81, 91, 92 |
| 432 | and combining afterwards**, which removes the problem entirely: each channel's compressor handles 1 mJ. | summary §§3 and 13, and local heat, electrical and emitter estimates | 1 mJ → 76, 86 |
| 434 | **Absorbed average power.** Dielectric coatings absorb of order 0.1-0.5% of incident average power. At | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 435 | 1-5 kW that is 1-25 W deposited into optics whose surface figure must hold to about λ/10. The resulting | summary §§3 and 13, and local heat, electrical and emitter estimates | 1-5 kW → 78, 156 |
| 441 | This is the number that ties this section to 07-ai-control. The thermo-optic | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 442 | coefficient of silica is dn/dT ≈ 1.1 × 10⁻⁵ K⁻¹. For a fibre of length L, a temperature change ΔT | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 446 | Δφ = (2π/λ) · L · (dn/dT) · ΔT | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 448 | For L = 10 m, ΔT = 1 mK, λ = 1.03 µm: | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 449 | Δφ = (6.10 × 10⁶ rad/m) × (10 m × 1.1e-5 K⁻¹ × 1e-3 K) | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 450 | = (6.10 × 10⁶) × (1.1 × 10⁻⁷ m) | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 451 | = 0.67 rad | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 454 | Thermal expansion adds roughly a further 10% to that coefficient. So **one millikelvin across ten | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 455 | metres of fibre moves a channel by 0.67 radians, which is about λ/9, which is already worse than the | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 456 | λ/20 combining requirement on its own.** Open-loop stability would demand sub-millikelvin control of | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 462 | - The drift is **slow** (DC to ~0.1 Hz), so it is within reach of the camera-rate outer loop, not just | summary §§3 and 13, and local heat, electrical and emitter estimates | 0.1 Hz → 394 |
| 465 | stretcher and would saturate an electro-optic modulator on its own. Hence the two-stage actuator. | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 468 | measurements per channel than one treating 10⁴ channels as independent. That correlation is the | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 470 | technical argument in 07-ai-control. | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 484 | \| **Dira 1000-1** \| **1 kHz** \| **1 ms** \| **1.05** \| **CW diode pumping, smooth mains draw, no bank** \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 1 kHz → 398, 507, 512, 1.05 → 507, 512 |
| 485 | \| Typical Ti:sapphire PW \| 10 Hz \| 100 ms \| 105 \| flashlamp or QCW pumping, modest banks \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 486 | \| CoReLS at the 2021 record \| 0.1 Hz \| 10 s \| 1.05 x 10⁴ \| electrical buffering unavoidable \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 0.1 Hz → 394 |
| 487 | \| NIF \| ~1 per 4 hours \| 4 h \| 3.8 x 10⁶ \| ~400 MJ capacitor bank \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 3.8 x 10⁶ → 513 |
| 489 | τ is the Yb:YAG upper-state lifetime, approximately 0.95 ms. | summary §§3 and 13, and local heat, electrical and emitter estimates | 0.95 ms → 507 |
| 492 | §2.4 and 12-intensity-limits §4.2 already | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 498 | What is stored per channel is optical, not electrical: about 1.7 J sitting in the Yb:YAG upper laser | summary §§3 and 13, and local heat, electrical and emitter estimates | 1.7 J → 516 |
| 499 | level, refilled by roughly 1.7 kW of continuous pump light. That is eight orders of magnitude below a | summary §§3 and 13, and local heat, electrical and emitter estimates | 1.7 kW → 516 |
| 504 | optical-to-optical efficiency of the disk and regenerative amplifier (20 to 30%) and the diode | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 505 | wall-plug efficiency (50 to 55%), so 10 to 16.5% overall, with the stretcher, pulse picker and | summary §§3 and 13, and local heat, electrical and emitter estimates | 16.5% → 514 |
| 508 | \| Assumption \| Laser heads \| Chillers at COP 3 \| Total \| At 400 V three-phase \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 510 | \| Optimistic, 16.5% \| 303 kW \| 84 kW \| **387 kW** \| 559 A \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 16.5% → 514 |
| 511 | \| Mid, 13.75% \| 364 kW \| 105 kW \| **468 kW** \| 676 A \| | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 512 | \| Conservative, 10% \| 500 kW \| 150 kW \| **650 kW** \| 938 A \| | summary §§3 and 13, and local heat, electrical and emitter estimates | 650 kW → 515 |
| 514 | **That is the electrical service of a small compute hall**, roughly 40 eight-GPU servers at 10 kW | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 522 | the thermal and index state of the disk, and that sets optical path. The array must hold λ/20 = | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 523 | 51.5 nm (§3.2), so per-channel drivers need low-noise | summary §§3 and 13, and local heat, electrical and emitter estimates | 51.5 nm → 299, 519 |
| 524 | regulation across the disturbance band in §3.4, not | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 527 | - **A hundred switch-mode supplies in one hall is an EMI problem for the phase electronics.** The | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 532 | And the residual difficulty is thermal rather than electrical, which §4.2 | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 533 | already states: 250 to 450 kW of heat rejected from a hall whose optical paths must hold to tens of | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 534 | nanometres, where §4.4 shows one millikelvin over | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 535 | ten metres is already λ/9. The supply is easy. Keeping the building still while 400 kW passes through | summary §§3 and 13, and local heat, electrical and emitter estimates |  |
| 542 | The recommended architecture: one seed oscillator, a passive split to N channels, per-channel | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 547 | requirement in 05-gamma-source §5 tractable. | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 551 | │ SEED: mode-locked oscillator, 1.03 µm, ~16 nm bandwidth │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 552 | │ pulse picker gates to 100 Hz │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 556 | │ STRETCHER │ 100 fs → ~2 ns chirped | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets | 100 fs → 80, 95, 347 |
| 560 | │ 1 : N PASSIVE SPLITTER TREE │ N ≈ 10⁴ (route a) | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 563 | ch 1 ch 2 ... ch N | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 573 | │ Yb POWER │ │ │ │ │ ~1 mJ stretched out | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets | 1 mJ → 76, 86 |
| 576 | │ COMPRESSOR │ │ │ │ │ per channel, ~1 mJ, 100 fs | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets | 1 mJ → 76, 86, 100 fs → 80, 95, 347 |
| 578 | │ SHUTTER │ │ │ │ │ fault isolation, see §6 | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 583 | │ N beamlets, fill factor ~0.9 │ no element sees full energy | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 587 | │ SAMPLING WEDGE (&lt; 0.1%) │──► camera + photodiode array | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 596 | │ BEAM SPLIT (§05) │ │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 597 | │ ~80% drive arm │ │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 598 | │ ~20% scatter arm │ │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 603 | interaction point (05) │ CONTROLLER │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 606 | │ (07) │ | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 616 | combined beam requires an optic that carries 10-50 J at 100 fs, which is the damage problem §4.3 exists | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets | 100 fs → 80, 95, 347 |
| 617 | to avoid. Assigning, say, 8,000 channels to the drive arm and 2,000 to the scatter arm avoids it | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 619 | pointed. See 05-gamma-source §5. | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 621 | **Compression is per channel and before combining.** This follows from §3.1 and §4.3. The cost is that | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 625 | **The sampling wedge takes under 0.1% of the beam.** At 10 J that is still 10 mJ per shot into the | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets | 10 J → 81, 89, 90 |
| 629 | **The focusing optic and everything past it is in vacuum.** At 10¹⁹ W/cm² and above, air ionises and | summary §§3 and 10; 05 §5 and 07 §9, local architecture budgets |  |
| 644 | I(m) / I(0) = ((N − m)/N)² ≈ 1 − 2m/N for small m/N | local aperture-failure scaling, service estimates and 07 |  |
| 649 | \| 500 \| 1 \| 99.6% \| | local aperture-failure scaling, service estimates and 07 |  |
| 650 | \| 500 \| 10 \| 96.0% \| | local aperture-failure scaling, service estimates and 07 |  |
| 651 | \| 500 \| 50 (10%) \| 81.0% \| | local aperture-failure scaling, service estimates and 07 |  |
| 652 | \| 10,000 \| 1 \| 99.98% \| | local aperture-failure scaling, service estimates and 07 |  |
| 653 | \| 10,000 \| 100 (1%) \| 98.0% \| | local aperture-failure scaling, service estimates and 07 |  |
| 654 | \| 10,000 \| 1,000 (10%) \| 81.0% \| | local aperture-failure scaling, service estimates and 07 |  |
| 657 | the redundancy half of the route (a) argument in §2.4: at N = 10⁴ a single channel failure is | local aperture-failure scaling, service estimates and 07 |  |
| 661 | There is a second effect the arithmetic above does not capture. A dead channel leaves a hole in the | local aperture-failure scaling, service estimates and 07 |  |
| 674 | \| N = 500, 50 channels affected \| Combined amplitude \| Intensity retained \| | local aperture-failure scaling, service estimates and 07 |  |
| 676 | \| all 500 correctly phased \| 500 \| 100% \| | local aperture-failure scaling, service estimates and 07 |  |
| 677 | \| 50 shuttered \| 450 \| 81% \| | local aperture-failure scaling, service estimates and 07 |  |
| 678 | \| 50 at random phase \| ~450 on average, 400 worst case \| 81% average, 64% worst case \| | local aperture-failure scaling, service estimates and 07 |  |
| 681 | shutter in the §5 diagram a functional requirement rather than a convenience, and it makes per-channel | local aperture-failure scaling, service estimates and 07 |  |
| 694 | time between failures of 20,000 hours, which is optimistic for an assembly containing pump diodes, a | local aperture-failure scaling, service estimates and 07 |  |
| 699 | \| 100 \| 200 hours (~8 days) \| | local aperture-failure scaling, service estimates and 07 |  |
| 700 | \| 500 \| 40 hours (~1.7 days) \| | local aperture-failure scaling, service estimates and 07 |  |
| 701 | \| 10,000 \| 2 hours \| | local aperture-failure scaling, service estimates and 07 |  |
| 703 | At N = 10⁴ the array experiences a channel failure every couple of hours. If a failure required | local aperture-failure scaling, service estimates and 07 |  |
| 706 | - **Modular drawers.** Channels are packaged in groups of 8-16, in drawers that can be withdrawn and | local aperture-failure scaling, service estimates and 07 |  |
| 708 | - **Per-channel shutters** (§6.2), so a failing channel is isolated the moment it is detected rather | local aperture-failure scaling, service estimates and 07 |  |
| 710 | - **Single-channel re-acquisition.** The controller must be able to bring one channel back into lock | local aperture-failure scaling, service estimates and 07 |  |
| 715 | - **Spares policy driven by the failure rate, not by cost.** At 2 hours mean time between failures, the | local aperture-failure scaling, service estimates and 07 |  |
| 718 | The proof-of-concept in 08-proof-of-concept cannot test any of this at 5-10 | local aperture-failure scaling, service estimates and 07 |  |
| 728 | - [ ] **Achievable per-channel pulse energy awaiting calculation.** The 0.6 mJ B-integral estimate in | open tolerances, logistics and price assumptions | 0.6 mJ → 97 |
| 729 | §2.1 uses a 30 cm effective length and a 2 ns stretch. The real figure depends on the amplifier | open tolerances, logistics and price assumptions |  |
| 732 | - [ ] **Combining efficiency of a tiled array at N ≈ 10⁴.** Published demonstrations are at N of order | open tolerances, logistics and price assumptions |  |
| 733 | 10-100. Whether the fill-factor and residual-phase losses stay at 60-80% at three more orders of | open tolerances, logistics and price assumptions |  |
| 735 | - [ ] **Dispersion matching tolerance across 10⁴ independent compressors.** §3.2 states the requirement | open tolerances, logistics and price assumptions |  |
| 738 | - [ ] **Group-delay drift measurement.** §6.2 identifies group delay as the failure mode most likely | open tolerances, logistics and price assumptions |  |
| 739 | to go undetected. A per-channel cross-correlation diagnostic that works at 10⁴ channels and 100 | open tolerances, logistics and price assumptions |  |
| 741 | - [ ] **Realistic wall-plug efficiency at 100 Hz.** §4.1 uses 30% and explains why that is optimistic | open tolerances, logistics and price assumptions |  |
| 744 | - [ ] **Thermal correlation structure across the array.** §4.4 argues that a learned controller can | open tolerances, logistics and price assumptions |  |
| 748 | - [ ] **Vacuum boundary placement.** §5 notes that the final focus must be in vacuum. Whether the | open tolerances, logistics and price assumptions |  |
| 754 | *Previous: 03-feasibility \| Next: 05-gamma-source* | open tolerances, logistics and price assumptions |  |
