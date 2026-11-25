# He-3 Programme - Design Summary

**All key numbers consolidated. Start here.** Every figure quoted anywhere in `he3/design/` comes
from this page. If a section disagrees with this page, this page is wrong or the section is - either
way it is a defect, so report it rather than reconciling it locally.

Companion to the VHTR set's [`../../vhtr/design/00-summary.md`](../../vhtr/design/00-summary.md).

---

## 1. What this programme is

**It is a gamma-ray source and photonuclear instrument programme, built on a coherently combined
laser array whose alignment is maintained by a learned controller.**

It did not start that way. It began as a scheme to produce helium-3 by photodisintegrating helium-4,
and that mission has been assessed, reassigned and then closed outright on 2026-09-11: the energy
balance does not close, by a margin that is thermodynamic rather than technological.
[03-feasibility](03-feasibility.md) carries the argument and
[11-alternative-routes](11-alternative-routes.md) carries the route that would work, which is now a
recorded finding rather than work this programme takes on. The
production claim is the thing that failed; the array, the control problem and the gamma source it can
drive are what the programme is now for, and none of them are weakened by the failure.

Ranked by confidence that the work is worth doing:

1. **AI-driven coherent beam alignment.** An unsolved problem at scale and valuable to any coherent
   array. The current proof of concept covers the simulator, synthetic training set, trained network
   and bill of materials. The bench hardware specification is retained for reference and comes in
   under the $20k cap.
2. **A high-flux quasi-monochromatic gamma source** driven by a fibre-laser-driven wakefield stage.
3. **Measuring the ⁴He(γ,n)³He cross-section properly.** At 26.5 MeV the two laser-Compton
   active-target tables differ by 2.26 / 0.8 = 2.825.
4. **Helium-3 production.** Not by this route.

## 2. The reaction

| Quantity | Value | Note |
|---|---|---|
| Target reaction | ⁴He(γ,n)³He | helium-4 plus a photon gives helium-3 plus a free neutron |
| **(γ,n) threshold** | **20.578 MeV** | this is the reaction this programme wants |
| (γ,p) threshold | 19.814 MeV | competing channel, gives **tritium** plus a proton, not helium-3 |
| (γ,d) threshold | 23.847 MeV | second competing channel, two deuterons; isospin-forbidden for E1 |
| Energy per reaction at threshold | 3.297 × 10⁻¹² J | 20.578 MeV |
| Measured (γ,n) central values, 26-28 MeV | **0.8 mb to 2.26 mb** | Shima et al., EXFOR M0680003, 0.8 mb at 26.5 MeV, and Murata et al., EXFOR K2755002, 2.26 mb at 26.5 MeV. 2.26 / 0.8 = 2.825. [02](02-nuclear-physics.md) §4.3 |
| Working (γ,n) cross-section | **1.3 mb** | inside the measured range. Every rate table multiplies by this. It is not itself an EXFOR point |
| Absolute photon-flux and spectrum precision requirement | **better than a factor of two** | [01-overview](01-overview.md) G-6. The measured discrepancy of 2.825 does not relax this requirement |
| Recommended operating band | **25-27 MeV**, design point 26 MeV | [02-nuclear-physics](02-nuclear-physics.md) §5 |
| Products | ³He (stable) + 1 neutron | the neutron is a shielding and activation problem, not a free good |

**Two corrections to the originating concept note, both load-bearing.** It gave the threshold as
19.8 MeV and the peak cross-section as 8 mb. 19.814 MeV is the *proton* channel, which produces
tritium rather than helium-3; the helium-3 channel starts 0.76 MeV higher at 20.578 MeV. And helium-4
is anomalously *weak* in the giant dipole resonance region. The measured central values there run
from 0.8 mb to 2.26 mb, and the rate tables keep a working value of 1.3 mb inside that range. The
concept note's 8 mb sits above it: 8 / 1.3 = 6.15 against the working value, and 8 / 2.26 = 3.54
at the highest central value. Helium-4 is the most tightly bound light nucleus there is, and 8 mb
is representative of heavier nuclei. Both of the concept note's errors ran in the optimistic direction.

**There is no photon energy at which only the helium-3 channel is open.** The proton channel opens
0.764 MeV lower and stays open everywhere above it, so tritium is always co-produced and the design
variable is the tritium-to-helium-3 branching ratio, never its elimination. Section 02 estimates
roughly 5 tritium per helium-3 at 21 MeV, falling to about 1.2 near the cross-section peak, which is
the main reason the recommended band sits high rather than at threshold.

## 3. Laser array specification

**The originating array reference case stands as the cost floor.** The roadmap and economics use
that baseline. [04-laser-array](04-laser-array.md) records route (a) as an unadopted technical
recommendation for fibre. The programme closed the channel-count decision on 25 November 2026
and dropped the restaging work.

