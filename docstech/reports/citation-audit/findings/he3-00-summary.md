# He-3 Design Summary audit

Source [he3/design/00-summary.md](../../../../he3/design/00-summary.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

This section is the internal reference point for the other design documents. Its source trail runs back to the named derivation, board decision or primary publication, depending on the quantity.

## Findings

- Lines 38-54 correctly identify the working value of 1.3 mb and the measured range as separate inputs. The listed thresholds are separation energies. See the recoil and 19.8 MeV findings in [02](he3-02-nuclear-physics.md).
- Lines 68-109 agree with sections 04 and 05 on the two architecture cases and their average-power arithmetic. The 100-500-channel reference is a cost floor. The 10,000-50,000-channel proposal remains unadopted.
- Lines 119-174 reproduce the 5 kW ceiling, 67.8 ng/yr realistic estimate and 2.7 × 10¹¹ shortfall. The rate uses photon energy at the separation threshold and a working cross-section from around 26 MeV. Those inputs describe different photon energies.
- Lines 295-362 match the canonical phase, inter-channel delay and inter-arm timing bars and the paired sensor estimates. Camera operating assumptions remain unmeasured. See [07](he3-07-ai-control.md).
- Line 268 rounds the fusion use figure to 90 kg/GWe-year as section 01 does. Market and vendor prices in lines 273-286 lack a common quote basis for date, grade and order size. [DOE valuation](https://www.energy.gov/srs/articles/savannah-river-tritium-enterprise)
- Lines 540-543 combine an older HIgS energy range with the 2026 annual target. The 2026 call gives about 2-110 MeV and planned annual beam hours. VEGA is a specification. [TUNL call](https://tunl.duke.edu/higs-pac-2026), [ELI-NP design approval](https://www.eli-np.ro/20-article.html)

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The chapter functions as the reference for all four drawings. See [chapter 01 architecture](he3-01-overview.md#diagram-comparison), [chapter 02 EXFOR](he3-02-nuclear-physics.md#exfor-and-plot), [chapter 03 energy flow](he3-03-feasibility.md#diagram-comparison) and [chapter 05 timing](he3-05-gamma-source.md#diagram-comparison).

## Numeric occurrence ledger

328 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 3 | **All key numbers consolidated. Start here.** Every figure quoted anywhere in he3/design/ comes | 03 verdict and board decisions |  |
| 7 | Companion to the VHTR set's ../../vhtr/design/00-summary.md. | 03 verdict and board decisions |  |
| 16 | It did not start that way. It began as a scheme to produce helium-3 by photodisintegrating helium-4, | 03 verdict and board decisions |  |
| 17 | and that mission has been assessed, reassigned and then closed outright on 2026-09-11: the energy | 03 verdict and board decisions |  |
| 19 | 03-feasibility carries the argument and | 03 verdict and board decisions |  |
| 20 | 11-alternative-routes carries the route that would work, which is now a | 03 verdict and board decisions |  |
| 27 | 1. **AI-driven coherent beam alignment.** An unsolved problem at scale and valuable to any coherent | 03 verdict and board decisions |  |
| 30 | under the $20k cap. | 03 verdict and board decisions |  |
| 31 | 2. **A high-flux quasi-monochromatic gamma source** driven by a fibre-laser-driven wakefield stage. | 03 verdict and board decisions |  |
| 32 | 3. **Measuring the ⁴He(γ,n)³He cross-section properly.** At 26.5 MeV the two laser-Compton | 03 verdict and board decisions |  |
| 33 | active-target tables differ by 2.26 / 0.8 = 2.825. | 03 verdict and board decisions |  |
| 34 | 4. **Helium-3 production.** Not by this route. | 03 verdict and board decisions |  |
| 40 | \| Target reaction \| ⁴He(γ,n)³He \| helium-4 plus a photon gives helium-3 plus a free neutron \| | 02 §§1-5, AME2020 and EXFOR |  |
| 41 | \| **(γ,n) threshold** \| **20.578 MeV** \| this is the reaction this programme wants \| | 02 §§1-5, AME2020 and EXFOR |  |
| 42 | \| (γ,p) threshold \| 19.814 MeV \| competing channel, gives **tritium** plus a proton, not helium-3 \| | 02 §§1-5, AME2020 and EXFOR |  |
| 43 | \| (γ,d) threshold \| 23.847 MeV \| second competing channel, two deuterons; isospin-forbidden for E1 \| | 02 §§1-5, AME2020 and EXFOR |  |
| 44 | \| Energy per reaction at threshold \| 3.297 × 10⁻¹² J \| 20.578 MeV \| | 02 §§1-5, AME2020 and EXFOR |  |
| 45 | \| Measured (γ,n) central values, 26-28 MeV \| **0.8 mb to 2.26 mb** \| Shima et al., EXFOR M0680003, 0.8 mb at 26.5 MeV, and Murata et al., EXFOR K2755002, 2.26 mb at 26.5 MeV. 2.26 / 0.8 = 2.825. 02 §4.3 \| | 02 §§1-5, AME2020 and EXFOR |  |
| 46 | \| Working (γ,n) cross-section \| **1.3 mb** \| inside the measured range. Every rate table multiplies by this. It is not itself an EXFOR point \| | 02 §§1-5, AME2020 and EXFOR |  |
| 47 | \| Absolute photon-flux and spectrum precision requirement \| **better than a factor of two** \| 01-overview G-6. The measured discrepancy of 2.825 does not relax this requirement \| | 02 §§1-5, AME2020 and EXFOR |  |
| 48 | \| Recommended operating band \| **25-27 MeV**, design point 26 MeV \| 02-nuclear-physics §5 \| | 02 §§1-5, AME2020 and EXFOR |  |
| 49 | \| Products \| ³He (stable) + 1 neutron \| the neutron is a shielding and activation problem, not a free good \| | 02 §§1-5, AME2020 and EXFOR |  |
| 52 | 19.8 MeV and the peak cross-section as 8 mb. 19.814 MeV is the *proton* channel, which produces | 02 §§1-5, AME2020 and EXFOR |  |
| 53 | tritium rather than helium-3; the helium-3 channel starts 0.76 MeV higher at 20.578 MeV. And helium-4 | 02 §§1-5, AME2020 and EXFOR |  |
| 55 | from 0.8 mb to 2.26 mb, and the rate tables keep a working value of 1.3 mb inside that range. The | 02 §§1-5, AME2020 and EXFOR |  |
| 56 | concept note's 8 mb sits above it: 8 / 1.3 = 6.15 against the working value, and 8 / 2.26 = 3.54 | 02 §§1-5, AME2020 and EXFOR |  |
| 57 | at the highest central value. Helium-4 is the most tightly bound light nucleus there is, and 8 mb | 02 §§1-5, AME2020 and EXFOR |  |
| 60 | **There is no photon energy at which only the helium-3 channel is open.** The proton channel opens | 02 §§1-5, AME2020 and EXFOR |  |
| 61 | 0.764 MeV lower and stays open everywhere above it, so tritium is always co-produced and the design | 02 §§1-5, AME2020 and EXFOR |  |
| 62 | variable is the tritium-to-helium-3 branching ratio, never its elimination. Section 02 estimates | 02 §§1-5, AME2020 and EXFOR |  |
| 63 | roughly 5 tritium per helium-3 at 21 MeV, falling to about 1.2 near the cross-section peak, which is | 02 §§1-5, AME2020 and EXFOR |  |
| 69 | that baseline. 04-laser-array records route (a) as an unadopted technical | 04 §§1-3 and originating concept note |  |
| 70 | recommendation for fibre. The programme closed the channel-count decision on 25 November 2026 | 04 §§1-3 and originating concept note |  |
| 73 | \| Parameter \| Reference case (cost floor) \| Technical recommendation (04 route (a)) \| | 04 §§1-3 and originating concept note |  |
| 75 | \| Channel count \| 100-500 \| **~10,000-50,000** \| | 04 §§1-3 and originating concept note |  |
| 76 | \| Per-channel pulse energy \| 0.10 J \| **~1 mJ** \| | 04 §§1-3 and originating concept note |  |
| 77 | \| Per-channel average power \| 10 W \| ~0.1 W \| | 04 §§1-3 and originating concept note |  |
| 78 | \| Total average power \| 1-5 kW \| 1-5 kW (unchanged) \| | 04 §§1-3 and originating concept note |  |
| 79 | \| Repetition rate \| 100 Hz \| 100 Hz \| | 04 §§1-3 and originating concept note |  |
| 80 | \| Pulse duration \| 100 fs \| 100 fs \| | 04 §§1-3 and originating concept note |  |
| 81 | \| Array pulse energy \| 10 J (100 ch) / 50 J (500 ch) \| 10 J (10,000 ch) / 50 J (50,000 ch) \| | 04 §§1-3 and originating concept note |  |
| 82 | \| Peak power \| 100 TW / 500 TW \| 100 TW / 500 TW \| | 04 §§1-3 and originating concept note |  |
| 85 | The recommended range is the channel count 04 §2.3 already gives for the two | 04 §§1-3 and originating concept note |  |
| 86 | array energies. At the nominal ~1 mJ per channel and 100 Hz, 10,000 channels supply 1 kW, not 5 kW: | 04 §§1-3 and originating concept note |  |
| 89 | 10,000 × 0.001 J = 10 J | 04 §§1-3 and originating concept note |  |
| 90 | 10 J × 100 Hz = 1,000 W | 04 §§1-3 and originating concept note |  |
| 91 | 50,000 × 0.001 J = 50 J | 04 §§1-3 and originating concept note |  |
| 92 | 50 J × 100 Hz = 5,000 W | 04 §§1-3 and originating concept note |  |
| 95 | **Why the reference case fails.** 0.10 J in 100 fs per element is roughly 100× more pulse energy than | 04 §§1-3 and originating concept note |  |
| 96 | fibre chirped-pulse amplification delivers. Section 04 works the B-integral and facet-damage limits | 04 §§1-3 and originating concept note |  |
| 97 | independently and both land near a ~0.6 mJ ceiling, so the mJ scale is a physical bound rather than an | 04 §§1-3 and originating concept note |  |
| 99 | Channel count dominates capital cost, and the alignment problem gets harder at 10⁴ independent | 04 §§1-3 and originating concept note |  |
| 102 | Section 04 also records that the obvious escape - lengthening the compressed pulse - does not work: | 04 §§1-3 and originating concept note |  |
| 106 | \| Focal intensity, reference case \| 1 µm spot \| 3 µm spot \| | 04 §§1-3 and originating concept note |  |
| 108 | \| 100 channels \| 1.3 × 10²² W/cm² \| 1.4 × 10²¹ W/cm² \| | 04 §§1-3 and originating concept note |  |
| 109 | \| 500 channels \| 6.4 × 10²² W/cm² \| 7.1 × 10²¹ W/cm² \| | 04 §§1-3 and originating concept note |  |
| 111 | **Third correction to the concept note.** It quoted ~10²⁴ W/cm². The stated power, rep rate, pulse | 04 §§1-3 and originating concept note |  |
| 112 | duration and a diffraction-limited 1 µm spot give 1.3 × 10²² W/cm², about 80× lower. The N² framing is | 04 §§1-3 and originating concept note |  |
| 113 | the likely source: coherent combination multiplies *peak intensity* by N² relative to a single beam | 04 §§1-3 and originating concept note |  |
| 115 | only the second constrains the energy budget. | 04 §§1-3 and originating concept note |  |
| 121 | Assumes **100% conversion of laser light into threshold-energy gammas and 100% of those gammas causing | 03 part 2 and 05 §6 |  |
| 124 | \| Gamma power at threshold \| Reactions/s \| He-3 out \| | 03 part 2 and 05 §6 |  |
| 126 | \| 1 kW \| 3.03 × 10¹⁴ \| 0.131 mg/day (0.048 g/yr) \| | 03 part 2 and 05 §6 |  |
| 127 | \| 5 kW \| 1.52 × 10¹⁵ \| 0.656 mg/day (0.240 g/yr) \| | 03 part 2 and 05 §6 |  |
| 132 | He-II target (reacting fraction 2.83 × 10⁻³). | 03 part 2 and 05 §6 |  |
| 134 | \| Array \| Conversion \| Reactions/s \| He-3 out \| | 03 part 2 and 05 §6 |  |
| 136 | \| 1 kW \| 10⁻⁴ \| 8.58 × 10⁷ \| 1.36 × 10⁻⁸ g/yr (13.6 ng/yr) \| | 03 part 2 and 05 §6 |  |
| 137 | \| **5 kW** \| **10⁻⁴** \| **4.29 × 10⁸** \| **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)** \| | 03 part 2 and 05 §6 |  |
| 138 | \| 5 kW \| 10⁻⁵ \| 4.29 × 10⁷ \| 6.78 × 10⁻⁹ g/yr (6.8 ng/yr) \| | 03 part 2 and 05 §6 |  |
| 140 | **The 5 kW, 10⁻⁴ row is canonical.** Every "realistic rate" anywhere in this set means 4.29 × 10⁸ | 03 part 2 and 05 §6 |  |
| 141 | reactions/s and 6.78 × 10⁻⁸ g/yr unless it says otherwise. | 03 part 2 and 05 §6 |  |
| 144 | realistic output as "~10⁻⁹ of the ceiling", giving 0.24 ng/yr and 3.03 × 10⁵ reactions/s. That applied | 03 part 2 and 05 §6 |  |
| 145 | the shortfall against the 50-100 g/day *target* to the *ceiling* instead, which is the wrong | 03 part 2 and 05 §6 |  |
| 146 | denominator and wrong by a factor of about 280. The realistic rate is **2.83 × 10⁻⁷ of the ceiling**. | 03 part 2 and 05 §6 |  |
| 147 | The verdict does not move: the shortfall against the target is unchanged at 2.7 × 10¹¹. | 03 part 2 and 05 §6 |  |
| 153 | \| 50 g/day \| 1.16 × 10²⁰ \| **381 MW** \| | 03 part 2 and 05 §6 |  |
| 154 | \| 100 g/day \| 2.31 × 10²⁰ \| **762 MW** \| | 03 part 2 and 05 §6 |  |
| 156 | A 1-5 kW array is short of its own stated 50-100 g/day target by a factor of roughly 10⁵ **at the | 03 part 2 and 05 §6 |  |
| 157 | thermodynamic floor**, before any efficiency, and by **2.7 × 10¹¹** at the canonical realistic rate. | 03 part 2 and 05 §6 |  |
| 158 | That canonical shortfall is computed at the 1.3 mb working value. At the upper measured central | 03 part 2 and 05 §6 |  |
| 159 | value, 2.26 mb, the same shortfall and the labelled optimistic case (a conversion efficiency of | 03 part 2 and 05 §6 |  |
| 160 | 10⁻² in 03-feasibility) are: | 03 part 2 and 05 §6 |  |
| 163 | 8 / 1.3 = 6.15 | 03 part 2 and 05 §6 |  |
| 164 | 8 / 2.26 = 3.54 | 03 part 2 and 05 §6 |  |
| 165 | 2.26 / 0.8 = 2.825 | 03 part 2 and 05 §6 |  |
| 166 | 2.7 × 10¹¹ × 1.3 / 2.26 = 1.55 × 10¹¹ | 03 part 2 and 05 §6 |  |
| 167 | 2.7 × 10⁹ × 1.3 / 2.26 = 1.55 × 10⁹ | 03 part 2 and 05 §6 |  |
| 168 | 2.26 + 0.25 + 0.25 = 2.76 | 03 part 2 and 05 §6 |  |
| 169 | 2.7 × 10¹¹ × 1.3 / 2.76 = 1.27 × 10¹¹ | 03 part 2 and 05 §6 |  |
| 170 | 2.7 × 10⁹ × 1.3 / 2.76 = 1.27 × 10⁹ | 03 part 2 and 05 §6 |  |
| 173 | The 2.76 mb line adds Murata's statistical 0.25 mb and positive systematic 0.25 mb in a straight | 03 part 2 and 05 §6 |  |
| 174 | line as a sensitivity envelope, not a combined confidence interval. The headline figure stays 2.7 × 10¹¹. | 03 part 2 and 05 §6 |  |
| 178 | **10⁻⁴ is the canonical optimistic bound and is what the rate table above uses.** Section | 03 part 2 and 05 §6 |  |
| 179 | 05-gamma-source §6.2 carries an illustrative calculation landing near | 03 part 2 and 05 §6 |  |
| 180 | **10⁻⁵**, an order of magnitude worse, and section 05's own ceiling with every improvement applied is | 03 part 2 and 05 §6 |  |
| 181 | 10⁻⁴ to 10⁻³. So 10⁻⁴ should be read as the best defensible case rather than an expectation. Where a | 03 part 2 and 05 §6 |  |
| 182 | section needs the pessimistic case, use the 10⁻⁵ row and say so. The 10⁻² figure that appears as an | 03 part 2 and 05 §6 |  |
| 183 | optimistic row in 03-feasibility Part 2 is above section 05's own ceiling and is | 03 part 2 and 05 §6 |  |
| 190 | \| He-4 gas, 10 bar, 300 K \| 2.41 × 10²⁰ /cm³ \| 10 cm \| 3.14 × 10⁻⁶ \| | 06 §§2-4 |  |
| 191 | \| **Liquid He-4 (He-II, ~2 K)** \| **2.18 × 10²² /cm³** \| 100 cm \| **2.83 × 10⁻³** \| | 06 §§2-4 |  |
| 192 | \| Liquid He-4 (He-I, 4.2 K, 1 atm) \| 1.88 × 10²² /cm³ \| 100 cm \| 2.44 × 10⁻³ \| | 06 §§2-4 |  |
| 194 | Computed as n·σ·L at the working value σ = 1.3 mb. Liquid helium-4 buys three orders of magnitude and is the only | 06 §§2-4 |  |
| 197 | **The canonical target is superfluid He-II at about 2 K, not normal liquid at 4.2 K.** An earlier | 06 §§2-4 |  |
| 198 | draft of this page carried the density 2.18 × 10²² /cm³ under a "4.2 K" label, which was wrong: that | 06 §§2-4 |  |
| 199 | density is 0.145 g/cm³, which is He-II below the lambda point. Normal liquid at 4.2 K and one | 06 §§2-4 |  |
| 200 | atmosphere is 0.125 g/cm³, or 1.88 × 10²² /cm³. The value was right and the label was not, so every | 06 §§2-4 |  |
| 201 | figure derived from 2.18 × 10²² stands. Running as He-II is in any case the better choice on its own | 06 §§2-4 |  |
| 203 | 06-target-and-capture; the cost is a pumped-helium refrigerator at 2 K | 06 §§2-4 |  |
| 204 | rather than 4.2 K. | 06 §§2-4 |  |
| 212 | \| 1 kW ceiling \| 3.03 × 10¹⁴ n/s \| stating the bound only \| | 02 §6 and 06 §7 |  |
| 213 | \| 5 kW ceiling \| 1.52 × 10¹⁵ n/s \| stating the bound only \| | 02 §6 and 06 §7 |  |
| 214 | \| **Canonical realistic** \| **4.29 × 10⁸ n/s** \| **shielding, activation, facility design, detection** \| | 02 §6 and 06 §7 |  |
| 216 | **Size the facility against the realistic rate, not the ceiling.** The ceiling assumes 100% conversion | 02 §6 and 06 §7 |  |
| 217 | and 100% absorption and describes a source that will not exist. A 4.29 × 10⁸ n/s source is a modest | 02 §6 and 06 §7 |  |
| 218 | laboratory term, not the 2 m of concrete a 3 × 10¹⁴ n/s source would need, and it should not be | 02 §6 and 06 §7 |  |
| 220 | Section 06 already makes the analogous correction for beam heating, where the realistic deposit is | 02 §6 and 06 §7 |  |
| 221 | about 20 mW rather than 200 W; the same correction applies to neutrons. | 02 §6 and 06 §7 |  |
| 223 | This cuts both ways and the sceptical direction is the honest one: at 4.29 × 10⁸ n/s the reaction is | 02 §6 and 06 §7 |  |
| 229 | Reaching 20-27 MeV photons from a 1.03 µm laser by inverse Compton scattering needs relativistic | 05 §§2-4 |  |
| 230 | electrons, because the backscattered photon energy goes as ~4γ²E_laser. | 05 §§2-4 |  |
| 234 | \| 20.578 MeV (threshold) \| 2,067 \| **1.06 GeV** \| | 05 §§2-4 |  |
| 235 | \| 27 MeV (near cross-section peak) \| 2,368 \| **1.21 GeV** \| | 05 §§2-4 |  |
| 238 | electron energy by about 1%, so the top of the band sits nearer 1.22 GeV. **The canonical envelope is | 05 §§2-4 |  |
| 239 | therefore 1.06-1.21 GeV ideal, and an accelerator for this programme should be specified to 1.25 GeV | 05 §§2-4 |  |
| 240 | so the whole 20.578-27 MeV band is reachable with margin.** The recommended 25-27 MeV operating band | 05 §§2-4 |  |
| 241 | is 1.16-1.21 GeV ideal, about 1.18-1.22 GeV with recoil. | 05 §§2-4 |  |
| 247 | **This is also where the programme's strongest idea lives.** The array's 100-500 TW peak power is | 05 §§2-4 |  |
| 248 | squarely in laser-wakefield-acceleration territory, and a laser-wakefield stage can reach 1 GeV in | 05 §§2-4 |  |
| 255 | All laser figures below are the **5 kW** case, for consistency. | 01 §1.4 and 11 |  |
| 259 | \| Laser photodisintegration, ceiling \| 0.240 g/yr at unreachable 100% efficiency \| concept \| | 01 §1.4 and 11 |  |
| 260 | \| Laser photodisintegration, realistic \| **6.78 × 10⁻⁸ g/yr (68 ng/yr)** \| concept \| | 01 §1.4 and 11 |  |
| 261 | \| **Li-6(n,α)T → ³He in a 100 MW(th) VHTR** \| **12-60 g/yr** at 1-5% neutron capture \| established physics, engineering problem \| | 01 §1.4 and 11 |  |
| 264 | The lithium route is **50 to 250×** the laser route's unreachable ceiling and **eight to nine orders of | 01 §1.4 and 11 |  |
| 267 | **It is still not a fusion-fuel supply.** A D-³He plant needs of order 90 kg of helium-3 per GWe-year | 01 §1.4 and 11 |  |
| 268 | (01-overview §1.4). At 12 g/yr a 100 MW(th) VHTR supplies 1.3 × 10⁻⁴ of one | 01 §1.4 and 11 |  |
| 269 | GWe-year, so fuelling a single gigawatt-electric D-³He plant would take about **7,500** such reactors | 01 §1.4 and 11 |  |
| 270 | at 1% capture, or about **1,500** at the 5% case section 11 itself calls unaffordable. The lithium | 01 §1.4 and 11 |  |
| 271 | route addresses the existing instrumentation-scale market for helium-3. It does not address fusion. | 01 §1.4 and 11 |  |
| 275 | One set of figures, so sections 10 and 11 cannot tell different stories. | 08 §5, 10 and 11; market claims need dated provenance |  |
| 279 | \| He-3 market price \| $1,000-2,000 per litre at STP \| 0.135 g/litre, so **$7,400-14,900/g** \| | 08 §5, 10 and 11; market claims need dated provenance |  |
| 280 | \| He-3 working reference \| **~$10,000/g** \| approximate and volatile; does not change any verdict. **Quote this, or the band above it, and never a per-litre figure outside $1,000-2,000** \| | 08 §5, 10 and 11; market claims need dated provenance |  |
| 281 | \| Electricity price \| **$50/MWh** sale price \| the VHTR's ~$88/MWh LCOE is a **cost**, never a revenue \| | 08 §5, 10 and 11; market claims need dated provenance |  |
| 282 | \| Reference proof-of-concept bench \| **$16,700** hardware \| 08's itemised BOM including the piezo stage; cap $20,000 \| | 08 §5, 10 and 11; market claims need dated provenance |  |
| 283 | \| Lunar regolith grade \| 4-10 ppb by mass in mature mare \| **100-250 t of regolith per gram** at full recovery \| | 08 §5, 10 and 11; market claims need dated provenance |  |
| 285 | The concept note's "~$12,000" bench figure is superseded: its eight rows sum to $12,200 and omit fine | 08 §5, 10 and 11; market claims need dated provenance |  |
| 287 | 08-proof-of-concept §5. | 08 §5, 10 and 11; market claims need dated provenance |  |
| 291 | Phase and delay are **separate quantities with separate bars**, and the sensor that measures one does | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 299 | \| **Full-system combining requirement** \| **λ/20 RMS** (51.5 nm at 1.03 µm), target λ/40 \| the 100-500 or 10⁴ channel array; gives 0.91 combining efficiency \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 300 | \| **Reference bench acceptance** \| **&lt; 1 rad RMS, target π/4 rad (λ/8)** \| the 5-10 beam bench in 08 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 301 | \| **Per-edge sensing requirement** \| **0.222 rad RMS (λ/28)** \| each pairwise interferogram in the two-tier sensing graph of 07 §9.4 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 305 | a depth-2 hierarchy needs λ/28 per edge, a single-reference star needs λ/20, and a chain of 500 would | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 306 | need λ/447, which is why 07 §9.4 disqualifies chaining outright. | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 308 | **The sensing topology and its photon budget**, from 07 §9. These are the figures | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 313 | \| Photons per edge to reach 0.222 rad \| **20.3 detected**, a shot-noise bound at unit visibility \| §9.1 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 314 | \| Spectral elements across the 2 ps delay range \| **17.6** \| §9.7 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 315 | \| Photons in one 0.10 J channel \| **5.185 × 10¹⁷** \| §9.7 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 316 | \| Pick-off fraction for 20.3 photons in each of those elements at unit quantum efficiency \| **6.89 × 10⁻¹⁶** \| §9.7 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 317 | \| Detected electrons in the unit-visibility shot-plus-read-noise model \| **213.1**, 10.5 times the shot-noise floor, with 45 electrons RMS read noise \| §9.7 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 318 | \| Detector-input fraction at 0.75 quantum efficiency for that illustrative count in 1,024 pixels \| **5.611 × 10⁻¹³**, before upstream transmission loss \| §9.7 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 319 | \| Candidate sensor format, 1280SCICAM \| **1,280 × 1,024 InGaAs pixels** \| §9.7; pinned v6 brochure below \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 320 | \| Candidate sensor full-frame rate \| **93 frames/s** at 14 bits \| §9.7; pinned v6 brochure below \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 321 | \| Candidate sensor minimum full well \| **38,000 electrons** \| §9.7; pinned v6 brochure below \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 322 | \| Advantage over a global metric at N = 500 \| **1.5 x 10⁶** \| §9.1 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 323 | \| Recommended topology \| **14 clusters of 19 and 13 of 18, graph depth 2**, 1,121 edges instrumented \| §9.4, §9.6 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 324 | \| Routed top-tier edges carrying non-common-path error \| **26** \| §9.6 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 325 | \| All-neighbour edges on the compact 500-site aperture \| **1,422** (923 closure loops) \| §9.5 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 327 | **The 3N nearest-neighbour count in §9.5 is the interior formula, not the recommended graph.** It is | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 328 | exactly 1,500. The compact 500-site aperture has 1,422 edges and 923 closure loops. The 27-cluster | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 329 | topology instruments 1,121 edges and has no top-tier closures. The 20.3-photon figure is the | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 330 | shot-noise bound: using the 1280SCICAM v6 brochure's maximum read noise of 45 electrons at 20 °C, | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 331 | the unit-visibility shot-plus-read-noise model gives 213.1 detected electrons per sample. That model | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 333 | §9.7 stays in the tens of photons, and the per-edge error a real bench achieves is unmeasured. | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 334 | The phase bars in the table above do not move. Pixel count alone does not validate the one-row-per-edge | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 338 | [1280SCICAM brochure, 3110-0006 v6, 30 January | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 339 | 2020](), | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 340 | not measured performance of an acquired camera. The format covers 1,121 edges only under the | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 342 | unverified. The 93 frames/s rate does not guarantee a frame for every 100 Hz shot. | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 346 | Two delay requirements, both of order **10 fs RMS**, both equal to **3 µm of optical path**, and both | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 347 | arising from the same cause: a tenth of the 100 fs pulse duration. They constrain different things and | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 352 | \| **Inter-channel group delay** \| **~10 fs RMS (3 µm of OPD)** \| envelope arrival time between the array's own channels; 04 §3.2, 07 §2.1 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 353 | \| **Inter-arm timing jitter** \| **~10 fs RMS (3 µm of OPD)** \| differential path drift between the drive and scatter arms at the interaction point; 05 §5.4 \| | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 355 | **Group delay is not a looser version of the piston bar.** It is 60× looser in absolute path terms, | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 356 | and that comparison misleads: piston is the carrier phase modulo 2π, group delay is the absolute | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 357 | envelope arrival time. A channel can be perfectly piston-locked and still be 500 fs late. | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 359 | The companion figure to both is the **68.0 µm synthetic wavelength** of the pulse spectrum's two edges, | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 360 | which is the unambiguous range of the dispersed pairwise read proposed in 07 §9.7. | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 361 | It exceeds the 30 µm envelope length, so it covers the fringe-order ambiguity. It is a proposal rather | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 362 | than a specification, and it does **not** substitute for the 10 fs RMS requirement: it says which | 04 §3, 05 §5, 07 §9 and 08 §7 |  |
| 370 | \| Production mission \| **Closed** (operator decision 2026-09-11). The Li-6 breeding route of §11 is a recorded finding, not work this programme takes on \| | current decision table and board |  |
| 371 | \| Reaction channel \| ⁴He(γ,n)³He at 20.578 MeV, single-photon, not multi-photon. **Under review**: 13 finds two neutron-free alternatives, one of them 364x faster and needing no accelerator \| | current decision table and board |  |
| 372 | \| Multi-photon absorption \| **Rejected.** He-4 has no bound excited state below breakup; there is no ladder to climb \| | current decision table and board |  |
| 373 | \| Operating band \| 25-27 MeV, design point 26 MeV \| | current decision table and board |  |
| 377 | \| Electron energy \| 1.06-1.21 GeV ideal; specify the accelerator to 1.25 GeV \| | current decision table and board |  |
| 378 | \| Target \| Superfluid He-II at ~2 K (2.18 × 10²² /cm³); gas targets are three orders of magnitude worse \| | current decision table and board |  |
| 380 | \| **Channel count** \| **Cost floor:** 100-500 × 0.10 J. The roadmap retains this reference case. 04 retains route (a) as a technical recommendation \| | current decision table and board |  |
| 381 | \| Alignment control \| Learned controller. Camera feedback and no wavefront sensor at PoC scale; **pairwise pick-off sensing on a two-tier graph at full scale**, because a global metric carries only a 1/N share of the information about any one channel. 07 §9 \| | current decision table and board |  |
| 385 | From 12-intensity-limits. These are the figures that section introduces and | 12 and cited CoReLS / TRUMPF sources |  |
| 388 | **Focusing.** On-axis Airy irradiance I₀ = (π/4) P / (λ² (f/#)²), which at f/1 and 1.03 µm is | 12 and cited CoReLS / TRUMPF sources |  |
| 389 | 7.4 x 10⁷ W/cm² per watt of peak power. A real system with adaptive optics lands a **factor of 2 to 4 | 12 and cited CoReLS / TRUMPF sources |  |
| 390 | below** that, inferred from the 2021 world record. | 12 and cited CoReLS / TRUMPF sources |  |
| 394 | \| World intensity record (CoReLS, 2021) \| (1.1 ± 0.2) x 10²³ W/cm², f/1.1, 1.1 µm FWHM, **at 0.1 Hz** \| | 12 and cited CoReLS / TRUMPF sources |  |
| 395 | \| Schwinger intensity (single plane wave) \| 2.32 x 10²⁹ W/cm² \| | 12 and cited CoReLS / TRUMPF sources |  |
| 396 | \| Record as a fraction of Schwinger \| 4.7 x 10⁻⁷ \| | 12 and cited CoReLS / TRUMPF sources |  |
| 398 | **The commercial array.** 100 x TRUMPF Dira 1000-1 at 500 mJ and 1 kHz, tiled aperture, f/1, | 12 and cited CoReLS / TRUMPF sources |  |
| 399 | combining efficiency 0.6. This is 04-laser-array route (b) quantified, and it is | 12 and cited CoReLS / TRUMPF sources |  |
| 404 | \| Peak power \| 8.3 x 10¹³ W \| | 12 and cited CoReLS / TRUMPF sources |  |
| 405 | \| **Focused intensity** \| **3.7 x 10²¹ W/cm²** \| | 12 and cited CoReLS / TRUMPF sources |  |
| 406 | \| Array average power \| 50 kW \| | 12 and cited CoReLS / TRUMPF sources |  |
| 407 | \| Array aperture \| 36 to 53 cm, focused by an OAP of the same diameter \| | 12 and cited CoReLS / TRUMPF sources |  |
| 408 | \| Against the 2021 record \| **30x lower intensity, 10⁴x higher shot rate** \| | 12 and cited CoReLS / TRUMPF sources |  |
| 410 | **Temperature at the focus.** a₀ = 0.854 sqrt(I λ² / 10¹⁸); T_pond = m_e c² [sqrt(1 + a₀²/2) - 1], | 12 and cited CoReLS / TRUMPF sources |  |
| 413 | \| Focused intensity \| a₀ \| T_pond \| In kelvin \| | 12 and cited CoReLS / TRUMPF sources |  |
| 415 | \| 3.7 x 10²¹ W/cm² (100 commercial channels) \| 53.5 \| **18.83 MeV** \| 2.2 x 10¹¹ K \| | 12 and cited CoReLS / TRUMPF sources |  |
| 416 | \| 2.2 x 10²² W/cm² (reference case, 500 ch, η = 0.6) \| 130.5 \| 46.63 MeV \| 5.4 x 10¹¹ K \| | 12 and cited CoReLS / TRUMPF sources |  |
| 418 | **The temperature is sufficient and the rate is not.** 18.83 MeV sits just under the 20.578 MeV | 12 and cited CoReLS / TRUMPF sources |  |
| 419 | threshold and the 500-channel case clears it outright, so the originating thermal intuition is | 12 and cited CoReLS / TRUMPF sources |  |
| 423 | **Direct bremsstrahlung, costed, and not carried.** Laser to hot electrons (0.30) to thick-target | 12 and cited CoReLS / TRUMPF sources |  |
| 424 | bremsstrahlung (0.50), of which the fraction of energy above threshold is exp(-E_th / T_hot). That | 12 and cited CoReLS / TRUMPF sources |  |
| 426 | above-threshold photon traverse 1 m of liquid, is about 260x the canonical inverse Compton rate. | 12 and cited CoReLS / TRUMPF sources |  |
| 427 | 12 §6.4 derives an illustrative isotropic point source at the entrance | 12 and cited CoReLS / TRUMPF sources |  |
| 428 | of the 1 m, 20 mm bore, with path-weighted collection 7.83 x 10⁻³. The actual converter's | 12 and cited CoReLS / TRUMPF sources |  |
| 432 | \| Route, at 5 kW average power \| Reactions/s \| He-3 per year \| Shortfall vs 50 g/day \| | 12 and cited CoReLS / TRUMPF sources |  |
| 434 | \| Inverse Compton, canonical (§4.2) \| 4.29 x 10⁸ \| 6.78 x 10⁻⁸ g \| 2.7 x 10¹¹ \| | 12 and cited CoReLS / TRUMPF sources |  |
| 435 | \| Bremsstrahlung, isotropic point-source reference in that cell \| 8.77 x 10⁸ \| 1.39 x 10⁻⁷ g \| 1.28 x 10¹¹ \| | 12 and cited CoReLS / TRUMPF sources |  |
| 437 | **About 2x the canonical rate under the isotropic reference, with the production verdict | 12 and cited CoReLS / TRUMPF sources |  |
| 439 | why §11 does not carry the route. The p-wave model with equal channel normalisations and a shared | 12 and cited CoReLS / TRUMPF sources |  |
| 440 | dipole envelope gives a continuum tritium-to-helium-3 ratio of 1.15, against about 1.2 on the | 12 and cited CoReLS / TRUMPF sources |  |
| 441 | 26 MeV line (§6.5 of that section). Neither is a measured branching ratio; the continuum result | 12 and cited CoReLS / TRUMPF sources |  |
| 446 | From 13-neutron-free-routes and | 13 and 15 |  |
| 447 | 04-laser-array §4.5. Thresholds are nuclear data computed from AME atomic | 13 and 15 |  |
| 450 | **The current route cannot be made neutron-free.** ⁴He(γ,n)³He yields one neutron per reaction by | 13 and 15 |  |
| 451 | construction, and the ⁴He(γ,p)³H channel opens 0.764 MeV lower, so a helium-4 target has no clean | 13 and 15 |  |
| 458 | \| ⁷Li(γ,t)⁴He, operated in a window \| 2.468 MeV, window closes at 7.251 MeV \| ³H then ³He, plus ⁴He \| **none in the window** \| product \| | 13 and 15 |  |
| 459 | \| **⁶Li(p,α)³He** \| **Q = +4.020 MeV, exothermic** \| **³He + ⁴He** \| **none** \| **none** \| | 13 and 15 |  |
| 460 | \| ⁶Li(γ,t)³He, two ³He per photon \| 15.794 MeV \| ³He + ³H then ³He \| ⁶Li(γ,n)⁵Li opens at 5.665 MeV \| product \| | 13 and 15 |  |
| 462 | **Supporting thresholds, all computed:** ⁷Li(γ,n)⁶Li 7.251 MeV, ⁶Li(γ,d)⁴He 1.474 MeV, | 13 and 15 |  |
| 463 | ⁶Li(γ,n)⁵Li 5.665 MeV, ⁶Li(p,n)⁶Be 5.920 MeV lab, **⁷Li(p,n)⁷Be 1.880 MeV lab**, | 13 and 15 |  |
| 464 | ⁶Li(n,α)³H Q = +4.783 MeV. | 13 and 15 |  |
| 466 | **⁶Li(p,α)³He rate.** σ ≈ 200 to 250 mb from S(0) = 3.52 MeV·b, about 180x the 1.3 mb working value of the current | 13 and 15 |  |
| 467 | route. Thick-target yield 3.0 x 10⁻⁴ per 3 MeV proton in enriched ⁶Li metal. | 13 and 15 |  |
| 469 | \| Configuration \| TNSA η \| Reactions/s \| He-3 per year \| Shortfall vs 50 g/day \| | 13 and 15 |  |
| 471 | \| **5 kW array** \| **5%** \| **1.56 x 10¹¹** \| **2.47 x 10⁻⁵ g** \| **7.4 x 10⁸** \| | 13 and 15 |  |
| 472 | \| 50 kW array \| 5% \| 1.56 x 10¹² \| 2.47 x 10⁻⁴ g \| 7.4 x 10⁷ \| | 13 and 15 |  |
| 474 | **364x the canonical inverse Compton rate at equal average power, the highest laser-route figure in | 13 and 15 |  |
| 475 | this repository, and the verdict is unchanged.** 2.47 x 10⁻⁵ g/yr is about 25 cents of product per | 13 and 15 |  |
| 476 | year at the §9 working reference of $10,000/g, and 18 to 37 cents across the $7,400-14,900/g band. The | 13 and 15 |  |
| 477 | Li-6 breeding route remains better by five orders of magnitude. | 13 and 15 |  |
| 480 | continuum of §12 for this mission and reinstates inverse Compton scattering. | 13 and 15 |  |
| 482 | **The array's design focus is 60x too intense for the proton route.** TNSA proton spectra are | 13 and 15 |  |
| 484 | proton spectrum, and ⁶Li(p,n)⁶Be at 5.920 MeV caps it. Fractions are 1 - exp(-E_th / T_p) with T_p | 13 and 15 |  |
| 487 | \| Configuration \| Focused intensity \| a₀ \| T_hot \| Protons below 5.920 MeV \| | 13 and 15 |  |
| 489 | \| 100 channels combined, f/1 \| 3.7 x 10²¹ W/cm² \| 53.5 \| 18.83 MeV \| 27% \| | 13 and 15 |  |
| 490 | \| **One channel at 500 mJ and f/1, or the array at f/7.8** \| **6.2 x 10¹⁹ W/cm²** \| **6.9** \| **2.04 MeV** \| **95%** \| | 13 and 15 |  |
| 492 | Correcting it is optically free, being a longer focal length, and costs about 30% of the yield per | 13 and 15 |  |
| 495 | **Coherent combining is not required by the proton route.** It buys radiance (§12), and this route | 13 and 15 |  |
| 497 | lasers on a common target. That removes helium-3 production as a justification for the phase control | 13 and 15 |  |
| 498 | of §07 but not the gamma-source mission of §03, which still requires it. | 13 and 15 |  |
| 500 | **Expressed as a current the array is a sub-milliamp proton source**, 83 µA at 5 kW and 833 µA at | 13 and 15 |  |
| 501 | 50 kW, against 61.7 kA at 3 MeV needed for 50 g/day. A 1 mA radio-frequency quadrupole reaches | 13 and 15 |  |
| 502 | 2.96 x 10⁻⁴ g/yr and so outproduces the 50 kW array. The route costs 10 GeV of beam energy per | 13 and 15 |  |
| 503 | helium-3 atom whatever supplies the protons, which is why the source choice moves the instrument and | 13 and 15 |  |
| 507 | upper-state lifetime (Yb:YAG, 0.95 ms). At 1 kHz that ratio is 1.05, so CW diode pumping is | 13 and 15 |  |
| 512 | \| Ratio for the array at 1 kHz \| 1.05, **no capacitor bank** \| | 13 and 15 |  |
| 513 | \| Ratio for NIF \| 3.8 x 10⁶, ~400 MJ bank \| | 13 and 15 |  |
| 514 | \| Wall-plug efficiency, thin-disk CPA \| 10 to 16.5% \| | 13 and 15 |  |
| 515 | \| **100-channel facility, heads plus chillers** \| **387 to 650 kW**, 559 to 938 A at 400 V three-phase \| | 13 and 15 |  |
| 516 | \| Optical energy stored per channel \| ~1.7 J in the Yb:YAG upper level, refilled by ~1.7 kW of pump \| | 13 and 15 |  |
| 519 | optical phase against a λ/20 = 51.5 nm budget. | 13 and 15 |  |
| 523 | From 14-surviving-mission and 03-feasibility Part 5. | 05 §6 and 14; facility specifications |  |
| 527 | polarised, 1-30 MeV, from inverse Compton scattering off a 1.06-1.21 GeV wakefield electron beam. Two | 05 §6 and 14; facility specifications |  |
| 528 | things survive the assessment and they differ in kind: the learned alignment control of §7 survives | 05 §6 and 14; facility specifications |  |
| 534 | \| Case \| Laser to gamma \| Gamma power at 5 kW \| Flux at 20.578 MeV \| | 05 §6 and 14; facility specifications |  |
| 536 | \| **Canonical, optimistic** \| **10⁻⁴** \| **0.5 W** \| **1.5 x 10¹¹ γ/s** \| | 05 §6 and 14; facility specifications |  |
| 537 | \| §6.2 illustrative, this machine \| 4.1 x 10⁻⁵ \| 0.05 W \| 1.5 x 10¹⁰ γ/s \| | 05 §6 and 14; facility specifications |  |
| 538 | \| §6.2 again, collimated to 1% bandwidth at 100 Hz \| - \| - \| **2.5 x 10⁷ γ/s** \| | 05 §6 and 14; facility specifications |  |
| 540 | **Against the two facilities that define the field:** HIgS at TUNL delivers about 3 x 10¹⁰ γ/s near | 05 §6 and 14; facility specifications |  |
| 541 | 10 MeV across 1-100 MeV and runs roughly 1,500 hours a year; ELI-NP's VEGA system is specified at | 05 §6 and 14; facility specifications |  |
| 542 | 1-19.5 MeV, better than 0.5% relative bandwidth, above 95% linear polarisation and spectral density | 05 §6 and 14; facility specifications |  |
| 543 | above 5 x 10³ photons/eV/s. **The plausible range for this design brackets the record rather than | 05 §6 and 14; facility specifications |  |
| 545 | figure the set holds, it sits three orders below HIgS, and nothing carries it to the array's operating | 05 §6 and 14; facility specifications |  |
| 546 | point. §14 Open questions. | 05 §6 and 14; facility specifications |  |
| 548 | **The differentiator is footprint, not flux.** A wakefield stage reaches 1 GeV in centimetres where a | 05 §6 and 14; facility specifications |  |
| 553 | **Applications, ranked, unchanged from §03 Part 4.** | 05 §6 and 14; facility specifications |  |
| 557 | \| 1 \| Photonuclear cross-section measurement \| 8-30 MeV \| none serious; it is what the instrument is for \| | 05 §6 and 14; facility specifications |  |
| 558 | \| 1b \| Nuclear astrophysics, the gamma process \| 5-15 MeV \| same measurement, better-defined demand \| | 05 §6 and 14; facility specifications |  |
| 559 | \| 2 \| Nuclear resonance fluorescence assay \| 2-8 MeV \| average flux limits scan throughput \| | 05 §6 and 14; facility specifications |  |
| 560 | \| 3 \| Photofission studies \| 6-20 MeV \| actinide licensing, not the beam \| | 05 §6 and 14; facility specifications |  |
| 561 | \| 4 \| Medical isotope production \| 12-25 MeV \| **five orders short**; photonuclear route is 3,700x below fission \| | 05 §6 and 14; facility specifications |  |
| 571 | 15-kilogram-scale-closure. Section 8 compares the routes with each | 15 |  |
| 576 | \| D-³He fuel demand \| **90 kg of ³He per GW(e)-yr** \| 01-overview §1.4 \| | 15 |  |
| 577 | \| Mission band tested \| **3 to 30 kg/yr** \| fuels 33 to 333 MW(e) of D-³He plant \| | 15 |  |
| 578 | \| Tritium decay constant \| **0.0563 /yr** \| from ln2 over the 12.32 yr half-life; nuclear data \| | 15 |  |
| 579 | \| Mean tritium holding time \| **17.8 yr** \| the reciprocal of the decay constant \| | 15 |  |
| 580 | \| Tritium held at the mission floor \| **53.4 kg** \| at 3 kg/yr. ITER's whole site licence is about 4 kg \| | 15 |  |
| 581 | \| D-D fusion power for the mission floor \| **22.2 MW** \| at a gain equivalent to Q(D-T) of 17.5, so circular \| | 15 |  |
| 582 | \| ⁶Li(p,α)³He beam cost \| **10.6 GeV per atom** \| thick-target yield near 10⁻⁴; 32 GW for 3 kg/yr \| | 15 |  |
| 583 | \| World helium stream processed for 3 kg/yr \| **14%** \| at a 10⁻⁶ helium-3 abundance; over 100% at 10⁻⁷ \| | 15 |  |
| 585 | Tritium held in kg is the helium-3 production rate in kg/yr multiplied by 17.8, because the two | 15 |  |
| 586 | nuclides share a molar mass of 3.016 g/mol to four figures. | 15 |  |
| 595 | The figures that close the hafnium-178m2 rocket, a considered idea recorded as disproved in | 16; see the separate section findings |  |
| 596 | 16-hafnium-isomer-propulsion. The isomer data are nuclear data; the | 16; see the separate section findings |  |
| 601 | \| Isomer excitation energy \| **2.446 MeV** \| spin 16⁺, half-life 31 yr; nuclear data \| | 16; see the separate section findings |  |
| 602 | \| Energy stored \| **1.33 GJ/g** \| about 317 kg of TNT per gram \| | 16; see the separate section findings |  |
| 603 | \| Gap to one 1.03 µm laser photon \| **2.03 × 10⁶** \| 1.204 eV per photon; plus a spin gap of 16 units \| | 16; see the separate section findings |  |
| 604 | \| Natural line width \| **4.66 × 10⁻²⁵ eV** \| from the 31 yr half-life; why stimulated emission fails \| | 16; see the separate section findings |  |
| 605 | \| Fraction of rest mass released \| **1.476 × 10⁻⁵** \| 2.446 MeV over 1.6575 × 10⁵ MeV \| | 16; see the separate section findings |  |
| 606 | \| **Specific impulse, ideal directed photon exhaust** \| **451 s** \| 4,425 m/s effective exhaust velocity; equal to hydrogen-oxygen \| | 16; see the separate section findings |  |
| 607 | \| Thrust advantage of matter at 10 km/s over photons \| **6.0 × 10⁴** \| 2c/v at equal exhaust power \| | 16; see the separate section findings |  |
| 608 | \| Spontaneous decay power \| **0.939 W/g** \| about 1.6 times plutonium-238 \| | 16; see the separate section findings |  |
| 609 | \| Radioisotope thermal rocket thrust \| **0.23 N/kg** \| per kilogram of isomer, at an assumed 8 km/s exhaust speed and 100% conversion \| | 16; see the separate section findings |  |
| 611 | **The idea fails three times over**: the array cannot charge the isomer, the release cannot be | 16; see the separate section findings |  |
| 620 | \| 00 \| This page \| All key numbers \| | index, heading and link identifiers |  |
| 621 | \| 01 \| Overview \| Mission, architecture, what changed from the concept note \| | index, heading and link identifiers |  |
| 622 | \| 02 \| Nuclear Physics \| Thresholds, cross-sections, why He-4 is uniquely hard \| | index, heading and link identifiers |  |
| 623 | \| 03 \| Feasibility \| The energy balance, the multi-photon assessment, the verdict \| | index, heading and link identifiers |  |
| 624 | \| 04 \| Laser Array \| Sources, coherent combining, thermal management, pulse energy \| | index, heading and link identifiers |  |
| 625 | \| 05 \| Gamma Source \| Wakefield acceleration and inverse Compton scattering \| | index, heading and link identifiers |  |
| 626 | \| 06 \| Target and Capture \| Helium-4 target, product separation, neutron handling \| | index, heading and link identifiers |  |
| 627 | \| 07 \| AI Control \| Alignment as a learning problem; pairwise sampling at full scale \| | index, heading and link identifiers |  |
| 628 | \| 08 \| Proof of Concept \| Simulator, synthetic training set, trained network and bill of materials. The bench specification and test criteria are retained for reference. \| | index, heading and link identifiers |  |
| 629 | \| 09 \| Roadmap \| Reference staged path and the decision gate \| | index, heading and link identifiers |  |
| 630 | \| 10 \| Economics \| Budget, cost per gram, the gamma-source framing \| | index, heading and link identifiers |  |
| 631 | \| 11 \| Alternative Routes \| Li-6 breeding, VHTR coupling, spallation, lunar regolith \| | index, heading and link identifiers |  |
| 632 | \| 12 \| Intensity Limits \| What superposition buys, the focusing ceiling, the commercial laser survey, the temperature question \| | index, heading and link identifiers |  |
| 633 | \| 13 \| Neutron-Free Routes \| Why the current route cannot be clean, the Li-7 window, and the proton route that needs no accelerator \| | index, heading and link identifiers |  |
| 634 | \| 14 \| The Surviving Mission \| What the gamma source is for, why inverse Compton, the applications and the market \| | index, heading and link identifiers |  |
| 635 | \| 15 \| Kilogram-Scale Closure \| The 3-30 kg/yr mission, the four origins of a helium-3 nucleus, and why none of them reaches it \| | index, heading and link identifiers |  |
| 636 | \| 16 \| Hafnium Isomer Propulsion \| A considered idea, disproved: why a laser-triggered hafnium-178m2 gamma rocket fails three times over \| | index, heading and link identifiers |  |
