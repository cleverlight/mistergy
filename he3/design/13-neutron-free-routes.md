# He-3 Programme - 13 Neutron-Free Routes

The reference reaction, ⁴He(γ,n)³He, releases one free neutron per reaction. Shielding, activation and decommissioning therefore form part of the facility assessment.

Could the programme avoid producing free neutrons? **Two candidate reactions emit no neutron directly.** Neither establishes neutron-free operation. The lithium-7 photon window remains unverified, and competing reactions in the proton target could still produce neutrons.

It does not change the production verdict. Nothing does; see [03-feasibility](03-feasibility.md) and §5 below.

---

## 1. Why the current route cannot be made clean

| Channel | Separation energy | Products | Neutron? |
|---|---|---|---|
| ⁴He(γ,n)³He | 20.578 MeV | ³He + n | **yes, it is the reaction** |
| ⁴He(γ,p)³H | 19.814 MeV | ³H + p | no, but gives tritium not helium-3 |

The proton channel has a separation energy 0.764 MeV **lower** and its stationary-target photon threshold is also lower after recoil is included. The neutron-channel photon threshold is about 20.635 MeV, rather than its 20.578 MeV separation energy. Thus the proton channel is open whenever the helium-3 channel is open: a helium-4 target has no neutron-free or tritium-free operating window. [00-summary](00-summary.md) §2 records the distinction between separation energy and photon threshold.

The neutron yield is one per reaction by definition. At the canonical rate of 4.29 x 10⁸ reactions/s that is 4.29 x 10⁸ n/s, which [06-target-and-capture](06-target-and-capture.md) treats as a shielding problem. The neutrons can also activate the surrounding structures, and [section 06](06-target-and-capture.md) records that the target rate alone cannot predict the activated inventory.

**So the question is not how to shield the neutron. It is which nucleus to point the machine at.**

---

## 2. A possible photonuclear window in lithium-7

The values below are separation energies computed from AME atomic masses, not stationary-target photon thresholds. Recoil raises the photon threshold; a precision source plan must calculate it for each channel. The values reproduce the helium-4 separation energies in [00-summary](00-summary.md) §2.

| Channel | Separation energy | Products |
|---|---|---|
| **⁷Li(γ,t)⁴He** | **2.468 MeV** | **³H + ⁴He** |
| ⁷Li(γ,n)⁶Li | 7.251 MeV | first neutron channel |
| ⁷Li(γ,d)⁵He | 9.460 MeV | ⁵He is unbound and emits a neutron |
| ⁷Li(γ,p)⁶He | 9.974 MeV | |

**Between the 2.468 and 7.251 MeV separation-energy values, the triton channel is the only particle channel listed as energetically available by this mass comparison.** Those values do not define exact incident-photon operating endpoints: recoil-corrected thresholds are higher and are not tabulated here. The triton beta-decays to helium-3 with a 12.32 year half-life. A neutron-free operating window requires a channel-by-channel threshold and source-spectrum calculation before it can be claimed.

The separation energies differ by about 4.78 MeV. The usable bandwidth remains unknown.

The comparison raises three points.

- **The separation energies differ.** The comparison uses 20.578 MeV and 2.468 MeV as energy scales. Stationary-target photon thresholds also include recoil. A lower energy scale alone does not establish the feasibility of this variant.
- **It uses the cheap isotope.** Lithium-7 is 92.4% of natural lithium and is the residue left over after lithium-6 enrichment, which the [11-alternative-routes](11-alternative-routes.md) breeding route consumes. The two routes in this repository want opposite ends of the same separation plant.
- **Source spectrum.** The neutron channel opens at its recoil-corrected photon threshold, above the 7.251 MeV separation energy. The broad spectrum considered in [section 12](12-intensity-limits.md) §6 extends into the neutron channel. A narrower source would still need a check of its full spectrum against all neutron-producing channels.

If a recoil-corrected photon window is confirmed, the product is tritium, so it would require decay storage and recovery. This is the same general route considered in [11-alternative-routes](11-alternative-routes.md); no operating process is specified here.

---

## 3. The two-helium-3 reaction, which does not have a clean window

The reaction that literally produces two helium-3 nuclei from one event exists:

```
  6Li + γ  ->  3He + 3H        threshold 15.794 MeV
                     3H -> 3He + e- + nu    (12.32 y)
```

One helium-3 immediately and a second after the triton decays, from a single photon, with no neutron in the reaction itself. It is the cleanest-looking entry in the whole survey and it cannot be used.

