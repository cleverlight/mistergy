# He-3 03 Feasibility Assessment audit

Source [he3/design/03-feasibility.md](../../../../he3/design/03-feasibility.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The canonical realistic production shortfall remains 2.7 × 10¹¹. The older rate quoted as a fraction of the ceiling and the optimistic estimate have distinct denominators and assumptions.

## Findings

- Lines 28-34 agree with summary §4 on the realistic and optimistic shortfalls, 2.7 × 10¹¹ and 2.7 × 10⁹, and the 381 MW target floor. Treat the latter shortfall as the labelled optimistic scenario.
- Lines 239-285 distinguish the canonical 10⁻⁴ assumption from the illustrative §6.2 ICS result nearer 10⁻⁵ and the deliberately optimistic 10⁻² row. The nominal table rounds 4.29 × 10⁸ to 4.3 × 10⁸ /s and 67.8 ng/yr to 68 ng/yr. The text immediately below gives the canonical precision. Under the repository's exact-figure rule this is a presentation discrepancy.
- Lines 186-211 and 264-280 use the reaction energy at threshold to convert power into photons. The realistic rate also uses the 1.3 mb operating-band estimate. Applying the working cross-section at threshold rather than the operating photon energy is an input mismatch.
- Line 96 uses a rounded ⁴He RMS charge radius of 1.68 fm, consistent with the published measurement. The choice to use it as the effective length in this model is an inference. [Krauth et al.](https://www.nature.com/articles/s41586-021-03183-1)
- Lines 342-345 correspond to the independently checked Shima and Murata subentries. The 2.76 mb line uses the two positive published error contributions as a sensitivity envelope. [02 EXFOR and plot](he3-02-nuclear-physics.md#exfor-and-plot)

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [energy flow drawing](../../../../he3/diagrams/energy-flow.svg) lines 57-85 and 105-127 carries the 5 kW nominal chain and four cases from Step 6. The nominal 4.29 × 10⁸ follows canonical prose, while 68 ng/yr rounds 67.8. Its 0.5 W nominal gamma power is consistent with the 5 kW case even though section 06 uses a separate 0.1 W illustration. The horizontal power bars fail their own marked logarithmic scale: the 1 kW and 1 MW ticks are at x=800 and x=1050, giving 83.33 units per decade, and 5 kW should terminate near x=858 rather than at x=1137. The marked 10 MW tick would be x=1133 on that same scale and is drawn at x=1175. The 38.5 kW, 0.5 W and 1.4 mW bars also differ from their tick-implied endpoints. Recompute drawing positions before relying on their visual ratios.

## Numeric occurrence ledger

251 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 5 | substituted for it, would the energy budget reach the originating production target of 50-100 g/day. The | summary §§1-4 and 8; this is the headline verdict source | 50-100 g/day → 145, 156 |
| 6 | two questions are deliberately separated, because the second is a bound that survives regardless of how | summary §§1-4 and 8; this is the headline verdict source |  |
| 8 | divided by 20.578 MeV. Every figure below is traceable to 00-summary and every derivation | summary §§1-4 and 8; this is the headline verdict source |  |
| 16 | phase-locked sources rather than building one enormous laser is the correct architectural instinct, it has | summary §§1-4 and 8; this is the headline verdict source |  |
| 17 | a real lineage in the ICAN and XCAN programmes, and autonomous alignment at 100-500 elements is a genuine | summary §§1-4 and 8; this is the headline verdict source |  |
| 20 | The multi-photon absorption mechanism does not work. Helium-4 has no bound excited state to absorb into. | summary §§1-4 and 8; this is the headline verdict source |  |
| 21 | Its first excited state, the 0⁺₂ resonance, sits at roughly 20.21 MeV of excitation energy, essentially at | summary §§1-4 and 8; this is the headline verdict source |  |
| 22 | the breakup threshold, and it is the largest first-excitation gap of any nucleus. A 2.35 MeV photon cannot | summary §§1-4 and 8; this is the headline verdict source |  |
| 23 | leave a helium-4 nucleus in any state at all, real or long-lived, so there is no ladder to climb. This is a | summary §§1-4 and 8; this is the headline verdict source |  |
| 26 | The production target is unreachable by **2.7 × 10¹¹** at the canonical realistic rate, even granting | summary §§1-4 and 8; this is the headline verdict source |  |
| 27 | a working single-photon mechanism, and by 2.7 × 10⁹ on a conversion efficiency two orders of | summary §§1-4 and 8; this is the headline verdict source | 2.7 × 10⁹ → 167, 170 |
| 28 | magnitude better than anything 05-gamma-source believes is reachable. The | summary §§1-4 and 8; this is the headline verdict source |  |
| 29 | reasons are thermodynamic rather than technological. 50 g/day of helium-3 is 381 MW of gamma-ray | summary §§1-4 and 8; this is the headline verdict source | 381 MW → 153 |
| 30 | power absorbed in the reaction channel. The array delivers 1-5 kW of infrared. Efficiency | summary §§1-4 and 8; this is the headline verdict source | 1-5 kW → 78, 156 |
| 32 | 7.6 × 10⁴ that only raw average power can pay. | summary §§1-4 and 8; this is the headline verdict source |  |
| 34 | **The programme is worth continuing with a different mission.** The recommendation in Part 5 is to proceed | summary §§1-4 and 8; this is the headline verdict source |  |
| 36 | the lithium-6 route in 11-alternative-routes. The operator closed that | summary §§1-4 and 8; this is the headline verdict source |  |
| 37 | production mission outright on 2026-09-11, so the lithium-6 analysis stands as a finding and this | summary §§1-4 and 8; this is the headline verdict source |  |
| 44 | The originating concept note proposes absorbing roughly ten 2.35 MeV photons into a single helium-4 | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 45 | nucleus, on the grounds that coherent combination of N beams multiplies focal intensity by N² and that | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 57 | \| Intermediate states nearly on-shell \| typical detuning 1-10 eV against a 1-10 eV photon \| energy denominators are the same size as the numerators \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 58 | \| Strong dipole coupling at reachable intensity \| at 10¹⁴ W/cm² the field is 2.7 × 10¹⁰ V/m and e·E·a₀ ≈ 1.5 eV; the ponderomotive energy is ≈ 9.9 eV, comparable to the ionisation potential \| the perturbative expansion parameter is of order unity \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 59 | \| Modest order required \| 3-20 photons of 1-2 eV to strip an outer electron \| the order is small and the per-order cost is not punishing \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 61 | The decisive number is the last column of row three. The ratio of the interaction matrix element to the | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 69 | Helium-4 is the worst possible nucleus to attempt this on, and not by a small margin. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 72 | the 0⁺₂ resonance at approximately 20.21 MeV of excitation, which sits *above* the 19.814 MeV proton | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 19.814 MeV → 42, 52 |
| 74 | Helium-4 has the largest first-excitation gap of any nucleus in the chart. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 75 | - **A 2.35 MeV photon therefore leaves the nucleus in no state whatsoever.** In the atomic analogy the | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 76 | first rung of the ladder is a real state 1 eV away. Here the first rung would have to be a virtual state | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 77 | roughly 20 MeV off-shell, and the same is true of the second, third and every subsequent rung until the | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 79 | - **The reason is the binding.** Helium-4 is the most tightly bound light nucleus, at 28.3 MeV total and | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 80 | 7.07 MeV per nucleon. It is also self-conjugate (N = Z) with a good T = 0 ground state, and the E1 | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 84 | (γ,n) central values at 0.8 mb to 2.26 mb, with the rate tables using a 1.3 mb working value | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 85 | inside that range, against the 8 mb assumed in the concept note. See | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 8 mb → 52, 56, 57 |
| 86 | 02-nuclear-physics §4.3. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 88 | Reaching 20.578 MeV from 2.35 MeV photons requires nine photons (nine gives 21.15 MeV, which clears | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 89 | threshold; the note's ten gives 23.5 MeV). That is a ninth- or tenth-order perturbative amplitude with a | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 90 | roughly 20 MeV energy denominator at every intermediate step. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 95 | denominator, ε ≈ e·E·R / ΔE, with R the nuclear dipole length scale (the helium-4 rms charge radius is | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 96 | 1.68 fm) and ΔE ≈ 20 MeV. Evaluated at the array's own focal field, which is the most generous field the | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 100 | I = 1.3 × 10²² W/cm² = 1.3 × 10²⁶ W/m² (100 lasers, 1 µm spot) | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 1.3 × 10²² W → 108, 112, 1 µm → 106, 112 |
| 101 | E = sqrt(2I / cε₀) = 3.13 × 10¹⁴ V/m | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 102 | e·E·R = 3.13 × 10¹⁴ × 1.68 × 10⁻¹⁵ = 0.53 eV | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 103 | ε = 0.53 / 2.06 × 10⁷ = 2.6 × 10⁻⁸ | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 106 | Compare that with the atomic case, where the same ratio is of order 1. The per-order cost is not a factor | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 107 | of a hundred and not a factor of a million; it is eight orders of magnitude, *per photon*, and there are | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 108 | nine or ten of them. The rate goes as \|amplitude\|², so the scaling is ε^(2n): | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 111 | ε^18 ≈ (2.6 × 10⁻⁸)^18 ≈ 10⁻¹³⁷ | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 114 | An effective cross-section of order 10⁻¹³⁷ times the single-photon working value of 1.3 mb is not a small number, | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 118 | engineering difficulty is something you can attack with money and cleverness. A shortfall of 10¹³⁷ is a | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 123 | - **The 0.53 eV coupling above is generous to the point of fiction, because it uses the 1.03 µm laser | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 124 | field rather than the 2.35 MeV photons the mechanism actually requires.** 2.35 MeV photons cannot be | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 126 | grazing incidence)" stage, but the refractive index decrement scales as λ², so the grazing critical angle | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 127 | at 2.35 MeV falls to the order of tens of microradians, and Compton scattering dominates the interaction | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 129 | a focal spot, which means the field strength available to drive a multiphoton process at 2.35 MeV is far | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 131 | - **Driving the transition with the infrared field directly is worse, not better.** A 1.03 µm photon | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 132 | carries 1.204 eV, so 20.578 MeV is 1.71 × 10⁷ photons. The required order is not ten but seventeen | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 1.204 eV → 603 |
| 139 | vector potential a₀ exceeds unity, and this array reaches that regime comfortably: | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 141 | \| Configuration \| Focal intensity \| a₀ \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 143 | \| 100 lasers, 1 µm spot \| 1.3 × 10²² W/cm² \| ≈ 100 \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 1 µm → 106, 112, 1.3 × 10²² W → 108, 112 |
| 144 | \| 500 lasers, 1 µm spot \| 6.4 × 10²² W/cm² \| ≈ 221 \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 1 µm → 106, 112, 6.4 × 10²² W → 109 |
| 145 | \| 100 lasers, 3 µm spot \| 1.4 × 10²¹ W/cm² \| ≈ 33 \| | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 1.4 × 10²¹ W → 108 |
| 147 | At a₀ ≫ 1 an electron in the field absorbs many laser photons per emission event, and the observable | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 149 | production, radiation reaction. These are exactly the processes that make 100 TW to 500 TW peak power | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement | 100 TW → 82, 500 TW → 82 |
| 152 | **They do not help here, for a specific reason.** The a₀ parameter is | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 153 | a₀ = eE/(m_e ω c) and it is defined for an *electron*. Its size reflects the electron quiver momentum in | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 155 | of them constitutes a nuclear excitation ladder, and none of them deposits its energy into a helium-4 | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 159 | isovector dipole coupling estimated above, and that is the 0.53 eV number. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 162 | The 0⁺₂ state is a 0⁺ state and the ground state is 0⁺, so a single-photon E1 transition between them is | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 163 | strictly forbidden while a *two*-photon transition is allowed. That is a genuine second-order channel. It | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 164 | does not rescue the concept: it needs two photons of roughly 10.1 MeV rather than ten of 2.35 MeV, which | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 165 | requires exactly the same GeV-class accelerator as the single-photon route, its second-order rate is still | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 166 | minute, and the 0⁺₂ resonance sits above the proton separation energy so it decays overwhelmingly to | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 167 | proton plus triton, producing tritium rather than helium-3. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 173 | states to climb because helium-4 does not have one, and the perturbative suppression that follows is not | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 175 | 20.578 MeV instead, which is what 05-gamma-source designs. | 02 §3, 04 §1, 12 and local multiphoton estimate; charge radius measurement |  |
| 181 | This part sets Part 1 aside entirely and assumes a perfectly working single-photon mechanism. It is a | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 182 | conservation-of-energy bound: every reaction consumes at least 20.578 MeV, so the reaction rate cannot | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 184 | even if Part 1 turns out to be wrong. | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 189 | E_reaction = 20.578 MeV × 1.602177 × 10⁻¹³ J/MeV = 3.297 × 10⁻¹² J | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 3.297 × 10⁻¹² J → 44 |
| 197 | 3.016 g/mol molar mass of helium-3: | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 3.016 → 586 |
| 201 | m/day = R × 86,400 × 3.016 / 6.022 × 10²³ | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 3.016 → 586 |
| 204 | \| Gamma power at threshold \| Reactions/s \| He-3 per day \| He-3 per year \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 206 | \| 1 kW \| 3.03 × 10¹⁴ \| 0.131 mg \| 0.048 g \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 3.03 × 10¹⁴ → 126, 212, 0.131 → 126 |
| 207 | \| 5 kW \| 1.52 × 10¹⁵ \| 0.656 mg \| 0.240 g \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 1.52 × 10¹⁵ → 127, 213, 0.656 → 127 |
| 209 | **A 5 kW array, operating at perfect efficiency in every stage, produces about two thirds of a milligram | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 210 | of helium-3 per day.** The originating concept note's production target is 50-100 g/day. | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 50-100 g/day → 145, 156 |
| 218 | \| 50 g/day \| 1.16 × 10²⁰ \| **381 MW** \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 1.16 × 10²⁰ → 153, 381 MW → 153 |
| 219 | \| 100 g/day \| 2.31 × 10²⁰ \| **762 MW** \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 100 g/day → 154, 2.31 × 10²⁰ → 154, 762 MW → 154 |
| 221 | It is worth pausing on what 381 MW of absorbed gamma power means. It is not a beam. It is nearly four | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 381 MW → 153 |
| 222 | times the thermal output of the 100 MW(th) reactor designed in the sibling | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 100 MW → 261, 268 |
| 223 | VHTR set, delivered as 20 MeV photons and deposited in a helium target. | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 224 | The proposal is to obtain it from a laser of 1-5 kW average power. | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 1-5 kW → 78, 156 |
| 229 | 1.1555 × 10²⁰ reactions/s needed ÷ 1.5165 × 10¹⁵ reactions/s available at 5 kW = 7.62 × 10⁴ | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 232 | **The array is short of its own stated target by a factor of roughly 10⁵ before any efficiency is applied | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 239 | **Laser to gamma conversion by inverse Compton scattering: of order 10⁻⁴ or worse.** The mechanism is | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 241 | simply that most laser photons never scatter at all. The Thomson cross-section is 6.65 × 10⁻²⁵ cm², and an | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 244 | sources convert a very small fraction of drive-laser energy into gamma-ray energy; 10⁻⁴ is an optimistic | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 246 | free, which it is not. 05-gamma-source §6.2 has since worked an illustrative | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 247 | calculation for this specific machine and landed near **10⁻⁵**, an order of magnitude worse, so 10⁻⁴ | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 249 | canonical figure because 00-summary §4.4 makes it the canonical optimistic bound, and | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 252 | **Fraction of gammas that react in the target: 3.14 × 10⁻⁶ to 2.83 × 10⁻³.** Computed as n·σ·L at | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 3.14 × 10⁻⁶ → 190, 2.83 × 10⁻³ → 132, 191 |
| 253 | the working value σ = 1.3 mb: | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 257 | \| He-4 gas, 10 bar, 300 K \| 2.41 × 10²⁰ /cm³ \| 10 cm \| 3.14 × 10⁻⁶ \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 10 bar → 190, 2.41 × 10²⁰ → 190, 10 cm → 190, 3.14 × 10⁻⁶ → 190 |
| 258 | \| Liquid He-4 (He-II, ~2 K) \| 2.18 × 10²² /cm³ \| 100 cm \| 2.83 × 10⁻³ \| | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic | 100 cm → 191, 192, 2.83 × 10⁻³ → 132, 191 |
| 260 | Liquid helium over a metre buys three orders of magnitude over the gas cell in the concept note's | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 262 | 06-target-and-capture. | summary §§2-5, 05 §6 and 06 §2; local thermodynamic and conversion arithmetic |  |
| 266 | \| Case \| Laser avg power \| Laser to gamma \| Gammas reacting \| Reactions/s \| He-3 output \| Shortfall vs 50 g/day \| | summary §§4-6; variants labelled and separately derived |  |
| 268 | \| Thermodynamic floor \| 5 kW \| 1 (impossible) \| 1 (impossible) \| 1.52 × 10¹⁵ \| 0.656 mg/day \| 7.6 × 10⁴ \| | summary §§4-6; variants labelled and separately derived | 1.52 × 10¹⁵ → 127, 213, 0.656 → 127 |
| 269 | \| Upper bound on the argument \| 5 kW \| 10⁻² \| 2.83 × 10⁻³ (liquid) \| 4.3 × 10¹⁰ \| 6.8 µg/yr \| 2.7 × 10⁹ \| | summary §§4-6; variants labelled and separately derived | 2.83 × 10⁻³ → 132, 191, 2.7 × 10⁹ → 167, 170 |
| 270 | \| **Nominal (canonical)** \| **5 kW** \| **10⁻⁴** \| **2.83 × 10⁻³ (liquid)** \| **4.3 × 10⁸** \| **68 ng/yr** \| **2.7 × 10¹¹** \| | summary §§4-6; variants labelled and separately derived | 2.83 × 10⁻³ → 132, 191 |
| 271 | \| Concept-note architecture \| 1 kW \| 10⁻⁴ \| 3.14 × 10⁻⁶ (10 bar gas) \| 9.5 × 10⁴ \| 15 pg/yr \| 1.2 × 10¹⁵ \| | summary §§4-6; variants labelled and separately derived | 3.14 × 10⁻⁶ → 190, 10 bar → 190 |
| 273 | **The nominal row is the canonical realistic case for the whole document set**: 4.29 × 10⁸ reactions/s | summary §§4-6; variants labelled and separately derived |  |
| 274 | and 6.78 × 10⁻⁸ g/yr, from 00-summary §4.2. Stated as a fraction of the 5 kW ceiling | summary §§4-6; variants labelled and separately derived | 6.78 × 10⁻⁸ g/yr → 137, 141, 260 |
| 275 | in Step 2, that is **2.83 × 10⁻⁷ of the ceiling**, and it is worth writing down explicitly because an | summary §§4-6; variants labelled and separately derived | 2.83 × 10⁻⁷ → 146 |
| 276 | earlier draft of this set quoted it as ~10⁻⁹. That draft took the shortfall against the 50-100 g/day | summary §§4-6; variants labelled and separately derived | 50-100 g/day → 145, 156 |
| 278 | of about 280. Nothing in the verdict moves, because the verdict is measured against the target and not | summary §§4-6; variants labelled and separately derived |  |
| 279 | against the ceiling: the shortfall is 2.7 × 10¹¹ either way. | summary §§4-6; variants labelled and separately derived |  |
| 281 | **The 10⁻² row is an upper bound on the argument, not a physical estimate, and it is labelled that way | summary §§4-6; variants labelled and separately derived |  |
| 282 | deliberately.** 05-gamma-source §6.3 puts the ceiling on laser-to-gamma | summary §§4-6; variants labelled and separately derived |  |
| 283 | conversion at 10⁻⁴ to 10⁻³ with every available improvement applied simultaneously - more charge, a | summary §§4-6; variants labelled and separately derived |  |
| 284 | tighter focus, and a recirculating scattering cavity - so 10⁻² sits an order of magnitude above what | summary §§4-6; variants labelled and separately derived |  |
| 286 | it: even at a conversion efficiency nobody can build, the shortfall is 2.7 × 10⁹. See | summary §§4-6; variants labelled and separately derived | 2.7 × 10⁹ → 167, 170 |
| 287 | 00-summary §4.4, which records which figure is canonical and why. | summary §§4-6; variants labelled and separately derived |  |
| 289 | **The honest range for the shortfall is therefore 10⁹ to 10¹¹, and 10¹¹ is the realistic end of it.** | summary §§4-6; variants labelled and separately derived |  |
| 290 | The concept note's own stated architecture, a gas target fed from a 1 kW array, is a further four | summary §§4-6; variants labelled and separately derived |  |
| 293 | Expressed as annual output rather than as a ratio, the nominal case produces about **68 nanograms of | summary §§4-6; variants labelled and separately derived |  |
| 294 | helium-3 per year**. A year of continuous operation of the facility yields an amount of helium-3 | summary §§4-6; variants labelled and separately derived |  |
| 302 | Going from 100 lasers to 500 lasers multiplies available power by 5. Coherent combination multiplies peak | summary §§4-6; variants labelled and separately derived |  |
| 303 | *intensity* by N² relative to a single beam filling the same aperture, but it multiplies available *power* | summary §§4-6; variants labelled and separately derived |  |
| 304 | only by N, and it is power that sets the reaction rate in Part 2. Only the second constrains the energy | summary §§4-6; variants labelled and separately derived |  |
| 307 | **Closing a factor of 10⁹ requires a factor of 10⁹.** At 10 W per laser that is 10⁸ lasers, which is | summary §§4-6; variants labelled and separately derived | 10 W → 77 |
| 308 | 1 GW of average optical power, before considering that a laser array is perhaps 20-30% wall-plug efficient | summary §§4-6; variants labelled and separately derived |  |
| 314 | \| Assumption \| Laser average power required for 50 g/day \| | summary §§4-6; variants labelled and separately derived |  |
| 316 | \| Perfect conversion, perfect absorption \| 381 MW \| | summary §§4-6; variants labelled and separately derived | 381 MW → 153 |
| 317 | \| Perfect absorption, 10⁻⁴ conversion \| 3.81 TW \| | summary §§4-6; variants labelled and separately derived |  |
| 318 | \| Liquid target (2.83 × 10⁻³), 10⁻⁴ conversion \| 1.35 PW \| | summary §§4-6; variants labelled and separately derived | 2.83 × 10⁻³ → 132, 191 |
| 320 | Total world electricity generation averages roughly 3 TW. The middle row of that table asks for a laser | summary §§4-6; variants labelled and separately derived |  |
| 333 | \| (γ,n) cross-section \| ≈ 10³ (1.3 mb to 1.3 b) \| nuclear data, not a design variable; no nucleus has a photoabsorption peak approaching 1 b, and heavy-nucleus giant dipole peaks top out in the hundreds of mb \| **Forbidden.** Unavailable at any price \| | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 334 | \| Target absorbed fraction \| ≈ 10³ beyond liquid \| the absorbed fraction cannot exceed 1, so at most ×353 from the liquid-metre case and ×3.2 × 10⁵ from the gas case \| **Bounded.** Caps out roughly 3× short of the ask \| | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 335 | \| Laser to gamma conversion \| ≈ 10⁴ \| efficiency cannot exceed 1, so at most ×10⁴ from an assumed 10⁻⁴ \| **Bounded.** Saturable in principle, unreachable in practice \| | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 336 | \| Laser average power \| ≈ 10⁶ \| not bounded by physics \| **Absurd but not forbidden.** 1-5 GW average optical \| | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 341 | **Cross-section.** The canonical rate uses the working value 1.3 mb. The measured central values in | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 342 | the 26-28 MeV window run from 0.8 mb (EXFOR M0680003, Shima et al. 2005, at 26.5 MeV) to 2.26 mb | summary §4.3; EXFOR bounds and 05 §6 ceiling | 26-28 MeV → 45, 0.8 mb → 45, 55, 26.5 MeV → 32, 45, 2.26 mb → 45, 55, 159 |
| 343 | (EXFOR K2755002, Murata et al. 2023, at 26.5 MeV). The rate scales linearly with σ. The labelled | summary §4.3; EXFOR bounds and 05 §6 ceiling | 26.5 MeV → 32, 45 |
| 344 | optimistic row is a conversion efficiency two orders of magnitude better than anything | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 345 | 05-gamma-source believes is reachable. The 2.76 mb line adds Murata's | summary §4.3; EXFOR bounds and 05 §6 ceiling | 2.76 mb → 173 |
| 346 | statistical 0.25 mb and positive systematic 0.25 mb in a straight line as a sensitivity envelope, | summary §4.3; EXFOR bounds and 05 §6 ceiling | 0.25 mb → 173 |
| 347 | not a combined confidence interval. The last line is the factor from 2.26 mb up to the 1.3 b the lever table asks for. | summary §4.3; EXFOR bounds and 05 §6 ceiling | 2.26 mb → 45, 55, 159 |
| 350 | 2.26 / 0.8 = 2.825 | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 351 | 2.26 / 1.3 = 1.74 | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 352 | 2.7 × 10¹¹ × 1.3 / 2.26 = 1.55 × 10¹¹ | summary §4.3; EXFOR bounds and 05 §6 ceiling | 1.55 × 10¹¹ → 166 |
| 353 | 2.7 × 10⁹ × 1.3 / 2.26 = 1.55 × 10⁹ | summary §4.3; EXFOR bounds and 05 §6 ceiling | 2.7 × 10⁹ → 167, 170, 1.55 × 10⁹ → 167 |
| 354 | 2.26 + 0.25 + 0.25 = 2.76 | summary §4.3; EXFOR bounds and 05 §6 ceiling | 0.25 → 168, 2.76 → 168, 169, 170 |
| 355 | 2.7 × 10¹¹ × 1.3 / 2.76 = 1.27 × 10¹¹ | summary §4.3; EXFOR bounds and 05 §6 ceiling | 2.76 → 168, 169, 170, 1.27 × 10¹¹ → 169 |
| 356 | 2.7 × 10⁹ × 1.3 / 2.76 = 1.27 × 10⁹ | summary §4.3; EXFOR bounds and 05 §6 ceiling | 2.7 × 10⁹ → 167, 170, 2.76 → 168, 169, 170, 1.27 × 10⁹ → 170 |
| 357 | 1.3 / 0.00226 = 575 | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 361 | cross-section, **2.7 × 10¹¹**. Measuring the scale properly remains worth doing, and it does not | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 362 | change this verdict. 02-nuclear-physics §4.3 is the survey. | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 364 | **Target density.** Solid helium-4 exists above roughly 25 bar at low temperature, but it is only about | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 365 | 1.3 times denser than the liquid at the melting line, and even at GPa pressures it reaches a few times | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 366 | liquid density rather than a thousand times. Lengthening the target instead runs into the same ceiling from | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 368 | beam is fully attenuated. **The absorbed fraction is bounded above by 1 by definition, so the entire target | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 369 | lever is worth at most ×353 over the liquid-metre baseline and never more.** | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 371 | **Conversion efficiency.** Bounded above by 1 for the same trivial reason, and bounded well below 1 by | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 377 | target lever gives ×353 and the conversion lever gives ×10⁴, a combined ×3.5 × 10⁶ applied to the nominal | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 378 | case of 4.3 × 10⁸ reactions/s. That lands at 1.5 × 10¹⁵ reactions/s, which is precisely the thermodynamic | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 379 | ceiling from Part 2, Step 2. **With every efficiency in the system perfect, the remaining gap is | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 380 | 7.6 × 10⁴, and it can only be paid in average power: 381 MW of it.** | summary §4.3; EXFOR bounds and 05 §6 ceiling | 381 MW → 153 |
| 383 | perfection, recover only the efficiency chain and return the problem to where Part 2 started it. | summary §4.3; EXFOR bounds and 05 §6 ceiling |  |
| 403 | The specification has a real problem in the per-laser pulse energy: 0.10 J in 100 fs from a device | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 100 fs → 80, 95, 347 |
| 404 | described as a 10 W fibre laser is roughly a hundred times more than fibre chirped-pulse amplification | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 10 W → 77 |
| 406 | a physics rejection. **04-laser-array §2.4 has since answered it**: the B-integral | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 407 | and facet-damage limits both land near a ~0.6 mJ per-channel ceiling, so the recommendation is to hold | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 0.6 mJ → 97 |
| 408 | total average power at 1-5 kW and let the channel count float to of order 10⁴ channels at ~1 mJ each. | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1-5 kW → 78, 156, 1 mJ → 76, 86 |
| 411 | 00-summary §3 retains the 100-500-channel reference case as the cost floor and | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 419 | low hundreds; 100-500 elements with autonomous recovery from disturbance is beyond routine practice. | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 425 | formulation rather than the full-scale one (07-ai-control §9 replaces the camera | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 426 | with pairwise sensing above roughly 30 to 100 channels), is a high-dimensional, nonlinear inverse | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 430 | and evaluation. 08-proof-of-concept retains the $16,700 bench specification | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 439 | argument for doing it first. See 07-ai-control. | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 443 | The array's peak power is 100 TW at 100 lasers and 500 TW at 500. That is squarely in the regime where | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 100 TW → 82, 500 TW → 82 |
| 447 | This matters because 00-summary §7 identifies the missing subsystem: reaching | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 448 | 20.578 MeV photons by inverse Compton scattering off a 1.03 µm laser needs a Lorentz factor of 2,067, | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 449 | which is a 1.06 GeV electron beam, and 1.21 GeV to reach the 27 MeV cross-section peak. An accelerator | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1.06 GeV → 234, 1.21 GeV → 235, 27 MeV → 235 |
| 450 | for the programme is specified to 1.25 GeV, which covers the whole band once the ~1% Compton recoil | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1.25 GeV → 239, 377 |
| 456 | Petawatt-class titanium-sapphire systems reach GeV energies but typically at 1 Hz or less, and their | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 457 | average power is a few tens of watts. A coherently combined fibre array at 100 Hz and 1-5 kW average power | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1-5 kW → 78, 156 |
| 461 | 05-gamma-source. | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 465 | An inverse Compton source driven by a 1.06-1.21 GeV wakefield beam produces a tunable, quasi-monochromatic, | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1.06-1.21 GeV → 239, 377, 527 |
| 466 | polarised gamma beam in the 1-30 MeV range. That is the same class of instrument as HIgS and the ELI-NP | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 1-30 MeV → 527 |
| 472 | \| 1 \| **Photonuclear cross-section measurement** \| 8-30 MeV \| tunability and narrow bandwidth matter far more than average flux; this is the natural home for a first-of-kind source \| none serious; it is what the instrument is for \| | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 8-30 MeV → 557 |
| 473 | \| 2 \| **Nuclear resonance fluorescence assay** for cargo and waste screening \| 2-8 MeV \| isotope-specific signatures need exactly the narrow bandwidth an ICS source provides, and the energy is reached by *lowering* the electron energy, which is easier \| average flux limits throughput; excellent for method development, marginal for a deployed portal \| | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 2-8 MeV → 559 |
| 474 | \| 3 \| **Photofission studies** \| 6-20 MeV \| energetically a clean match; fission-fragment and delayed-neutron work benefits from a monochromatic probe \| actinide handling and licensing, not the beam \| | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 6-20 MeV → 560 |
| 475 | \| 4 \| **Medical isotope production**, e.g. ¹⁰⁰Mo(γ,n)⁹⁹Mo \| 12-25 MeV \| correct energy, wrong scale \| production e-linacs run 10-40 kW of beam power; this system delivers watts of gamma power at 10⁻⁴ conversion, roughly five orders short \| | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 12-25 MeV → 561 |
| 478 | rely on the 1.3 mb working value, while the measured central values at 26.5 MeV differ by | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context | 26.5 MeV → 32, 45 |
| 479 | 2.26 / 0.8 = 2.825, and the instrument the | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 485 | neutron handling has to be designed for in any case. See 06-target-and-capture. | summary §§1, 3, 7, 10 and 14; ICAN/XCAN and facility context |  |
| 493 | \| **AI-driven coherent alignment, PoC** \| **Go for software and bill of materials** \| The simulator, synthetic training set and trained network address a control problem genuinely unsolved at 100+ elements and relevant to every laser array. The $16,700 reference bench estimate and its $20,000 cap are recorded in 00-summary §9 \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 494 | \| **Scaling to 20 and 100 beams** \| **Reference stages gated on PoC results** \| The reference path retains the go/no-go structure and success criteria, with beam quality and wakefield drive performance as the 100-beam milestone \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 495 | \| **Gamma source design** \| **Go** \| Single-photon inverse Compton off a 1.06-1.21 GeV wakefield beam. This is the correct use of 100-500 TW at 100 Hz and it is what the programme should be about \| | summary §§1, 8 and 9; programme decisions and economics | 1.06-1.21 GeV → 239, 377, 527, 100-500 TW → 247 |
| 496 | \| **Multi-photon absorption** \| **No-go, permanently** \| Rejected on nuclear structure in Part 1. Not an engineering difficulty, not addressable by intensity, not worth a line item \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 497 | \| **Helium-3 production by this route** \| **Do not fund** \| Short by 10⁹ to 10¹¹ for thermodynamic reasons. No combination of the four available levers reaches the target \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 498 | \| **Helium-3 production mission** \| **Closed** \| Assessed here, reassigned to the lithium-6 route in 11-alternative-routes, and closed outright by operator decision 2026-09-11. The lithium-6 analysis stands as a finding; this programme does not carry the requirement \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 502 | The ⁶Li(n,α)T route in a 100 MW(th) VHTR yields 12.0 g/yr of helium-3 at 1% neutron capture and 59.9 g/yr | summary §§1, 8 and 9; programme decisions and economics | 100 MW → 261, 268 |
| 503 | at 5%, from 3.12 × 10¹⁸ fissions/s and 7.58 × 10¹⁸ neutrons/s, with tritium decaying to helium-3 at a | summary §§1, 8 and 9; programme decisions and economics |  |
| 504 | 12.32 year half-life. Against this route's figures: | summary §§1, 8 and 9; programme decisions and economics | 12.32 → 578 |
| 508 | \| Li-6 route vs. laser route's **unreachable** 100%-efficiency ceiling (0.240 g/yr) \| 50× to 250×, i.e. 2-3 orders of magnitude \| | summary §§1, 8 and 9; programme decisions and economics | 0.240 g/yr → 127, 259 |
| 509 | \| Li-6 route vs. laser route's **realistic** figure (68 ng/yr canonical nominal) \| **8 to 9 orders of magnitude** \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 510 | \| Li-6 route vs. the concept note's own gas-target architecture (15 pg/yr) \| 12 orders of magnitude \| | summary §§1, 8 and 9; programme decisions and economics |  |
| 513 | photon above 20 MeV, and the VHTR in this same repository is a plausible host for it. This is the | summary §§1, 8 and 9; programme decisions and economics |  |
| 519 | The bench budget belongs to the reference hardware stages. The reference 100-beam phase has a revised | summary §§1, 8 and 9; programme decisions and economics |  |
| 520 | milestone. The 500-beam "production system" phase in the concept note, costed at $1.5M per unit against | summary §§1, 8 and 9; programme decisions and economics |  |
| 521 | a 50-100 g/day target, gives way to a user-facility case for the gamma source. | summary §§1, 8 and 9; programme decisions and economics | 50-100 g/day → 145, 156 |
| 522 | The cost-per-gram figure in the concept note's success metrics (&lt; $100/g) is not achievable by this route | summary §§1, 8 and 9; programme decisions and economics |  |
| 523 | at any scale and should be struck rather than revised. See 09-roadmap and | summary §§1, 8 and 9; programme decisions and economics |  |
| 524 | 10-economics. | summary §§1, 8 and 9; programme decisions and economics |  |
| 533 | - [X] **How large is the ⁴He(γ,n)³He cross-section discrepancy really?** Surveyed in | open questions and data gaps |  |
| 534 | 02-nuclear-physics §4.3 from IAEA-NDS/exfor_master commit 2efecedd. | open questions and data gaps |  |
| 535 | In the 26-28 MeV window the central values run from 0.8 mb to 2.26 mb, and the two laser-Compton | open questions and data gaps | 26-28 MeV → 45, 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 536 | active-target tables at 26.5 MeV differ by 2.26 / 0.8 = 2.825. The canonical shortfall at 2.26 mb | open questions and data gaps | 26.5 MeV → 32, 45, 2.26 mb → 45, 55, 159 |
| 537 | is 1.55 × 10¹¹. The labelled optimistic row at the same cross-section is 1.55 × 10⁹. The | open questions and data gaps | 1.55 × 10¹¹ → 166, 1.55 × 10⁹ → 167 |
| 538 | production verdict is unchanged. Which absolute scale is the right one stays open in section 02, | open questions and data gaps |  |
| 543 | ladder. Helium-4's level structure offers neither. This is the one place where the argument in Part 1 | open questions and data gaps |  |
| 545 | - [ ] **Does the two-photon 0⁺ to 0⁺₂ channel deserve a rate estimate?** Named in Part 1 as the only | open questions and data gaps |  |
| 546 | structural loophole. Two photons of roughly 10.1 MeV can reach a state that a single E1 photon cannot, | open questions and data gaps |  |
| 548 | independent reasons (it needs the same GeV accelerator, the second-order rate is minute, and the | open questions and data gaps |  |
| 550 | sentence and a second-order estimate has not been done. Awaiting calculation. | open questions and data gaps |  |
| 553 | is no established analogue at 20 MeV, and the mechanism as usually formulated requires a long-lived | open questions and data gaps |  |
| 554 | excited state to build coherence in, which helium-4 does not have. Recorded because dismissing it | open questions and data gaps |  |
| 557 | wakefield ICS source?** **Calculated in 05-gamma-source §6.2, and the | open questions and data gaps |  |
| 559 | 100 pC bunch, the 2 J scattering arm, defocused to 74 µm by the a₀ ≲ 0.3 constraint, with perfect | open questions and data gaps |  |
| 560 | overlap assumed - gives 2.5 × 10⁹ photons/s into the 1/γ cone, which is roughly **10⁻⁵** of the | open questions and data gaps |  |
| 561 | array pulse energy, an order of magnitude below the 10⁻⁴ used throughout this section. Section | open questions and data gaps |  |
| 562 | 05's own ceiling, with more charge, a tighter focus and a recirculating cavity all applied at | open questions and data gaps |  |
| 563 | once, is 10⁻⁴ to 10⁻³. So 10⁻⁴ is the optimistic end of the achievable range and not the middle | open questions and data gaps |  |
| 564 | of it. The verdict is unaffected, since the lever is bounded at ×10⁴ and Part 3 shows that | open questions and data gaps |  |
| 565 | saturating it still leaves 7.6 × 10⁴ - and the correction moves in the pessimistic direction. It | open questions and data gaps |  |
| 567 | applications in Part 4 are reachable: the medical-isotope row, already five orders short at | open questions and data gaps |  |
| 568 | 10⁻⁴, is six orders short at 10⁻⁵. | open questions and data gaps |  |
| 569 | - [X] **Does the per-laser 0.10 J pulse energy requirement survive contact with fibre CPA limits?** | open questions and data gaps |  |
| 570 | **No.** 04-laser-array §2.4 works the B-integral and the facet-damage | open questions and data gaps |  |
| 571 | fluence independently and both land near a ~0.6 mJ per-channel ceiling, roughly 100× below the | open questions and data gaps | 0.6 mJ → 97 |
| 572 | 0.10 J specification, so this is a physical bound rather than an effort problem. The | open questions and data gaps |  |
| 573 | recommendation is route (a): hold total average power at 1-5 kW and total pulse energy at | open questions and data gaps | 1-5 kW → 78, 156 |
| 574 | 10-50 J, and let the channel count float to of order 10⁴ at ~1 mJ each. The 100-500 TW peak power | open questions and data gaps | 1 mJ → 76, 86, 100-500 TW → 247 |
| 576 | section. The programme retained the 100-500-channel reference case as the cost floor and | open questions and data gaps |  |
| 577 | dropped restaging. 00-summary §3 records both cases and the decision. | open questions and data gaps |  |
| 581 | **Document status:** living document. Parts 1 and 2 are the load-bearing arguments and both are stated so | open questions and data gaps |  |
| 582 | that a reader can check the arithmetic independently; Part 2's bound is deliberately independent of Part | open questions and data gaps |  |
| 583 | 1's mechanism, so the conclusion does not rest on a single line of reasoning. Nothing here has been | open questions and data gaps |  |
