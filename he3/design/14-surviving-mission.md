# He-3 Programme - 14 The Surviving Mission

[03-feasibility](03-feasibility.md) Part 5 reassigned the production mission and recorded "Gamma source design: Go" in the same table. Every section since has referred to that decision in passing without any section owning it. This one owns it: what the mission is, why inverse Compton scattering is the only mechanism that serves it, where the instrument would sit against the two facilities that already exist, what each application actually needs, and who would use the thing if it were built.

Nothing here changes a verdict. The production verdict stands at 10⁹ to 10¹¹ short and is not revisited.

---

## 1. The mission, in one statement

**Build a tunable, quasi-monochromatic, polarised gamma-ray source covering 1 to 30 MeV, by using the coherently combined array to drive a laser-wakefield accelerator to 1.06-1.21 GeV and inverse-Compton scattering a second laser arm off that electron beam. The gamma beam is the product.**

```
  array  ->  coherent combining  ->  two-arm split
                                       |
             drive arm  ->  laser wakefield accelerator  ->  1.06-1.21 GeV electrons
                                                                     |
             scattering arm  ------------------------------>  interaction point
                                                                     |
                                              collimator  ->  1-30 MeV gamma beam  ->  user
```

Drawn at [`../diagrams/system-architecture.svg`](../diagrams/system-architecture.svg). The two arms must meet within about 10 fs, which is [`../diagrams/two-arm-synchronisation.svg`](../diagrams/two-arm-synchronisation.svg).

**Two things survive [03-feasibility](03-feasibility.md), and they are different in kind.** The learned alignment control of [07-ai-control](07-ai-control.md) survives unconditionally, because it is valuable to any large phase-locked array whatever that array is eventually pointed at, which is why Part 5 recommends doing it first. The gamma source survives as the thing the programme should be about. This section is about the second.

---

## 2. Why inverse Compton, and why nothing else will do

A photon of energy E_L meeting an electron of Lorentz factor γ head-on is Doppler-shifted into the electron frame by ~2γ, scatters approximately elastically there, and is shifted again by ~2γ on the way back out. The two factors multiply:

```
  E_γ ≈ 4 γ² E_L
```

At γ = 2,067 that turns a 1.204 eV photon into about a 20.635 MeV photon, the stationary-target threshold including recoil. The 20.578 MeV value is the neutron separation energy. [05-gamma-source](05-gamma-source.md) §2 works the arithmetic and recoil correction.

Four properties follow from the kinematics, and the mission needs all four at once:

| Property | Where it comes from | Why the mission needs it |
|---|---|---|
| **Tunable** | E ∝ γ², so the electron energy sets the photon energy | a cross-section is a function of energy; you have to sweep it |
| **Quasi-monochromatic** | E(θ) ≈ 4γ²E_L / (1 + γ²θ²), so an aperture selects a band | a continuum cannot tell you which photon energy caused what |
| **Polarised** | the gamma inherits the drive laser's polarisation | angular-distribution and parity measurements need it |
| **Collimated** | emission into a cone of half-angle ~1/γ, 0.48 mrad at threshold | the beam reaches a small sample without a collimator throwing most of it away |

For the specified combination of tunability, bandwidth and collimation, inverse Compton scattering is the selected concept. The bremsstrahlung estimates in [12-intensity-limits](12-intensity-limits.md) §6 are model calculations with unverified collection and spectrum; they do not establish a measured rate advantage. Bremsstrahlung's broad spectrum is a limitation for energy-resolved cross-section work, but comparisons with other source types depend on the application and are not quantified here.

This is the third independent argument in the set that converges on inverse Compton: the mission needs it here, [13-neutron-free-routes](13-neutron-free-routes.md) §2 needs a band-limited source to keep the lithium-7 window closed to neutrons, and [12-intensity-limits](12-intensity-limits.md) §6 rejects its own cheaper alternative for the same reason.

---

## 3. Where this instrument would sit

Two relevant facilities provide comparison points. Their specifications, operating modes and status differ, so the table does not rank them as equivalent sources.