| Parameter | Reference case (cost floor) | Technical recommendation ([04](04-laser-array.md) route (a)) |
|---|---|---|
| Channel count | 100-500 | **~10,000-50,000** |
| Per-channel pulse energy | 0.10 J | **~1 mJ** |
| Per-channel average power | 10 W | ~0.1 W |
| Total average power | 1-5 kW | 1-5 kW (unchanged) |
| Repetition rate | 100 Hz | 100 Hz |
| Pulse duration | 100 fs | 100 fs |
| Array pulse energy | 10 J (100 ch) / 50 J (500 ch) | 10 J (10,000 ch) / 50 J (50,000 ch) |
| Peak power | 100 TW / 500 TW | 100 TW / 500 TW |
| Fibre feasibility | **Beyond per-channel limits** | Per-channel pulse energy is in the range assessed for fibre. Array arrangement and alignment remain unverified |

The recommended range is the channel count [04](04-laser-array.md) §2.3 already gives for the two
array energies. At the nominal ~1 mJ per channel and 100 Hz, 10,000 channels supply 1 kW, not 5 kW:

```
  10,000 × 0.001 J = 10 J
  10 J × 100 Hz = 1,000 W
  50,000 × 0.001 J = 50 J
  50 J × 100 Hz = 5,000 W
```

**Why the reference case fails.** 0.10 J in 100 fs per element is roughly 100× more pulse energy than
fibre chirped-pulse amplification delivers. Section 04 works the B-integral and facet-damage limits
independently and both land near a ~0.6 mJ ceiling, so the mJ scale is a physical bound rather than an
effort problem. Both cases have the same total average power and give the same feasibility figures.
Channel count dominates capital cost, and the alignment problem gets harder at 10⁴ independent
phases, which makes the control work more valuable.

Section 04 also records that the obvious escape - lengthening the compressed pulse - does not work:
the amplifier sees the stretched nanosecond pulse, so it relieves only the compressor, and it hurts
the wakefield stage by forcing lower plasma density and higher matched power.

| Focal intensity, reference case | 1 µm spot | 3 µm spot |
|---|---|---|
| 100 channels | 1.3 × 10²² W/cm² | 1.4 × 10²¹ W/cm² |
| 500 channels | 6.4 × 10²² W/cm² | 7.1 × 10²¹ W/cm² |

**Third correction to the concept note.** It quoted ~10²⁴ W/cm². The stated power, rep rate, pulse
duration and a diffraction-limited 1 µm spot give 1.3 × 10²² W/cm², about 80× lower. The N² framing is
the likely source: coherent combination multiplies *peak intensity* by N² relative to a single beam
filling the same aperture, but it multiplies *available power* only by N. Both statements are true and
only the second constrains the energy budget.

## 4. Production rate

### 4.1 Absolute ceiling

Assumes **100% conversion of laser light into threshold-energy gammas and 100% of those gammas causing
a reaction**. Neither is approachable; this is a bound, not an estimate.

| Gamma power at threshold | Reactions/s | He-3 out |
|---|---|---|
| 1 kW | 3.03 × 10¹⁴ | 0.131 mg/day (0.048 g/yr) |
| 5 kW | 1.52 × 10¹⁵ | 0.656 mg/day (0.240 g/yr) |

### 4.2 Realistic rate

Chain: array average power × laser-to-gamma conversion × target reacting fraction, into a liquid
He-II target (reacting fraction 2.83 × 10⁻³).

| Array | Conversion | Reactions/s | He-3 out |
|---|---|---|---|
| 1 kW | 10⁻⁴ | 8.58 × 10⁷ | 1.36 × 10⁻⁸ g/yr (13.6 ng/yr) |
| **5 kW** | **10⁻⁴** | **4.29 × 10⁸** | **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)** |
| 5 kW | 10⁻⁵ | 4.29 × 10⁷ | 6.78 × 10⁻⁹ g/yr (6.8 ng/yr) |

**The 5 kW, 10⁻⁴ row is canonical.** Every "realistic rate" anywhere in this set means 4.29 × 10⁸
reactions/s and 6.78 × 10⁻⁸ g/yr unless it says otherwise.

**Correction, recorded because it was wrong in this set's first draft.** Several sections stated the
realistic output as "~10⁻⁹ of the ceiling", giving 0.24 ng/yr and 3.03 × 10⁵ reactions/s. That applied
the shortfall against the 50-100 g/day *target* to the *ceiling* instead, which is the wrong
denominator and wrong by a factor of about 280. The realistic rate is **2.83 × 10⁻⁷ of the ceiling**.
The verdict does not move: the shortfall against the target is unchanged at 2.7 × 10¹¹.

### 4.3 Against the originating target

| Target | Reactions/s needed | Gamma power absorbed at threshold |
|---|---|---|
| 50 g/day | 1.16 × 10²⁰ | **381 MW** |
| 100 g/day | 2.31 × 10²⁰ | **762 MW** |

A 1-5 kW array is short of its own stated 50-100 g/day target by a factor of roughly 10⁵ **at the
thermodynamic floor**, before any efficiency, and by **2.7 × 10¹¹** at the canonical realistic rate.
That canonical shortfall is computed at the 1.3 mb working value. At the upper measured central
value, 2.26 mb, the same shortfall and the labelled optimistic case (a conversion efficiency of
10⁻² in [03-feasibility](03-feasibility.md)) are:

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

The 2.76 mb line adds Murata's statistical 0.25 mb and positive systematic 0.25 mb in a straight
line as a sensitivity envelope, not a combined confidence interval. The headline figure stays 2.7 × 10¹¹.

