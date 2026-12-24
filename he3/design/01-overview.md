# He-3 Programme - 01 Overview

This section explains why helium-3 is scarce and why the proposed laser system falls short of the production target. The production mission is closed. The programme now studies a proposed gamma-ray source whose performance remains unverified. The architecture includes the GeV accelerator omitted from the original diagram. The design decisions and figures follow [00-summary](00-summary.md).

---

## 1. Mission

### 1.1 Why helium-3

Deuterium-helium-3 fusion is the reaction that makes fusion power look like an electrical machine rather than a boiler:

```
  D + ³He  ->  ⁴He (3.6 MeV)  +  p (14.7 MeV)      Q = 18.353 MeV
```

Both products of the primary D-³He reaction carry charge, which makes direct conversion a possible plant concept. This does not mean a D-³He plasma is neutron-free: D-D side reactions produce neutrons, and tritium from one branch can burn with deuterium to produce 14.1 MeV neutrons. The size of those neutron and fuel-cycle burdens depends on plasma operation and is not established by the reaction equation alone.

- **Direct conversion may be possible.** Charged products can in principle be decelerated electrostatically or induce current in a coil. The 60-80% efficiencies sometimes quoted are design projections, not demonstrated plant performance; actual conversion and recirculating-power requirements remain design-specific.
- **The primary channel emits no neutron.** The D-³He reaction itself has charged products, but secondary reactions in a deuterium-bearing plasma do produce neutrons and can activate plant structures.

Contrast deuterium-tritium, the reaction every mainstream tokamak and laser-fusion programme is built around:

```
  D + T  ->  ⁴He (3.5 MeV)  +  n (14.1 MeV)        Q = 17.59 MeV
```

Eighty percent of the yield leaves as a 14.1 MeV neutron.

### 1.2 What the D-T neutron actually costs

The neutron is not merely an inconvenience to be shielded. It sets the material lifetime, the fuel cycle, the maintenance concept and the power conversion architecture of the entire plant.

