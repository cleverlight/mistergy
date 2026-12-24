# He-3 Programme - 06 Target and Capture

This section covers everything downstream of the gamma beam: the helium-4 target the photons have to traverse, how much of the beam reacts in it, what it costs to hold helium in a form dense enough to be worth irradiating, the windows the beam has to cross to get in, how the helium-3 product would be separated from the helium-4 it is dissolved in, what to do with one neutron per reaction, and how a real experiment would detect that the reaction happened at all. The gamma source itself is [05-gamma-source](05-gamma-source.md); the verdict on the overall energy balance is [03-feasibility](03-feasibility.md). Every number quoted here comes from [00-summary](00-summary.md).

---

## 1. What the target has to do

The target sits in the middle of a chain of three multiplicative losses:

```
  laser light  ──►  gamma photons  ──►  reactions  ──►  recovered He-3
                    (05, assumed)       (this section)    (this section)
```

Only the middle and right-hand steps belong here. The middle step is the fraction of photons above the stationary-target threshold of about 20.635 MeV that cause ⁴He(γ,n)³He rather than passing through, and it depends on the photon spectrum, energy-dependent cross-section and target areal density. The right-hand step is the fraction of the helium-3 atoms produced that can be recovered from the helium-4 they are dissolved in, and it depends on isotope separation.

**Nothing in this section rescues the programme's production case.** The stated liquid-target scenario improves the modelled reacting fraction by about 900 times over the stated 10 bar, 10 cm gas case. The target is a reference design for a possible gamma-source instrument, not a validated cell; its pressure, path, thermal performance and recovery design remain open.

## 2. Target configuration: gas against liquid

The fraction of an incident beam that reacts over a path length L is

```
  f = 1 − exp(−n·σ·L)  ≈  n·σ·L        for n·σ·L ≪ 1
```

where n is the number density of helium-4 nuclei and σ is the ⁴He(γ,n)³He cross-section. Taking the working value σ = 1.3 mb = 1.3 × 10⁻²⁷ cm²:

| Configuration | n (cm⁻³) | L (cm) | n·σ·L arithmetic | Reacting fraction |
|---|---|---|---|---|
| He-4 gas, 10 bar, 300 K | 2.41 × 10²⁰ | 10 | 2.41 × 10²⁰ × 1.3 × 10⁻²⁷ × 10 | **3.14 × 10⁻⁶** |
| Liquid He-4 | 2.18 × 10²² | 100 | 2.18 × 10²² × 1.3 × 10⁻²⁷ × 100 | **2.83 × 10⁻³** |

The improvement factor is 901, and it decomposes cleanly:

| Contribution | Factor |
|---|---|
| Density, liquid over 10 bar gas (2.18 × 10²² / 2.41 × 10²⁰) | 90.5 |
| Path length, 100 cm over 10 cm | 10 |
| **Product** | **905** |

**Liquid helium-4 is the reference target configuration for this comparison.** The roughly 900-fold gain follows from the assumed densities and path lengths; it does not demonstrate that the liquid cell is the preferred buildable target. Subsequent target estimates use this reference case.

### 2.1 What the liquid target costs

The roughly 900-fold modelled gain comes with engineering questions that a gas cell does not have:

- **A cryostat in the beam line.** The cell has to hold liquid helium at a few kelvin, along a one-metre axis that the gamma beam traverses end to end. That means a vacuum jacket, multi-layer superinsulation, a radiation shield and a cold path a metre long, with the beam axis clear of all of it. A one-metre cryogenic cell with an unobstructed axial bore is a real piece of apparatus, not a bought item.
- **A GeV electron beam a few metres upstream.** The inverse Compton interaction point is close to the target by construction (see [05-gamma-source](05-gamma-source.md)), and after the interaction essentially the whole electron beam energy is still in the electrons, because the conversion efficiency is 10⁻⁴ or worse. At a plausible 100 pC per bunch and 100 Hz, a 1.0 GeV spent beam carries 10 W. It must be magnetically swept to a dump *before* the cryostat. If it is not, and it lands in the liquid, it deposits roughly 3% of its energy over a metre of liquid helium (0.15 radiation lengths), which is 0.3 W straight into a bath whose latent heat of vaporisation is about 21 J/g. That is 14 mg/s of boil-off from a stray beam alone.
- **Beam heating that must not boil the target.** Treated separately in §4 below, because the arithmetic is more interesting than it looks.

