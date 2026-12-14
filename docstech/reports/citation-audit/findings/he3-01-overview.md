# He-3 01 Overview audit

Source [he3/design/01-overview.md](../../../../he3/design/01-overview.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The overview merges fusion background and historical production targets with gamma-source requirements. Requirements and old concept-note figures need explicit status because they recur later as assumptions and arithmetic inputs.

## Findings

- Lines 28-29 identify Helion and TAE correctly. The 60-80% versus 35-45% efficiencies need an independent source or an explicit engineering assumption. [Helion](https://www.helionenergy.com/faq), [TAE](https://tae.com/first-measurements-of-hydrogen-boron-fusion-in-a-magnetically-confined-fusion-plasma/)
- Lines 80-98 give the 90 kg/GWe-year figure repeated in summary §8. It is a derived reference depending on stated conversion efficiency and duty, rather than a source quota or operator fuel commitment.
- Lines 101-148 describe the historical supply limitation. The current annual-scale estimate and geological isotope fractions lack dated primary evidence on the design page. [US GAO](https://www.gao.gov/assets/a318380.html)
- Lines 177-186 record corrections to the concept note; retain the original 19.8 MeV, 8 mb and 10²⁴ W/cm² only as historical inputs. The replacement separation energies need the lab-threshold qualification from [02](he3-02-nuclear-physics.md).
- Lines 364-396 contain controlled requirements. The G-6 factor-of-two precision limit is a programme requirement and the EXFOR 2.825 ratio is a different observed comparison. Section 00 §2 distinguishes them.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [system architecture drawing](../../../../he3/diagrams/system-architecture.svg) lines 40-47, 55-70, 90-104 and 120-136 repeat the array power, phase bar, timing bar and electron envelope in summary §§3, 7 and 10. The 1-30 MeV general instrument band traces to summary §14. The drawing's 20.578 MeV threshold inherits the recoil issue in chapter 02. It would help to identify the 0.48 mrad label as the characteristic cone before restriction for narrow-band collection, per 05 §2.2.

## Numeric occurrence ledger

156 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 3 | This section states what the programme is for, why helium-3 is worth producing at all, why it is | programme scope |  |
| 8 | rest of the set builds on. All numbers here come from 00-summary. | programme scope |  |
| 16 | Deuterium-helium-3 fusion is the reaction that makes fusion power look like an electrical machine | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 20 | D + ³He -&gt; ⁴He (3.6 MeV) + p (14.7 MeV) Q = 18.353 MeV | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 28 | quoted for such schemes are 60-80% against 35-45% for a thermal cycle. Helion Energy is the | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 29 | best-known commercial pursuit of this route and TAE Technologies of the related p-¹¹B case. | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 30 | - **The primary channel emits no neutron.** Nothing in the reaction above activates the first wall, | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 37 | D + T -&gt; ⁴He (3.5 MeV) + n (14.1 MeV) Q = 17.59 MeV | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 40 | Eighty percent of the yield leaves as a 14.1 MeV neutron. | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 49 | \| **First-wall damage** \| 14.1 MeV is above the (n,2n), (n,p) and (n,α) thresholds in every structural steel. Displacement cascades plus transmutation-produced helium and hydrogen in the lattice give swelling, hardening and embrittlement \| roughly 10 dpa per MW·yr/m² of wall loading, so 10-30 dpa per full-power year at 1-2 MW/m²; helium production of order 10-15 appm per dpa against 0.1-0.5 for a fission spectrum \| | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 50 | \| **Activation and waste** \| transmutation of Fe, Ni, Co, Nb in the structure into Mn-54 (312 d), Co-60 (5.27 yr) and a long tail \| the vessel internals become an intermediate-level waste stream; component life is set by damage, not by wear \| | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 51 | \| **Tritium breeding** \| tritium has a 12.32 yr half-life and no natural terrestrial supply, so it must be bred in situ from ⁶Li(n,α)T and ⁷Li(n,n'α)T with a breeding ratio above unity \| a lithium blanket, a neutron multiplier (Be or Pb), an extraction and permeation-control plant, and a licensed multi-kilogram tritium inventory, all inside the neutron field they depend on \| | fusion background, Helion and TAE; standalone coefficients lack a specific source | 12.32 → 578 |
| 53 | \| **Thermal conversion anyway** \| 80% of the yield arrives as neutron kinetic energy, which is heat \| you are back to a Rankine or Brayton cycle at 35-45%, so the direct-conversion advantage is lost even before the neutron damage is counted \| | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 55 | Removing the neutron removes all five at once. That is why helium-3 is interesting enough to justify | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 60 | D-³He is **low-neutron, not no-neutron**, and honesty about that is load-bearing for everything | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 64 | T (1.01 MeV) + p (3.02 MeV) and ³He (0.82 MeV) + n (2.45 MeV). The tritium from the first branch | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 65 | then burns with deuterium and produces 14.1 MeV neutrons after all. Careful fuel management (³He-rich | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 68 | - The D-³He cross-section peaks near 200 keV of centre-of-mass energy, so the required ion | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 70 | temperature. D-³He is a harder plasma-physics problem, not an easier one. | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 73 | product: the customer for helium-3 is buying a large reduction in neutron flux, not its abolition. | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 74 | 02-nuclear-physics shows that the photodisintegration route emits exactly | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 75 | one neutron per helium-3 atom it makes, which means the route being proposed here moves the neutron | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 77 | 4-5 MeV neutron does far less damage than a 14.1 MeV one, but it is not the clean story the concept | fusion background, Helion and TAE; standalone coefficients lack a specific source |  |
| 85 | 1 GW(e) at 60% direct conversion -&gt; 1.67 GW of fusion power | local fuel-consumption calculation and summary §8 |  |
| 86 | 18.353 MeV = 2.940e-12 J per reaction | local fuel-consumption calculation and summary §8 |  |
| 87 | reaction rate = 1.67e9 / 2.940e-12 = 5.68e20 /s | local fuel-consumption calculation and summary §8 |  |
| 88 | per year = 5.68e20 x 3.156e7 = 1.79e28 reactions | local fuel-consumption calculation and summary §8 |  |
| 89 | = 2.98e4 mol = 89.8 kg of ³He | local fuel-consumption calculation and summary §8 |  |
| 92 | **About 90 kg of helium-3 per gigawatt-electric per year.** Hold that against a world supply measured | local fuel-consumption calculation and summary §8 | 90 kg → 267, 576 |
| 94 | 50-100 g/day target is 18-37 kg/yr, which is a fifth to two-fifths of one gigawatt plant. The ambition | local fuel-consumption calculation and summary §8 | 50-100 g/day → 145, 156 |
| 103 | \| Source \| ³He/⁴He ratio \| What one gram would cost you \| | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 105 | \| Atmosphere \| 1.384 × 10⁻⁶ (helium itself is 5.24 ppm of air) \| ³He is 7.3 × 10⁻¹² of air by volume, so a gram needs about 1.0 × 10⁹ m³ of air processed, a cube a kilometre on a side \| | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 106 | \| Crustal and natural-gas helium \| ~10⁻⁸ to 10⁻⁷, because crustal helium is radiogenic ⁴He from alpha decay \| 13-130 tonnes of separated helium per gram of ³He, at an isotopic separation factor set by cryogenic distillation of two chemically identical noble gases \| | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 107 | \| Lunar regolith \| solar-wind implanted, **4-10 ppb by mass** in mature mare soils \| **100-250 tonnes of regolith per gram** at full recovery, released by heating to roughly 700 °C. 11-alternative-routes §3.4 works the full range, and adds the energy cost: 16-39 MWh of heat per gram \| | summary §§8-9 and §15; market and isotope grades require dated sources | 4-10 ppb → 283 |
| 109 | The natural-gas figure is worth a second look, because it is not absurd on its face: world helium | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 110 | production of order 29,000 tonnes per year at a ratio of 10⁻⁷ contains a couple of kilograms of | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 111 | helium-3, which is the same order as the entire current supply. The obstacle is not the inventory but | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 112 | the separation: extracting a 10⁻⁷ isotopic impurity from a noble gas is a cost problem governed by | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 116 | unsatisfying. It is not wrong physics. At 4-10 parts per billion, the helium-3 really is there and | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 117 | really does come off on heating. Supplying a single gigawatt plant at 90 kg/yr means excavating, | summary §§8-9 and §15; market and isotope grades require dated sources | 90 kg → 267, 576 |
| 118 | heating and processing of order 10⁷ tonnes of regolith per year on the Moon, which is a large | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 125 | Essentially all helium-3 in commerce comes from the beta decay of tritium held in weapons stockpiles: | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 128 | T -&gt; ³He + e⁻ + ν̄ t½ = 12.32 yr, λ = ln2 / 12.32 = 0.0563 /yr | summary §§8-9 and §15; market and isotope grades require dated sources | 12.32 → 578, 0.0563 → 578 |
| 134 | ³He output per year = 0.0563 x (tritium inventory) | summary §§8-9 and §15; market and isotope grades require dated sources | 0.0563 → 578 |
| 135 | a 20-30 kg stockpile therefore yields 1.1-1.7 kg/yr | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 140 | cryogenics and medical imaging has been rising since the mid-2000s. | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 142 | The important structural point is this. **Helium-3 supply is a neutron supply problem wearing a | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 143 | disguise.** Tritium is made by irradiating lithium in a reactor; the tritium then decays to helium-3 | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 144 | on a 12.32 year clock. There is no path to more helium-3 that does not begin with more neutrons | summary §§8-9 and §15; market and isotope grades require dated sources | 12.32 → 578 |
| 145 | striking lithium, unless you can break helium-4 apart directly. Breaking helium-4 apart directly is | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 147 | dismissal. 11-alternative-routes returns to the lithium path and finds it | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 148 | two to three orders of magnitude better than the optimistic ceiling of the laser route. | summary §§8-9 and §15; market and isotope grades require dated sources |  |
| 165 | 00-summary §3 records the decision to use the originating reference case of | summary §§2-7, originating concept note, 02-05 |  |
| 166 | 100-500 elements at 10 W and 0.10 J per pulse as the cost floor. 04-laser-array | summary §§2-7, originating concept note, 02-05 | 10 W → 77 |
| 167 | §2.4 retains its technical recommendation for a fibre array. Both cases carry the same 1-5 kW of | summary §§2-7, originating concept note, 02-05 | 1-5 kW → 78, 156 |
| 181 | \| 1 \| photodisintegration threshold **19.8 MeV** for ⁴He(γ,n)³He \| **20.578 MeV**. 19.814 MeV is the ⁴He(γ,p)³H channel \| a beam tuned to 19.8 MeV cannot make helium-3 at all. It makes **tritium**, which is a different product with a different licence, a different market and a 12.32 yr wait attached. See 02-nuclear-physics \| | summary §§2-7, originating concept note, 02-05 | 19.8 MeV → 52, 19.814 MeV → 42, 52, 12.32 → 578 |
| 182 | \| 2 \| giant dipole resonance peak cross-section **~8 mb** \| **0.8 to 2.26 mb**, working value **1.3 mb**, near 26-28 MeV for (γ,n) \| helium-4 is the most tightly bound light nucleus and is anomalously weak in the GDR region; 8 mb is representative of heavier nuclei. Against the working value, 8 / 1.3 = 6.15 \| | summary §§2-7, originating concept note, 02-05 | 8 mb → 52, 56, 57, 2.26 mb → 45, 55, 159, 26-28 MeV → 45, 6.15 → 56, 163 |
| 183 | \| 3 \| focal intensity **~10²⁴ W/cm²** \| **1.3 × 10²² W/cm²** for 100 lasers into a 1 µm spot \| the note's own stated power, repetition rate and pulse duration give the lower figure. The N² framing is the likely source of the error: coherent combination multiplies **peak intensity** by N² relative to one beam filling the same aperture, but multiplies **available power** only by N. Both are true; only the second constrains an energy budget \| | summary §§2-7, originating concept note, 02-05 | 10²⁴ W → 111, 1.3 × 10²² W → 108, 112, 1 µm → 106, 112 |
| 186 | 00-summary exists as a single canonical number set. | summary §§2-7, originating concept note, 02-05 |  |
| 193 | The concept note proposed generating 2.35 MeV photons and having a helium-4 nucleus absorb about ten | summary §§2-7, originating concept note, 02-05 |  |
| 196 | of real intermediate states to climb. Helium-4 has **no bound excited state at all**. Its first | summary §§2-7, originating concept note, 02-05 |  |
| 197 | excited state is a resonance at roughly 20.21 MeV, sitting essentially at the breakup threshold, and | summary §§2-7, originating concept note, 02-05 |  |
| 200 | 03-feasibility and is not repeated here. | summary §§2-7, originating concept note, 02-05 |  |
| 204 | whose energy scales as roughly 4γ²E_laser. This is how the HIgS facility and the ELI-NP gamma beam | summary §§2-7, originating concept note, 02-05 |  |
| 218 | peak power is 100 TW at 100 elements and 500 TW at 500, and that is squarely the power range in which | summary §§2-7, originating concept note, 02-05 | 100 TW → 82, 500 TW → 82 |
| 238 | \| 1. FIBRE LASER ARRAY \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 239 | \| 100-500 elements, 10 W average each, ~1.03 um \| | summary §§3, 5, 7 and 10; compare system architecture below | 10 W → 77 |
| 240 | \| 100 fs, 100 Hz, 0.10 J per element per pulse \| | summary §§3, 5, 7 and 10; compare system architecture below | 100 fs → 80, 95, 347 |
| 246 | +---&gt;\| 2. COHERENT COMBINING STAGE \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 248 | \| \| 10 J (100 elements) / 50 J (500) per pulse \| | summary §§3, 5, 7 and 10; compare system architecture below | 10 J → 81, 89, 90, 50 J → 81, 91, 92 |
| 249 | \| \| 100 TW / 500 TW peak power \| | summary §§3, 5, 7 and 10; compare system architecture below | 100 TW → 82, 500 TW → 82 |
| 256 | \| \| 3. LASER-WAKEFIELD \| \| scattering arm \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 260 | \| \| 1.06-1.21 GeV bunch \| \| | summary §§3, 5, 7 and 10; compare system architecture below | 1.06-1.21 GeV → 239, 377, 527 |
| 267 | \| \| 4. INVERSE COMPTON SCATTERING STAGE \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 268 | \| \| head-on collision, E_gamma ~ 4 x gamma^2 x E_laser \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 273 | \| GAMMA BEAM, 20-27 MeV | summary §§3, 5, 7 and 10; compare system architecture below | 20-27 MeV → 229 |
| 278 | \| \| 5. LIQUID HELIUM-4 TARGET \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 279 | \| \| He-II ~2 K, 2.18e22 /cm3, ~1 m path \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 280 | \| \| (g,n) -&gt; He-3 + n (g,p) -&gt; H-3 + p \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 281 | \| \| reacting fraction 2.83e-3 \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 286 | \| \| 6. PRODUCT SEPARATION \| \| 7. NEUTRON SHIELDING \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 288 | \| \| + noble-gas mass \| \| 4.29e8 n/s realistic; \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 289 | \| \| spectrometry \| \| 3.03e14 n/s is the \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 290 | \| \| \| \| 1 kW ceiling, a bound \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 294 | +----+ 8. AI ALIGNMENT CONTROLLER \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 295 | \| PoC: camera -&gt; learned model -&gt; actuators, ~10 Hz \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 297 | \| two-tier graph -&gt; learned model (07 §9) \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 307 | **Blocks 1 and 2 depict the originating reference case used as the cost floor.** The | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 308 | 100-500 elements at 10 W and 0.10 J shown here are the concept note's own specification. | summary §§3, 5, 7 and 10; compare system architecture below | 10 W → 77 |
| 309 | 04-laser-array §2.4 finds 0.10 J per fibre channel to | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 310 | be roughly 100 times beyond fibre chirped-pulse amplification and recommends of order 10⁴ channels | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 311 | at ~1 mJ. The total average power is 1-5 kW in both cases, so every rate downstream of block 2 is | summary §§3, 5, 7 and 10; compare system architecture below | 1 mJ → 76, 86, 1-5 kW → 78, 156 |
| 312 | unchanged. 00-summary §3 compares both cases and records | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 317 | - **Block 3 is new and it is large.** It is not a component, it is a subsystem with its own vacuum, | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 319 | - **The camera formulation is the proof of concept, not the programme.** Block 8 shows both because | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 321 | scale, and 07-ai-control §9 shows it does not survive the scale-up, because a | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 322 | global metric carries only a 1/N share of the information about any one channel. The full array | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 323 | senses pairs directly. See 00-summary §11. | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 327 | and is one of the more interesting parts of 07-ai-control. | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 331 | \| 1, 2 Laser array and coherent combining \| 04-laser-array \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 332 | \| 3, 4 Wakefield accelerator and inverse Compton stage \| 05-gamma-source \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 333 | \| 5, 6, 7 Target, separation, neutron handling \| 06-target-and-capture \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 334 | \| 8 Alignment controller \| 07-ai-control, 08-proof-of-concept \| | summary §§3, 5, 7 and 10; compare system architecture below |  |
| 340 | These mirror section 11 of 00-summary. The reasoning column is the addition; if the | summary §11 and project board |  |
| 346 | \| Reaction channel \| ⁴He(γ,n)³He at 20.578 MeV, single-photon \| it is the only channel whose product is helium-3; the (γ,p) channel at 19.814 MeV makes tritium \| | summary §11 and project board | 19.814 MeV → 42, 52 |
| 347 | \| Multi-photon absorption \| **rejected** \| helium-4 has no bound excited state below breakup, so there is no ladder of real intermediate states to climb. 03-feasibility \| | summary §11 and project board |  |
| 348 | \| Gamma generation \| inverse Compton scattering off a laser-wakefield electron beam \| the demonstrated route to tunable quasi-monochromatic 10-30 MeV photons, and it uses the array as its driver rather than sidelining it \| | summary §11 and project board |  |
| 349 | \| Bremsstrahlung route \| **Not carried.** It does not replace inverse Compton \| a continuum needs spectral unfolding. 12 §6.4 gives an isotropic point-source reference factor of 7.83 x 10⁻³, about twice the canonical rate; actual converter collection is awaiting calculation \| | summary §11 and project board | 7.83 x 10⁻³ → 428 |
| 350 | \| Electron energy \| 1.06-1.21 GeV ideal; specify the accelerator to 1.25 GeV \| 1.06 GeV puts the backscattered photon at the 20.578 MeV threshold; 1.21 GeV puts it at 27 MeV near the cross-section peak. The Compton recoil correction adds about 1%, taking the top of the band to ~1.22 GeV, so 1.25 GeV covers the whole range with margin \| | summary §11 and project board | 1.06-1.21 GeV → 239, 377, 527, 1.25 GeV → 239, 377, 1.06 GeV → 234, 1.21 GeV → 235, 27 MeV → 235, 1.22 GeV → 238 |
| 351 | \| Target \| superfluid He-II at ~2 K \| 2.18 × 10²² /cm³ against 2.41 × 10²⁰ for 10 bar gas; three orders of magnitude in reacting fraction, and the only configuration worth designing around \| | summary §11 and project board | 2.41 × 10²⁰ → 190, 10 bar → 190 |
| 353 | \| **Channel count** \| **Cost floor:** 100-500 × 0.10 J. The roadmap retains this reference case. 04 retains route (a) as a technical recommendation \| 04-laser-array §2.4 explains the fibre pulse-energy limit. 00-summary §3 records the cost-floor decision and the dropped restaging work \| | summary §11 and project board |  |
| 354 | \| Alignment control \| learned controller; camera feedback and no wavefront sensor at proof-of-concept scale, pairwise pick-off sensing on a two-tier graph at full scale (07 §9) \| at bench scale the point of the demonstration is that commodity sensing suffices, and adding a wavefront sensor would prove a different and less interesting claim; at full scale a global metric carries only a 1/N share of the information about any one channel, so the camera formulation does not survive the scale-up \| | summary §11 and project board |  |
| 356 | \| Production mission \| **closed** (operator decision 2026-09-11); the ⁶Li route is a recorded finding \| 12-60 g/yr against ≤ 0.24 g/yr at an unreachable 100% efficiency, so the assessment stands and is worth keeping. What changed is that this programme no longer carries the requirement. 11-alternative-routes \| | summary §11 and project board | 12-60 g/yr → 261 |
| 368 | \| G-1 \| deliver a collimated gamma beam continuously tunable across **20-27 MeV** \| spans the ⁴He(γ,n)³He threshold at 20.578 MeV to the cross-section peak at 26-28 MeV \| | summary §§2, 3, 7 and 10; design requirement inputs | 20-27 MeV → 229, 26-28 MeV → 45 |
| 369 | \| G-2 \| hold the tritium-to-helium-3 branching ratio at or below roughly 1.3 : 1, by centring the beam in the recommended 25-27 MeV band and delivering a few percent FWHM or better after collimation \| 02-nuclear-physics §2.2 and §5. There is **no** photon energy at which the (γ,p) channel is closed, so this is a branching requirement and never a separation one \| | summary §§2, 3, 7 and 10; design requirement inputs | 25-27 MeV → 48, 240, 373 |
| 370 | \| G-3 \| produce a 1.06-1.21 GeV electron bunch from a laser-wakefield stage driven by the combined array, with pointing and charge stability sufficient for a repeatable ICS luminosity; specify the accelerator to 1.25 GeV so the whole band is reachable once the ~1% Compton recoil correction is applied \| 05-gamma-source, 00-summary §7 \| | summary §§2, 3, 7 and 10; design requirement inputs | 1.06-1.21 GeV → 239, 377, 527, 1.25 GeV → 239, 377 |
| 371 | \| G-4 \| maintain coherent combination of the full array at 100 Hz with residual piston phase error at or below **λ/20 RMS** (51.5 nm at 1.03 µm), target λ/40, giving a combining efficiency of 0.91 \| 04-laser-array, 00-summary §10. The proof-of-concept bench is held to the looser π/4 rad (λ/8) acceptance bar; the two are different stages, not a conflict \| | summary §§2, 3, 7 and 10; design requirement inputs | 51.5 nm → 299, 519, 0.91 → 299, 4 rad → 300 |
| 372 | \| G-5 \| hold alignment autonomously, recovering from thermal and mechanical disturbance without human intervention, for at least one hour at prototype scale \| inherited from the concept note's 20-beam scaling criterion \| | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 373 | \| G-6 \| measure delivered photon flux and spectrum absolutely, to a precision better than a factor of two \| this is the scientific deliverable, not an ancillary diagnostic. The measured discrepancy is 2.26 / 0.8 = 2.825; it does not relax the precision requirement. 02-nuclear-physics §4.3 \| | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 374 | \| G-7 \| contain a fast-neutron source term of **4.29 × 10⁸ n/s** and the associated activation. This is a modest laboratory term, of the same order as a sealed D-T generator, not a facility needing metres of concrete. The 1 kW ceiling of 3.03 × 10¹⁴ n/s is a stated bound and assumes 100% conversion and 100% absorption; it must not be used to size the enclosure \| 02-nuclear-physics §6, 06-target-and-capture, 00-summary §6 \| | summary §§2, 3, 7 and 10; design requirement inputs | 3.03 × 10¹⁴ → 126, 212 |
| 375 | \| G-8 \| detect helium-3 production as a **signal** rather than as a mass \| see below \| | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 377 | Requirement G-8 is the one that replaces the production claim, and it is worth making concrete. | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 378 | Taking the canonical realistic chain from 00-summary §4.2 - the 5 kW array, a | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 379 | laser-to-gamma conversion efficiency of order 10⁻⁴ and the liquid-target reacting fraction of | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 380 | 2.83 × 10⁻³: | summary §§2, 3, 7 and 10; design requirement inputs | 2.83 × 10⁻³ → 132, 191 |
| 383 | 5 kW / 3.297e-12 J = 1.52e15 reactions/s (the ceiling, unreachable) | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 384 | 1.52e15 x 1e-4 x 2.83e-3 = 4.29e8 reactions/s (the canonical realistic rate) | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 385 | = 3.7e13 atoms/day = 1.9e-10 g/day = 68 ng/yr | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 388 | That is under 200 picograms per day, which is nothing whatsoever as a commodity and an overwhelming | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 389 | signal for a modern noble-gas mass spectrometer, whose detection limits sit around 10⁶ to 10⁸ atoms: | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 390 | one second of beam time makes 4.3 × 10⁸ atoms. **The concept note's "photodisintegration signal | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 391 | detected" success criterion is therefore retained essentially unchanged**; only the "50-100 grams per | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 395 | **2.83 × 10⁻⁷ of the ceiling**, not the 10⁻⁹ an earlier draft stated: 10⁻⁹ was the shortfall against | summary §§2, 3, 7 and 10; design requirement inputs | 2.83 × 10⁻⁷ → 146 |
| 396 | the 50-100 g/day *target* misapplied to the ceiling. The correction is recorded in | summary §§2, 3, 7 and 10; design requirement inputs | 50-100 g/day → 145, 156 |
| 397 | 00-summary §4.2 and it changes no verdict. The efficiency chain used here is owned | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 398 | by 03-feasibility. | summary §§2, 3, 7 and 10; design requirement inputs |  |
| 402 | The originating requirement was 50-100 g/day of helium-3. Against the canonical figures that means: | summary §§4, 6, 8; closed historical requirement | 50-100 g/day → 145, 156 |
| 406 | \| 50 g/day \| 1.16 × 10²⁰ \| 381 MW \| | summary §§4, 6, 8; closed historical requirement | 1.16 × 10²⁰ → 153, 381 MW → 153 |
| 407 | \| 100 g/day \| 2.31 × 10²⁰ \| 762 MW \| | summary §§4, 6, 8; closed historical requirement | 100 g/day → 154, 2.31 × 10²⁰ → 154, 762 MW → 154 |
| 409 | A 1-5 kW array cannot supply 381 MW of absorbed gamma power, and no amount of coherent combining | summary §§4, 6, 8; closed historical requirement | 1-5 kW → 78, 156, 381 MW → 153 |
| 411 | The requirement was therefore reassigned to the route below, and on 2026-09-11 the operator closed it | summary §§4, 6, 8; closed historical requirement |  |
| 417 | \| P-1 \| produce helium-3 at 10 g/yr or better \| ⁶Li(n,α)T breeding in a 100 MW(th) VHTR, giving 12.0 g/yr at 1% neutron capture and 59.9 g/yr at 5%. 11-alternative-routes \| | summary §§4, 6, 8; closed historical requirement | 100 MW → 261, 268 |
| 418 | \| P-2 \| accept a 12.32 yr delay between production and availability \| intrinsic to the tritium decay clock; it is a working-capital problem, not a technical one \| | summary §§4, 6, 8; closed historical requirement | 12.32 → 578 |
| 419 | \| P-3 \| host the breeding blanket without compromising the reactor's safety case \| ../../vhtr/design/00-summary.md and the VHTR materials and neutronics sections \| | summary §§4, 6, 8; closed historical requirement |  |
| 428 | - [X] Per-element pulse energy. **Answered by 04-laser-array §2.4: 0.10 J per | unresolved or retained questions, not performance evidence |  |
| 430 | independently there and both land near a ~0.6 mJ ceiling, so the mJ scale is a physical bound | unresolved or retained questions, not performance evidence | 0.6 mJ → 97 |
| 431 | rather than an effort problem. The recommendation is to hold total average power at 1-5 kW and | unresolved or retained questions, not performance evidence | 1-5 kW → 78, 156 |
| 432 | let the channel count float to of order 10⁴ at ~1 mJ each. 00-summary §3 records | unresolved or retained questions, not performance evidence | 1 mJ → 76, 86 |
| 433 | the decision to retain the 100-500 element reference case as the cost floor for the roadmap | unresolved or retained questions, not performance evidence |  |
| 434 | and 10-economics. | unresolved or retained questions, not performance evidence |  |
| 438 | - [ ] Repetition rate compatibility. Laser-wakefield accelerators are typically demonstrated at 1-10 Hz | unresolved or retained questions, not performance evidence |  |
| 439 | because of gas load and target replenishment; the array specification is 100 Hz. Awaiting | unresolved or retained questions, not performance evidence |  |
| 440 | assessment in 05-gamma-source. | unresolved or retained questions, not performance evidence |  |
| 441 | - [ ] Whether the neutron produced alongside each helium-3 atom should be captured in a lithium | unresolved or retained questions, not performance evidence |  |
| 445 | absent any helium-3 claim. This is the question that decides whether the rescoping is a rescue or | unresolved or retained questions, not performance evidence |  |
| 453 | *Previous: 00-summary \| Next: 02-nuclear-physics* | unresolved or retained questions, not performance evidence |  |