| Cost | Mechanism | Scale |
|---|---|---|
| **First-wall damage** | 14.1 MeV is above the (n,2n), (n,p) and (n,α) thresholds in every structural steel. Displacement cascades plus transmutation-produced helium and hydrogen in the lattice give swelling, hardening and embrittlement | roughly 10 dpa per MW·yr/m² of wall loading, so 10-30 dpa per full-power year at 1-2 MW/m²; helium production of order 10-15 appm per dpa against 0.1-0.5 for a fission spectrum |
| **Activation and waste** | transmutation of Fe, Ni, Co, Nb in the structure into Mn-54 (312 d), Co-60 (5.27 yr) and a long tail | the vessel internals become an intermediate-level waste stream; component life is set by damage, not by wear |
| **Tritium breeding** | tritium has a 12.32 yr half-life and no natural terrestrial supply, so it must be bred in situ from ⁶Li(n,α)T and ⁷Li(n,n'α)T with a breeding ratio above unity | a lithium blanket, a neutron multiplier (Be or Pb), an extraction and permeation-control plant, and a licensed multi-kilogram tritium inventory, all inside the neutron field they depend on |
| **Remote maintenance** | activated in-vessel structures cannot be approached | every in-vessel component change becomes a remote-handling operation, which is the dominant driver of plant availability |
| **Thermal conversion anyway** | 80% of the yield arrives as neutron kinetic energy, which is heat | you are back to a Rankine or Brayton cycle at 35-45%, so the direct-conversion advantage is lost even before the neutron damage is counted |

All five follow from the neutron. D-³He lowers the neutron yield without removing it (§1.3), so how much of each cost remains depends on plasma operation. The prospect of reducing them is why helium-3 is interesting enough to justify a programme aimed at making it.

### 1.3 The caveat that has to be stated

D-³He is **low-neutron, not no-neutron**, and honesty about that is load-bearing for everything below.

- Any deuterium-bearing plasma also burns D+D, which branches roughly evenly into T (1.01 MeV) + p (3.02 MeV) and ³He (0.82 MeV) + n (2.45 MeV). The tritium from the first branch then burns with deuterium and produces 14.1 MeV neutrons after all. Careful fuel management (³He-rich mixtures, prompt tritium removal) suppresses this to a few percent of the D-T neutron power rather than to zero.
- The D-³He cross-section peaks near 200 keV of centre-of-mass energy, so the required ion temperature is several times that of D-T, and bremsstrahlung losses scale unfavourably at that temperature. D-³He is a harder plasma-physics problem, not an easier one.

Neither point is this programme's to solve. Both are recorded because they set the value of the product: the customer for helium-3 is buying a large reduction in neutron flux, not its abolition. [02-nuclear-physics](02-nuclear-physics.md) shows that the photodisintegration route emits exactly one neutron per helium-3 atom it makes, which means the route being proposed here moves the neutron from the reactor to the fuel factory rather than eliminating it. Those neutrons are born below the 14.1 MeV of D-T, but energy alone does not establish less material damage or activation in the fuel factory, and this is not the clean story the concept note told.

### 1.4 How much helium-3 would actually be needed

A useful scale, derived from the numbers above rather than quoted:

```
  1 GW(e) at 60% direct conversion  ->  1.67 GW of fusion power
  18.353 MeV = 2.940e-12 J per reaction
  reaction rate = 1.67e9 / 2.940e-12 = 5.68e20 /s
  per year      = 5.68e20 x 3.156e7  = 1.79e28 reactions
                = 2.98e4 mol         = 89.8 kg of ³He
```

**A hypothetical 1 GWe deuterium-helium-3 plant would require about 90 kg of helium-3 per year** under the stated fuel-burn assumptions. The originating concept note's 50-100 g/day target is 18-37 kg/yr, a hypothetical production target rather than a measured market requirement. The route does not reach it.

---

## 2. The scarcity problem

### 2.1 Natural terrestrial sources are dilute and economic extraction is not established

| Source | ³He/⁴He ratio | What one gram would cost you |
|---|---|---|
| Atmosphere | 1.384 × 10⁻⁶ (helium itself is 5.24 ppm of air) | ³He is 7.3 × 10⁻¹² of air by volume, so a gram needs about 1.0 × 10⁹ m³ of air processed, a cube a kilometre on a side |
| Crustal and natural-gas helium | ~10⁻⁸ to 10⁻⁷, because crustal helium is radiogenic ⁴He from alpha decay | 13-130 tonnes of separated helium per gram of ³He, at an isotopic separation factor set by cryogenic distillation of two chemically identical noble gases |
| Lunar regolith | solar-wind implanted, **4-10 ppb by mass** in mature mare soils | **100-250 tonnes of regolith per gram** at full recovery, released by heating to roughly 700 °C. [11-alternative-routes](11-alternative-routes.md) §3.4 works the full range, and adds the energy cost: 16-39 MWh of heat per gram |

The natural-gas figure is an illustrative scenario, not a measured global inventory: it combines an approximate production quantity with an assumed isotope ratio. The obstacle is separation as well as uncertainty in the source inventory. Extracting a 10⁻⁷ isotopic impurity from a noble gas is a cost problem governed by the separation factor; gram-scale research separation does not establish a commercial supply route.

The lunar proposal is a published concept with uncertain resource grades and recovery assumptions. At the assumed 4-10 parts per billion, supplying a single gigawatt plant at 90 kg/yr would require processing of order 10⁷ tonnes of regolith per year at full recovery. This is an illustrative scale calculation, not a resource estimate or a schedule forecast. The unresolved questions include both measurement of accessible deposits and mining, energy and logistics engineering.

### 2.2 Tritium decay as a supply route

Tritium beta-decays to helium-3. Historical supply analyses discuss tritium inventories, but this document does not establish current commercial production or global inventory:

```
  T  ->  ³He + e⁻ + ν̄     t½ = 12.32 yr,  λ = ln2 / 12.32 = 0.0563 /yr
```

For scale only, an assumed tritium inventory can be converted to an idealised annual decay quantity:

```
  ³He output per year = 0.0563 x (tritium inventory)
  an assumed 20-30 kg inventory therefore decays to 1.1-1.7 kg/yr
```

This inventory calculation is illustrative, not an estimate of any current stockpile, production, global supply, trend or demand. Current output and procurement prices are not asserted here.

Other proposed routes include lunar regolith recovery and direct nuclear production, but their resource, rate and cost assumptions differ and they are not established commercial supplies. This programme assessed helium-4 photodisintegration; [11-alternative-routes](11-alternative-routes.md) compares it with lithium breeding and other concepts. Its results are scenario calculations, not proof that all alternative sources are impossible.

---

## 3. The concept, in one paragraph

The concept is to combine many fibre lasers coherently, distributing the source across multiple channels. The proposed learned controller would use a camera observing the combined beam to address array alignment at proof-of-concept scale only. The full array would need pairwise pick-off sensing ([07-ai-control](07-ai-control.md) §9). Its recommended sensing graph is at least three edges deep, the quoted per-edge requirement rests on a two-edge idealisation, no phase estimator has been chosen and nothing has been tested on a bench. Whether the hardware can meet the stated channel, pulse-energy and control targets remains unverified. The concept has relevant prior art, but that does not demonstrate this implementation or its performance.

[00-summary](00-summary.md) §3 records the decision to use the originating reference case of 100-500 elements at 10 W and 0.10 J per pulse as the roadmap's cost-basis scenario. It is not a validated or priced lower bound. [04-laser-array](04-laser-array.md) §2.4 retains its technical recommendation for a fibre array. Both cases carry the same 1-5 kW of total average power, so they give the same conditional feasibility figures.

---

## 4. What changed from the originating concept note

Four things changed. Three are numerical corrections and one is architectural. They are stated here once, without apology, because every later section depends on them.

### 4.1 The three numerical corrections

| # | The concept note said | The corrected value | Why it matters |
|---|---|---|---|
| 1 | (γ,n) separation energy **19.8 MeV** for ⁴He(γ,n)³He | **20.578 MeV** separation energy; about **20.635 MeV** stationary-target photon threshold including recoil. 19.814 MeV is the (γ,p) separation energy; its photon threshold is about 19.867 MeV | a beam below the recoil-corrected (γ,n) threshold cannot make helium-3 from stationary helium-4. The lower proton channel makes **tritium**. See [02-nuclear-physics](02-nuclear-physics.md) |
| 2 | giant dipole resonance peak cross-section **~8 mb** | **0.8 to 2.26 mb**, working value **1.3 mb**, near 26-28 MeV for (γ,n) | helium-4 is the most tightly bound light nucleus and is anomalously weak in the GDR region; 8 mb is representative of heavier nuclei. Against the working value, 8 / 1.3 = 6.15 |
| 3 | focal intensity **~10²⁴ W/cm²** | **1.3 × 10²² W/cm²** for 100 lasers into a 1 µm spot under ideal focusing assumptions | the note's stated power, repetition rate and pulse duration give the lower estimate. The N² comparison is against one beamlet filling one sub-aperture; against one ideal beam filling the same full aperture at equal total power, the ideal gain is unity. Coherent combination does not increase available power |

All three errors ran in the optimistic direction, which is the normal failure mode and the reason [00-summary](00-summary.md) exists as a single canonical number set.

### 4.2 The architectural change

**Multi-photon absorption is replaced by single-photon inverse Compton scattering off a laser-wakefield electron beam.**

The concept note proposed generating 2.35 MeV photons and having a helium-4 nucleus absorb about ten of them coherently to reach the breakup threshold. That does not work, and the reason is structural rather than a matter of degree: in atoms, multiphoton absorption works because there is a dense ladder of real intermediate states to climb. Helium-4 has **no bound excited state at all**. Its first excited state is a resonance at roughly 20.21 MeV, sitting essentially at the breakup threshold, and it holds the largest first-excitation gap of any nucleus. There is no ladder. The full argument, with the order-of-magnitude estimate of the perturbative amplitude, belongs to [03-feasibility](03-feasibility.md) and is not repeated here.

The replacement is inverse Compton scattering: accelerate electrons to about a GeV, collide a laser pulse head-on with them, and take the backscattered photon, whose energy scales as roughly 4γ²E_laser. ELI-NP's VEGA storage-ring design is specified up to 19.5 MeV; the earlier EuroGammaS linac design is distinct. **The proposed architecture** uses the laser array as an accelerator driver and would require coherent combining and alignment control.

### 4.3 What the revised proposal retains

The strategic insight survives all four changes intact:

> Instead of pursuing a single ultra-intense laser, distribute the intensity challenge across hundreds of phase-locked modest-power lasers, and use AI to solve the alignment problem autonomously.

More than survives: the corrected architecture makes the array *more* necessary, not less. The array's peak power is 100 TW at 100 elements and 500 TW at 500, and that is squarely the power range in which laser-wakefield acceleration reaches GeV electron energies in centimetres of plasma rather than the tens of metres a conventional radio-frequency linac needs. A coherently combined fibre array driving a laser-plasma accelerator is precisely the concept behind the ICAN and XCAN programmes, so the idea has a real lineage in the field. **The concept note had the right machine attached to the wrong nuclear endpoint.** Correcting the endpoint leaves the machine standing and gives it a mission it is genuinely well matched to.

---

## 5. System architecture

The originating architecture diagram had six blocks and showed the infrared-to-gamma conversion as a single box labelled "Compton Backscatter X-ray Converter", positioned as though it were an optical component sitting between two others. It is a GeV-class particle accelerator. It brings cost, a shielding envelope and technical risk that the original design left out, and that omission was its most consequential gap. Its cost and footprint have not been estimated against the rest of the system.

```
        +-----------------------------------------------------------+
        |  1. FIBRE LASER ARRAY                                     |
        |     100-500 elements, 10 W average each, ~1.03 um         |
        |     100 fs, 100 Hz, 0.10 J per element per pulse          |
        |     (unpriced reference budget basis, see note below)      |
        +-----------------------------------------------------------+
                                  |
                                  v
        +-----------------------------------------------------------+
   +--->|  2. CHANNEL GROUPS, THEN COHERENT COMBINING               |
   |    |     channels assigned to the two arms first               |
   |    |     each group combined on its own, actively phase-locked |
   |    |     whole array: 10 J (100) / 50 J (500) per pulse        |
   |    |     100 TW / 500 TW peak power across both arms           |
   |    +-----------------------------------------------------------+
   |                              |
   |             +----------------+-----------------+
   |             |                                  |
   |             v                                  v
   |    +--------------------------+   +----------------------------+
   |    |  3. LASER-WAKEFIELD      |   |  scattering arm            |
   |    |     ELECTRON ACCELERATOR |   |  its own channel group,    |
   |    |     gas jet / capillary  |   |  delayed to meet the bunch |
   |    |     cm-scale plasma      |   +----------------------------+
   |    |     1.06-1.21 GeV bunch    |                 |
   |    +--------------------------+                 |
   |             |                                   |
   |             +----------------+------------------+
   |                              |
   |                              v
   |    +-----------------------------------------------------------+
   |    |  4. INVERSE COMPTON SCATTERING STAGE                      |
   |    |     head-on collision, E_gamma ~ 4 x gamma^2 x E_laser    |
   |    |     collimation sets the delivered bandwidth              |
   |    +-----------------------------------------------------------+
   |                              |
   |                              v
   |                   GAMMA BEAM, 20-27 MeV
   |                   quasi-monochromatic, collimated
   |                              |
   |                              v
   |    +-----------------------------------------------------------+
   |    |  5. LIQUID HELIUM-4 TARGET                                |
   |    |     He-II ~2 K, 2.18e22 /cm3, ~1 m path                   |
   |    |     (g,n) -> He-3 + n     (g,p) -> H-3 + p                |
   |    |     reacting fraction 2.83e-3                             |
   |    +-----------------------------------------------------------+
   |                  |                             |
   |                  v                             v
   |    +--------------------------+   +----------------------------+
   |    |  6. PRODUCT SEPARATION   |   |  7. NEUTRON SHIELDING      |
   |    |     cryogenic separation |   |     and gamma beam dump    |
   |    |     + noble-gas mass     |   | 4.29e8 n/s conditional;    |
   |    |       spectrometry       |   |     3.03e14 n/s is the     |
   |    |                          |   |     1 kW ceiling, a bound  |
   |    +--------------------------+   +----------------------------+
   |
   |    +-----------------------------------------------------------+
   +----+  8. AI ALIGNMENT CONTROLLER                               |
        |     PoC: camera -> learned model -> actuators, ~10 Hz     |
        |     full scale: pairwise pick-off sensing on a            |
        |       two-tier graph -> learned model (07 §9)             |
        |     objective: far-field concentration and ICS yield      |
        +-----------------------------------------------------------+
                                  ^
                                  |
                     diagnostics fed back to the controller:
                     combined near and far field, wakefield
                     pointing and bunch charge, ICS photon yield
```

**Blocks 1 and 2 depict the originating reference case used for the roadmap cost basis.** The 100-500 elements at 10 W and 0.10 J shown here are the concept note's specification, not a cost estimate or demonstrated configuration. [04-laser-array §2.4](04-laser-array.md#24-recommendation-route-a) finds 0.10 J per fibre channel to be roughly 100 times beyond its estimated fibre limit and recommends of order 10⁴ channels at ~1 mJ. The total average power is 1-5 kW in both cases, so the conditional rate arithmetic downstream of block 2 is unchanged. [00-summary §3](00-summary.md#3-laser-array-specification) compares both cases and records the roadmap basis.

Two further features of this diagram differ from the original in ways worth stating explicitly.

- **Block 3 is new and it is large.** It is not a component, it is a subsystem with its own vacuum, gas handling, plasma diagnostics, electron spectrometer, beam dump and radiation envelope.
- **The camera formulation is the proof of concept, not the programme.** Block 8 shows both because they are two different machines. A far-field camera is the proposed sensor at bench scale, and whether it is sufficient there awaits the planned validation ([08-proof-of-concept](08-proof-of-concept.md)). The analysis in [07-ai-control](07-ai-control.md) §9 concludes that it does not survive the scale-up, because a global metric carries only a 1/N share of the information about any one channel. The full array senses pairs directly. See [00-summary](00-summary.md) §11.
- **The control loop closes on the physics output, not just on the optics.** The original loop ran from a camera back to beam alignment. The corrected loop can also use wakefield pointing and measured gamma yield as its objective, which is a far stronger training signal than fringe contrast and is one of the more interesting parts of [07-ai-control](07-ai-control.md).

| Block | Owning section |
|---|---|
| 1, 2 Laser array and coherent combining | [04-laser-array](04-laser-array.md) |
| 3, 4 Wakefield accelerator and inverse Compton stage | [05-gamma-source](05-gamma-source.md) |
| 5, 6, 7 Target, separation, neutron handling | [06-target-and-capture](06-target-and-capture.md) |
| 8 Alignment controller | [07-ai-control](07-ai-control.md), [08-proof-of-concept](08-proof-of-concept.md) |

---

## 6. Design decisions

These mirror section 11 of [00-summary](00-summary.md). The reasoning column is the addition; if the decision text ever diverges from the summary page, the summary page wins and the divergence is a defect to report.

| Topic | Decision | Reasoning |
|---|---|---|
| Reaction channel | **Decision retired** when the production mission closed. Single-photon ⁴He(γ,n)³He remains the reference case. Neither alternative in [13](13-neutron-free-routes.md) was adopted. | the 20.578 MeV separation energy corresponds to a stationary-target photon threshold of about 20.635 MeV including recoil; the (γ,p) channel's 19.814 MeV separation energy corresponds to about 19.867 MeV |
| Multi-photon absorption | **rejected** | helium-4 has no bound excited state below breakup, so there is no ladder of real intermediate states to climb. [03-feasibility](03-feasibility.md) |
| Gamma generation | proposed inverse Compton scattering off a laser-wakefield electron beam | inverse Compton sources are demonstrated with other accelerator architectures; this wakefield-driven source's spectrum, flux and operation are not demonstrated |
| Bremsstrahlung route | **Not carried.** It does not replace inverse Compton | a continuum needs spectral unfolding. In the isotropic point-source reference case in [12](12-intensity-limits.md) §6.4, a collection factor of 7.83 x 10⁻³ gives 8.77 x 10⁸ reactions/s at 5 kW, about twice the canonical conditional rate. Actual converter collection is awaiting calculation |
| Electron energy | about 1.06-1.21 GeV ideal; 1.25 GeV preliminary design allowance | the low end corresponds to the stationary-target photon threshold near 20.635 MeV, including nuclear recoil; the top reaches 27 MeV before the separate Compton recoil correction. These estimates do not constitute a validated accelerator specification |
| Target | superfluid He-II at ~2 K | 2.18 × 10²² /cm³ against 2.41 × 10²⁰ for 10 bar gas; with a 100 cm liquid path versus 10 cm gas path, the modelled reacting fraction is about 900 times larger |
| Array architecture | coherently combined, tiled aperture, actively phase-locked | tiled aperture keeps per-element optics simple and makes element count a manufacturing variable rather than a redesign |
| **Channel count** | Roadmap reference-budget basis: 100-500 × 0.10 J. It is not an established cost floor. [04](04-laser-array.md) retains route (a) as a technical recommendation | [04-laser-array](04-laser-array.md) §2.4 estimates the fibre pulse-energy limit. [00-summary](00-summary.md) §3 records the reference-case decision; an attainable cost floor is not established |
| Alignment control | learned controller; camera feedback and no wavefront sensor at proof-of-concept scale, pairwise pick-off sensing on a two-tier graph at full scale ([07](07-ai-control.md) §9) | at bench scale the point of the demonstration is that commodity sensing suffices, and adding a wavefront sensor would prove a different and less interesting claim; at full scale a global metric carries only a 1/N share of the information about any one channel, so the camera formulation does not survive the scale-up |
| Primary mission | gamma-ray source and photonuclear instrument | [14](14-surviving-mission.md) identifies potential applications. Beam performance, facility footprint and user demand remain unverified for the proposed wakefield-driven source |
| Production mission | **closed** (operator decision 2026-09-11); the ⁶Li route is a recorded finding | 12-60 g/yr against ≤ 0.240 g/yr at an unreachable 100% efficiency, so the assessment stands and is worth keeping. What changed is that this programme no longer carries the requirement. [11-alternative-routes](11-alternative-routes.md) |

---

## 7. Requirements

### 7.1 Gamma-source mission (primary, proposed)

The system shall:

| Ref | Requirement | Basis |
|---|---|---|
| G-1 | deliver a collimated gamma beam continuously tunable across **20-27 MeV** | spans the stationary-target ⁴He(γ,n)³He photon threshold of about 20.635 MeV, including recoil, to the measured 26-28 MeV cross-section region |
| G-2 | measure the tritium-to-helium-3 branching ratio in the 25-27 MeV band | the phase-space model in [§02](02-nuclear-physics.md) estimates about 1.2 : 1 at 26 MeV. The (γ,p) channel is open throughout the band. Establishing the ratio requires measurements of the beam spectrum and both channel excitation functions |
| G-3 | produce a 1.06-1.21 GeV electron bunch from a laser-wakefield stage driven by the combined array, with pointing and charge stability sufficient for a repeatable ICS luminosity. | The ideal energy range excludes the ~1% Compton recoil correction. The preliminary allowance of 1.25 GeV requires validation across the band. [05-gamma-source](05-gamma-source.md), [00-summary](00-summary.md) §7 |
| G-4 | maintain coherent combination of the full array at 100 Hz with residual piston phase error at or below **λ/20 RMS** (51.5 nm at 1.03 µm), target λ/40, giving a combining efficiency of 0.91 | [04-laser-array](04-laser-array.md), [00-summary](00-summary.md) §10. The proof-of-concept bench is held to the looser π/4 rad (λ/8) acceptance bar; the two are different stages, not a conflict |
| G-5 | hold alignment autonomously, recovering from thermal and mechanical disturbance without human intervention, for at least one hour at prototype scale | inherited from the concept note's 20-beam scaling criterion |
| G-6 | measure delivered photon flux and spectrum absolutely, to a precision better than a factor of two | this is the scientific deliverable, not an ancillary diagnostic. The measured discrepancy is 2.26 / 0.8 = 2.825; it does not relax the precision requirement. [02-nuclear-physics](02-nuclear-physics.md) §4.3 |
| G-7 | use **4.29 × 10⁸ n/s** as the canonical conditional target-neutron source term for preliminary assessment | this is a model case, not a measured rate or a facility shielding basis. The 1 kW ceiling of 3.03 × 10¹⁴ n/s assumes 100% conversion and absorption; the electron beam dump, collimator and other sources also require assessment |
| G-8 | detect helium-3 production as a **signal** rather than as a mass | see below |

Requirement G-8 is the one that replaces the production claim, and it is worth making concrete. Taking the canonical conditional chain from [00-summary](00-summary.md) §4.2 - the 5 kW array, a laser-to-gamma conversion efficiency of order 10⁻⁴ and the liquid-target reacting fraction of 2.83 × 10⁻³:

```
  5 kW / 3.297e-12 J        =  1.52e15 reactions/s   (the ceiling, unreachable)
  1.52e15 x 1e-4 x 2.83e-3  =  4.29e8 reactions/s    (the canonical conditional rate)
                            =  3.7e13 atoms/day  =  1.9e-10 g/day  =  68 ng/yr
```

That is under 200 picograms per day, which is nothing whatsoever as a commodity. The atom count alone does not make it a measurement. Noble-gas mass spectrometer detection limits of order 10⁶ to 10⁸ atoms are below the 4.3 × 10⁸ atoms one second of beam time makes, but the product sits in ordinary helium that already carries helium-3, and neither product assay nor neutron counting has been demonstrated for this source ([06-target-and-capture](06-target-and-capture.md) §8). **The concept note's "photodisintegration signal detected" success criterion is retained as an aim**; the "50-100 grams per day" criterion is not.

Note the denominator, because this set got it wrong once. The canonical conditional rate is **2.83 × 10⁻⁷ of the ceiling**, not the 10⁻⁹ an earlier draft stated: 10⁻⁹ was the shortfall against the 50-100 g/day *target* misapplied to the ceiling. The correction is recorded in [00-summary](00-summary.md) §4.2 and it changes no verdict. The efficiency chain used here is owned by [03-feasibility](03-feasibility.md).

### 7.2 Production mission (closed)

The originating requirement was 50-100 g/day of helium-3. Against the canonical figures that means:

| Target | Reactions/s | Gamma power absorbed at threshold |
|---|---|---|
| 50 g/day | 1.16 × 10²⁰ | 381 MW |
| 100 g/day | 2.31 × 10²⁰ | 762 MW |

A 1-5 kW array cannot supply 381 MW of absorbed gamma power, and coherent combining does not increase the available total power. The requirement was therefore reassigned to the route below, and on 2026-09-11 the operator closed it: this programme pursues the gamma-source proposal only. The table records the calculation; it does not describe a system being built.

| Ref | Requirement | Owner |
|---|---|---|
| P-1 | produce helium-3 at 10 g/yr or better | ⁶Li(n,α)T breeding in a 100 MW(th) VHTR, giving 12.0 g/yr at 1% neutron capture and 59.9 g/yr at 5%. [11-alternative-routes](11-alternative-routes.md) |
| P-2 | accept a 12.32 yr delay between production and availability | intrinsic to the tritium decay clock; it is a working-capital problem, not a technical one |
| P-3 | host the breeding blanket without compromising the reactor's safety case | [../../vhtr/design/00-summary.md](../../vhtr/design/00-summary.md) and the VHTR materials and neutronics sections |

The laser programme retains no production requirement. Retaining one would be a false record of what the machine can do, and the whole value of this document set is that the numbers are honest.

---

## Open questions

- [X] Per-element pulse energy. **Answered by [04-laser-array](04-laser-array.md) §2.4: 0.10 J per fibre channel is above the estimated fibre limit.** The B-integral and facet-damage limits are worked independently there and both land near ~0.6 mJ, a design estimate rather than a demonstrated physical ceiling. The recommendation is to hold total average power at 1-5 kW and let the channel count float to of order 10⁴ at ~1 mJ each. [00-summary](00-summary.md) §3 records the decision to retain the 100-500 element reference case as an illustrative budget for the roadmap and [10-economics](10-economics.md).
- [ ] Whether the wakefield stage is driven by the full combined array or by a subset, and how many channels each arm needs. [05-gamma-source](05-gamma-source.md) §5.1 proposes splitting by channel group, not by beamsplitter, and that allocation is unverified. This determines whether the array is one machine or two.
- [ ] Repetition rate compatibility. Laser-wakefield accelerators are typically demonstrated at 1-10 Hz because of gas load and target replenishment; the array specification is 100 Hz. Awaiting assessment in [05-gamma-source](05-gamma-source.md).
- [ ] Whether the neutron produced alongside each helium-3 atom should be captured in a lithium blanket around the target rather than merely shielded. Capture would roughly double the eventual yield through the tritium decay path, at the cost of a tritium licence.
- [ ] Whether the gamma-source mission has enough independent demand to fund the programme on its own, absent any helium-3 claim. This is the question that decides whether the rescoping is a rescue or a graceful retirement, and it is a market question rather than a technical one.
- [ ] Whether the alignment controller's objective should be an optical metric or the measured physics output. The latter is a much sparser and noisier reward signal but is the quantity actually being optimised.

---

*Previous: [00-summary](00-summary.md) | Next: [02-nuclear-physics](02-nuclear-physics.md)*