## 3. High-pressure gas as the middle option

The obvious way to avoid cryogenics is to raise the gas pressure instead. Gas density scales linearly with pressure at fixed temperature, so the scaling is easy to state and easy to over-trust:

| Pressure, 300 K | n (cm⁻³), ideal gas | f over 10 cm | f over 100 cm |
|---|---|---|---|
| 10 bar | 2.41 × 10²⁰ | 3.14 × 10⁻⁶ | 3.14 × 10⁻⁵ |
| 100 bar | 2.41 × 10²¹ | 3.14 × 10⁻⁵ | 3.14 × 10⁻⁴ |
| 1000 bar | 2.41 × 10²² | 3.14 × 10⁻⁴ | 3.14 × 10⁻³ |

Two corrections apply before these are believed. First, helium at 1000 bar and 300 K is not an ideal gas: its second virial coefficient is positive at room temperature, so the compressibility factor is comfortably above unity and the real density is materially below the ideal figure. The exact value awaits an equation-of-state evaluation; the direction is not in doubt. Second, the pressure at which a gas target becomes competitive is the pressure at which the containment becomes the dominant engineering problem, and worse, the dominant photonuclear source. That is the subject of §5.

**The verdict on high-pressure gas.** At the pressures a laboratory would actually run, 100 to 300 bar in a windowed cell, the reacting fraction is one to one-and-a-half orders better than 10 bar and still one to two orders short of liquid. To match liquid on the arithmetic alone requires 1000 bar *and* a metre of path, which means a metre-long, thick-walled pressure vessel with the gamma beam entering and leaving through its end caps. That does not remove the difficulty, it relocates it, and it relocates it into the one place where it does the most damage. A 4.2 K cryostat is a well-understood piece of apparatus. A metre-long 1000 bar bore with photon-transparent end windows is not.

## 4. Beam heating and the cryogenic load

The photonuclear channel is a rounding error in the target's energy balance. The electromagnetic channels are not.

At 20 to 27 MeV, photons in helium interact overwhelmingly by Compton scattering and pair production, not by photodisintegration. A first-order estimate of the total mass attenuation coefficient for helium in this range gives roughly 0.015 cm²/g, of which perhaps two thirds is Compton and one third pair production. Over a metre of liquid at the canonical density the beam crosses about 14.5 g/cm², so μx ≈ 0.22 and of order 20% of the beam interacts electromagnetically. This figure is an estimate from photon-interaction systematics and awaits a proper cross-section lookup, but the order is not in doubt.

| Channel | Fraction of an incident gamma beam | At the notional 1 kW gamma ceiling |
|---|---|---|
| Electromagnetic deposition (Compton + pair) | ~0.2 | ~200 W into the liquid |
| ⁴He(γ,n)³He, the useful channel | 2.83 × 10⁻³ | ~3 W equivalent |
| Transmitted | ~0.8 | to the beam dump |

**The useful channel is roughly seventy times smaller than the parasitic heating channel.** That is not a design defect and cannot be engineered away: it is a direct consequence of helium-4 having an anomalously small photonuclear cross-section while having a perfectly ordinary electron cloud.

What 200 W does to liquid helium is the part worth writing down. The latent heat of vaporisation of helium-4 is about 21 J/g, which is roughly two orders of magnitude smaller than water's:

```
  boil-off = 200 W / 21 J/g = 9.5 g/s = 66 cm³/s of liquid
```

A one-metre cell of 20 mm bore holds 314 cm³. At the 1 kW gamma ceiling it would boil dry in about five seconds. Sustaining the target therefore requires either forced circulation from a large external reservoir with a refrigerator sized for the full deposited power, or operation as a pressurised single-phase fluid where there is no phase change to run away.

And the refrigerator is expensive in a way that is easy to underestimate. A 4.2 K plant runs at a Carnot fraction of 4.2/300 = 1.4%, and large real plants reach perhaps 20 to 30% of Carnot, giving around 250 W of wall-plug power per watt lifted at 4.5 K:

```
  200 W at 4.2 K  ×  250 W/W  ≈  50 kW electrical
```

