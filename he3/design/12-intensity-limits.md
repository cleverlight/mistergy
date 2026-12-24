# He-3 Programme - 12 Intensity Limits and the Commercial Laser Survey

This section answers three questions that the rest of the set assumes rather than derives. What does constructive superposition of many beams actually buy, stated as a theorem rather than an intuition? What is the ceiling on focused intensity, and how far below it does hardware you can order today sit? And what temperature does that intensity correspond to, given that the originating idea is to heat a point in space until helium-4 comes apart?

The short answers, because they are not what the intuition predicts. Superposition buys concentration and nothing else, but concentration is exactly the thing that cannot be bought any other way, so the architectural instinct is right. Focused intensity from an array of catalogue lasers is modelled at 3.7 × 10²¹ W/cm². For context, Yoon et al. reported approximately 1.1 × 10²³ W/cm² in a 2021 experiment; that is a dated reported result, not a claim about the current record ([paper](https://doi.org/10.1364/OPTICA.420520)). Under the hot-electron model used here, a hundred coherently combined catalogue amplifiers give a characteristic temperature of 18.83 MeV and a five-hundred-channel case gives 42.72 MeV. These are model parameters, not photon energies or evidence that a reaction threshold is crossed; the relevant stationary-target photon threshold is about 20.635 MeV, including recoil.

That last finding is the reason this section exists. The programme does not fail on temperature. It fails on rate, and the distinction matters because they are fixed by different quantities and only one of them is available for purchase.

Companion to [03-feasibility](03-feasibility.md), which owns the verdict, and [04-laser-array](04-laser-array.md), which owns the array specification. Nothing here changes either.

---

## 1. What superposition actually buys

The originating idea is that N beams meeting at a point interfere constructively and therefore heat that point harder than N beams would separately. This is true, it is worth more than it first appears, and it is worth less than the arithmetic suggests. Three statements, in order of how often they are confused.

### 1.1 Energy is conserved, always

Constructive interference at one point requires destructive interference elsewhere. Integrated over the focal plane, the power is the sum of the beam powers and no interference term survives. There is no configuration of mirrors, phases or apertures that puts more than N x P watts through the focal plane of N lasers of power P.

This is not a practical limit that better engineering erodes. It is conservation of energy, and it is why [03-feasibility](03-feasibility.md) Part 2 is a bound rather than an estimate: the reaction rate is set by delivered power divided by the photon energy required per reaction. The 20.578 MeV neutron separation energy is below the approximately 20.635 MeV stationary-target photon threshold because the recoiling products carry energy; superposition does not change delivered power.

### 1.2 What it does buy is brightness, and nothing else can

The useful statement is about **radiance** (equivalently brightness, or power per unit etendue, B = P / (A Ω)). Passive optics conserve radiance and cannot increase it. Adding N incoherent beams adds N times the power, but it also adds N times the aperture-solid-angle product, so the radiance of the ensemble is exactly the radiance of one beam. **An incoherent array of N lasers cannot be focused to a smaller spot than one of its own members.** Pointing N ordinary lasers at a common target puts N times the power into a spot the size a single beamlet already made, so focal intensity rises by N and stops there. The aperture grew and bought nothing, because an incoherent ensemble does not diffract as one aperture.

Mutually coherent beams are the exception, and they are the only exception. Phase-locked beamlets are a single optical mode occupying the full tiled aperture, so the ensemble diffracts as one aperture of area N x a: N times the power, N times the area, and a solid angle N times smaller. The radiance rises by N, and that second factor of N is the whole of what coherence pays for.

**This is the whole justification for the architecture, and it is a strong one.** Coherent combining is not a convenient way to add lasers together; it is the only physical mechanism by which many ordinary sources can be made to behave as one extraordinary source. The instinct behind this programme is correct at the level of the theorem.

### 1.3 The N versus N² arithmetic, and which one pays

[04-laser-array](04-laser-array.md) §3.3 works this through and nothing here restates it. The result, for reference:

| Comparison | Focal intensity gain |
|---|---|
| Coherent array against **one beamlet** at the same sub-aperture | N² |
| Coherent array against **the same N beamlets combined incoherently** | N |
| Total power | P for one beamlet, N x P for either array |

The N² is real and it is the reason a tiled array focuses like a large telescope rather than like N small ones. It is also the number that misleads, because a rate calculation is driven by N x P and never by N². The correct summary is that coherence converts an aperture problem into a control problem, and this programme exists because the control problem is the easier of the two.

### 1.4 The ceiling this sets

An array of total aperture A and total power P focuses exactly as well as a single monolithic laser of aperture A and power P, and never better. **The array never beats the equivalent monolith on physics.** What it beats is what can be built, cooled, repaired and afforded, which is a different and entirely legitimate argument, and it is the argument ICAN and XCAN make. It should be made in those terms and not in terms of an intensity advantage that does not exist.

---

## 2. The focusing limit

### 2.1 The formula

For a beam of peak power P filling a circular aperture of diameter D and focused at focal length f, the on-axis irradiance of the Airy pattern is

```
  I₀ = P A / (λ² f²)  =  (π/4) P / (λ² (f/#)²)        with A = πD²/4,  f/# = f/D
```

The tightest useful focusing is of order f/1, so the practical statement is that **the ceiling on focused intensity is about 0.79 P/λ²**, and at 1.03 µm that is 7.4 x 10⁷ W/cm² per watt of peak power. Everything below is this formula with a peak power substituted into it.

### 2.2 The derate a real system suffers

The formula is the diffraction limit of a perfect wavefront, and no system delivers it. The benchmark used here is a dated reported result, not a claim about the current record. In 2021 Yoon et al. focused the CoReLS petawatt laser with a two-stage adaptive optical system onto an f/1.1 (f = 300 mm) off-axis parabola, reached a 1.1 µm FWHM spot, and reported **(1.1 ± 0.2) x 10²³ W/cm²** over 80 consecutive shots at 0.1 Hz.

Running the formula at 800 nm and f/1.1 against the plausible range of CoReLS peak powers gives:

| Assumed peak power | Ideal I₀ | Implied Strehl against the measured 1.1 x 10²³ |
|---|---|---|
| 2 PW | 2.03 x 10²³ W/cm² | 0.54 |
| 3 PW | 3.04 x 10²³ W/cm² | 0.36 |
| 4 PW | 4.06 x 10²³ W/cm² | 0.27 |

**A factor of two to four below the ideal Airy value is what a state-of-the-art system with adaptive optics achieves**, and that is the derate every figure in this section should be read against. It is an inference from the measured intensity and the published focusing geometry, not a measurement of the Strehl ratio itself. A tiled array carries the same derate plus its own fill-factor and residual-phase losses, which is where the 0.6 combining efficiency used below comes from ([04-laser-array](04-laser-array.md) §3.2 and §3.3).

### 2.3 The absolute ceiling

The Schwinger field is the intensity at which the vacuum itself becomes unstable against electron-positron pair creation:

```
  E_S = m_e² c³ / (e ħ) = 1.323 x 10¹⁸ V/m
  I_S = ½ c ε₀ E_S²     = 2.32 x 10²⁹ W/cm²   (single plane wave convention)
```

Conventions differ by a factor of about two depending on whether one or two counter-propagating waves are counted, so 2.3 x 10²⁹ and 4.6 x 10²⁹ both appear in the literature and mean the same thing.

The 2021 reported intensity sits **2.1 x 10⁶** below it. That gap is the entire remaining headroom in laser intensity as a physical quantity, and no route to closing it is known. It is quoted here only to fix the scale: everything this programme discusses happens in the bottom millionth of the available range.

---

## 3. The commercial laser survey

Catalogue figures, taken from manufacturers' published specifications and reproduced as stated. Prices are **not** included because none of these vendors publishes them; see Open questions.

### 3.1 What one box delivers

| System | Pulse energy | Pulse duration | Average power | Rep rate | λ | M² |
|---|---|---|---|---|---|---|
| Amplitude Satsuma X | 500 µJ | < 500 fs | 50 W | to 40 MHz | 1030 nm | < 1.3 |
| Amplitude Tangor 100 | 500 µJ | < 500 fs | 100 W | to 40 MHz | 1030 ± 5 nm | < 1.3 |
| Amplitude Tangor 300 | 1 mJ | < 500 fs | 300 W | to 40 MHz | 1030 ± 5 nm | < 1.5 |
| Light Conversion CARBIDE CB3 | 2 mJ | 250 fs to 10 ps | 120 W | to 10 MHz | 1030 nm | - |
| Light Conversion PHAROS PH2-5mJ | 5 mJ | 290 fs to 10 ps | 20 W | single shot to 1 MHz | 1030 ± 10 nm | < 1.3 |
| TRUMPF Dira 200-100 | 2 mJ | ≤ 1000 fs | 200 W | 50 to 400 kHz | 1030 nm | ≤ 1.4 |
| TRUMPF Dira 500-10 | 50 mJ | ≤ 600 fs | 500 W | 10 to 100 kHz | 1030 nm | ≤ 1.5 |
| TRUMPF Dira 200-1 | 200 mJ | ≤ 600 fs | 200 W | 1 to 100 kHz | 1030 nm | ≤ 1.5 |
| **TRUMPF Dira 1000-1** | **500 mJ, 1 J on request** | **≤ 600 fs** | **500 W** | **1 kHz** | **1030 nm** | **≤ 1.5** |

Three observations that matter more than the individual rows.

**Every system in this table is at 1030 nm**, so an array assembled from these vendors is at least plausibly spectrally compatible. That is a useful advantage: the wavelength that ICAN, XCAN and this programme all assume is one these catalogues sell. The rows are a selection and do not survey the whole market.

**The pulse energy spread across the catalogue is a factor of 2000, and it maps onto gain medium.** The fibre systems listed (Satsuma, Tangor) reach at most 1 mJ, the same order as the ~0.6 mJ that [04-laser-array](04-laser-array.md) §2.1 estimates from the B-integral and facet-damage limits; their listed durations differ from the 100 fs assumed there, so this is not a test of the estimate. The thin-disk systems listed (Dira) reach 1 J on request, three orders of magnitude higher, by putting the gain in a geometry with no fibre core to damage.

**This is [04-laser-array](04-laser-array.md) route (b) sitting in a catalogue.** Section 04 lists "change the gain medium, thin-disk or slab amplifiers at 0.1 to 1 J per element" as route (b), recommends against it in favour of route (a), and says that "if the only objective were a gamma source, buying a commercial system would be the first option to price". The Dira 1000-1 row is what that sentence refers to, and this section is the first time the set has put physical figures on the observation rather than leaving it as an aside.

**Route (b) capital cost remains unknown.** These systems are priced to order. The supplier-quotation work was dropped on 24 November 2026, and the architecture choice remains open.

### 3.2 What one box focuses to

At f/1, single channel, with no combining and the ideal Airy formula derated by nothing:

| System | Peak power | Focused intensity, f/1 |
|---|---|---|
| Amplitude Tangor 300 | 2.0 x 10⁹ W | 1.5 x 10¹⁷ W/cm² |
| Light Conversion PHAROS PH2-5mJ | 1.7 x 10¹⁰ W | 1.3 x 10¹⁸ W/cm² |
| TRUMPF Dira 200-1 | 3.3 x 10¹¹ W | 2.5 x 10¹⁹ W/cm² |
| TRUMPF Dira 1000-1 at 1 J | 1.7 x 10¹² W | 1.2 x 10²⁰ W/cm² |

A single Dira 1000-1 is already a relativistic-optics instrument. It is the array that is in question, not whether ordinary lasers can do interesting physics.

---

## 4. What an array of catalogue hardware reaches

Configuration: N channels, tiled aperture, f/1 focusing, combining efficiency 0.6 (fill factor times residual-phase Strehl, from [04-laser-array](04-laser-array.md) §3.2). Dira 1000-1 operated at 500 mJ and 1 kHz, which is the combination consistent with its stated 500 W average power ceiling.

| N | Peak power | Focused intensity | a₀ | T_hot | Array average power |
|---|---|---|---|---|---|
| 10 | 8.3 x 10¹² W | 3.7 x 10²⁰ W/cm² | 16.9 | 5.6 MeV | 5 kW |
| **100** | **8.3 x 10¹³ W** | **3.7 x 10²¹ W/cm²** | **53.5** | **18.83 MeV** | **50 kW** |
| 1,000 | 8.3 x 10¹⁴ W | 3.7 x 10²² W/cm² | 169 | 60.6 MeV | 500 kW |
| 10,000 | 8.3 x 10¹⁵ W | 3.7 x 10²³ W/cm² | 535 | 193 MeV | 5 MW |

### 4.1 The geometry closes, which is the surprising part

A 500 mJ compressed pulse at 600 fs run at 0.3 J/cm² on the last dielectric optic needs a 1.5 cm beam. One hundred of those on a hexagonal grid, at a pitch of two to three beam diameters for mounts and clearance, gives an array 36 to 53 cm across, focused by an off-axis parabola of the same diameter at f/1.

**The 2021 CoReLS experiment used a 28 cm beam on a 30 cm focal length parabola.** The array is in the same physical envelope as an instrument that has been built and operated. Whatever else is hard about this, the optical geometry is not exotic.

### 4.2 Where the array wins, and where it does not

| | 100 x Dira 1000-1, coherently combined | CoReLS PW, 2021 reported result |
|---|---|---|
| Focused intensity | 3.7 x 10²¹ W/cm² | 1.1 x 10²³ W/cm² |
| Shot rate | 1 kHz | 0.1 Hz |
| Average power at the focus | 50 kW | order of watts |
| Shots per day | 8.6 x 10⁷ | order of 10⁴ |

**The array loses on peak intensity by a factor of about thirty and wins on shot rate by a factor of ten thousand.** That is the honest comparison and it should replace any framing in which the array is a way to reach intensities a single laser cannot. It is not. It is a way to reach a given intensity **continuously**, and continuity is what a production mission needs and what a single-shot petawatt facility structurally cannot provide.

This is the same conclusion [04-laser-array](04-laser-array.md) §2.4 reaches from the fibre side, and it survives the substitution of thin-disk hardware for fibre. The argument for the architecture is average power and repetition rate. It has never been peak intensity, and the concept note's 10²⁴ W/cm² is the artefact of assuming otherwise.

---

## 5. The temperature question

The originating idea is thermal: heat a point hard enough and helium-4 comes apart. This section takes that seriously and computes the temperature, because the answer is more interesting than a dismissal.

### 5.1 What "temperature" means in a laser focus

A laser field is coherent, not thermal, and has no temperature of its own. What has a temperature is the electron population the field creates, and the standard measure is the normalised vector potential

```
  a₀ = e E / (m_e ω c) = 0.854 sqrt(I λ² / 10¹⁸)      I in W/cm², λ in µm, linear polarisation
```

with a₀ = 1 marking the onset of relativistic electron motion. The hot-electron temperature follows from ponderomotive scaling. Two forms appear in the literature and they differ by a factor of two inside the square root:

```
  T_pond = m_e c² [ sqrt(1 + a₀²/2) - 1 ]        cycle-averaged, linear polarisation
  T_Wilks = m_e c² [ sqrt(1 + a₀²)   - 1 ]        Wilks et al. 1992, as originally written
```

**This section uses the lower estimate, T_pond.** Wilks doubles the coefficient of a₀² inside the square root, so T_Wilks/T_pond approaches √2 at large a₀. At 100 catalogue channels, 26.83 MeV is about 42% above 18.83 MeV. Conversely, T_pond is about 30% below T_Wilks.

### 5.2 The numbers

| Focused intensity | E field | a₀ | Ponderomotive energy | T_pond | T_Wilks | T_pond in kelvin |
|---|---|---|---|---|---|---|
| 10¹⁸ W/cm² | 2.7 x 10¹² V/m | 0.9 | 0.099 MeV | 0.09 MeV | 0.17 MeV | 1.0 x 10⁹ K |
| 10²⁰ W/cm² | 2.7 x 10¹³ V/m | 8.8 | 9.9 MeV | 2.71 MeV | 4.01 MeV | 3.1 x 10¹⁰ K |
| **3.7 x 10²¹ W/cm²** | **1.7 x 10¹⁴ V/m** | **53.5** | **366 MeV** | **18.83 MeV** | **26.83 MeV** | **2.2 x 10¹¹ K** |
| 10²² W/cm² | 2.7 x 10¹⁴ V/m | 88.0 | 990 MeV | 31.28 MeV | 44.44 MeV | 3.6 x 10¹¹ K |
| 1.85 x 10²² W/cm² | 3.7 x 10¹⁴ V/m | 119.6 | 1.83 x 10³ MeV | 42.72 MeV | 60.63 MeV | 5.0 x 10¹¹ K |
| 2.2 x 10²² W/cm² | 4.1 x 10¹⁴ V/m | 130.5 | 2178 MeV | 46.63 MeV | 66.16 MeV | 5.4 x 10¹¹ K |

For 500 catalogue channels the intensity is five times the 100-channel value. The peak field is √(2I/(c ε₀)) with I in W/m². At λ = 1.03 µm, §5.1 gives a₀ ≈ 119.6413. The row uses the unrounded a₀ for the classical ponderomotive energy m_e c² a₀²/4 and both temperature estimates, with m_e c² = 0.511 MeV. Dividing T_pond by the Boltzmann constant gives the kelvin equivalent.

### 5.3 The finding: the temperature is sufficient

**At 100 catalogue channels the modelled hot-electron temperature is 18.83 MeV; at 500 channels it is 42.72 MeV** (1.85 x 10²² W/cm², a₀ = 119.6). On the Wilks form the corresponding model estimate for 100 channels is 26.83 MeV. The reference fibre case in [00-summary](00-summary.md) §3, at 500 channels and η = 0.6, gives 46.63 MeV under its assumptions. These are characteristic electron-temperature estimates, not measured photon spectra or evidence of reaction yield. A spectrum and transport calculation would be needed to estimate the above-threshold photon population.

It is worth stating why this does not contradict [03-feasibility](03-feasibility.md) Part 1, which rejects multi-photon absorption. Part 1 rejects the *mechanism* of climbing a ladder of nuclear states with 2.35 MeV photons, and that rejection stands: helium-4 has no ladder. What the temperature above describes is a completely different route, in which the field accelerates electrons, the electrons radiate bremsstrahlung, and a single bremsstrahlung photon above threshold does the work. That route is real, it is used in laser-driven photonuclear experiments, and Part 1 says nothing against it.

### 5.4 Why sufficient temperature does not produce helium-3

Three reasons, and the third is decisive.

**The temperature belongs to the electrons, not the nucleus.** The field couples through charge over mass. A helium-4 nucleus has twice the charge of an electron and about 7,300 times its mass, so its charge-to-mass ratio is about 3,650 times smaller. It experiences the field almost entirely as a centre-of-mass push, which excites no internal degrees of freedom. [03-feasibility](03-feasibility.md) Part 1 makes this point and it is unchanged: the residual coupling to the nuclear dipole is the 0.53 eV figure computed there.

**The focal volume is tiny.** A 1 µm³ focus holds of order 10¹⁰ helium nuclei at liquid density. Even a per-nucleus reaction probability of 10⁻⁶ per shot at 1 kHz is 10⁷ reactions per second, which is 8.77 x 10⁸ / 10⁷ = 88 times below the isotropic reference rate of §6, and thirteen orders of magnitude below what 50 g/day needs. Concentration is the thing superposition buys, and concentration is precisely the wrong currency for a rate problem: every joule spent making the spot smaller is a joule not spent making more of them.

**The rate is set by average power, and average power is the one quantity superposition cannot increase.** This is §1.1 restated where it bites. A hundred catalogue amplifiers deliver 50 kW whether they are phase-locked or scattered across a car park. Phase-locking changes where those 50 kW land, not how many there are, and [03-feasibility](03-feasibility.md) Part 2 depends only on how many there are.

---

## 6. The bremsstrahlung route, costed

§5.3 opens a route the set has not previously costed, so it is costed here. It is the route the originating "heat a point" intuition actually implies. Before geometric collection it is **better than the inverse Compton route the programme designs around**, by about two orders of magnitude. §6.4 derives an isotropic reference for the documented cell; the actual converter collection is awaiting calculation. That reference does not rescue production or establish a delivered rate.

### 6.1 The chain

Laser to hot electrons to bremsstrahlung to photodisintegration, with each step's efficiency stated:

| Step | Factor | Basis |
|---|---|---|
| Absorption into hot electrons | 0.30 | laser-solid interaction at a₀ >> 1; 10 to 50% is the observed band, 0.30 is mid-range |
| Hot electrons to bremsstrahlung | 0.50 | thick high-Z converter; generous |
| Fraction of bremsstrahlung **energy** above the approximately 20.635 MeV stationary-target threshold | exp(-E_th / T_hot) | see below; 20.578 MeV is the separation energy |
| Photon energy to photon number | mean photon above threshold ≈ E_th + T_hot | |
| Fraction of photons reacting in the target | 2.83 x 10⁻³ | liquid He-II over 1 m at the 1.3 mb working value, from [03-feasibility](03-feasibility.md) Step 5 |

The third row is the one worth deriving. The working spectrum here is the analytic approximation dN/dk ∝ (T/k) exp(-k/T) for an exponential hot-electron population. It is not a converter transport calculation. In this model the photon energy above a threshold k_th is

```
  ∫ k (T/k) exp(-k/T) dk  from k_th to ∞  =  T² exp(-k_th/T)
```

and the total is T², so **the fraction of bremsstrahlung energy above threshold is simply exp(-k_th/T_hot)** in this assumed spectrum. At T_hot = 18.83 MeV and k_th = 20.635 MeV that is about 0.334. This is not a transport result: the photon-number conversion also approximates the mean energy as E_th + T_hot, and neither it nor a constant 1.3 mb cross-section integrates the actual emitted spectrum.

### 6.2 The result

| Route | Average power | Reactions/s | He-3 per year | Shortfall vs 50 g/day |
|---|---|---|---|---|
| Inverse Compton, canonical ([03](03-feasibility.md)) | 5 kW | 4.29 x 10⁸ | 6.78 x 10⁻⁸ g | 2.7 x 10¹¹ |
| Bremsstrahlung, every above-threshold photon traverses 1 m | 5 kW | 1.12 x 10¹¹ | 1.78 x 10⁻⁵ g | 1.0 x 10⁹ |
| Bremsstrahlung, isotropic point-source reference | 5 kW | 8.77 x 10⁸ | 1.39 x 10⁻⁷ g | 1.31 x 10¹¹ |
| Bremsstrahlung, isotropic point-source reference | 50 kW | 8.77 x 10⁹ | 1.39 x 10⁻⁶ g | 1.31 x 10¹⁰ |

The second row is a step, not a rate the geometry can deliver: it is what §6.1 gives if collection is 1. The third and fourth rows additionally assume isotropic emission from the centre of the entrance window, with no window or converter attenuation. They are illustrative model rates; the actual rate into the cell is awaiting converter and spectrum transport.

**The mechanism, before collection, is about 260 times more efficient than inverse Compton scattering at equal average power**, because it skips the wakefield stage and the 10⁻⁴ scattering conversion entirely, within the working estimates of §6.1. Against the thermodynamic ceiling of [03-feasibility](03-feasibility.md) Step 2 that step runs at 7.3 x 10⁻⁵, which is consistent: 0.30 x 0.50 x 0.33 x 0.52 x 2.83 x 10⁻³. Collection multiplies it by 7.83 x 10⁻³, so the delivered fraction of the ceiling is 7.3 x 10⁻⁵ x 7.83 x 10⁻³ = 5.7 x 10⁻⁷, about twice the canonical 2.83 x 10⁻⁷ rather than two orders above it, under that isotropic reference alone.

### 6.3 What it costs to gain that, and why the verdict is unchanged

The spectrum and geometry limit this route; the branching model does not add a third penalty. The spectrum is the limit fatal to the surviving mission.

- **The spectrum is broad.** Bremsstrahlung is a continuum from zero to the electron energy. [02-nuclear-physics](02-nuclear-physics.md) already records why that is unacceptable for the work the programme is now for: a continuum source cannot measure a cross-section without unfolding, which adds a spectrum-dependent inference. Section 02 §4.3 also shows disagreement between laser-Compton measurements, so source type alone does not resolve the data. **The programme's best surviving justification is a quasi-monochromatic gamma source, and this route cannot produce one.**
- **The model does not predict worse tritium co-production.** §6.5 works the continuum against the same p-wave factors as [02-nuclear-physics](02-nuclear-physics.md) §2.2 and gets 1.15 tritium per helium-3, against about 1.2 on the 26 MeV line. The pure-tritium window is real and it is where the cross section has barely risen, so it does not dominate. What the continuum removes is the ability to choose that ratio, not the ratio itself.
- **The geometry remains a calculation to do.** §6.4 gives 7.83 x 10⁻³ for an isotropic point source, which removes most of the model rate advantage. A broad angular distribution alone does not establish that reference as the converter's collection factor.

At 5 kW in the isotropic reference the shortfall is 1.31 x 10¹¹, the same order as the canonical 2.7 x 10¹¹, not the 1.0 x 10⁹ of the collection-equals-1 step. The levers analysis in [03-feasibility](03-feasibility.md) Part 3 is unaffected because the bounded levers are bounded for the same reasons. The verdict on production does not move, and nothing in this section should be read as moving it. The production target in that verdict is unreachable by 2.7 x 10¹¹ in the canonical conditional case.

### 6.4 Geometric collection into the 1 m cell

The cell this set specifies is the one in [06-target-and-capture](06-target-and-capture.md): a one-metre column of 20 mm bore, 314 cm³. The converter sits on the entrance window. A ray from the centre of that window at angle θ to the axis travels 1/cos θ metres in the liquid if it clears the far window, and (10 mm)/sin θ metres if it hits the wall first. The full metre is available only inside

```
  bore radius / length = 10 mm / 1,000 mm = 0.010
```

which is 10.0 mrad. An inverse Compton beam at threshold is 0.48 mrad ([14](14-surviving-mission.md)), so this cell collects essentially all of it. Bremsstrahlung does not arrive like that.

The converter in §6.1 is thick, which is where the assumed factor 0.50 comes from. The [Particle Data Group multiple-scattering expression](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-passage-particles-matter.pdf) §34.3 gives a projected electron angular width, approximately 13.6 MeV/(βcp) at one radiation length for a relativistic electron. Taking pc = 20 MeV gives the illustrative scale

```
  13.6 MeV / 20 MeV = 0.68 rad
  0.68 rad / 0.010 rad = 68
```

Sixty-eight times the full-path aperture, but **that does not establish isotropic photon emission**. The photon angle depends on its energy and the electron trajectory at emission, which changes through the converter. The [Geant4 Physics Reference Manual's bremsstrahlung angular distributions](https://geant4.web.cern.ch/documentation/pipelines/master/prm_html/PhysicsReferenceManual/electromagnetic/electron_incident/bremsstrahlung/livermore_bremsstrahlung.html) retain these energy and angular dependences. No converter material, thickness, incident electron phase space or photon transport calculation is specified here.

For a point source at the centre of the entrance, let q = R/L = 0.010 and θ_c = arctan(q). For any normalised emitted photon angular density p(E,Ω), the thin-target path factor at energy E is

```
  G(E) = ∫ p(E,Ω) min(sec θ, q / sin θ) dΩ, over 0 <= θ < π/2
```

Backward photons contribute zero. A real converter also needs its spatial emission distribution, photon attenuation and energy-dependent nuclear cross-section folded into the reaction yield. Those inputs are not determined by the bore or the multiple-scattering width.

An **isotropic point-source reference**, p = 1/(4π), can still be calculated exactly. Its path-length-weighted factor is

```
  G_iso = (1/2) ∫[0,θ_c] tan θ dθ + (q/2) ∫[θ_c,π/2] dθ
        = (1/2) ln(sec θ_c) + (q/2)(π/2 - θ_c)
  θ_c ≈ 0.00999967 rad at q = 0.010
  (1/2) ln(sec θ_c) = 0.0000249988
  (0.010/2)(π/2 - θ_c) = 0.00780398
  0.0000249988 + 0.00780398 = 7.83 x 10⁻³
```

The first term integrates the cap rays' actual sec θ path rather than treating every one as exactly 1 m. The second is every steeper forward ray, weighted by its path to the wall. **The isotropic reference factor is 7.83 x 10⁻³; the actual converter factor is awaiting calculation.** Applied to the working collection-equals-1 row, this reference gives

```
  1.12 x 10¹¹ x 7.83 x 10⁻³ = 8.77 x 10⁸
  1.78 x 10⁻⁵ x 7.83 x 10⁻³ = 1.39 x 10⁻⁷
  8.77 x 10⁸ / 4.29 x 10⁸ = 2.04
  260 x 7.83 x 10⁻³ = 2.04
```

**About 2.04 times the canonical inverse Compton rate in this isotropic reference.**

The annual target is 50 g/day x 365 days = 18,250 g. Divide it by the annual yield, retaining the full product of the working inputs until rounding each shortfall to three significant figures. At 50 kW the yield scales by ten.

```
  5 kW:  18,250 / (1.78 x 10⁻⁵ x 7.83 x 10⁻³) = 1.31 x 10¹¹
  50 kW: 18,250 / (1.78 x 10⁻⁵ x 7.83 x 10⁻³ x 10) = 1.31 x 10¹⁰
```

For this isotropic reference at small R/L, the factor scales as (R/L) times about π/4:

```
  3.1416 / 4 = 0.7854
  0.10 / 0.7854 = 0.1273
  0.1273 x 2 x 1,000 mm = 254.6 mm
```

The leading small-R/L approximation would put a 10% factor at a bore of 254.6 mm on a 1 m column, already outside the documented geometry. It is not an exact bore solution, and it does not apply to an arbitrary broad source. No wider cell is adopted here.

### 6.5 Tritium per helium-3 under the continuum

[02-nuclear-physics](02-nuclear-physics.md) §2.2 gives about 4.8 tritium per helium-3 at 21 MeV and about 1.2 at 26 MeV, from ((E - 19.814)/(E - 20.578)) raised to 3/2. A continuum is not one row of that table. The weight at each energy is the product of three things already in the set: the photon spectrum of §6.1, proportional to (1/k) exp(-k/18.83 MeV); that same p-wave factor on each channel; and a dipole envelope of width 10 MeV centred at 26 MeV, the width section 02 uses for its sum-rule estimate, 25/((k - 26)² + 25).

The table is a midpoint rule in arbitrary common units. The proton and neutron weights are the spectrum, the envelope and the p-wave factor, multiplied by the bin width. It assumes equal channel normalisations and the same dipole envelope; it does not integrate measured excitation functions, and the threshold p-wave scaling has been extrapolated beyond its near-threshold domain.

| Bin (MeV) | Proton weight | Neutron weight |
|---|---|---|
| 19.814-20.578 | 0.0013 | 0 |
| 20.578-22 | 0.0205 | 0.0068 |
| 22-24 | 0.1072 | 0.0710 |
| 24-26 | 0.2408 | 0.1896 |
| 26-28 | 0.3271 | 0.2763 |
| 28-32 | 0.5373 | 0.4780 |
| 32-40 | 0.4278 | 0.3979 |
| 40-60 | 0.1939 | 0.1866 |
| 60-100 | 0.0283 | 0.0278 |

```
  0.0013 + 0.0205 + 0.1072 + 0.2408 + 0.3271 + 0.5373 + 0.4278 + 0.1939 + 0.0283 = 1.884
  0.0068 + 0.0710 + 0.1896 + 0.2763 + 0.4780 + 0.3979 + 0.1866 + 0.0278 = 1.634
  1.884 / 1.634 = 1.15
```

**The model gives 1.15 tritium nuclei per helium-3 nucleus**, against about 1.2 on the 26 MeV line from the same phase-space model. Refining the integration leaves that rounded ratio unchanged; it does not remove the nuclear-model uncertainty. The first bin is the pure-tritium window:

```
  0.0013 / 1.884 = 6.9 x 10⁻⁴
```

of the proton column. A wider envelope would weight the high-energy tail, where the two channels converge toward 1, and still would not reproduce the threshold-band ratio of about 5. The estimate sits with the 26 MeV row, not with the 21 MeV row.

This model does not predict a worse branching ratio than the design point. The actual continuum ratio awaits measured excitation functions and energy-dependent collection. The continuum gives no direct choice of the ratio and no direct event-by-event photon-energy tag. That is the objection in [02-nuclear-physics](02-nuclear-physics.md) §2.3 and §4.2, and it is unchanged.

### 6.6 Which route the set carries

Inverse Compton scattering. Not both.

The production mission is closed, and the isotropic reference rate at 5 kW is still short by 1.31 x 10¹¹, the same order as the canonical figure. The measurement mission needs a line that can be swept. Bremsstrahlung is a continuum, and the model ratio of §6.5 does not establish a useful measured selectivity advantage. Section 12 keeps the comparison. It is not a second gamma source, and [05-gamma-source](05-gamma-source.md) does not gain a second mission from it. The key-decisions tables record the choice.

---

## 7. What this section changes and what it does not

| Claim | Status |
|---|---|
| Coherent combining is the only way to raise the radiance of many ordinary sources | **New here.** Strengthens the architecture argument in [04](04-laser-array.md) §3 |
| The array's advantage is repetition rate, not peak intensity | Confirms [04](04-laser-array.md) §2.4 reason 3, now with a measured comparison |
| A 100-channel array of catalogue thin-disk amplifiers reaches 3.7 x 10²¹ W/cm² | **New here.** Route (b) of [04](04-laser-array.md) §2.3, quantified |
| Hot-electron temperature at that intensity is 18.83 MeV, at the nuclear scale | **New here.** The originating thermal intuition is vindicated |
| Multi-photon absorption is rejected | Unchanged. [03](03-feasibility.md) Part 1 |
| Direct bremsstrahlung is ~260x before collection in the working chain, and 2.04x in the isotropic cell reference | **Conditional model in §6.4.** Actual collection is awaiting calculation |
| Production shortfall for inverse Compton scattering | Unchanged. The canonical conditional shortfall is 2.7 × 10¹¹. The optimistic stress test gives 2.7 × 10⁹. The separate isotropic bremsstrahlung reference at 5 kW is 1.31 x 10¹¹ short |
| The array and its control problem are worth building | Unchanged, and better supported than before |

---

## Open questions

- [ ] **The converter's energy-resolved collection is awaiting calculation.** Specify its material, thickness and position, the incident electron energy, position and angular distributions, and the window geometry; then transport the photons into the documented cell and fold their paths with σ(E). The 7.83 x 10⁻³ isotropic point-source reference is not that calculation.
- [ ] **The 0.6 combining efficiency is inherited, not derived for thin-disk beams.** It comes from [04-laser-array](04-laser-array.md) §3.2 for a fibre array with small beamlets. A 100-element array of 1.5 cm beams has a different fill factor and a different pointing-stability budget, and the number should be recomputed rather than carried across.
- [ ] **The tritium ratio in §6.5 is not an integral over measured excitation functions.** It uses the p-wave factors of [02-nuclear-physics](02-nuclear-physics.md) §2.2 and a 10 MeV envelope. Evaluated curves would replace the 1.15; the midpoint sum is what this section can check.
- [ ] **Whether 100 thin-disk amplifiers can be phase-locked at all is unestablished.** Every demonstration in the record, including the 107-beam result published in 2020, is a fibre array. Thin-disk amplifiers have no equivalent of a fibre stretcher and their thermal lensing is a different problem. This is the assumption most likely to be wrong in this section.
- [ ] **Which scaling best describes a tiled array at normal incidence?** Compare both forms with laser-solid interaction studies for that geometry. The factor of two applies to the a₀² term inside the square root (§5.1). The Wilks temperature is about 42% higher in both catalogue cases in §5.2.
- [ ] **T_hot is a scaling law, not a simulation.** Every temperature in §5.2 comes from an analytic formula with no particle-in-cell run behind it, which is the standing warning for this repository applied to the one number this section is built on.