### 4.4 Conversion efficiency: which figure is canonical

**10⁻⁴ is the canonical optimistic bound and is what the rate table above uses.** Section
[05-gamma-source](05-gamma-source.md) §6.2 carries an illustrative calculation landing near
**10⁻⁵**, an order of magnitude worse, and section 05's own ceiling with every improvement applied is
10⁻⁴ to 10⁻³. So 10⁻⁴ should be read as the best defensible case rather than an expectation. Where a
section needs the pessimistic case, use the 10⁻⁵ row and say so. The 10⁻² figure that appears as an
optimistic row in [03-feasibility](03-feasibility.md) Part 2 is above section 05's own ceiling and is
retained only as an upper bound on the argument, not as a physical estimate.

## 5. Target interaction

| Configuration | Number density | Path | Fraction of gammas reacting |
|---|---|---|---|
| He-4 gas, 10 bar, 300 K | 2.41 × 10²⁰ /cm³ | 10 cm | 3.14 × 10⁻⁶ |
| **Liquid He-4 (He-II, ~2 K)** | **2.18 × 10²² /cm³** | 100 cm | **2.83 × 10⁻³** |
| Liquid He-4 (He-I, 4.2 K, 1 atm) | 1.88 × 10²² /cm³ | 100 cm | 2.44 × 10⁻³ |

Computed as n·σ·L at the working value σ = 1.3 mb. Liquid helium-4 buys three orders of magnitude and is the only
target configuration worth designing around.

**The canonical target is superfluid He-II at about 2 K, not normal liquid at 4.2 K.** An earlier
draft of this page carried the density 2.18 × 10²² /cm³ under a "4.2 K" label, which was wrong: that
density is 0.145 g/cm³, which is He-II below the lambda point. Normal liquid at 4.2 K and one
atmosphere is 0.125 g/cm³, or 1.88 × 10²² /cm³. The value was right and the label was not, so every
figure derived from 2.18 × 10²² stands. Running as He-II is in any case the better choice on its own
merits, for the heat-transport and isotope-separation reasons set out in
[06-target-and-capture](06-target-and-capture.md); the cost is a pumped-helium refrigerator at 2 K
rather than 4.2 K.

## 6. Neutron source term

One neutron per reaction, so the neutron rate equals the reaction rate.

| Case | Neutron rate | Use it for |
|---|---|---|
| 1 kW ceiling | 3.03 × 10¹⁴ n/s | stating the bound only |
| 5 kW ceiling | 1.52 × 10¹⁵ n/s | stating the bound only |
| **Canonical realistic** | **4.29 × 10⁸ n/s** | **shielding, activation, facility design, detection** |

**Size the facility against the realistic rate, not the ceiling.** The ceiling assumes 100% conversion
and 100% absorption and describes a source that will not exist. A 4.29 × 10⁸ n/s source is a modest
laboratory term, not the 2 m of concrete a 3 × 10¹⁴ n/s source would need, and it should not be
tabulated alongside sealed D-T generators and research reactors as though it were comparable to them.
Section 06 already makes the analogous correction for beam heating, where the realistic deposit is
about 20 mW rather than 200 W; the same correction applies to neutrons.

This cuts both ways and the sceptical direction is the honest one: at 4.29 × 10⁸ n/s the reaction is
still comfortably detectable by neutron counting, so the *physics experiment* works even though the
factory does not.

## 7. The missing subsystem: a GeV electron accelerator

Reaching 20-27 MeV photons from a 1.03 µm laser by inverse Compton scattering needs relativistic
electrons, because the backscattered photon energy goes as ~4γ²E_laser.

| Photon target | Lorentz factor γ | Electron beam energy |
|---|---|---|
| 20.578 MeV (threshold) | 2,067 | **1.06 GeV** |
| 27 MeV (near cross-section peak) | 2,368 | **1.21 GeV** |

These are the ideal two-body values. Including the Compton recoil correction raises the required
electron energy by about 1%, so the top of the band sits nearer 1.22 GeV. **The canonical envelope is
therefore 1.06-1.21 GeV ideal, and an accelerator for this programme should be specified to 1.25 GeV
so the whole 20.578-27 MeV band is reachable with margin.** The recommended 25-27 MeV operating band
is 1.16-1.21 GeV ideal, about 1.18-1.22 GeV with recoil.

The originating architecture diagram showed the infrared-to-gamma step as a single block labelled
"Compton backscatter converter", as though it were an optical component. It is a GeV-class particle
accelerator, and it dominates the cost, footprint and complexity of the whole system.

**This is also where the programme's strongest idea lives.** The array's 100-500 TW peak power is
squarely in laser-wakefield-acceleration territory, and a laser-wakefield stage can reach 1 GeV in
centimetres rather than the tens of metres a conventional linac needs. That makes the coherently
combined fibre array not an incidental power source but the correct driver, which is precisely the
rationale of the ICAN and XCAN programmes.

## 8. Comparison: the route that actually works

All laser figures below are the **5 kW** case, for consistency.