Against a laser array drawing perhaps 3 to 17 kW from the wall. **At the notional ceiling, the target refrigerator is the largest electrical load on the site, several times larger than the laser array it exists to serve.**

With 1 kW of laser average power and the canonical conditional conversion of 10⁻⁴, the gamma power is 0.1 W:

```
  1,000 W × 1e-4 = 0.1 W
```

A 5 kW array gives five times that, and the illustrative conversion of about 10⁻⁵ in [05-gamma-source](05-gamma-source.md) §6.3 gives a tenth. On the 1 kW case at the canonical conversion, the estimated target deposit is of order 20 mW. This is a thermal-load estimate, not a measured operating point or a cryostat specification. A facility design still needs energy-resolved attenuation, heat-load, cryogenic and beam-dump calculations. The production-scale thermal problem is far larger than this instrument scenario.

### 4.1 Normal liquid or superfluid

The canonical density of 2.18 × 10²² cm⁻³ corresponds to about 0.145 g/cm³, which is the density of helium-4 below the lambda point rather than of normal liquid at 4.2 K and one atmosphere (0.125 g/cm³, or 1.88 × 10²² cm⁻³). This matters, and the reference target is therefore deliberately He-II at around 2 K, for three separate reasons:

1. It is 16% denser, and density is the whole argument for a liquid target.
2. He-II has an effective thermal conductivity far above any ordinary material, so it moves deposited heat to the walls without a boiling front forming in the beam path. A boiling front in the beam path is a density modulation the diagnostic cannot correct for.
3. It makes superfluid heat-flush separation available for product recovery (§6).

The cost is a pumped-helium refrigerator at 2 K instead of 4.2 K, which is a further factor of two to three on the refrigeration power, and a critical heat flux above which He-II reverts to normal fluid and boils anyway. [00-summary](00-summary.md) §5 records He-II as the reference case.

## 5. Windows and beam entry

A cryogenic cell needs windows: a cold window at each end of the liquid volume and a warm window at each end of the vacuum jacket. The windows have to hold a pressure differential, survive the beam, not crack from thermal cycling, and not become an activation problem. The last of these turns out to be the binding constraint, for a reason that is genuinely absurd when stated plainly.

**Helium-4 has the highest (γ,n) threshold of any stable nuclide, and an anomalously small giant dipole resonance cross-section on top of that. Every material that can be made into a window is therefore more photo-reactive than the thing the window contains.**

| Material | (γ,n) separation energy | Peak (γ,n) σ, order | n (cm⁻³) | n·σ per cm |
|---|---|---|---|---|
| **He-4 (the target)** | **20.578 MeV** (photon threshold about 20.635 MeV) | **1.3 mb, working value** | 2.18 × 10²² | **2.8 × 10⁻⁵** |
| Beryllium | 1.665 MeV | ~1 mb, but open from 1.7 MeV | 1.24 × 10²³ | ~1.2 × 10⁻⁴ |
| Carbon (C-12) | 18.72 MeV | ~10 mb | ~1.0 × 10²³ | ~1.0 × 10⁻³ |
| Aluminium (Al-27) | 13.06 MeV | ~25 mb | 6.03 × 10²² | ~1.5 × 10⁻³ |
| Iron (Fe-56, stainless) | 11.20 MeV | ~50 mb | 8.49 × 10²² | ~4.2 × 10⁻³ |

The peak cross-sections are order-of-magnitude values from giant-dipole-resonance systematics and await a data-library lookup. The separation energies are evaluated mass data, rounded: to 0.001 MeV for helium-4 and beryllium and to 0.01 MeV for the rest. A stationary-target photon threshold adds the recoil energy S²/(2Mc²). That is about 0.057 MeV for helium-4, 0.016 MeV for carbon, 0.003 MeV for aluminium, 0.001 MeV for iron and below 0.001 MeV for beryllium. At the precision shown, the helium and carbon thresholds differ from their separation energies, at 20.635 MeV and 18.74 MeV. Adding the terms to the rounded separation energies leaves the aluminium and iron figures unchanged. Beryllium's term is only bounded, and a bound of 0.001 MeV cannot settle the third decimal of 1.665 MeV, so that row's rounding is unresolved and the table gives the separation energy.

Putting those numbers against the target:

| Window arrangement | Reactions per incident photon | Compared against |
|---|---|---|
| Two 1 mm aluminium windows, liquid cell | 3.0 × 10⁻⁴ | 11% of the liquid target's 2.83 × 10⁻³ |
| Two 1 mm aluminium windows, 10 bar gas cell | 3.0 × 10⁻⁴ | **96× the gas target's 3.14 × 10⁻⁶** |
| One 10 mm steel end cap, 1000 bar vessel | 4.2 × 10⁻³ | **exceeds the entire liquid target** |

Three consequences follow, and they are the reason this subsection exists:

- **For a gas target the windows are the experiment.** They produce roughly two orders of magnitude more photoneutrons than the helium does. Any neutron signal measured from a windowed gas cell is overwhelmingly a measurement of the windows.
- **For a high-pressure vessel the containment out-produces the contents.** This is the second and decisive argument against the high-pressure route in §3, and it is worse than the first, because the containment cannot be made thin.
- **Even for the liquid target the windows add reactions estimated at 11% of the target's.** This is a ratio of reaction rates built on order-of-magnitude cross-sections, not a measured share of detected counts. Their products are not benign in the way helium's are. Al-27(γ,n) gives Al-26 with a 7.2 × 10⁵ year half-life; the target's own products are stable helium-3 and a free neutron.

**Mitigations, in order of effect.** Choose carbon, which has the highest (γ,n) threshold after helium itself and so is blind to the whole sub-18.7 MeV part of the beam. Make the windows as thin as the pressure differential permits, which for a cold window across a few hundred millibars can be tens of microns. Avoid beryllium despite its status as the default X-ray window material: its 1.665 MeV threshold is the lowest of any stable nuclide, so it produces neutrons from the entire low-energy tail of the beam, which is far more intense than the useful above-threshold part. Avoid hydrogenous polymers containing deuterium for the same reason at 2.225 MeV. For gas targets, eliminate the windows entirely with differentially pumped apertures, which is standard practice on gas-jet targets. For the liquid target, windows are unavoidable, and the residual contamination has to be subtracted rather than eliminated (§8).

## 6. Product separation

The helium-3 recoil energy follows from two-body kinematics. At a 26 MeV photon, the approximate relative energy is 26 − 20.578 − 26²/(2 × 3727) ≈ 5.33 MeV; the helium-3 receives about one quarter, or 1.33 MeV, before detailed kinematic corrections. The stopping distance in liquid helium is an estimate awaiting calculation. If the ion stops in the bath, the product becomes a trace isotope in the helium-4 inventory.

### 6.1 How trace is trace

Take a circulating inventory of 10 litres of liquid helium-4, which is a modest cryostat: 1.0 × 10⁴ cm³ at 2.18 × 10²² cm⁻³ is 2.18 × 10²⁶ atoms of helium-4.

| Case | He-3 added in one year | Mole fraction reached |
|---|---|---|
| 1 kW gamma ceiling (3.03 × 10¹⁴ /s) | 9.56 × 10²¹ atoms (0.048 g) | 4.4 × 10⁻⁵ |
| 5 kW gamma ceiling (1.52 × 10¹⁵ /s) | 4.80 × 10²² atoms (0.240 g) | 2.2 × 10⁻⁴ |
| **Canonical conditional (4.29 × 10⁸ /s)** | **1.35 × 10¹⁶ atoms (6.78 × 10⁻⁸ g)** | **6.2 × 10⁻¹¹** |
| **Native He-3 already in ordinary helium** | present from day one | **~1.4 × 10⁻⁶** |

The last row is the one that decides how the experiment is designed. Ordinary helium carries helium-3 at an atomic abundance of order 10⁻⁶, lower in crustal well gas where radiogenic helium-4 dilutes it. For the 10 litre inventory above that is 3.05 × 10²⁰ atoms, about 1.5 mg, present in the charge before the beam is ever switched on.

**A year of running at the theoretical 1 kW ceiling would add about 31 times the native content. A year of running at the canonical conditional rate would add about 4.4 × 10⁻⁵ of it.** That is a part in twenty-three thousand change in an isotope ratio of 1.4 × 10⁻⁶, accumulated over a full year of beam time. Two things follow: the target must be charged with isotopically purified helium-4 if the product is ever to be assayed directly, and whether the product can serve as a diagnostic at all is open (§8.1), so neutron detection is the first candidate to develop (§8.2).