| ⁶Li channel | Threshold | |
|---|---|---|
| ⁶Li(γ,d)⁴He | 1.474 MeV | dominant, and it makes nothing useful |
| ⁶Li(γ,p)⁵He | 4.433 MeV | ⁵He is unbound, emits a neutron |
| **⁶Li(γ,n)⁵Li** | **5.665 MeV** | **neutron channel, opens 10.1 MeV below the useful one** |
| ⁶Li(γ,t)³He | 15.794 MeV | the reaction wanted |

**Every channel that matters opens below the one that is wanted.** By the time a photon has enough energy to make two helium-3 nuclei, it has had more than ten MeV of headroom in which to knock out a neutron instead, and the deuteron channel has been open since 1.474 MeV. There is no window and no way to make one, because thresholds are not a design variable.

Recorded here rather than omitted because it is the obvious thing to try and the reason it fails is not obvious until the thresholds are laid out.

---

## 4. The higher-yielding candidate: protons instead of photons

The higher-yielding candidate in this comparison uses protons instead of photons.

```
  6Li + p  ->  4He + 3He        Q = +4.020 MeV
```

**The wanted reaction is exothermic and emits no neutron or tritium. It gives helium-3 directly, not after a decay.** Competing reactions are a separate matter (§4.4). The other candidate compared here, ⁷Li(γ,t), reaches helium-3 through tritium. Outside this comparison, [section 15](15-kilogram-scale-closure.md) §2 also lists direct routes, including ⁴He(γ,n)³He and the D-D helium-3 branch.

### 4.1 Why it suits this machine specifically

On paper the array suits protons better than gammas. Target normal sheath acceleration converts a few percent of an ultraintense pulse into multi-MeV protons from a thin foil, it operates across the 10¹⁹ to 10²¹ W/cm² range [12-intensity-limits](12-intensity-limits.md) §3 and §4 show the array covers, and it is among the best demonstrated capabilities in high-intensity laser physics. **It wants the bottom of that range rather than the top**, which is the largest qualification on this route and is §4.5 below.

**It deletes the whole gamma chain.** No wakefield stage, no GeV electron beam, no scattering laser arm, no femtosecond synchronisation between two arms, no inverse Compton conversion at 10⁻⁴. Section [05-gamma-source](05-gamma-source.md) describes a subsystem this route does not need, and [00-summary](00-summary.md) §7 calls that subsystem the programme's missing piece.

### 4.2 Cross-section and yield

This illustration assumes S(0) = 3.52 MeV·b. The fit and its uncertainty have no verified source here. The table uses σ(E) = (S/E) exp(-2πη) for p + ⁶Li.

| E (centre of mass) | E (lab) | σ |
|---|---|---|
| 0.5 MeV | 0.58 MeV | 143 mb |
| 1.0 MeV | 1.17 MeV | 223 mb |
| 2.0 MeV | 2.34 MeV | 250 mb |
| 3.0 MeV | 3.50 MeV | 239 mb |

**Of order 200 to 250 mb, against the 1.3 mb working value for ⁴He(γ,n)³He: about 180 times larger.** This is an extrapolation of a threshold S-factor to MeV energies and is an order-of-magnitude device rather than a measurement; the measured excitation function exists and belongs in the Open questions below.

The following ranges and path lengths are unverified inputs. The illustrative yields also assume a density of 0.46 g/cm³ and a flat 200 mb cross-section. No measured yield or pinned stopping-power dataset is available here.

| Proton energy | Range | Useful path | Yield per proton |
|---|---|---|---|
| 2 MeV | 163 µm | 149 µm | 1.4 x 10⁻⁴ |
| **3 MeV** | **334 µm** | **320 µm** | **3.0 x 10⁻⁴** |
| 5 MeV | 826 µm | 812 µm | 7.5 x 10⁻⁴ |

### 4.3 The rate

The calculation uses average power, conversion efficiency, mean proton energy and assumed yield per proton. The 1 to 15% band is a sensitivity assumption. The central illustration uses 5%.

| Configuration | TNSA η | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|---|
| 5 kW array | 2% | 6.24 x 10¹⁰ | 9.86 x 10⁻⁶ g | 1.9 x 10⁹ |
| **5 kW array** | **5%** | **1.56 x 10¹¹** | **2.47 x 10⁻⁵ g** | **7.4 x 10⁸** |
| 5 kW array | 10% | 3.12 x 10¹¹ | 4.93 x 10⁻⁵ g | 3.7 x 10⁸ |
| 50 kW array (100 x Dira) | 5% | 1.56 x 10¹² | 2.47 x 10⁻⁴ g | 7.4 x 10⁷ |