| | HIgS (TUNL / Duke) | ELI-NP VEGA (Magurele) | This programme |
|---|---|---|---|
| Energy range | facility material describes a broad operating range; flux depends on energy and mode | VEGA design specification: 1-19.5 MeV | 1-30 MeV design target |
| Bandwidth | mode- and energy-dependent; no common comparison value used here | VEGA design specification: better than 0.5% relative | uncosted, see Open questions |
| Polarisation | polarised | above 95% linear | inherits the drive laser |
| Peak flux | maximum total intensity about 3 x 10¹⁰ photons/s near 10 MeV, not a band-integrated user-beam comparison | design spectral-density specification above 5 x 10³ photons/eV/s | see below |
| Driver | storage-ring free-electron laser | VEGA design uses a storage-ring-based gamma source; the earlier EuroGammaS design was a different system | **laser wakefield** |
| Status | operating; a 2026 user call planned about 1,500 nuclear-physics hours, not a verified achieved annual total | design and commissioning programme; specifications are not achieved user-beam measurements | design only |

**Flux.** Under the assumed 10⁻⁴ conversion, a 5 kW array would put 0.5 W into photons near the 20.635 MeV stationary-target threshold, corresponding to about **1.5 × 10¹¹ photons/s** before collection. This is a conditional total-flux calculation, not a measured source result or an in-band delivered rate. [05-gamma-source](05-gamma-source.md) §6.2 gives a separate illustrative single-shot model near 10⁻⁵ conversion; it uses different assumptions and has not been reconciled with the average-power estimate. Neither estimate is compared here with facility output.

The two estimates in this document are not comparable facility measurements. [05-gamma-source](05-gamma-source.md) §6.2 models bunch charge and spot area rather than scaling average power, and its illustrative case gives 2.5 x 10⁷ gamma photons per shot at an assumed 100 Hz:

| §6.2 illustrative case | Flux |
|---|---|
| into the full 1/γ cone | 2.5 x 10⁹ γ/s |
| **collimated to 1% bandwidth** | **2.5 x 10⁷ γ/s** |

**The collimated row is an illustrative calculation, not a measured spectral-density result.** It assumes 100 Hz, as does the reference operating point in [05-gamma-source](05-gamma-source.md). Neither establishes this array's delivered in-band flux, and neither can be compared directly with facility specifications without matching energy, bandwidth, angular acceptance and duty conditions.