### 6.2 Cryogenic distillation

Helium-3 boils at 3.19 K and helium-4 at 4.21 K, a large enough difference that the relative volatility near 3 K is of order 8 to 10. That is a generous single-stage separation factor by the standards of isotope separation, and the stage count is correspondingly small: lifting a feed at a mole fraction of 4.4 × 10⁻⁵ to 99% purity changes the isotope ratio x/(1 − x) from about 4.4 × 10⁻⁵ to 99, a factor of about 2.25 × 10⁶, which is ln(2.25 × 10⁶)/ln(8) ≈ 7.0 theoretical stages at total reflux.

```
  99 / 4.4e-5 = 2.25e6
```

The stage count is not what makes this hard. What makes it hard is:

- The column runs at 3 to 4 K, so the reboiler heat and the condenser refrigeration are both delivered by a helium refrigerator, with the wall-plug penalty of §4.
- The entire helium-4 inventory has to be processed to harvest the helium-3, because the helium-3 is distributed uniformly through it. Recovering 48 mg means distilling 10 litres of liquid helium.
- The plant runs continuously against a product stream measured in milligrams per year. Its hold-up, its leak rate and its own native helium-3 background all have to be smaller than the thing it is measuring.

### 6.3 Superfluid heat flush

Below the lambda point at 2.17 K, helium-4 has a superfluid component that carries no entropy. A heat current drives the normal component away from the heater and the superfluid component towards it, and helium-3 dissolved in the bath moves with the normal component. The effect is used to make the most isotopically pure material in existence: helium-4 with helium-3 removed to parts in 10¹⁵.

Run in reverse, it is a collection mechanism rather than a purification one, sweeping helium-3 towards the cold end of a channel where it can be drawn off. It is attractive here because it needs the target to be He-II, which §4.1 argues for on independent grounds, and because it separates continuously in the target loop rather than in a separate plant. It is unproven as a *collection* technique at these concentrations, and its throughput at useful concentration factors is not established. It is a research direction, not a design choice.

**Neither route is cheap, and the choice between them is not the difficulty.** At the ceiling rate the separation plant is asked to find 44 parts per million, which is awkward; at the canonical conditional rate it is asked to recover 68 ng from ten litres of liquid helium, a mole fraction of 6.2 × 10⁻¹¹ sitting under a native background twenty-three thousand times larger. That is not a separation problem worth solving, because the quantity recovered would not be worth having. The separation technology is not the constraint on this programme and should not be presented as though it were.

## 7. Neutron handling

Every reaction emits exactly one neutron, so the neutron rate equals the reaction rate:

| Case | Reactions/s | Neutrons/s | Use it for |
|---|---|---|---|
| 1 kW gamma ceiling | 3.03 × 10¹⁴ | 3.03 × 10¹⁴ | stating the bound only |
| 5 kW gamma ceiling | 1.52 × 10¹⁵ | 1.52 × 10¹⁵ | stating the bound only |
| **Canonical conditional** | **4.29 × 10⁸** | **4.29 × 10⁸** | **preliminary target-source scenario only** |

**The canonical target rate is a conditional source-term scenario, not a facility design basis.** The ceiling assumes 100% laser-to-gamma conversion and 100% absorption; it is not an expected source. The calculated target rate is small relative to a reactor neutron source, but the separate electron beam dump, collimator and activation terms have not been modelled. Facility classification and shielding cannot be inferred from target rate alone.

**Energy spectrum.** At threshold the neutron has little kinetic energy. At a 26 MeV photon the approximate relative energy is 5.33 MeV after nuclear recoil; the neutron receives about three quarters, or 4.0 MeV, before detailed two-body kinematic corrections. This is a calculated estimate, not a measured spectrum.

**Shielding.** At 1 m from an isotropic 4.29 × 10⁸ /s source the unshielded fluence rate is

```
  4.29 × 10⁸ / (4π × 10⁴ cm²) = 3.4 × 10³ cm⁻² s⁻¹
```