**At equal average power this is 364 times the canonical inverse Compton rate** of 4.29 x 10⁸ reactions/s in [00-summary](00-summary.md) §4.2, and it is the highest figure anywhere in this repository for the laser route.

### 4.4 The conditions, one of which is safety-critical

- **The lithium must be highly enriched in lithium-6, and this is not an efficiency question.** ⁷Li(p,n)⁷Be has a lab threshold of **1.880 MeV** and is one of the standard laboratory neutron sources. Natural lithium is 92.4% ⁷Li, so a natural-lithium target struck by the protons this route needs is not a helium-3 source with a neutron problem, it is a neutron source with a helium-3 contaminant. **Enrichment is the neutron control, and residual ⁷Li sets the neutron floor.**
- **Proton energy must stay below 5.920 MeV.** ⁶Li(p,n)⁶Be opens there. TNSA spectra are exponential with a high-energy tail, so the tail has to be either suppressed or accepted as a neutron source, and this is a real constraint on the target design rather than a footnote.
- **⁷Be is produced by ⁶Li(p,γ)⁷Be**, Q = +5.607 MeV, decaying by electron capture with a 53.2 day half-life and a 478 keV gamma. Radiative capture is expected to be much weaker than the (p,α) channel, but no ratio is sourced here. The ⁷Be inventory, the dose from its gamma and the shielding it needs are unassessed.
- **Deuterium contamination of the TNSA foil** drives ⁶Li(d,n)⁷Be. TNSA protons come from hydrocarbon and water contamination layers, so foil preparation is a neutron-control step.

### 4.5 The array's design intensity is sixty times too high

TNSA does not produce a monoenergetic beam. The proton spectrum is quasi-exponential with a slope temperature of the order of the hot-electron temperature, so **the focal intensity sets the proton spectrum**, and this route cares about the proton spectrum in a way the gamma route never did. §4.4 caps proton energy at 5.920 MeV. What the array delivers at its design focus is not close to that.

Hot-electron temperature from the ponderomotive scaling of [12-intensity-limits](12-intensity-limits.md) §5, with the fraction of an exponential proton spectrum lying below each neutron threshold taken as 1 - exp(-E_th / T_p) and T_p set equal to T_hot:

| Configuration | Focused intensity | a₀ | T_hot | Below 5.920 MeV | Below 1.880 MeV |
|---|---|---|---|---|---|
| 100 channels, coherently combined, f/1 | 3.7 x 10²¹ W/cm² | 53.5 | 18.83 MeV | 27% | 10% |
| 10 channels, coherently combined, f/1 | 3.7 x 10²⁰ W/cm² | 16.9 | 5.63 MeV | 65% | 28% |
| **one channel at 500 mJ, f/1** | **6.2 x 10¹⁹ W/cm²** | **6.9** | **2.04 MeV** | **95%** | **60%** |

The single-channel row is one Dira 1000-1 at the 500 mJ, 1 kHz point [12-intensity-limits](12-intensity-limits.md) §4 adopts, not the 1 J point of its §3.2 table, which is a peak-power figure the box cannot sustain at 1 kHz. That is why this row reads 6.2 x 10¹⁹ where §3.2 reads 1.2 x 10²⁰ for the same hardware.

**Under the assumed proton spectrum, roughly three protons in four are above the modelled ⁶Li(p,n)⁶Be threshold**, so the wanted reaction emits no neutron while competing reactions in the same target may. [12-intensity-limits](12-intensity-limits.md) §5's 18.83 MeV is a modelled characteristic electron temperature, not a measured proton energy distribution. Comparing it with a photon threshold, or with the proton thresholds of the neutron channels in §4.4, does not establish a yield; the proton spectrum and target response remain unmeasured.

**Correcting it costs nothing optically.** Focal intensity goes as the inverse square of the focal ratio ([12-intensity-limits](12-intensity-limits.md) §2.1), so the required derate is bought with a longer focal length and nothing else.

```
  intensity ratio    = 3.7 x 10²¹ / 6.2 x 10¹⁹ = 60      → the design focus is 60x too intense
  focal ratio needed = 7.75 x 7.75 = 60.06               → f/1 becomes f/8
  cross-check        = 100 x 0.6 / 60 = 1.0              → the array defocused 60x is one channel at f/1
```

The array focused at f/8 rather than f/1 puts 6.2 x 10¹⁹ W/cm² on one target while keeping all 100 channels, all 50 kW of average power, and one foil per shot. No exotic optic is involved and no power is lost; the light lands on a spot about eight times wider. The single-channel row above is the same operating point reached from the other direction, which is what the cross-check states.