The proposed differentiator is a smaller accelerator footprint if a wakefield stage can deliver the required beam. That does not establish a university-scale facility: shielding, beam transport, target handling, staffing, licensing and user-beam performance remain uncosted or unverified. Facility novelty and comparative performance are not claimed here. HIgS facility parameters and the 2026 planned-hours figure are described by [TUNL](https://tunl.duke.edu/research/our-facilities) and its [2026 user call](https://tunl.duke.edu/higs-pac-2026); VEGA's design specifications and programme status are described by the [operator](https://www.eli-np.ro/gsd_second.php).

---

## 4. The applications

[03-feasibility](03-feasibility.md) Part 4 ranks four. The ranking is unchanged. What follows is what each one actually needs and why this instrument answers it.

### 4.1 Photonuclear cross-section measurement, 8-30 MeV

**The problem.** The evaluated photonuclear data record is thin and, where it is not thin, it disagrees with itself. The IAEA Photonuclear Data Library 2019 carries 219 isotopes, of which 199 evaluations are new and only 20 were retained from the 1999 library. Results from different laboratories for the same nucleus show systematic discrepancies: Saclay (γ,1n) cross-sections run generally larger than Livermore's while Saclay (γ,2n) run smaller, and the evaluators had to make recommendations to users about which to believe. Where no measurement exists at all, the library carries model predictions.

**Why this instrument.** Tunability and narrow bandwidth are what a cross-section measurement is made of, and average flux matters far less than either. That is the one application where this machine's weakest axis is also the axis nobody is asking about. [03-feasibility](03-feasibility.md) lists the binding constraint as "none serious; it is what the instrument is for".

**The unresolved measurement question.** Two laser-Compton datasets report 0.80 and 2.26 mb at a reported mean energy of 26.5 MeV, a central-value ratio of 2.825. Their beam responses and uncertainties differ, so the ratio alone does not identify the correct normalisation. A new measurement could contribute to resolving this discrepancy if its energy distribution, target response and uncertainty budget were characterised.

**Who uses it.** National nuclear data programmes and the IAEA Nuclear Data Section, whose 2016-2019 Coordinated Research Project on Photonuclear Data had as an explicit objective the measurement of cross-sections "for unexplored nuclei and cases of discrepant existing data". The downstream consumers the IAEA names are radiation shielding design, radiotherapy dose calculation, fission and fusion reactor physics, activation analysis, safeguards, waste transmutation and medical isotope production.

### 4.2 Nuclear astrophysics: the gamma process, 5-15 MeV

A distinct research application for the same measurement, described separately because its measurement need is identifiable.

**The problem.** The p-nuclei, a group of neutron-deficient isotopes between ⁷⁴Se and ¹⁹⁶Hg, are believed to form by sequences of photodisintegration in stellar environments at 2 to 3.5 GK. Modelling that requires the reaction rates. Despite decades of effort, **experimental cross-sections for gamma-process reactions are mostly unknown**, and the rates in use are predominantly Hauser-Feshbach theoretical calculations rather than measurements.

**Why this instrument.** (γ,p) and (γ,α) measurements benefit from tunable, narrow-band photon beams. Published work supports the scientific use of such facilities, but it does not by itself establish demand or funding for another instrument.

**Who uses it.** University nuclear astrophysics groups, the same community that competes for HIgS and ELI-NP beam time.

### 4.3 Nuclear resonance fluorescence assay, 2-8 MeV

**The problem.** Almost every isotope has a unique NRF spectral signature, so a tunable narrow-band gamma beam can identify isotopes non-destructively and through shielding. The named applications are cargo screening for special nuclear material, spent fuel and waste characterisation, and safeguards.

**Why this instrument.** The narrow energy spread, continuous tunability and tight collimation of a Compton source are the properties the technique depends on, and the energy band is reached by *lowering* the electron energy, which is the easy direction. Work in this area already uses laser Compton backscattering gamma-rays specifically.

**Throughput is a key constraint.** Average in-band flux affects scan time. The design may support method development if its beam performance is demonstrated, but no container scan, deployment suitability or portal economics have been measured here. [03-feasibility](03-feasibility.md) treats deployed-portal performance as marginal under its assumptions.

**Who uses it.** Safeguards and homeland-security research programmes, and the nuclear waste characterisation community. A deployed portal market exists in principle; nothing in this set costs one.

### 4.4 Photofission studies, 6-20 MeV

Energetically a clean match, and a monochromatic probe benefits fission-fragment and delayed-neutron work. The binding constraint is actinide handling and licensing rather than anything about the beam, so the instrument's suitability is not the deciding factor and this application does not drive the design.

### 4.5 Medical isotope production, 12-25 MeV

**The reaction is relevant, but this design's production case is unestablished.** ¹⁰⁰Mo(γ,n)⁹⁹Mo has been studied with accelerator-produced photons. This section does not verify a current scan count, a supply-shortage frequency or the system boundary needed to compare production routes.

The reported comparison of photonuclear output with neutron-induced fission is withdrawn: the audit did not identify a common basis for its 3,700-fold ratio. Any production comparison must match beam power, target geometry, enrichment, irradiation and processing losses. The gamma flux estimate for this design is also conditional on an unmeasured conversion chain, so medical production is not claimed as a market served by the proposed instrument.

---

## 5. The market, honestly described

**The plausible customer base is institutional, but this document does not size a market.** HIgS allocates beam time through a programme advisory process, and its 2026 call planned about 1,500 hours for nuclear-physics operations. That is a planned figure, not a verified achieved annual total. VEGA specifications describe a design and commissioning programme, not achieved user performance. These facts establish relevant operating models and technical targets, not global demand, oversubscription or a sales forecast.

What that implies for a third instrument:

- **Potential users include** national data programmes, university groups and safeguards researchers; no purchase commitments or facility-wide demand survey are cited.
- **Access and performance both matter.** Whether another source would be useful depends on its measured beam properties, availability, operating cost and fit with user experiments.
- **The footprint proposition is untested.** A wakefield accelerator may reduce accelerator length, but the complete facility footprint and university-site suitability have not been demonstrated.
- **Applied uses need their own case.** NRF screening and medical isotope production have different throughput and regulatory requirements; this programme has not established their demand or suitability.

**What this is not.** It is not a helium-3 business, it is not a power source, and it is not a route to either. Those were assessed and closed in [03-feasibility](03-feasibility.md), [13-neutron-free-routes](13-neutron-free-routes.md) and [11-alternative-routes](11-alternative-routes.md) respectively.

### Reading map

Named rather than cited, per [`../../CODING_STANDARDS.md`](../../CODING_STANDARDS.md). Each is a starting point a reader can verify independently.

- **IAEA Evaluated Photonuclear Data Library 2019** (IAEA/PD-2019), IAEA Nuclear Data Section. The library, its 219 isotopes and the Saclay-Livermore discrepancy discussion.
- **IAEA Coordinated Research Project on Photonuclear Data**, 2016-2019. Its stated objectives are the clearest available statement of where the measurement gaps are.
- **HIgS**, Triangle Universities Nuclear Laboratory at Duke. [Facility parameters](https://tunl.duke.edu/research/our-facilities) and [2026 planned user hours](https://tunl.duke.edu/higs-pac-2026).
- **ELI-NP VEGA**, Extreme Light Infrastructure Nuclear Physics, Magurele. [System description and programme status](https://www.eli-np.ro/gsd_second.php); listed performance values are design specifications.
- **The gamma-process literature** on p-nuclei photodisintegration rates, for the statement that experimental cross-sections are mostly unknown and the rates rest on Hauser-Feshbach calculations.

---

## 6. What the surviving mission is not

Several options have been examined in this set and only one of them is the mission. Recorded here because they are easy to conflate.

| Option | Status | Where |
|---|---|---|
| **Gamma source, photonuclear measurement** | **the surviving mission** | this section, [03](03-feasibility.md) Part 5 |
| Learned coherent alignment control | survives separately and unconditionally | [07](07-ai-control.md), [08](08-proof-of-concept.md) |
| He-3 by ⁴He photodisintegration | closed, short by 10⁹ to 10¹¹ | [03](03-feasibility.md) |
| Multi-photon absorption | closed permanently, on nuclear structure | [03](03-feasibility.md) Part 1 |
| He-3 by ⁶Li(p,α) with laser-driven protons | open as a channel decision, closed as a business | [13](13-neutron-free-routes.md) §4 |
| He-3 production as a mission | **closed** 2026-09-11; ⁶Li breeding kept as a finding | [11](11-alternative-routes.md) |
| Aneutronic fusion power | not assessed in this set; see Open questions | - |

---

## Open questions

- [ ] **The gamma flux figure spans an order of magnitude and the set has not closed it.** §3 quotes 1.5 x 10¹¹ γ/s at 5 kW on the canonical 10⁻⁴ conversion, while [05-gamma-source](05-gamma-source.md) §6.2 lands nearer 10⁻⁵ for this specific machine. The difference decides whether the instrument leads the field or trails it, and no section resolves it.
- [ ] **Bandwidth is costed once and never carried forward.** Spectral density, not total flux, is what HIgS and ELI-NP are specified on. [05-gamma-source](05-gamma-source.md) §6.2 gives one worked collimated figure, 2.5 x 10⁷ γ/s at 100 Hz into 1% bandwidth, and nothing scales it to the array's operating point or to the bandwidth a wakefield energy spread actually permits. Until that exists, §3's comparison table has an empty cell where the decisive row should be.
- [ ] **The footprint claim is asserted rather than costed.** §3 says the commercial thesis is university-scale delivery of national-facility performance. Nobody has drawn the hall, costed the shielding, or established what a wakefield stage needs around it.
- [ ] **No laser-wakefield-driven Compton source is a user facility anywhere.** That is either the opportunity or the reason it has not been done, and this set does not know which.
- [ ] **The applied markets are named but not sized.** NRF portal screening and medical isotope production both have real demand and neither has a number in this section beyond the flux gap.