| Route | Yield | Maturity |
|---|---|---|
| Laser photodisintegration, ceiling | 0.240 g/yr at unreachable 100% efficiency | concept |
| Laser photodisintegration, realistic | **6.78 × 10⁻⁸ g/yr (68 ng/yr)** | concept |
| **Li-6(n,α)T → ³He in a 100 MW(th) VHTR** | **12-60 g/yr** at 1-5% neutron capture | established physics, engineering problem |
| Tritium decay from weapons stockpiles | current world supply, single-kg/yr scale, declining | existing, not expandable |

The lithium route is **50 to 250×** the laser route's unreachable ceiling and **eight to nine orders of
magnitude** above its realistic rate. It is the strongest option in this repository.

**It is still not a fusion-fuel supply.** A D-³He plant needs of order 90 kg of helium-3 per GWe-year
([01-overview](01-overview.md) §1.4). At 12 g/yr a 100 MW(th) VHTR supplies 1.3 × 10⁻⁴ of one
GWe-year, so fuelling a single gigawatt-electric D-³He plant would take about **7,500** such reactors
at 1% capture, or about **1,500** at the 5% case section 11 itself calls unaffordable. The lithium
route addresses the existing instrumentation-scale market for helium-3. It does not address fusion.

## 9. Economics reference values

One set of figures, so sections 10 and 11 cannot tell different stories.

| Quantity | Canonical value | Note |
|---|---|---|
| He-3 market price | $1,000-2,000 per litre at STP | 0.135 g/litre, so **$7,400-14,900/g** |
| He-3 working reference | **~$10,000/g** | approximate and volatile; does not change any verdict. **Quote this, or the band above it, and never a per-litre figure outside $1,000-2,000** |
| Electricity price | **$50/MWh** sale price | the VHTR's ~$88/MWh LCOE is a **cost**, never a revenue |
| Reference proof-of-concept bench | **$16,700** hardware | 08's itemised BOM including the piezo stage; cap $20,000 |
| Lunar regolith grade | 4-10 ppb by mass in mature mare | **100-250 t of regolith per gram** at full recovery |

The concept note's "~$12,000" bench figure is superseded: its eight rows sum to $12,200 and omit fine
phase actuation entirely, without which the experiment cannot demonstrate phase locking at all. See
[08-proof-of-concept](08-proof-of-concept.md) §5.

## 10. Phase and delay criteria

Phase and delay are **separate quantities with separate bars**, and the sensor that measures one does
not see the other. Nothing here is in conflict and none of it should be quoted without saying which
bar it is.

### 10.1 Phase

| Bar | Value | Applies to |
|---|---|---|
| **Full-system combining requirement** | **λ/20 RMS** (51.5 nm at 1.03 µm), target λ/40 | the 100-500 or 10⁴ channel array; gives 0.91 combining efficiency |
| **Reference bench acceptance** | **< 1 rad RMS, target π/4 rad (λ/8)** | the 5-10 beam bench in [08](08-proof-of-concept.md) |
| **Per-edge sensing requirement** | **0.222 rad RMS (λ/28)** | each pairwise interferogram in the two-tier sensing graph of [07](07-ai-control.md) §9.4 |

The third bar is derived from the first, not independent of it. Measurement errors accumulate as √d
along a sensing graph of depth d, so the topology sets how good each individual measurement has to be:
a depth-2 hierarchy needs λ/28 per edge, a single-reference star needs λ/20, and a chain of 500 would
need λ/447, which is why [07](07-ai-control.md) §9.4 disqualifies chaining outright.

**The sensing topology and its photon budget**, from [07](07-ai-control.md) §9. These are the figures
the per-edge bar above depends on, so they belong here rather than only in the section.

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
| Recommended topology | **14 clusters of 19 and 13 of 18, graph depth 2**, 1,121 edges instrumented | §9.4, §9.6 |
| Routed top-tier edges carrying non-common-path error | **26** | §9.6 |
| All-neighbour edges on the compact 500-site aperture | **1,422** (923 closure loops) | §9.5 |

**The 3N nearest-neighbour count in §9.5 is the interior formula, not the recommended graph.** It is
exactly 1,500. The compact 500-site aperture has 1,422 edges and 923 closure loops. The 27-cluster
topology instruments 1,121 edges and has no top-tier closures. The 20.3-photon figure is the
shot-noise bound: using the 1280SCICAM v6 brochure's maximum read noise of 45 electrons at 20 °C,
the unit-visibility shot-plus-read-noise model gives 213.1 detected electrons per sample. That model
omits dark-current noise, background and estimator losses. Visibility loss at the worked points in
§9.7 stays in the tens of photons, and the per-edge error a real bench achieves is unmeasured.
The phase bars in the table above do not move. Pixel count alone does not validate the one-row-per-edge
optical layout, and edge count alone does not establish the least-squares noise improvement.