This point-source screening calculation gives only the unshielded fluence rate. [02-nuclear-physics](02-nuclear-physics.md) §6.2 applies an approximate dose coefficient. Both estimates exclude source geometry, room scatter, capture-gamma dose, streaming, the electron beam dump, collimator, activation and occupancy. Neither establishes a concrete thickness, a boundary dose or whether a bunker is required. A radiation-protection specialist must assess the complete facility before any shielding or licensing claim is made.

The electron beam dump in §2.1 is a separate potential source of photoneutrons and activation. Its contribution relative to the target and collimator awaits calculation.

**Activation.** [02-nuclear-physics](02-nuclear-physics.md) §6.3 lists possible activation products in the cryostat and surrounding structures. The target rate alone cannot predict the activated inventory, dose after shutdown or decommissioning cost.

**Neutron capture in lithium.** The Li-6(n,α)T reaction produces tritium, which decays to helium-3, as described in [11-alternative-routes](11-alternative-routes.md). Even with complete capture of the target neutrons and recovery of all decay products, the eventual helium-3 yield would only double against a shortfall of 2.7 × 10¹¹. The calculation establishes no shielding benefit.

## 8. Instrumentation: detecting that the reaction happened at all

The product is a stable, chemically inert, isotopically dilute gas dissolved in a much larger inventory of a chemically identical gas. The neutron is a prompt particle emitted at the reaction. Neutron detection is a candidate diagnostic, but detector mode, background subtraction and calibration have not been demonstrated.

### 8.1 Why not assay the product

The product-assay estimate depends on mass-spectrometer sensitivity, feedstock composition, collection efficiency and sampling procedure. The rate scenario implies a very small change against natural helium-3 background, but the cited routine sensitivity does not establish performance for this sample and instrument. Direct assay cannot yet be selected or ruled out as a diagnostic; it needs an instrument-specific measurement plan.

### 8.2 What a neutron counter would see

For scale only, assume a moderated counter array subtends about half of 4π and has about 20% intrinsic efficiency after moderation, for an assumed total detection efficiency near 10%. These efficiencies and the shielded background below are illustrative assumptions, not a detector design or measured facility background:

| Reaction rate | Assumed detected counts/s | Ratio to an assumed ~1 count/s background, and likely counting mode |
|---|---|---|
| 1 kW ceiling, 3.03 × 10¹⁴ /s | 3.0 × 10¹³ | 3 × 10¹³ : 1; pulse counting would likely saturate, current mode is a candidate |
| 5 kW ceiling, 1.52 × 10¹⁵ /s | 1.5 × 10¹⁴ | 1.5 × 10¹⁴ : 1; pulse counting would likely saturate, current mode is a candidate |
| **Canonical conditional, 4.29 × 10⁸ /s** | **4.3 × 10⁷** | **4 × 10⁷ : 1; likely above pulse-counting rates, detector not selected** |
| Pessimistic (10⁻⁵ conversion), 4.29 × 10⁷ /s | 4.3 × 10⁶ | 4 × 10⁶ : 1; likely above pulse-counting rates, detector not selected |

Under those assumptions, the calculated conditional target rate would produce a large count rate. The result does not establish that a detector can resolve the pulsed source or subtract window, dump and room backgrounds. It supports further instrument design; it is not evidence that the measurement has been demonstrated.

### 8.3 Two things that will go wrong

**Pulse structure may saturate a counting chain.** The 100 Hz, 100 fs array assumption gives about 4.3 × 10⁶ target neutrons per pulse at the canonical conditional rate. Their moderation-time distribution, detector dead time and pile-up response have not been modelled for a specific instrument. Current-mode or Campbelling detectors and activation foils are candidate methods, not selected or validated instruments. A source-specific design needs an overlap region for cross-calibration; changing repetition rate alone does not change within-pulse pile-up.

**Window photoneutrons are indistinguishable from target photoneutrons.** §5 estimates window reactions at 11% of target reactions for a liquid target with thin aluminium windows. The share of detected counts also depends on geometry and detector response, which are not modelled. There will be further photoneutrons from collimators, the electron beam dump and the interaction region. A neutron counter cannot tell them apart by energy or timing. Two subtractions are candidates:

- **Fill-empty subtraction.** Run with the cell full and with it evacuated and take the difference. This is standard practice, though its adequacy here is unverified, and it comes at the cost of doubling the beam time and requiring the beam to be stable between the two runs.
- **A threshold scan is a candidate measurement.** The stationary-target (γ,n) onset is about 20.635 MeV, not the 20.578 MeV separation energy. Whether apparatus backgrounds are smooth enough for a scan from 19 to 23 MeV depends on the measured spectrum, material response, excitation functions and background subtraction. At 26.5 MeV the cited central values differ by 2.26 / 0.8 = 2.825 ([02-nuclear-physics](02-nuclear-physics.md) §4.3). A publishable measurement is a research objective, not a demonstrated result.

### 8.4 One detector tube holds more helium-3 than the conditional case makes

Worth stating because it is true, checkable and a fair summary of the whole programme. The standard thermal-neutron detector is a helium-3 proportional tube. A 25 mm diameter, 300 mm long tube filled to 10 bar holds 147 cm³ at 2.41 × 10²⁰ cm⁻³, which is 3.55 × 10²² atoms, or **0.178 g of helium-3**. Annual production at the 1 kW theoretical ceiling, with perfect conversion and perfect absorption, is 0.048 g. **A single detector tube contains about 3.7 years of output at the 1 kW theoretical ceiling, and about 2.6 million years of the 5 kW canonical conditional output.** At the 5 kW ceiling of 0.240 g/yr the same quantity would take about 0.74 years. A counter array uses several such tubes. Boron trifluoride or lithium-6 glass detectors avoid the irony at some cost in efficiency, and should be specified for that reason as much as for supply-chain ones.

## Open questions

- [X] **Which liquid phase is the canonical target?** Resolved in favour of this section's reading. 2.18 × 10²² cm⁻³ is the density of He-II at about 2 K, not of normal liquid at 4.2 K and one atmosphere (1.88 × 10²² cm⁻³). [00-summary](00-summary.md) carried the right value under the wrong label and has been corrected: the canonical target is now **superfluid He-II at ~2 K**, adopted deliberately on the density, heat-transport and separation grounds argued in §4.1, with the 4.2 K figure recorded alongside it as the alternative. Every figure derived from 2.18 × 10²² stands unchanged.
- [ ] **Photon attenuation in helium at 20 to 30 MeV.** The ~0.015 cm²/g figure driving the whole cryogenic load estimate in §4 is from systematics, not from a data library. A lookup would settle the deposited power to within a factor rather than an order.
- [ ] **Giant dipole resonance peak cross-sections for candidate window materials.** The window table in §5 uses order-of-magnitude values. The conclusions are robust to a factor of two but the 11% reaction ratio is not quotable until these are looked up properly.
- [ ] **Window thickness against pressure differential and thermal cycling.** How thin can a cold carbon window be at a few hundred millibars differential across 20 mm of bore, surviving repeated cooldowns from 300 K to 2 K?
- [ ] **Critical heat flux for a He-II target in a one-metre bore.** Sets the deposited power at which the superfluid reverts to normal fluid and the density in the beam path stops being uniform. The estimated deposit of about 20 mW in the 1 kW case of §4, at the canonical conditional conversion, is nowhere near binding, so this is a question for the ceiling case in §4 rather than that case.
- [ ] **Superfluid heat flush as a collection rather than a purification technique.** Established for removing helium-3 to parts in 10¹⁵; unestablished as a way of concentrating and drawing it off. Throughput and achievable concentration factor both awaiting calculation.
- [ ] **Native helium-3 abundance in the specific feedstock available.** The 1.4 × 10⁻⁶ figure is atmospheric; crustal well helium is generally lower. The number matters because it sets the floor for any direct product assay.
- [ ] **Detector response to the assumed 100 Hz pulse structure.** At the conditional rate, the model gives about 4.3 × 10⁶ target neutrons per pulse. Moderation, dead time and pile-up need analysis for a selected detector; current-mode and pulse-counting roles remain unverified.
- [ ] **Which source term sets the facility shielding, target photoneutrons or the electron beam dump?** The target rate is a conditional calculation. The spent electron beam, collimator, activation, room geometry and streaming have not been modelled, so the shielding source term and layout remain undetermined.

---

*Previous: [05 Gamma Source](05-gamma-source.md) | Next: [07 AI Control](07-ai-control.md)*