**It is not free in rate, and the cost has two parts.**

- **The softer spectrum costs about 30% of the yield per unit of beam energy**, from the §4.2 table:

```
  three MeV protons = 3.0 x 10⁻⁴ / 3 = 1.0 x 10⁻⁴ reactions per MeV of beam
  two MeV protons   = 1.4 x 10⁻⁴ / 2 = 7.0 x 10⁻⁵ reactions per MeV of beam
  ratio             = 7.0 x 10⁻⁵ / 1.0 x 10⁻⁴ = 0.70
```

  Against that, a 2 MeV operating point sits below the 1.880 MeV ⁷Li(p,n)⁷Be threshold for 60% of its protons rather than 10%, so the enrichment requirement of §4.4 eases in proportion.
- **The conversion efficiency at the proposed intensity is unknown.** The 5% assumption requires independent evidence. A change in the spectrum could also change the yield.

### 4.6 What the route deletes, which is more than the gamma chain

§4.1 says this route deletes the gamma chain. §4.5 extends that, and the extension is uncomfortable because it reaches the part of the programme most worth keeping. The argument is three steps.

- **Coherent combining buys radiance and nothing else.** [12-intensity-limits](12-intensity-limits.md) §1.2 establishes this as a theorem: phase-locked beamlets diffract as one aperture, so focal intensity rises by N² against one beamlet and by N against the same beamlets combined incoherently. Total delivered power is N x P in every case.
- **This route wants average power and specifically does not want focal intensity.** The rate chain in §4.3 is average power, times conversion efficiency, times yield. Focal intensity enters only through the proton spectrum, and §4.5 shows it enters with the wrong sign: more intensity is more neutrons.
- **So the second factor of N is not merely unused, it is deliberately discarded.** Defocusing to f/8 throws away the factor of 60 that coherent combining exists to deliver. An incoherent array of the same hundred lasers, focused onto the same spot, reaches the same operating point.

**For this reaction the array reduces to N independent lasers pointed at a common target.** No phase locking, no pairwise pick-off sensing, no closed-loop phase control, and therefore no requirement for the alignment work in [07-ai-control](07-ai-control.md).

Two things follow, and they point in opposite directions.

- **This is not a verdict on the combining or the control architecture.** [03-feasibility](03-feasibility.md) has already reassigned the mission: the surviving justification for this machine is a quasi-monochromatic gamma source, and that mission needs the intensity, the coherence and the control. Adopting ⁶Li(p,α)³He removes helium-3 production as a justification for coherent combining. It does not remove the justification.
- **It raises a question this set has not asked, which is why a laser at all.** If the requirement is protons at about 2 MeV, and neither intensity nor coherence nor pulse duration is wanted, then TNSA is being asked for the one thing it is worst at, which is time-averaged current.

Expressed as a current, the §4.3 rate chain at 5 kW and 5% delivers 250 W of protons at 3 MeV:

```
  protons per second = 250 / (3 x 1.602 x 10⁻¹³) = 5.20 x 10¹⁴
  beam current       = 5.20 x 10¹⁴ x 1.602 x 10⁻¹⁹ = 8.33 x 10⁻⁵ A
```

| Proton source | Current | Beam power at 3 MeV | Reactions/s | He-3 per year |
|---|---|---|---|---|
| 5 kW array, TNSA at 5% | 83 µA | 250 W | 1.56 x 10¹¹ | 2.47 x 10⁻⁵ g |
| 50 kW array, TNSA at 5% | 833 µA | 2.5 kW | 1.56 x 10¹² | 2.47 x 10⁻⁴ g |
| **A 1 mA radio-frequency quadrupole** | **1,000 µA** | **3 kW** | **1.87 x 10¹²** | **2.96 x 10⁻⁴ g** |
| A 100 mA machine | 100,000 µA | 300 kW | 1.87 x 10¹⁴ | 2.96 x 10⁻² g |

The table compares hypothetical currents at the same assumed particle energy. It establishes no accelerator performance record or facility cost.

The comparison is not one-sided and should not be quoted as though it were. An accelerator brings an ion source, an RF plant, a vacuum system and its own shielding, it delivers a beam that has to be swept across a target it is heating, and it provides no gamma beam, so it cannot serve the gamma-source mission that is the reason this machine exists at all. The programme owns none of this hardware: the bench in [section 08](08-proof-of-concept.md) is a reference allocation with nothing procured, and [section 09](09-roadmap.md) plans stage 0 only. A demonstration of ⁶Li(p,α)³He by TNSA would therefore need new capital, which is not costed here. For production it does not compete, and neither does anything else. The scale the mission asks for, at 50 g/day and the §4.2 thick-target yield:

```
  product atoms per second      = 50 / 3.016 x 6.022 x 10²³ / 86,400 = 1.155 x 10²⁰
  protons per second            = 1.155 x 10²⁰ / 3.0 x 10⁻⁴ = 3.85 x 10²³
  beam current                  = 3.85 x 10²³ x 1.602 x 10⁻¹⁹ = 6.17 x 10⁴ A
  beam energy per product atom  = 3 / 3.0 x 10⁻⁴ = 1.0 x 10⁴ MeV
```

The extrapolation implies about 617,000 times the illustrative 100 mA case. The gap depends on the assumed stopping range and reaction probability.

---

## 5. What this does not change

**The production verdict is unmoved and this section must not be read as moving it.** The highest laser-driven ⁶Li(p,α)³He rate modelled here is 2.47 x 10⁻⁴ g/yr at 50 kW, which is short of 50 g/day by 7.4 x 10⁷. That reaction emits no neutron, but the source as a whole has not been shown to be neutron-free. The levers analysis in [03-feasibility](03-feasibility.md) Part 3 applies unchanged: the cross-section is nuclear data, the target absorbed fraction and the conversion efficiency are both bounded above by 1, and only average power is unbounded and it is unbounded at a price nobody will pay.

At the [historical allocation price](00-summary.md) of about $7,400/g, the modelled 2.47 × 10⁻⁵ g/yr of the 5 kW case would represent roughly $0.18 per year, and the 2.47 × 10⁻⁴ g/yr of the 50 kW case roughly $1.80. This is an illustration of scale only.

What does change:

| Claim | Status |
|---|---|
| Two reactions emit no neutron directly | ⁷Li(γ,t) and ⁶Li(p,α). The photon window and the neutron yield from competing proton reactions remain unverified. |
| One of the two needs no GeV accelerator | **Yes.** ⁶Li(p,α)³He is proton-driven and exothermic |
| It is the highest laser-route rate in the repository | **Yes**, 364x the canonical inverse Compton figure |
| The continuum in [section 12](12-intensity-limits.md) §6 meets the neutron constraint | **No.** It extends above the neutron threshold. |
| The array's design focus suits this route | **No**, §4.5. It is 60x too intense and three protons in four exceed the ⁶Li(p,n)⁶Be threshold |
| Coherent combining is required by this route | **No**, §4.6. It buys radiance, which this route discards; the gamma-source mission still requires it |
| A laser is the natural proton source for this route | **No**, §4.6. A 1 mA accelerator outproduces the whole array, and the production verdict is unchanged either way |
| The reaction channel decision in [00-summary](00-summary.md) §11 | **Retired** when the production mission closed on 2026-09-11. Neither alternative was adopted. |
| The production verdict | **Unchanged.** Short by 10⁷ to 10⁹ |

---

## Open questions

- [ ] **The ⁶Li(p,α)³He excitation function has been extrapolated, not read.** Measurements exist across 1.0 to 2.6 MeV and below 0.5 MeV. The measured curve should replace the S-factor extrapolation in §4.2 before any rate here is quoted elsewhere, and it is the single largest uncertainty in this section.
- [ ] **The ⁷Li(γ,t)⁴He cross-section in the proposed photon window is not established here at all.** It sits below the giant dipole resonance so it is expected to be small, possibly below the 1.3 mb working value of the helium-4 route, which would cost the window most of its attraction. Nothing in §2 should be relied on until this number exists.
- [ ] **TNSA conversion efficiency at 1 kHz remains unknown.** Repetition rate, intensity and averaging conditions must match before comparing measurements with this scenario.
- [ ] **The neutron floor set by residual ⁷Li has not been computed.** It is the number that decides whether "neutron-free" is literal or merely "a few orders of magnitude better", and it follows directly from the enrichment fraction and the ⁷Li(p,n)⁷Be cross-section.
- [ ] **Conversion efficiency at the proposed operating point is unknown.** The illustrative rates assume a conversion fraction and proton spectrum that have yet to be measured together.
- [ ] **Whether a conventional proton accelerator is the correct instrument has not been assessed.** §4.6 shows a 1 mA radio-frequency quadrupole outproducing the hundred-channel array. The comparison covers output only. Costs remain unknown.
- [ ] **Helium-3 extraction from a solid lithium target is undesigned.** [06-target-and-capture](06-target-and-capture.md) designs for a cryogenic helium fluid, which is a different problem from recovering helium implanted in a metal at a few hundred micrometres depth.
