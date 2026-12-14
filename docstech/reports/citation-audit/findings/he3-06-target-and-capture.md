# He-3 06 Target and Capture audit

Source [he3/design/06-target-and-capture.md](../../../../he3/design/06-target-and-capture.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The document uses one canonical liquid target model and several comparison cases. The liquid-vs-gas gain and electromagnetic-heating arithmetic need a common choice of inputs and power case.

## Findings

- Lines 43-57 give both 901 and 905 for the same liquid-to-gas improvement. The rounded displayed reacting fractions divide to about 901.3, while the density/path products divide to about 904.6. The text should identify the chosen rounded basis or reproduce the unrounded chain. Summary §5 gives the reference fractions.
- Lines 109-159 use 0.015 cm²/g as an estimated mass attenuation coefficient. NIST gives 0.01183 cm²/g total attenuation and 0.008914 cm²/g energy absorption at 20 MeV. Removing a photon from the direct beam cannot itself establish local heat deposition, particularly when secondaries escape the cell. The 20 mW row uses a separate 0.1 W illustrative gamma case; summary §4's canonical 5 kW times 10⁻⁴ yields 0.5 W incident before the target. [NIST helium coefficients](https://physics.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z02.html)
- Lines 139-150 combine the 4.2 K label with the rounded 250 W/W at 4.5 K. At 4.2 K and 300 K the ideal reciprocal refrigeration COP is ~70.4 W/W. The stated 20-30% of ideal COP corresponds to ~235-352 W/W. The example value lies within that range; commercial performance is unverified.
- Lines 165-172 trace the 0.125 g/cm³ normal density at around 4.2 K to tabulated helium properties. The 0.145 g/cm³ canonical density corresponds to the colder He-II reference model. [NBS helium-4 property tables](https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1334.pdf)
- Lines 311-346 carry the realistic term from summary §6 independently of the ceiling. Its source-rate assumptions and the site safety implications are separate. The scoped shielding and background numbers are estimates without a validated transport or detector model.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [energy flow drawing](../../../../he3/diagrams/energy-flow.svg) lines 67-79 carries the desired reaction channel's 2.83 × 10⁻³ and 1.4 mW equivalent gamma power. The text treating all other photons as missing a nucleus compresses the separate electromagnetic attenuation and thermal deposition estimates in 06 §4. Those estimates represent beam interactions with a different fate from the wanted reaction.

## Numeric occurrence ledger

223 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 3 | This section covers everything downstream of the gamma beam: the helium-4 target the photons have to | summary §§2, 4 and 5 |  |
| 5 | worth irradiating, the windows the beam has to cross to get in, how the helium-3 product would be | summary §§2, 4 and 5 |  |
| 6 | separated from the helium-4 it is dissolved in, what to do with one neutron per reaction, and how a | summary §§2, 4 and 5 |  |
| 8 | 05-gamma-source; the verdict on the overall energy balance is | summary §§2, 4 and 5 |  |
| 9 | 03-feasibility. Every number quoted here comes from 00-summary. | summary §§2, 4 and 5 |  |
| 18 | laser light ──► gamma photons ──► reactions ──► recovered He-3 | summary §§2, 4 and 5 |  |
| 19 | (05, ~10⁻⁴) (this section) (this section) | summary §§2, 4 and 5 |  |
| 23 | 20.578 MeV that actually cause ⁴He(γ,n)³He rather than passing through, and it is set by one number: | summary §§2, 4 and 5 |  |
| 24 | the areal density of helium-4 nuclei the beam crosses. The right-hand step is the fraction of the | summary §§2, 4 and 5 |  |
| 25 | helium-3 atoms produced that can be recovered from the helium-4 they are dissolved in, and it is set | summary §§2, 4 and 5 |  |
| 29 | configuration improves the reacting fraction by roughly three orders of magnitude over the obvious | summary §§2, 4 and 5 |  |
| 30 | one, which is a large factor and worth having, but the shortfall it is working against is eleven | summary §§2, 4 and 5 |  |
| 40 | f = 1 − exp(−n·σ·L) ≈ n·σ·L for n·σ·L ≪ 1 | summary §5; local nσL and compressed gas derivations |  |
| 43 | where n is the number density of helium-4 nuclei and σ is the ⁴He(γ,n)³He cross-section. Taking the | summary §5; local nσL and compressed gas derivations |  |
| 44 | working value σ = 1.3 mb = 1.3 × 10⁻²⁷ cm²: | summary §5; local nσL and compressed gas derivations |  |
| 46 | \| Configuration \| n (cm⁻³) \| L (cm) \| n·σ·L arithmetic \| Reacting fraction \| | summary §5; local nσL and compressed gas derivations |  |
| 48 | \| He-4 gas, 10 bar, 300 K \| 2.41 × 10²⁰ \| 10 \| 2.41 × 10²⁰ × 1.3 × 10⁻²⁷ × 10 \| **3.14 × 10⁻⁶** \| | summary §5; local nσL and compressed gas derivations | 10 bar → 190, 2.41 × 10²⁰ → 190, 3.14 × 10⁻⁶ → 190 |
| 49 | \| Liquid He-4 \| 2.18 × 10²² \| 100 \| 2.18 × 10²² × 1.3 × 10⁻²⁷ × 100 \| **2.83 × 10⁻³** \| | summary §5; local nσL and compressed gas derivations | 2.83 × 10⁻³ → 132, 191 |
| 51 | The improvement factor is 901, and it decomposes cleanly: | summary §5; local nσL and compressed gas derivations |  |
| 55 | \| Density, liquid over 10 bar gas (2.18 × 10²² / 2.41 × 10²⁰) \| 90.5 \| | summary §5; local nσL and compressed gas derivations | 10 bar → 190, 2.41 × 10²⁰ → 190 |
| 56 | \| Path length, 100 cm over 10 cm \| 10 \| | summary §5; local nσL and compressed gas derivations | 100 cm → 191, 192, 10 cm → 190 |
| 57 | \| **Product** \| **905** \| | summary §5; local nσL and compressed gas derivations |  |
| 59 | **Liquid helium-4 is the only target configuration worth designing around.** Three orders of | summary §5; local nσL and compressed gas derivations |  |
| 65 | The three orders of magnitude are bought with a set of problems that a gas cell does not have: | summary §5; local nσL and compressed gas derivations |  |
| 68 | one-metre axis that the gamma beam traverses end to end. That means a vacuum jacket, | summary §5; local nσL and compressed gas derivations |  |
| 70 | clear of all of it. A one-metre cryogenic cell with an unobstructed axial bore is a real piece of | summary §5; local nσL and compressed gas derivations |  |
| 73 | the target by construction (see 05-gamma-source), and after the interaction | summary §5; local nσL and compressed gas derivations |  |
| 75 | efficiency is 10⁻⁴ or worse. At a plausible 100 pC per bunch and 100 Hz, a 1.0 GeV spent beam | summary §5; local nσL and compressed gas derivations |  |
| 76 | carries 10 W. It must be magnetically swept to a dump *before* the cryostat. If it is not, and it | summary §5; local nσL and compressed gas derivations | 10 W → 77 |
| 77 | lands in the liquid, it deposits roughly 3% of its energy over a metre of liquid helium | summary §5; local nσL and compressed gas derivations |  |
| 78 | (0.15 radiation lengths), which is 0.3 W straight into a bath whose latent heat of vaporisation is | summary §5; local nσL and compressed gas derivations |  |
| 79 | about 21 J/g. That is 14 mg/s of boil-off from a stray beam alone. | summary §5; local nσL and compressed gas derivations |  |
| 80 | - **Beam heating that must not boil the target.** Treated separately in §4 below, because the | summary §5; local nσL and compressed gas derivations |  |
| 88 | \| Pressure, 300 K \| n (cm⁻³), ideal gas \| f over 10 cm \| f over 100 cm \| | summary §5; local nσL and compressed gas derivations | 10 cm → 190, 100 cm → 191, 192 |
| 90 | \| 10 bar \| 2.41 × 10²⁰ \| 3.14 × 10⁻⁶ \| 3.14 × 10⁻⁵ \| | summary §5; local nσL and compressed gas derivations | 10 bar → 190, 2.41 × 10²⁰ → 190, 3.14 × 10⁻⁶ → 190 |
| 91 | \| 100 bar \| 2.41 × 10²¹ \| 3.14 × 10⁻⁵ \| 3.14 × 10⁻⁴ \| | summary §5; local nσL and compressed gas derivations |  |
| 92 | \| 1000 bar \| 2.41 × 10²² \| 3.14 × 10⁻⁴ \| 3.14 × 10⁻³ \| | summary §5; local nσL and compressed gas derivations |  |
| 94 | Two corrections apply before these are believed. First, helium at 1000 bar and 300 K is not an ideal | summary §5; local nσL and compressed gas derivations |  |
| 95 | gas: its second virial coefficient is positive at room temperature, so the compressibility factor is | summary §5; local nσL and compressed gas derivations |  |
| 97 | awaits an equation-of-state evaluation; the direction is not in doubt. Second, the pressure at which | summary §5; local nσL and compressed gas derivations |  |
| 99 | engineering problem, and worse, the dominant photonuclear source. That is the subject of §5. | summary §5; local nσL and compressed gas derivations |  |
| 101 | **The verdict on high-pressure gas.** At the pressures a laboratory would actually run, 100 to 300 bar | summary §5; local nσL and compressed gas derivations |  |
| 102 | in a windowed cell, the reacting fraction is one to one-and-a-half orders better than 10 bar and still | summary §5; local nσL and compressed gas derivations | 10 bar → 190 |
| 103 | one to two orders short of liquid. To match liquid on the arithmetic alone requires 1000 bar *and* | summary §5; local nσL and compressed gas derivations |  |
| 106 | relocates it into the one place where it does the most damage. A 4.2 K cryostat is a well-understood | summary §5; local nσL and compressed gas derivations |  |
| 107 | piece of apparatus. A metre-long 1000 bar bore with photon-transparent end windows is not. | summary §5; local nσL and compressed gas derivations |  |
| 114 | At 20 to 27 MeV, photons in helium interact overwhelmingly by Compton scattering and pair production, | summary §§5-6 and local model, NBS/NIST property and attenuation data | 27 MeV → 235 |
| 115 | not by photodisintegration. A first-order estimate of the total mass attenuation coefficient for | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 116 | helium in this range gives roughly 0.015 cm²/g, of which perhaps two thirds is Compton and one third | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 117 | pair production. Over a metre of liquid at the canonical density the beam crosses about 14.5 g/cm², | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 118 | so μx ≈ 0.22 and of order 20% of the beam interacts electromagnetically. This figure is an estimate | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 122 | \| Channel \| Fraction of an incident gamma beam \| At the notional 1 kW gamma ceiling \| | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 124 | \| Electromagnetic deposition (Compton + pair) \| ~0.2 \| ~200 W into the liquid \| | summary §§5-6 and local model, NBS/NIST property and attenuation data | 200 W → 221 |
| 125 | \| ⁴He(γ,n)³He, the useful channel \| 2.83 × 10⁻³ \| ~3 W equivalent \| | summary §§5-6 and local model, NBS/NIST property and attenuation data | 2.83 × 10⁻³ → 132, 191 |
| 126 | \| Transmitted \| ~0.8 \| to the beam dump \| | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 129 | not a design defect and cannot be engineered away: it is a direct consequence of helium-4 having an | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 132 | What 200 W does to liquid helium is the part worth writing down. The latent heat of vaporisation of | summary §§5-6 and local model, NBS/NIST property and attenuation data | 200 W → 221 |
| 133 | helium-4 is about 21 J/g, which is roughly two orders of magnitude smaller than water's: | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 136 | boil-off = 200 W / 21 J/g = 9.5 g/s = 66 cm³/s of liquid | summary §§5-6 and local model, NBS/NIST property and attenuation data | 200 W → 221 |
| 139 | A one-metre cell of 20 mm bore holds 314 cm³. At the 1 kW gamma ceiling it would boil dry in about | summary §§5-6 and local model, NBS/NIST property and attenuation data | 20 mm → 428 |
| 140 | five seconds. Sustaining the target therefore requires either forced circulation from a large external | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 144 | And the refrigerator is expensive in a way that is easy to underestimate. A 4.2 K plant runs at a | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 145 | Carnot fraction of 4.2/300 = 1.4%, and large real plants reach perhaps 20 to 30% of Carnot, giving | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 146 | around 250 W of wall-plug power per watt lifted at 4.5 K: | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 149 | 200 W at 4.2 K × 250 W/W ≈ 50 kW electrical | summary §§5-6 and local model, NBS/NIST property and attenuation data | 200 W → 221 |
| 152 | Against a laser array drawing perhaps 3 to 17 kW from the wall. **At the notional ceiling, the target | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 157 | not 1 kW, it is of order 0.1 W, and the deposited power is of order 20 mW. That is within the reach of | summary §§5-6 and local model, NBS/NIST property and attenuation data | 0.1 W → 77, 20 mW → 221 |
| 158 | a two-stage pulse-tube cryocooler costing tens of thousands of pounds. **The thermal problem only | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 161 | factory, which is another way of saying the same thing 03-feasibility says. | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 165 | The canonical density of 2.18 × 10²² cm⁻³ corresponds to about 0.145 g/cm³, which is the density of | summary §§5-6 and local model, NBS/NIST property and attenuation data | 0.145 → 199 |
| 166 | helium-4 below the lambda point rather than of normal liquid at 4.2 K and one atmosphere | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 167 | (0.125 g/cm³, or 1.88 × 10²² cm⁻³). This matters, and the resolution is probably to run the target | summary §§5-6 and local model, NBS/NIST property and attenuation data | 0.125 → 200 |
| 168 | deliberately as He-II at around 2 K, for three separate reasons: | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 170 | 1. It is 16% denser, and density is the whole argument for a liquid target. | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 171 | 2. He-II has an effective thermal conductivity far above any ordinary material, so it moves deposited | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 174 | 3. It makes superfluid heat-flush separation available for product recovery (§6). | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 176 | The cost is a pumped-helium refrigerator at 2 K instead of 4.2 K, which is a further factor of two to | summary §§5-6 and local model, NBS/NIST property and attenuation data |  |
| 188 | **Helium-4 has the highest (γ,n) threshold of any stable nuclide, and an anomalously small giant | local transmission and window estimates; engineering material sources are absent |  |
| 192 | \| Material \| (γ,n) threshold \| Peak (γ,n) σ, order \| n (cm⁻³) \| n·σ per cm \| | local transmission and window estimates; engineering material sources are absent |  |
| 194 | \| **He-4 (the target)** \| **20.578 MeV** \| **1.3 mb, working value** \| 2.18 × 10²² \| **2.8 × 10⁻⁵** \| | local transmission and window estimates; engineering material sources are absent |  |
| 195 | \| Beryllium \| 1.665 MeV \| ~1 mb, but open from 1.7 MeV \| 1.24 × 10²³ \| ~1.2 × 10⁻⁴ \| | local transmission and window estimates; engineering material sources are absent |  |
| 196 | \| Carbon (C-12) \| 18.72 MeV \| ~10 mb \| ~1.0 × 10²³ \| ~1.0 × 10⁻³ \| | local transmission and window estimates; engineering material sources are absent |  |
| 197 | \| Aluminium (Al-27) \| 13.06 MeV \| ~25 mb \| 6.03 × 10²² \| ~1.5 × 10⁻³ \| | local transmission and window estimates; engineering material sources are absent |  |
| 198 | \| Iron (Fe-56, stainless) \| 11.20 MeV \| ~50 mb \| 8.49 × 10²² \| ~4.2 × 10⁻³ \| | local transmission and window estimates; engineering material sources are absent |  |
| 207 | \| Two 1 mm aluminium windows, liquid cell \| 3.0 × 10⁻⁴ \| 11% of the liquid target's 2.83 × 10⁻³ \| | local transmission and window estimates; engineering material sources are absent | 3.0 × 10⁻⁴ → 467, 2.83 × 10⁻³ → 132, 191 |
| 208 | \| Two 1 mm aluminium windows, 10 bar gas cell \| 3.0 × 10⁻⁴ \| **96× the gas target's 3.14 × 10⁻⁶** \| | local transmission and window estimates; engineering material sources are absent | 10 bar → 190, 3.0 × 10⁻⁴ → 467, 3.14 × 10⁻⁶ → 190 |
| 209 | \| One 10 mm steel end cap, 1000 bar vessel \| 4.2 × 10⁻³ \| **exceeds the entire liquid target** \| | local transmission and window estimates; engineering material sources are absent |  |
| 213 | - **For a gas target the windows are the experiment.** They produce roughly two orders of magnitude | local transmission and window estimates; engineering material sources are absent |  |
| 216 | - **For a high-pressure vessel the containment out-produces the contents.** This is the second and | local transmission and window estimates; engineering material sources are absent |  |
| 217 | decisive argument against the high-pressure route in §3, and it is worse than the first, because | local transmission and window estimates; engineering material sources are absent |  |
| 219 | - **Even for the liquid target the windows are an 11% contamination of the signal**, and their | local transmission and window estimates; engineering material sources are absent |  |
| 220 | products are not benign in the way helium's are. Al-27(γ,n) gives Al-26 with a 7.2 × 10⁵ year | local transmission and window estimates; engineering material sources are absent |  |
| 221 | half-life; the target's own products are stable helium-3 and a free neutron. | local transmission and window estimates; engineering material sources are absent |  |
| 224 | itself and so is blind to the whole sub-18.7 MeV part of the beam. Make the windows as thin as the | local transmission and window estimates; engineering material sources are absent |  |
| 226 | microns. Avoid beryllium despite its status as the default X-ray window material: its 1.665 MeV | local transmission and window estimates; engineering material sources are absent |  |
| 229 | polymers containing deuterium for the same reason at 2.225 MeV. For gas targets, eliminate the windows | local transmission and window estimates; engineering material sources are absent |  |
| 232 | than eliminated (§8). | local transmission and window estimates; engineering material sources are absent |  |
| 236 | The helium-3 recoils with the difference between the photon energy and the threshold, shared with the | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 237 | neutron by mass ratio. At a 26 MeV photon the excess is 5.42 MeV and the helium-3 takes one quarter of | summary §§4-5; local concentration and isotope-recovery assumptions | 26 MeV → 48, 373, 441 |
| 238 | it, 1.36 MeV, ignoring the photon recoil momentum. A 1.36 MeV helium ion stops within of order 100 µm | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 240 | implantation problem and no separate collection step: the helium-3 simply becomes a trace isotopic | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 241 | impurity in the helium-4 inventory, which is exactly the difficulty. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 245 | Take a circulating inventory of 10 litres of liquid helium-4, which is a modest cryostat: 1.0 × 10⁴ cm³ | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 246 | at 2.18 × 10²² cm⁻³ is 2.18 × 10²⁶ atoms of helium-4. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 248 | \| Case \| He-3 added in one year \| Mole fraction reached \| | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 250 | \| 1 kW gamma ceiling (3.03 × 10¹⁴ /s) \| 9.56 × 10²¹ atoms (0.048 g) \| 4.4 × 10⁻⁵ \| | summary §§4-5; local concentration and isotope-recovery assumptions | 3.03 × 10¹⁴ → 126, 212 |
| 251 | \| 5 kW gamma ceiling (1.52 × 10¹⁵ /s) \| 4.80 × 10²² atoms (0.240 g) \| 2.2 × 10⁻⁴ \| | summary §§4-5; local concentration and isotope-recovery assumptions | 1.52 × 10¹⁵ → 127, 213 |
| 252 | \| **Canonical realistic (4.29 × 10⁸ /s)** \| **1.35 × 10¹⁶ atoms (6.78 × 10⁻⁸ g)** \| **6.2 × 10⁻¹¹** \| | summary §§4-5; local concentration and isotope-recovery assumptions | 6.78 × 10⁻⁸ → 434 |
| 253 | \| **Native He-3 already in ordinary helium** \| present from day one \| **~1.4 × 10⁻⁶** \| | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 255 | The last row is the one that decides how the experiment is designed. Ordinary helium carries helium-3 | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 256 | at an atomic abundance of order 10⁻⁶, lower in crustal well gas where radiogenic helium-4 dilutes it. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 257 | For the 10 litre inventory above that is 3.05 × 10²⁰ atoms, about 1.5 mg, present in the charge before | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 260 | **A year of running at the theoretical 1 kW ceiling would add about 31 times the native content. A year | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 261 | of running at the canonical realistic rate would add about 4.4 × 10⁻⁵ of it.** That is a part in | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 262 | twenty-three thousand change in an isotope ratio of 1.4 × 10⁻⁶, accumulated over a full year of beam | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 263 | time, and it sits two orders below what noble-gas mass spectrometry does routinely. Two things follow: | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 264 | the target must be charged with isotopically purified helium-4 if the product is ever to be assayed | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 265 | directly, and the primary diagnostic must not be the product at all (§8). | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 269 | Helium-3 boils at 3.19 K and helium-4 at 4.21 K, a large enough difference that the relative | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 270 | volatility near 3 K is of order 8 to 10. That is a generous single-stage separation factor by the | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 272 | 4.4 × 10⁻⁵ to 99% purity is a change of about 2.2 × 10⁴ in the abundance ratio, which is | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 273 | ln(2.2 × 10⁴)/ln(8) ≈ 4.8 theoretical stages. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 277 | - The column runs at 3 to 4 K, so the reboiler heat and the condenser refrigeration are both delivered | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 278 | by a helium refrigerator, with the wall-plug penalty of §4. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 279 | - The entire helium-4 inventory has to be processed to harvest the helium-3, because the helium-3 is | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 280 | distributed uniformly through it. Recovering 48 mg means distilling 10 litres of liquid helium. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 282 | hold-up, its leak rate and its own native helium-3 background all have to be smaller than the thing | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 287 | Below the lambda point at 2.17 K, helium-4 has a superfluid component that carries no entropy. A heat | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 289 | helium-3 dissolved in the bath moves with the normal component. The effect is used to make the most | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 290 | isotopically pure material in existence: helium-4 with helium-3 removed to parts in 10¹⁵. | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 292 | Run in reverse, it is a collection mechanism rather than a purification one, sweeping helium-3 towards | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 294 | to be He-II, which §4.1 argues for on independent grounds, and because it separates continuously in | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 300 | separation plant is asked to find 44 parts per million, which is awkward; at the canonical realistic | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 301 | rate it is asked to recover 68 ng from ten litres of liquid helium, a mole fraction of 6.2 × 10⁻¹¹ | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 302 | sitting under a native background twenty-three thousand times larger. That is not a separation problem | summary §§4-5; local concentration and isotope-recovery assumptions |  |
| 312 | \| 1 kW gamma ceiling \| 3.03 × 10¹⁴ \| 3.03 × 10¹⁴ \| stating the bound only \| | summary §6 and 02 §6, local shielding comparison | 3.03 × 10¹⁴ → 126, 212 |
| 313 | \| 5 kW gamma ceiling \| 1.52 × 10¹⁵ \| 1.52 × 10¹⁵ \| stating the bound only \| | summary §6 and 02 §6, local shielding comparison | 1.52 × 10¹⁵ → 127, 213 |
| 314 | \| **Canonical realistic** \| **4.29 × 10⁸** \| **4.29 × 10⁸** \| **shielding, activation, facility design** \| | summary §6 and 02 §6, local shielding comparison |  |
| 316 | **The facility is sized against the realistic rate, not the ceiling.** The ceiling assumes 100% | summary §6 and 02 §6, local shielding comparison |  |
| 317 | laser-to-gamma conversion and 100% absorption in the target, and it describes a source that will not | summary §6 and 02 §6, local shielding comparison |  |
| 318 | exist; quoting it as the design source term buys roughly six orders of magnitude of shielding nobody | summary §6 and 02 §6, local shielding comparison |  |
| 319 | needs. For scale, a 100 MW(th) reactor runs at 7.58 × 10¹⁸ neutrons per second (see | summary §6 and 02 §6, local shielding comparison | 100 MW → 261, 268 |
| 320 | 11-alternative-routes), so the 1 kW ceiling is 2.5 × 10⁴ times weaker and | summary §6 and 02 §6, local shielding comparison |  |
| 321 | corresponds to a reactor of about 4 kW(th), while the canonical realistic rate is 1.8 × 10¹⁰ times | summary §6 and 02 §6, local shielding comparison |  |
| 322 | weaker and corresponds to about 6 mW(th). The realistic source term is a laboratory one. | summary §6 and 02 §6, local shielding comparison |  |
| 325 | the excess is shared by mass ratio, so at a 26 MeV photon the neutron takes three quarters of | summary §6 and 02 §6, local shielding comparison | 26 MeV → 48, 373, 441 |
| 326 | 5.42 MeV, about 4.1 MeV. These are fast neutrons and must be moderated before they can be captured | summary §6 and 02 §6, local shielding comparison |  |
| 329 | **Shielding.** At 1 m from an isotropic 4.29 × 10⁸ /s source the unshielded fluence rate is | summary §6 and 02 §6, local shielding comparison |  |
| 332 | 4.29 × 10⁸ / (4π × 10⁴ cm²) = 3.4 × 10³ cm⁻² s⁻¹ | summary §6 and 02 §6, local shielding comparison |  |
| 335 | At a fluence-to-dose coefficient of about 4 × 10⁻¹⁰ Sv·cm² for few-MeV neutrons, that is | summary §6 and 02 §6, local shielding comparison |  |
| 336 | 1.4 × 10⁻⁶ Sv/s, or about 4.9 mSv/h at a metre. Reaching a 1 µSv/h occupied boundary needs 3.7 | summary §6 and 02 §6, local shielding comparison |  |
| 337 | decades of attenuation, which is roughly 0.8 m of ordinary concrete at a fast-neutron tenth-value | summary §6 and 02 §6, local shielding comparison |  |
| 338 | layer of ~21 cm, and less again once standoff is counted, since every doubling of distance is worth | summary §6 and 02 §6, local shielding comparison |  |
| 339 | 0.6 of a decade on its own. Borated polyethylene for the moderation and capture stages, with a high-Z | summary §6 and 02 §6, local shielding comparison |  |
| 340 | layer for the 2.2 MeV capture gammas, plus a few metres of standoff, reaches the boundary without a | summary §6 and 02 §6, local shielding comparison |  |
| 343 | at 3.03 × 10¹⁴ /s the same arithmetic gives 2.41 × 10⁹ cm⁻² s⁻¹, about 3.5 × 10³ Sv/h at a metre and | summary §6 and 02 §6, local shielding comparison | 3.03 × 10¹⁴ → 126, 212 |
| 344 | 9.5 decades of attenuation, and that is where the 2 m came from. | summary §6 and 02 §6, local shielding comparison |  |
| 347 | The spent electron beam carries about 10 W at 1.0 GeV into a dump a few metres from the target | summary §6 and 02 §6, local shielding comparison | 10 W → 77 |
| 348 | (§2.1), and a GeV-class beam dump is a photoneutron and activation source in its own right. The | summary §6 and 02 §6, local shielding comparison |  |
| 353 | decommissioning cost are the familiar ones: Co-59(n,γ)Co-60 from the cobalt impurity in stainless | summary §6 and 02 §6, local shielding comparison |  |
| 354 | steel, at 5.27 years; Fe-58(n,γ)Fe-59 at 44.5 days; Al-27(n,α)Na-24 at 15 hours, which dominates the | summary §6 and 02 §6, local shielding comparison |  |
| 355 | dose rate for the first day after a run and then disappears. Material selection inside the shield | summary §6 and 02 §6, local shielding comparison |  |
| 358 | 4.29 × 10⁸ n/s it is modest rather than decommissioning-driving; the material selection is worth doing | summary §6 and 02 §6, local shielding comparison |  |
| 362 | neutrons in Li-6(n,α)T and breed tritium, which decays to helium-3. This is the same chemistry that | summary §6 and 02 §6, local shielding comparison |  |
| 363 | 11-alternative-routes recommends for the VHTR, and it is worth doing here | summary §6 and 02 §6, local shielding comparison |  |
| 364 | for shielding reasons regardless of yield, because Li-6 is an excellent thermal absorber. But it is | summary §6 and 02 §6, local shielding comparison |  |
| 366 | helium-3 per reaction, so **capturing every single neutron in lithium would exactly double the | summary §6 and 02 §6, local shielding comparison |  |
| 367 | programme's helium-3 output.** A factor of two against a shortfall of 2.7 × 10¹¹ is not a rescue, and | summary §6 and 02 §6, local shielding comparison |  |
| 380 | Noble-gas mass spectrometry measures helium-3 to helium-4 ratios down to about 10⁻⁸ routinely, which | summary §6; local detector counts and background estimates |  |
| 381 | sounds ample until §6.1 is applied: the required measurement is a 4.4 × 10⁻⁵ *relative* change against | summary §6; local detector counts and background estimates |  |
| 382 | a 1.4 × 10⁻⁶ native background, which is 6.2 × 10⁻¹¹ absolute, two orders below the routine floor and | summary §6; local detector counts and background estimates |  |
| 390 | Take a moderated array of counters around the target subtending roughly half of 4π with about 20% | summary §6; local detector counts and background estimates |  |
| 391 | intrinsic efficiency after moderation, giving a total detection efficiency of order 10%: | summary §6; local detector counts and background estimates |  |
| 393 | \| Reaction rate \| Detected counts/s \| Against a ~1 count/s shielded background \| | summary §6; local detector counts and background estimates |  |
| 395 | \| 1 kW ceiling, 3.03 × 10¹⁴ /s \| 3.0 × 10¹³ \| detector saturated, use current mode \| | summary §6; local detector counts and background estimates | 3.03 × 10¹⁴ → 126, 212 |
| 396 | \| 5 kW ceiling, 1.52 × 10¹⁵ /s \| 1.5 × 10¹⁴ \| detector saturated, use current mode \| | summary §6; local detector counts and background estimates | 1.52 × 10¹⁵ → 127, 213 |
| 397 | \| **Canonical realistic, 4.29 × 10⁸ /s** \| **4.3 × 10⁷** \| **4 × 10⁷ : 1, and already above pulse-counting rates** \| | summary §6; local detector counts and background estimates |  |
| 398 | \| Pessimistic (10⁻⁵ conversion), 4.29 × 10⁷ /s \| 4.3 × 10⁶ \| 4 × 10⁶ : 1, still above pulse-counting rates \| | summary §6; local detector counts and background estimates | 4.29 × 10⁷ → 138 |
| 401 | canonical realistic rate the reaction is not merely detectable but bright - eleven orders of magnitude | summary §6; local detector counts and background estimates |  |
| 402 | below anything commercially useful, and still seven orders above the shielded background.** The | summary §6; local detector counts and background estimates |  |
| 404 | measurement survives a further two or three orders of pessimism about the conversion efficiency. That | summary §6; local detector counts and background estimates |  |
| 406 | (00-summary §1). | summary §6; local detector counts and background estimates |  |
| 410 | **Pulse structure saturates a counting chain.** The array fires at 100 Hz in 100 fs bursts, so all of | summary §6; local detector counts and background estimates | 100 fs → 80, 95, 347 |
| 411 | a pulse's neutrons arrive together and are then spread over the moderation time, of order 10 to 100 µs. | summary §6; local detector counts and background estimates |  |
| 412 | At the canonical realistic rate of 4.29 × 10⁸ /s that is 4.3 × 10⁶ neutrons per pulse arriving inside | summary §6; local detector counts and background estimates |  |
| 413 | ~100 µs, an instantaneous emission rate near 4.3 × 10¹⁰ /s. A helium-3 proportional tube with a | summary §6; local detector counts and background estimates |  |
| 416 | Campbelling channel is the primary instrument and pulse counting is the auxiliary one, which is the | summary §6; local detector counts and background estimates |  |
| 423 | **Window photoneutrons are indistinguishable from target photoneutrons.** §5 puts them at 11% of the | summary §6; local detector counts and background estimates |  |
| 431 | - **A threshold scan, which is the better measurement.** Helium-4 has the highest (γ,n) threshold of | summary §6; local detector counts and background estimates |  |
| 433 | threshold at 19 MeV and contributes a smooth, slowly varying background. Sweeping the inverse | summary §6; local detector counts and background estimates |  |
| 434 | Compton photon energy from 19 to 23 MeV and looking for a step at 20.578 MeV isolates the helium | summary §6; local detector counts and background estimates |  |
| 436 | measurement needed to settle the ⁴He(γ,n)³He scale. At 26.5 MeV the laser-Compton tables differ by | summary §6; local detector counts and background estimates | 26.5 MeV → 32, 45 |
| 437 | 2.26 / 0.8 = 2.825 (02-nuclear-physics §4.3). **The right first experiment for this apparatus | summary §6; local detector counts and background estimates |  |
| 438 | is a threshold scan, and it produces a publishable physics result whether or not any helium-3 is | summary §6; local detector counts and background estimates |  |
| 444 | thermal-neutron detector is a helium-3 proportional tube. A 25 mm diameter, 300 mm long tube filled to | summary §6; local detector counts and background estimates |  |
| 445 | 10 bar holds 147 cm³ at 2.41 × 10²⁰ cm⁻³, which is 3.55 × 10²² atoms, or **0.178 g of helium-3**. | summary §6; local detector counts and background estimates | 10 bar → 190 |
| 446 | Annual production at the 1 kW theoretical ceiling, with perfect conversion and perfect absorption, is | summary §6; local detector counts and background estimates |  |
| 447 | 0.048 g. **A single detector tube contains about 3.7 years of the programme's theoretical maximum | summary §6; local detector counts and background estimates |  |
| 448 | output, and about 2.6 million years of its canonical realistic output.** A counter array uses several | summary §6; local detector counts and background estimates |  |
| 449 | such tubes. Boron trifluoride or lithium-6 glass detectors avoid the irony at some cost in efficiency, | summary §6; local detector counts and background estimates |  |
| 455 | 2.18 × 10²² cm⁻³ is the density of He-II at about 2 K, not of normal liquid at 4.2 K and one | open measurement and engineering questions |  |
| 456 | atmosphere (1.88 × 10²² cm⁻³). 00-summary carried the right value under the | open measurement and engineering questions |  |
| 457 | wrong label and has been corrected: the canonical target is now **superfluid He-II at ~2 K**, | open measurement and engineering questions |  |
| 458 | adopted deliberately on the density, heat-transport and separation grounds argued in §4.1, with | open measurement and engineering questions |  |
| 459 | the 4.2 K figure recorded alongside it as the alternative. Every figure derived from | open measurement and engineering questions |  |
| 460 | 2.18 × 10²² stands unchanged. | open measurement and engineering questions |  |
| 461 | - [ ] **Photon attenuation in helium at 20 to 30 MeV.** The ~0.015 cm²/g figure driving the whole | open measurement and engineering questions |  |
| 462 | cryogenic load estimate in §4 is from systematics, not from a data library. A lookup would | open measurement and engineering questions |  |
| 465 | in §5 uses order-of-magnitude values. The conclusions are robust to a factor of two but the | open measurement and engineering questions |  |
| 466 | 11% signal contamination figure is not quotable until these are looked up properly. | open measurement and engineering questions |  |
| 468 | carbon window be at a few hundred millibars differential across 20 mm of bore, surviving | open measurement and engineering questions | 20 mm → 428 |
| 469 | repeated cooldowns from 300 K to 2 K? | open measurement and engineering questions |  |
| 470 | - [ ] **Critical heat flux for a He-II target in a one-metre bore.** Sets the deposited power at which | open measurement and engineering questions |  |
| 472 | Retargeted: at the canonical realistic deposit of order 20 mW this is nowhere near binding, so it | open measurement and engineering questions | 20 mW → 221 |
| 473 | is a question for the ceiling case in §4 and not for the experiment that will actually be built. | open measurement and engineering questions |  |
| 475 | removing helium-3 to parts in 10¹⁵; unestablished as a way of concentrating and drawing it off. | open measurement and engineering questions |  |
| 477 | - [ ] **Native helium-3 abundance in the specific feedstock available.** The 1.4 × 10⁻⁶ figure is | open measurement and engineering questions |  |
| 480 | - [ ] **Detector dead time against the 100 Hz pulse structure.** Retargeted by the corrected rate: at | open measurement and engineering questions |  |
| 481 | 4.29 × 10⁸ /s the instantaneous emission rate inside a pulse is ~4.3 × 10¹⁰ /s, so current mode | open measurement and engineering questions |  |
| 482 | is the primary channel and pulse counting the auxiliary one, not the other way round. The open | open measurement and engineering questions |  |
| 486 | dump?** §7 puts the target at 4.29 × 10⁸ n/s, needing roughly 0.8 m of concrete at a metre. The | open measurement and engineering questions |  |
| 487 | 10 W spent electron beam at 1.0 GeV a few metres upstream has not been costed as a source at all, | open measurement and engineering questions | 10 W → 77 |
| 492 | *Previous: 05 Gamma Source \| Next: 07 AI Control* | open measurement and engineering questions |  |