The candidate sensor specifications are published values from Princeton Infrared Technologies'
[1280SCICAM brochure, 3110-0006 v6, 30 January
2020](https://s3.amazonaws.com/jo.www.bucket/princetonirtech/ckeditor_assets/data/76/3110-0006_1280scicam_v6.pdf),
not measured performance of an acquired camera. The format covers 1,121 edges only under the
one-row-per-edge assumption; cross-talk, row separation, bad pixels and the optical layout remain
unverified. The 93 frames/s rate does not guarantee a frame for every 100 Hz shot.

### 10.2 Delay

Two delay requirements, both of order **10 fs RMS**, both equal to **3 µm of optical path**, and both
arising from the same cause: a tenth of the 100 fs pulse duration. They constrain different things and
conflating them is a defect.

| Bar | Value | Applies to |
|---|---|---|
| **Inter-channel group delay** | **~10 fs RMS (3 µm of OPD)** | envelope arrival time between the array's own channels; [04](04-laser-array.md) §3.2, [07](07-ai-control.md) §2.1 |
| **Inter-arm timing jitter** | **~10 fs RMS (3 µm of OPD)** | differential path drift between the drive and scatter arms at the interaction point; [05](05-gamma-source.md) §5.4 |

**Group delay is not a looser version of the piston bar.** It is 60× looser in absolute path terms,
and that comparison misleads: piston is the carrier phase modulo 2π, group delay is the absolute
envelope arrival time. A channel can be perfectly piston-locked and still be 500 fs late.

The companion figure to both is the **68.0 µm synthetic wavelength** of the pulse spectrum's two edges,
which is the unambiguous range of the dispersed pairwise read proposed in [07](07-ai-control.md) §9.7.
It exceeds the 30 µm envelope length, so it covers the fringe-order ambiguity. It is a proposal rather
than a specification, and it does **not** substitute for the 10 fs RMS requirement: it says which
fringe order you are in, not that the envelopes have been brought together.

## 11. Key decisions made

| Topic | Decision |
|---|---|
| Programme mission | Gamma-ray source and photonuclear instrument |
| Production mission | **Closed** (operator decision 2026-09-11). The Li-6 breeding route of §11 is a recorded finding, not work this programme takes on |
| Reaction channel | ⁴He(γ,n)³He at 20.578 MeV, single-photon, not multi-photon. **Under review**: [13](13-neutron-free-routes.md) finds two neutron-free alternatives, one of them 364x faster and needing no accelerator |
| Multi-photon absorption | **Rejected.** He-4 has no bound excited state below breakup; there is no ladder to climb |
| Operating band | 25-27 MeV, design point 26 MeV |
| Tritium co-production | Unavoidable; managed as a branching ratio, never eliminated |
| Gamma generation | Inverse Compton scattering off a laser-wakefield electron beam |
| Bremsstrahlung route | **Not carried.** It does not replace inverse Compton |
| Electron energy | 1.06-1.21 GeV ideal; specify the accelerator to 1.25 GeV |
| Target | Superfluid He-II at ~2 K (2.18 × 10²² /cm³); gas targets are three orders of magnitude worse |
| Array architecture | Coherently combined, tiled aperture, actively phase-locked |
| **Channel count** | **Cost floor:** 100-500 × 0.10 J. The roadmap retains this reference case. [04](04-laser-array.md) retains route (a) as a technical recommendation |
| Alignment control | Learned controller. Camera feedback and no wavefront sensor at PoC scale; **pairwise pick-off sensing on a two-tier graph at full scale**, because a global metric carries only a 1/N share of the information about any one channel. [07](07-ai-control.md) §9 |

## 12. Intensity, temperature and the commercial ceiling

From [12-intensity-limits](12-intensity-limits.md). These are the figures that section introduces and
they exist nowhere else in the set.

**Focusing.** On-axis Airy irradiance I₀ = (π/4) P / (λ² (f/#)²), which at f/1 and 1.03 µm is
7.4 x 10⁷ W/cm² per watt of peak power. A real system with adaptive optics lands a **factor of 2 to 4
below** that, inferred from the 2021 world record.

| Benchmark | Value |
|---|---|
| World intensity record (CoReLS, 2021) | (1.1 ± 0.2) x 10²³ W/cm², f/1.1, 1.1 µm FWHM, **at 0.1 Hz** |
| Schwinger intensity (single plane wave) | 2.32 x 10²⁹ W/cm² |
| Record as a fraction of Schwinger | 4.7 x 10⁻⁷ |

**The commercial array.** 100 x TRUMPF Dira 1000-1 at 500 mJ and 1 kHz, tiled aperture, f/1,
combining efficiency 0.6. This is [04-laser-array](04-laser-array.md) route (b) quantified, and it is
buildable from catalogue parts today.

| Parameter | Value |
|---|---|
| Peak power | 8.3 x 10¹³ W |
| **Focused intensity** | **3.7 x 10²¹ W/cm²** |
| Array average power | 50 kW |
| Array aperture | 36 to 53 cm, focused by an OAP of the same diameter |
| Against the 2021 record | **30x lower intensity, 10⁴x higher shot rate** |

**Temperature at the focus.** a₀ = 0.854 sqrt(I λ² / 10¹⁸); T_pond = m_e c² [sqrt(1 + a₀²/2) - 1],
which is the conservative of the two forms in the literature and the one this set quotes.

| Focused intensity | a₀ | T_pond | In kelvin |
|---|---|---|---|
| 3.7 x 10²¹ W/cm² (100 commercial channels) | 53.5 | **18.83 MeV** | 2.2 x 10¹¹ K |
| 2.2 x 10²² W/cm² (reference case, 500 ch, η = 0.6) | 130.5 | 46.63 MeV | 5.4 x 10¹¹ K |

**The temperature is sufficient and the rate is not.** 18.83 MeV sits just under the 20.578 MeV
threshold and the 500-channel case clears it outright, so the originating thermal intuition is
vindicated. The shortfall is entirely in rate, which is fixed by average power, which is the one
quantity coherent combination cannot increase.

**Direct bremsstrahlung, costed, and not carried.** Laser to hot electrons (0.30) to thick-target
bremsstrahlung (0.50), of which the fraction of energy above threshold is exp(-E_th / T_hot). That
chain, using the working photon-energy and constant-cross-section approximations and letting every
above-threshold photon traverse 1 m of liquid, is about 260x the canonical inverse Compton rate.
[12](12-intensity-limits.md) §6.4 derives an illustrative isotropic point source at the entrance
of the 1 m, 20 mm bore, with path-weighted collection 7.83 x 10⁻³. The actual converter's
energy-resolved collection and delivered rate are awaiting calculation; a broad source is not
necessarily isotropic.

| Route, at 5 kW average power | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|
| Inverse Compton, canonical (§4.2) | 4.29 x 10⁸ | 6.78 x 10⁻⁸ g | 2.7 x 10¹¹ |
| Bremsstrahlung, isotropic point-source reference in that cell | 8.77 x 10⁸ | 1.39 x 10⁻⁷ g | 1.28 x 10¹¹ |

**About 2x the canonical rate under the isotropic reference, with the production verdict
unchanged.** The continuum requires spectral unfolding rather than a directly swept line, which is
why §11 does not carry the route. The p-wave model with equal channel normalisations and a shared
dipole envelope gives a continuum tritium-to-helium-3 ratio of 1.15, against about 1.2 on the
26 MeV line (§6.5 of that section). Neither is a measured branching ratio; the continuum result
also omits energy-dependent collection.

## 13. Neutron-free routes and array electrical supply

From [13-neutron-free-routes](13-neutron-free-routes.md) and
[04-laser-array](04-laser-array.md) §4.5. Thresholds are nuclear data computed from AME atomic
masses; everything else is an estimate.

**The current route cannot be made neutron-free.** ⁴He(γ,n)³He yields one neutron per reaction by
construction, and the ⁴He(γ,p)³H channel opens 0.764 MeV lower, so a helium-4 target has no clean
window in either neutron or tritium.

**Two neutron-free routes exist.**

| Route | Threshold or Q | Products | Neutron | Tritium |
|---|---|---|---|---|
| ⁷Li(γ,t)⁴He, operated in a window | 2.468 MeV, window closes at 7.251 MeV | ³H then ³He, plus ⁴He | **none in the window** | product |
| **⁶Li(p,α)³He** | **Q = +4.020 MeV, exothermic** | **³He + ⁴He** | **none** | **none** |
| ⁶Li(γ,t)³He, two ³He per photon | 15.794 MeV | ³He + ³H then ³He | ⁶Li(γ,n)⁵Li opens at 5.665 MeV | product |

**Supporting thresholds, all computed:** ⁷Li(γ,n)⁶Li 7.251 MeV, ⁶Li(γ,d)⁴He 1.474 MeV,
⁶Li(γ,n)⁵Li 5.665 MeV, ⁶Li(p,n)⁶Be 5.920 MeV lab, **⁷Li(p,n)⁷Be 1.880 MeV lab**,
⁶Li(n,α)³H Q = +4.783 MeV.

**⁶Li(p,α)³He rate.** σ ≈ 200 to 250 mb from S(0) = 3.52 MeV·b, about 180x the 1.3 mb working value of the current
route. Thick-target yield 3.0 x 10⁻⁴ per 3 MeV proton in enriched ⁶Li metal.

| Configuration | TNSA η | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|---|
| **5 kW array** | **5%** | **1.56 x 10¹¹** | **2.47 x 10⁻⁵ g** | **7.4 x 10⁸** |
| 50 kW array | 5% | 1.56 x 10¹² | 2.47 x 10⁻⁴ g | 7.4 x 10⁷ |

**364x the canonical inverse Compton rate at equal average power, the highest laser-route figure in
this repository, and the verdict is unchanged.** 2.47 x 10⁻⁵ g/yr is about 25 cents of product per
year at the §9 working reference of $10,000/g, and 18 to 37 cents across the $7,400-14,900/g band. The
Li-6 breeding route remains better by five orders of magnitude.

**Neutron-free operation requires a band-limited source**, which disqualifies the bremsstrahlung
continuum of §12 for this mission and reinstates inverse Compton scattering.

**The array's design focus is 60x too intense for the proton route.** TNSA proton spectra are
quasi-exponential with a slope of order the hot-electron temperature, so focal intensity sets the
proton spectrum, and ⁶Li(p,n)⁶Be at 5.920 MeV caps it. Fractions are 1 - exp(-E_th / T_p) with T_p
taken as T_hot.

| Configuration | Focused intensity | a₀ | T_hot | Protons below 5.920 MeV |
|---|---|---|---|---|
| 100 channels combined, f/1 | 3.7 x 10²¹ W/cm² | 53.5 | 18.83 MeV | 27% |
| **One channel at 500 mJ and f/1, or the array at f/7.8** | **6.2 x 10¹⁹ W/cm²** | **6.9** | **2.04 MeV** | **95%** |

Correcting it is optically free, being a longer focal length, and costs about 30% of the yield per
unit beam energy through the softer spectrum plus an unquantified fall in TNSA conversion efficiency.

**Coherent combining is not required by the proton route.** It buys radiance (§12), and this route
wants average power while actively not wanting focal intensity, so the array reduces to N independent
lasers on a common target. That removes helium-3 production as a justification for the phase control
of §07 but not the gamma-source mission of §03, which still requires it.

**Expressed as a current the array is a sub-milliamp proton source**, 83 µA at 5 kW and 833 µA at
50 kW, against 61.7 kA at 3 MeV needed for 50 g/day. A 1 mA radio-frequency quadrupole reaches
2.96 x 10⁻⁴ g/yr and so outproduces the 50 kW array. The route costs 10 GeV of beam energy per
helium-3 atom whatever supplies the protons, which is why the source choice moves the instrument and
not the verdict.

**Array electrical supply.** The pulsed-power question is decided by pulse period divided by
upper-state lifetime (Yb:YAG, 0.95 ms). At 1 kHz that ratio is 1.05, so CW diode pumping is
near-optimal and the mains load is smooth.

| | Value |
|---|---|
| Ratio for the array at 1 kHz | 1.05, **no capacitor bank** |
| Ratio for NIF | 3.8 x 10⁶, ~400 MJ bank |
| Wall-plug efficiency, thin-disk CPA | 10 to 16.5% |
| **100-channel facility, heads plus chillers** | **387 to 650 kW**, 559 to 938 A at 400 V three-phase |
| Optical energy stored per channel | ~1.7 J in the Yb:YAG upper level, refilled by ~1.7 kW of pump |

The binding requirement is power **quality**, not quantity: pump current ripple feeds directly into
optical phase against a λ/20 = 51.5 nm budget.

## 14. The surviving mission

From [14-surviving-mission](14-surviving-mission.md) and [03-feasibility](03-feasibility.md) Part 5.
Facility figures are published specifications; everything else is an estimate.

**The mission is a gamma source, and the gamma beam is the product.** Tunable, quasi-monochromatic,
polarised, 1-30 MeV, from inverse Compton scattering off a 1.06-1.21 GeV wakefield electron beam. Two
things survive the assessment and they differ in kind: the learned alignment control of §7 survives
unconditionally because it serves any phase-locked array, and the gamma source survives as the thing
the programme should be about.

**Gamma flux, and the order of magnitude the set has not closed.**

| Case | Laser to gamma | Gamma power at 5 kW | Flux at 20.578 MeV |
|---|---|---|---|
| **Canonical, optimistic** | **10⁻⁴** | **0.5 W** | **1.5 x 10¹¹ γ/s** |
| §6.2 illustrative, this machine | 4.1 x 10⁻⁵ | 0.05 W | 1.5 x 10¹⁰ γ/s |
| §6.2 again, collimated to 1% bandwidth at 100 Hz | - | - | **2.5 x 10⁷ γ/s** |

**Against the two facilities that define the field:** HIgS at TUNL delivers about 3 x 10¹⁰ γ/s near
10 MeV across 1-100 MeV and runs roughly 1,500 hours a year; ELI-NP's VEGA system is specified at
1-19.5 MeV, better than 0.5% relative bandwidth, above 95% linear polarisation and spectral density
above 5 x 10³ photons/eV/s. **The plausible range for this design brackets the record rather than
clearing it**, and total flux is not spectral density. The collimated row is the only spectral-density
figure the set holds, it sits three orders below HIgS, and nothing carries it to the array's operating
point. §14 Open questions.

**The differentiator is footprint, not flux.** A wakefield stage reaches 1 GeV in centimetres where a
storage ring or an RF linac needs a hall, so the claim is university-scale delivery of
national-facility performance. No laser-wakefield-driven Compton source is a user facility anywhere,
which is the opportunity and the risk in one sentence.

**Applications, ranked, unchanged from §03 Part 4.**

| Rank | Application | Band | Binding constraint |
|---|---|---|---|
| 1 | Photonuclear cross-section measurement | 8-30 MeV | none serious; it is what the instrument is for |
| 1b | Nuclear astrophysics, the gamma process | 5-15 MeV | same measurement, better-defined demand |
| 2 | Nuclear resonance fluorescence assay | 2-8 MeV | average flux limits scan throughput |
| 3 | Photofission studies | 6-20 MeV | actinide licensing, not the beam |
| 4 | Medical isotope production | 12-25 MeV | **five orders short**; photonuclear route is 3,700x below fission |

**The market is sized in facilities, not units.** The customers are national nuclear data programmes,
university groups and safeguards agencies, and the funding model is institutional rather than
commercial. The applied markets that are genuinely commercial, NRF portals and medical isotopes, are
both gated on average flux this design does not have.

## 15. Kilogram-scale closure

The figures that close the production question at fusion-fuel scale, from
[15-kilogram-scale-closure](15-kilogram-scale-closure.md). Section 8 compares the routes with each
other; this compares the best of them with what a customer actually needs.

| Quantity | Canonical value | Note |
|---|---|---|
| D-³He fuel demand | **90 kg of ³He per GW(e)-yr** | [01-overview](01-overview.md) §1.4 |
| Mission band tested | **3 to 30 kg/yr** | fuels 33 to 333 MW(e) of D-³He plant |
| Tritium decay constant | **0.0563 /yr** | from ln2 over the 12.32 yr half-life; nuclear data |
| Mean tritium holding time | **17.8 yr** | the reciprocal of the decay constant |
| Tritium held at the mission floor | **53.4 kg** | at 3 kg/yr. ITER's whole site licence is about 4 kg |
| D-D fusion power for the mission floor | **22.2 MW** | at a gain equivalent to Q(D-T) of 17.5, so circular |
| ⁶Li(p,α)³He beam cost | **10.6 GeV per atom** | thick-target yield near 10⁻⁴; 32 GW for 3 kg/yr |
| World helium stream processed for 3 kg/yr | **14%** | at a 10⁻⁶ helium-3 abundance; over 100% at 10⁻⁷ |

Tritium held in kg is the helium-3 production rate in kg/yr multiplied by 17.8, because the two
nuclides share a molar mass of 3.016 g/mol to four figures.

**No route in this repository reaches the mission band**, and extraction from natural helium is the
only origin that touches it. The closure is categorical rather than technological: the tritium routes
are bounded by the decay constant, which is a weak-interaction property that no machine architecture,
hybrid or applied field alters.

## 16. Hafnium isomer propulsion

The figures that close the hafnium-178m2 rocket, a considered idea recorded as disproved in
[16-hafnium-isomer-propulsion](16-hafnium-isomer-propulsion.md). The isomer data are nuclear data; the
rest is arithmetic on them.

| Quantity | Canonical value | Note |
|---|---|---|
| Isomer excitation energy | **2.446 MeV** | spin 16⁺, half-life 31 yr; nuclear data |
| Energy stored | **1.33 GJ/g** | about 317 kg of TNT per gram |
| Gap to one 1.03 µm laser photon | **2.03 × 10⁶** | 1.204 eV per photon; plus a spin gap of 16 units |
| Natural line width | **4.66 × 10⁻²⁵ eV** | from the 31 yr half-life; why stimulated emission fails |
| Fraction of rest mass released | **1.476 × 10⁻⁵** | 2.446 MeV over 1.6575 × 10⁵ MeV |
| **Specific impulse, ideal directed photon exhaust** | **451 s** | 4,425 m/s effective exhaust velocity; equal to hydrogen-oxygen |
| Thrust advantage of matter at 10 km/s over photons | **6.0 × 10⁴** | 2c/v at equal exhaust power |
| Spontaneous decay power | **0.939 W/g** | about 1.6 times plutonium-238 |
| Radioisotope thermal rocket thrust | **0.23 N/kg** | per kilogram of isomer, at an assumed 8 km/s exhaust speed and 100% conversion |

**The idea fails three times over**: the array cannot charge the isomer, the release cannot be
triggered or directed, and a perfectly directed photon exhaust would still only match a chemical
engine. The version that works in principle absorbs the gammas in hydrogen, needs no trigger, and is
beaten by a fission reactor doing the same job.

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
| 08 | [Proof of Concept](08-proof-of-concept.md) | Simulator, synthetic training set, trained network and bill of materials. The bench specification and test criteria are retained for reference. |
| 09 | [Roadmap](09-roadmap.md) | Reference staged path and the decision gate |
| 10 | [Economics](10-economics.md) | Budget, cost per gram, the gamma-source framing |
| 11 | [Alternative Routes](11-alternative-routes.md) | Li-6 breeding, VHTR coupling, spallation, lunar regolith |
| 12 | [Intensity Limits](12-intensity-limits.md) | What superposition buys, the focusing ceiling, the commercial laser survey, the temperature question |
| 13 | [Neutron-Free Routes](13-neutron-free-routes.md) | Why the current route cannot be clean, the Li-7 window, and the proton route that needs no accelerator |
| 14 | [The Surviving Mission](14-surviving-mission.md) | What the gamma source is for, why inverse Compton, the applications and the market |
| 15 | [Kilogram-Scale Closure](15-kilogram-scale-closure.md) | The 3-30 kg/yr mission, the four origins of a helium-3 nucleus, and why none of them reaches it |
| 16 | [Hafnium Isomer Propulsion](16-hafnium-isomer-propulsion.md) | A considered idea, disproved: why a laser-triggered hafnium-178m2 gamma rocket fails three times over |
| - | [References](../references.md) | Nuclear data, coherent combining, wakefield sources |

---

**Document status:** living document, updated as assessment progresses.
**Design performance and cost figures on this page are estimates awaiting validation.** Nuclear
data, including the reaction thresholds and measured cross-section range, and published equipment
specifications are identified above. Derivations are in the sections; the arithmetic behind the rate
and accelerator figures is reproducible from the inputs given here.
