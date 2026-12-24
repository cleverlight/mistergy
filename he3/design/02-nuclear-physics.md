# He-3 Programme - 02 Nuclear Physics

This section establishes the nuclear data the programme uses: the three channel separation energies and recoil-corrected photon thresholds, the reported (γ,n) measurements, the working cross-section assumption and the proposed energy band. The separation energies are derived from tabulated masses; the cross-section values are experimental reports with differing central values and uncertainties. The verdict on multi-photon absorption is stated but not argued here; that argument belongs to [03-feasibility](03-feasibility.md).

---

## 1. Helium-4 is the hardest target there is

### 1.1 Binding energy

| Nuclide | Binding energy B (MeV) | B/A (MeV) |
|---|---|---|
| ²H (deuteron) | 2.2246 | 1.112 |
| ³H (triton) | 8.4818 | 2.827 |
| ³He | 7.7180 | 2.573 |
| **⁴He** | **28.2957** | **7.074** |
| ⁶Li | 31.994 | 5.332 |
| ⁸Be | 56.4995 | 7.062 |
| ¹²C | 92.1620 | 7.680 |

The pattern in the third column is the entire story of this programme. Binding energy per nucleon climbs from 1.1 MeV at A = 2 to **7.07 MeV at A = 4**, then *falls back* to 5.33 at A = 6, and does not exceed the helium-4 value again until carbon-12. Helium-4 is a spike, not a step.

A neat confirmation sits in the table. Beryllium-8 is bound by 7.062 MeV per nucleon, marginally *less* than helium-4's 7.074:

```
  Q(⁸Be -> 2 ⁴He) = 2 x 28.2957 - 56.4995 = +0.092 MeV
```

Helium-4 is so tightly bound that two of them are more stable than the beryllium-8 nucleus made of them, which is why beryllium-8 falls apart in about 10⁻¹⁶ s and why stellar nucleosynthesis has to route around A = 8 through the triple-alpha process. That is the same 92 keV, arrived at from the same numbers.

### 1.2 Why it is bound so tightly

Helium-4 is **doubly magic at the smallest possible magic number**. Two protons and two neutrons fill the 1s₁/₂ shell completely for both species. The consequences compound:

- Every nucleon is in the lowest available orbital, so there is no valence nucleon to remove cheaply.
- N = Z, so the symmetry energy penalty is zero.
- The ground state is Jᵖ = 0⁺, T = 0: spin-saturated, isospin-scalar, spatially compact.
- With only four nucleons there is no surface-to-volume penalty of the kind that erodes binding in larger nuclei, and the tensor component of the nucleon-nucleon force acts coherently across all six pairs.

The measurable consequence is the separation energy, and it is extreme:

| Nucleus | S_n (MeV) |
|---|---|
| **⁴He(γ,n)³He separation energy** | **20.578 MeV** |
| ¹²C | 18.72 |
| ¹⁶O | 15.66 |
| ⁵⁶Fe | 11.2 |
| ²⁰⁸Pb | 7.37 |
| ²³⁸U | 6.15 |

Helium-4 has the largest neutron separation energy of any stable nucleus. **This single fact is the root cause of everything difficult in this programme.** It sets the photon energy that has to be manufactured, it forces a GeV electron accelerator into the system, it suppresses the cross-section, and it makes the energy bookkeeping of the fuel cycle marginal even before any efficiency is applied. Nothing downstream can be optimised around it.

---

## 2. The three breakup channels

### 2.1 Thresholds, derived

The separation energy is the difference of the tabulated binding energies. It is not quite the incident photon threshold for a stationary helium-4 target: momentum conservation gives Eγ,thr = S + S²/(2 M₄c²), where M₄ is the helium-4 nuclear mass. The added recoil term is about 0.05-0.08 MeV for these channels. The binding-energy arithmetic is:

```
  ⁴He + γ -> ³H  + p     S_p = 28.2957 - 8.4818        = 19.8139 MeV
  ⁴He + γ -> ³He + n     S_n = 28.2957 - 7.7180        = 20.5777 MeV
  ⁴He + γ -> d   + d     S_d = 28.2957 - 2 x 2.2246    = 23.8465 MeV
```

| Channel | Separation energy | Stationary-target photon threshold, including recoil | Products | Wanted? |
|---|---|---|---|---|
| ⁴He(γ,p)³H | **19.814 MeV** | **about 19.867 MeV** | tritium + proton | **no.** Makes tritium, not helium-3 |
| ⁴He(γ,n)³He | **20.578 MeV** | **about 20.635 MeV** | helium-3 + neutron | **yes.** This is the programme's reaction |
| ⁴He(γ,d)d | **23.847 MeV** | **about 23.923 MeV** | two deuterons | no, but see §5.3 - it is weak and costs little |

The 0.764 MeV gap between the first two separation energies is the number the originating concept note fell into. It gave 19.8 MeV as the helium-3 threshold, but that is the proton-channel separation energy. The recoil-corrected stationary-target thresholds are about 19.867 and 20.635 MeV respectively. **A gamma source below about 20.635 MeV cannot produce helium-3 from stationary helium-4.**

### 2.2 The proton channel opens first and is the stronger one

Two effects compound against the wanted channel:

- **It opens first.** The proton channel has a 0.764 MeV lower separation energy and a stationary-target photon threshold about 0.768 MeV lower after recoil. Above both thresholds, its available relative energy is correspondingly larger, before Coulomb and resonance effects.
- **Charge symmetry makes the two intrinsically comparable.** ³H + p and ³He + n are mirror final states, so in the absence of Coulomb effects the two matrix elements should be nearly equal. Whatever asymmetry exists is small; the phase-space advantage is not.

Near threshold the difference is dramatic. The ground state is 0⁺, an E1 photon takes it to 1⁻, and the final state (³He at ½⁺, a neutron at ½⁺) must therefore be emitted with odd orbital angular momentum, so l = 1 dominates. A p-wave threshold gives

```
  sigma  ~  k^(2l+1)  =  k^3  ~  (E_gamma - E_threshold)^(3/2)
```

The table uses photon energy minus separation energy as a proxy for the excess energy, neglecting recoil, resonance structure and the Coulomb barrier. This approximation is especially poor near threshold. The photon thresholds above determine whether a channel is open.

| Photon energy | (γ,p) excess | (γ,n) excess | Approximate ³H per ³He produced |
|---|---|---|---|
| 21 MeV | 1.19 MeV | 0.42 MeV | ~4.8 |
| 22 MeV | 2.19 MeV | 1.42 MeV | ~1.9 |
| 24 MeV | 4.19 MeV | 3.42 MeV | ~1.4 |
| 26 MeV | 6.19 MeV | 5.42 MeV | ~1.2 |
| 28 MeV | 8.19 MeV | 7.42 MeV | ~1.2 |

The large ratio in the first row reflects suppression in the denominator of this simple model. It cannot predict a measured branching ratio. That would require both excitation functions and the incident spectrum.

### 2.3 A broadband source is worse than this table suggests

The table assumes a monochromatic photon. A bremsstrahlung source gives a continuum: stationary-target photons from about 19.867 to 20.635 MeV can make tritium through (γ,p) but cannot yet make helium-3 through (γ,n). Photons below the first threshold do not open these channels, though they may interact elsewhere in the apparatus. This makes spectral characterisation important, but does not by itself establish a source or facility comparison. [12-intensity-limits](12-intensity-limits.md) §6.5 gives an internal continuum scenario of 1.15 tritium per helium-3 under equal channel normalisations, a shared dipole envelope and no energy-dependent collection. That is a model result, not a measured branching ratio; the actual continuum yield awaits measured excitation functions, spectrum and transport.

### 2.4 The tritium is not entirely wasted, only very slow

There is an irony worth recording, because it is a signpost rather than a consolation.

```
  ³H  ->  ³He + e⁻ + ν̄     t½ = 12.32 yr,  lambda = ln2 / 12.32 = 0.0563 /yr
```

Tritium and helium-3 have essentially the same molar mass (3.01605 against 3.01603 g/mol), so every gram of tritium made in the "wasted" channel becomes a gram of helium-3 eventually. The word doing the work is *eventually*: 5.6% of the inventory converts in the first year, half of it in 12.32 years. The proton channel is therefore not a loss, it is a **slow-release store** with a decade-scale release constant and a tritium licence attached.

Which quietly poses the question the rest of the document set has to answer. If the accepted route to helium-3 is to make tritium and wait, then the figure of merit is not photons at all, it is **tritium production rate**, and the machine that maximises tritium production rate is not a laser. It is a neutron source pointed at lithium. That is [11-alternative-routes](11-alternative-routes.md), and §6.4 below closes the same loop from the neutron side.

---

## 3. There is no bound excited state to work with

Helium-4's first excited state is the 0⁺₂ resonance at an excitation energy of about **20.21 MeV**, with a width of roughly 0.5 MeV. Compare:

| Nucleus | First excited state |
|---|---|
| **⁴He** | **~20.21 MeV** (0⁺₂, and it is unbound) |
| ¹²C | 4.44 MeV |
| ¹⁶O | 6.05 MeV |
| ²³⁸U | 0.045 MeV |

Two properties of that state matter, and they are independent:

- **It is above the particle-emission threshold.** The proton channel opens at 19.814 MeV, so the 0⁺₂ state sits 0.4 MeV *into* the continuum. It is a resonance that decays by emitting a proton, not a bound level that can hold excitation energy while more is delivered. Helium-4 has **no bound excited state at all**, and its 20.21 MeV first-excitation gap is the largest of any nucleus.
- **It is invisible to a single photon anyway.** A 0⁺ to 0⁺ transition is an electric monopole (E0) transition, and E0 cannot proceed by emission or absorption of a single real photon, which carries at least one unit of angular momentum. The one excited state helium-4 possesses cannot be reached by the mechanism under discussion even if it were bound.

**The consequence for any multi-photon scheme.** Multiphoton absorption in atoms works because there is a dense ladder of real intermediate states, each within an optical photon's reach of the last, so the process proceeds as a sequence of near-resonant steps. Helium-4 offers no rung. A scheme that absorbs ten photons of about 2.35 MeV would be a tenth-order perturbative process in which every intermediate step is off-shell by of order 20 MeV, and the amplitude carries that energy denominator nine times over. The resulting effective cross-section is not merely small; it is negligible by tens of orders of magnitude. Nonlinear QED at high normalised vector potential is a real and observed set of phenomena, but it acts on **electrons** (nonlinear Compton scattering, Breit-Wheeler pair production), not as a nuclear excitation ladder. The full argument, with the order-of-magnitude estimate, is in [03-feasibility](03-feasibility.md) Part 1 and is not repeated here.

This is why the architecture in [01-overview](01-overview.md) §4.2 uses **single** photons above the recoil-corrected stationary-target threshold, about 20.635 MeV, instead of trying to add up smaller ones. The often-quoted 20.578 MeV is the separation energy.

---

## 4. The giant dipole resonance in helium-4

### 4.1 The cross-section is of order 1 mb, not 8 mb

The (γ,n) central values in the 26-28 MeV window run from **0.8 mb to 2.26 mb**. Section 4.3 lists the EXFOR entry behind each end. The concept note used ~8 mb, which is a reasonable figure for a medium-mass nucleus. Against the working value the rate tables still use, and against the highest central value in the window:

```
  8 / 1.3 = 6.15
  8 / 2.26 = 3.54
```

Either comparison shows the note was high.

The reason is a sum rule, and it can be checked in three lines. The classical Thomas-Reiche-Kuhn dipole sum rule gives the energy-integrated photoabsorption cross-section as

```
  integral sigma_abs dE  =  60 x (NZ/A)  MeV.mb
```

For helium-4, N = Z = 2 and A = 4, so **NZ/A = 1**, and the classical sum gives helium-4 60 MeV·mb of dipole strength. That is the smallest of the nuclei compared here. It is not the smallest possible: the deuteron has NZ/A = 1 × 1 / 2 = 0.5.

| Nucleus | NZ/A | TRK integral (MeV·mb) | GDR centroid | Approximate peak σ |
|---|---|---|---|---|
| **⁴He** | **1.0** | **60** | ~26-28 MeV, very broad | **0.8 to 2.26 mb** for (γ,n), §4.3 |
| ¹²C | 3.0 | 180 | ~23 MeV | ~10 mb |
| ⁵⁶Fe | 13.9 | 836 | ~18 MeV | ~90 mb |
| ²⁰⁸Pb | 49.7 | 2,980 | ~13.4 MeV | ~640 mb |

Spreading 60 MeV·mb over a Lorentzian of width Γ gives a peak of 2·(sum)/(π·Γ). Helium-4's resonance is exceptionally broad, of order 10 MeV or more, because there is no collective restoring structure in a four-nucleon system to keep the strength narrow:

```
  sigma_peak(total absorption)  ~  2 x 60 / (pi x 10)  =  3.8 mb
```

Split between the (γ,p) and (γ,n) channels, that is roughly 1.9 mb each before any correction. The measured (γ,n) central values, 0.8 mb to 2.26 mb, sit around that estimate rather than on one side of it. The rate tables keep **1.3 mb** as a working value inside the same range. It is not itself an EXFOR point. The shortfall against the sum rule is expected: in helium-4 a substantial part of the dipole strength is pushed to very high excitation energy, tens to hundreds of MeV, by the short-range nucleon-nucleon correlations and the tensor force that make the nucleus so compact in the first place. Less of the sum rule sits in the GDR region than in a heavy nucleus, where the enhancement factor typically puts the observed integral *above* the classical sum. The same arithmetic applied to lead-208 with Γ = 4 MeV gives 474 mb against an observed ~640 mb, an enhancement of about 1.35, which is the usual result.

**So the smallness of the cross-section is not an experimental accident. It is the direct consequence of NZ/A = 1**, and it cannot be engineered around by any choice of source, target or geometry.

### 4.2 The experimental situation is genuinely unsettled, and that is an opportunity

It has to be said plainly: the ⁴He(γ,n)³He cross-section in and around the giant dipole resonance is **not well determined**. At 26.5 MeV the two laser-Compton active-target tables differ by the factor measured in §4.3:

```
  2.26 / 0.8 = 2.825
```

The disagreement has not converged. The contributing reasons are structural rather than a matter of one bad experiment:

| Source of disagreement | Why it bites here |
|---|---|
| Photon source calibration | bremsstrahlung experiments need an unfolded continuum spectrum; tagged-photon and Compton-backscatter experiments measure a narrow band directly. The two families have historically disagreed |
| Neutron detection efficiency | the neutron carries only a few MeV and must be counted absolutely, which is the classic systematic in low-cross-section photoneutron work |
| Detailed-balance inference | the cross-section is also extracted from the inverse capture reaction ³He(n,γ)⁴He, which is a different experiment with different systematics and does not always agree |
| Real versus virtual photons | electron-scattering measurements access the same strength through virtual photons and require a model-dependent conversion |
| Theory has moved too | ab initio calculations with realistic two- and three-nucleon forces have themselves shifted as the treatment of the continuum improved, so there has been no fixed theoretical anchor to arbitrate |

The canonical yields use the 1.3 mb working value, so they move with whichever scale is right. The upper central value against that working value, and the working value against the lower one:

```
  2.26 / 1.3 = 1.74
  1.3 / 0.8 = 1.625
```

Either shift propagates through yield estimates, so the published spread matters to this programme. **An independent measurement under well-characterised conditions could be a contribution**, but this reaction has already been measured at NewSUBARU, HIgS and other facilities. Any proposed experiment must explain how its energy, bandwidth, photon-flux calibration, target and detection method improve or independently check the existing measurements. Facility descriptions and source links are listed in [references](../references.md).

### 4.3 The measured spread

The numbers below were read on 2026-11-11 from the IAEA Nuclear Data Section master, [`IAEA-NDS/exfor_master` commit `2efecedd`](https://github.com/IAEA-NDS/exfor_master/tree/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall). The live EXFOR retrieval at `nds.iaea.org` returned HTTP 403, so this is the exchanged master rather than a web session. Every cross-section in the table is the DATA column of the named subentry. Journals are the REFERENCE field of that entry. Nothing here is taken from memory of a table.

[![4He(gamma,n)3He measurement spread](../diagrams/he4-photoneutron-spread.svg)](../diagrams/he4-photoneutron-spread.svg)

The plot shows angle-integrated central values from 20 to 34 MeV. Dashed traces use the external normalisations identified below. That does not establish a shared normalisation with another plotted campaign. The horizontal line at 1.3 mb is the working value the rate tables multiply by. It is not a point in any of these entries. An "own absolute scale" below means that the entry does not identify a shared normalisation with another listed campaign; it is not a proof that every systematic error is statistically independent.

| Campaign | EXFOR | What was measured | Scale | Value in or nearest 26-28 MeV |
|---|---|---|---|---|
| Shima et al., Phys. Rev. C 72, 044004 (2005), AIST TERAS, laser Compton, 4π TPC | M0680003, TABLE | (γ,n) | own absolute scale | **0.8 mb at 26.5 MeV** (the file writes .8; stat 0.06, sys 0.02). 1.35 mb at 29.8 MeV. Still rising. The entry comment records no peak at 26-27 MeV |
| Berman, Faul, Meyer and Olson, Phys. Rev. C 22, 2273 (1980), Livermore, positron annihilation in flight, 4π BF3 | L0051002 | neutron yield, (γ,n)+(γ,np) | own absolute scale. Pure (γ,n) only below the 26.1 MeV (γ,np) threshold the entry states | **1.00 mb at 26.301 MeV**. 1.09 mb at 24.302 MeV, below that threshold. The tabulated error is statistical. The entry text puts the systematic uncertainty as large as 15% at about 25.3, 26.3 and 28.3 MeV |
| Balestra et al., Nuovo Cimento A 38, 145 (1977), Turin, 85 MeV bremsstrahlung, cloud chamber | L0118003, CURVE from Fig. 2 | (γ,n), BRS | own scale as far as the entry shows. ERR-ANALYS says no information | **1.43 mb at 27.4 MeV** |
| Gorbunov, Phys. Lett. B 27, 436 (1968), Lebedev, cloud chamber | M0489002, CURVE from Fig. 1 | (γ,n) | own scale. Systematic from the photon-beam intensity about 6% | **1.73 mb at 26.5 MeV**. 1.96 mb at 24.5 MeV |
| Arkatov et al., JETP Lett. 17, 253 (1973), Kharkov, bremsstrahlung | G4076003, CURVE, digitised in the entry by GSYS2.4.7 | (γ,n), BRS | own scale. Statistical errors only | **1.63 mb at 26.8133 MeV** (file value 1.6253) and **1.84 mb at 28.8085 MeV** (file value 1.8391) |
| Nilsson et al., Phys. Rev. C 75, 014007 (2007), MAX-lab, tagged bremsstrahlung, liquid ⁴He, time of flight | M0708016, TABLE VI | (γ,n), angle-integrated | own absolute scale | **1.61 mb at 26.7 MeV** (stat 0.064, sys 0.287) |
| Tornow et al., Phys. Rev. C 85, 061001 (2012), HIgS, laser Compton, high-pressure ⁴He-Xe scintillator | L0175002, TABLE | (γ,n) | own absolute scale | **1.77 mb at 27.5 MeV** (total uncertainty +0.07, −0.12). 1.58 mb at 27.0 MeV |
| Murata et al., Phys. Rev. C 107, 064317 (2023), NewSUBARU, laser Compton, MAIKo TPC | K2755002, TABLE II | (γ,n) | own absolute scale. COMMON systematics: efficiency simulation 10% (ERR-1), incident photon number 4% (ERR-2), target density below 0.1% (ERR-3) | **2.26 mb at 26.5 MeV** (stat 0.25, sys +0.25, −0.24). Highest central value in the window |
| Malcom, Webb, Shin and Skopik, Phys. Lett. B 47, 433 (1973), Saskatchewan, time of flight | M0485002, CURVE from Fig. 1 | (γ,n) | **external deuteron normalisation.** MONITOR is ²H(γ,n), via Shin et al., Nucl. Phys. A 154, 482 (1970), normalised to Partovi, Ann. Phys. 27, 79 (1964). No shared normalisation with another plotted campaign is established | 2.07 mb at 26 MeV. Plotted dashed |
| Irish et al., Can. J. Phys. 53, 802 (1975), Toronto, bremsstrahlung time of flight | M0327018 | (γ,n), BRS | **normalised to an earlier Irish measurement.** The entry says the total was obtained by normalising to the cross-section measured by Irish et al., and MONIT-REF is Irish et al., Phys. Rev. C 8, 1211 (1973), EXFOR L0228, a 98-degree differential. STATUS is DEP on M0327002 through M0327007. The earlier measurement is not a separate trace here | 1.84 mb at 27.3 MeV. Plotted dashed |

**One campaign, counted once.** M0626003 (Shima et al. 2001) is STATUS `(SPSDD,M0680003)`, superseded by the 2005 table, and is not a second scale. M0669003 (Nilsson et al., Phys. Lett. B 626, 65, 2005) is the same MAX-lab facility, the same detector description and agreeing numbers (1.613 mb at 27 MeV against 1.61 mb at 26.7 MeV in the 2007 table). The entry does not mark it superseded. Treating the two as one campaign is an inference from that agreement, and the plot uses M0708016. M0998002 (Gorbunov and Spiridonov, JETP 7, 596, 1958) is the same Lebedev cloud-chamber laboratory and method; the 25.0 to 27.5 MeV bin reads 1.705 mb. The entries do not state a shared normalisation constant, and 1958 is not plotted as a second scale. M0047002 (Arkatov et al. 1976) is the same Kharkov linac and is the electric-dipole component, reaction code `,EP,SIG` with `POLAR = 1` (1.56 mb at 26 MeV), not a second total.

**The honest range of central values in the 26-28 MeV window is 0.8 mb to 2.26 mb.** The low end is Shima, M0680003, at 26.5 MeV. The high end is Murata, K2755002, at the same energy. Both are TABLE data from a laser-Compton beam on an active target, and neither entry ties its scale to the other or to the deuteron calculation. Their ratio is 2.26 / 0.8 = 2.825. Berman's 1.00 mb at 26.3 MeV sits inside the range and is a neutron yield above 26.1 MeV. Malcom's 2.07 mb and Irish's 1.84 mb also sit inside it, on scales the entries say are borrowed. The 1.3 mb working value sits inside the range. It is the value [00-summary](00-summary.md) §5 multiplies into n·σ·L, and it is not attributed to any row above.

Subentries that are ratios, differentials, multipole components or data outside this window were read and left off the plot: M0404003 is a (γ,p)/(γ,n) ratio, M0483002 is a differential, M0010002 is a bremsstrahlung (γ,n) total that starts at 40.0 MeV, M0034004 and M0047002 are electric-multipole components, and G4074, M0523002, M0579, M0591 and M0667 are asymmetries, ratios or differentials.

---

## 5. Choosing the photon energy

### 5.1 The tradeoff

| Photon band | (γ,p) | (γ,n) | (γ,d) | σ(γ,n) | ³H per ³He | Estimated neutron energy | Ideal electron energy (Thomson) |
|---|---|---|---|---|---|---|---|
| **20.7-21 MeV** just above threshold | open, little relative energy | open | closed | near zero in the phase-space model | ~5 or worse | 0.05-0.27 MeV | 1.06-1.07 GeV |
| **22-24 MeV** intermediate | open | open, rising | opens at about 23.923 MeV | climbing, perhaps 0.3-0.7 mb, awaiting measurement | ~1.4-1.9 | 1.0-2.5 MeV | 1.09-1.14 GeV |
| **26-28 MeV** near peak | open | open, at peak | open but weak, see §5.3 | 0.8 to 2.26 mb (working value 1.3 mb) | ~1.2 | 4.0-5.5 MeV | 1.19-1.23 GeV |

Channel openings use the stationary-target photon thresholds in §2.1. The ³H per ³He estimates use the simpler phase-space model in §2.2, which neglects recoil.

The neutron receives about three quarters of the available relative energy Eγ − Sₙ − Eγ²/(2M₄c²). Using Sₙ = 20.578 MeV and M₄c² ≈ 3,727 MeV gives about 5.33 MeV of relative energy at 26 MeV, of which the neutron takes about 4.0 MeV. These are calculated energy shares, as in [06-target-and-capture](06-target-and-capture.md) §§6 and 7.

The electron energies use the ideal Thomson relation in [05-gamma-source](05-gamma-source.md) §2.1. The 1.23 GeV entry corresponds to the 28 MeV comparison point before inverse-Compton recoil, outside the recommended operating band.

### 5.2 The threshold band is the trap

The appeal of sitting just above the recoil-corrected 20.635 MeV photon threshold is that the deuteron channel is closed and the source looks clean. It is not clean. The phase-space model gives **high tritium contamination and low helium-3 yield** near threshold because the p-wave factor suppresses the wanted channel while the proton channel is already open. This is a modelled trend, not a measured branching ratio. Nothing is gained by the deuteron channel being closed, for the reason in the next paragraph.

### 5.3 The deuteron channel is weak and costs almost nothing to allow

⁴He has T = 0 and the deuteron has T = 0, so the d + d final state is T = 0. For a self-conjugate N = Z nucleus the E1 operator is purely isovector, requiring ΔT = 1, so **E1 absorption into the d + d channel is isospin-forbidden**. It proceeds only through E2, through the small isoscalar E1 component, and through isospin mixing, and is correspondingly weak: tens of microbarns rather than millibarns. Avoiding it is not worth paying for. This is a useful result, because it means the only competitor that genuinely matters is the proton channel, and the proton channel cannot be avoided at any photon energy whatsoever.

### 5.4 Recommendation

**Design point 26 MeV, operating band 25-27 MeV.** The reasoning, in order of weight:

1. The (γ,n) reported central values in the 26-28 MeV band run from 0.8 mb to 2.26 mb (§4.3). The design point sits in that band, and the rate scenarios use 1.3 mb as an internal working assumption, not a measured point. At threshold the cross-section is zero, and the yield depends on the energy-dependent cross-section.
2. The phase-space model estimates a tritium-to-helium-3 branching near 1.2 : 1 there, against roughly 5 : 1 near threshold. These are estimates, not measured branching ratios.
3. The deuteron channel, though open, is isospin-suppressed and takes little flux (§5.3).
4. The neutron energy estimate in §5.1 provides an input for assessing activation. Whether this operating point minimises activation remains open (§6.3).
5. The proposed inverse Compton source would tune across 25-27 MeV by varying the electron energy over about 1.16-1.21 GeV in the Thomson limit.

The wider **1.06-1.21 GeV** ideal electron energy range in [00-summary](00-summary.md) §7 corresponds to photon energies from the stationary-target (γ,n) threshold of about 20.635 MeV to 27 MeV. At 27 MeV, inverse-Compton recoil raises the electron energy estimate to about 1.22 GeV. The **1.25 GeV** figure remains a preliminary design allowance. The accelerator specification depends on the source geometry and beam quality ([05-gamma-source](05-gamma-source.md) §2.1).

---

## 6. Neutron inventory

### 6.1 One neutron per helium-3 atom, by definition

Each ⁴He(γ,n)³He reaction releases one neutron. The helium-3 production rate therefore gives the neutron rate from this channel alone. None of the cases below establishes the facility shielding requirement.

| Case | Reactions/s | Neutrons/s | What it is for |
|---|---|---|---|
| **Canonical conditional** (5 kW array, 10⁻⁴ conversion, liquid target) | **4.29 × 10⁸** | **4.29 × 10⁸** | **preliminary target-source scenario only** |
| 1 kW ceiling | 3.03 × 10¹⁴ | 3.03 × 10¹⁴ | stating the bound only |
| 5 kW ceiling | 1.52 × 10¹⁵ | 1.52 × 10¹⁵ | stating the bound only |

The two ceiling rows assume 100% conversion of laser light into threshold-energy gammas and 100% of those gammas causing a reaction. Neither is approachable, so they describe a source that will not exist and they must not be used to size anything. See [00-summary](00-summary.md) §4 and §6. Section [06-target-and-capture](06-target-and-capture.md) also shows the difference in beam heating: the ceiling asks for 200 W into the liquid, while the 1 kW case of §4 there, at the canonical conditional conversion of 10⁻⁴, deposits about 20 mW. The illustrative conversion of about 10⁻⁵ would give a tenth of that. This section applies the ceiling-versus-scenario distinction to neutrons.

For scale, against the canonical conditional figure:

| Source | Approximate neutron output |
|---|---|
| **This target, canonical conditional** | **4.29 × 10⁸ n/s** |
| Sealed D-T neutron generator | 10⁸ to 10¹¹ n/s |
| Accelerator Be(d,n) source, mA class | 10¹² to 10¹³ n/s |
| *This target at the 1 kW ceiling (bound only)* | *3.03 × 10¹⁴ n/s* |
| *This target at the 5 kW ceiling (bound only)* | *1.52 × 10¹⁵ n/s* |
| 1 MW(th) fission reactor | 7.6 × 10¹⁶ n/s |
| 100 MW(th) VHTR | 7.58 × 10¹⁸ n/s |

The conditional target rate lies near the lower end of the sealed D-T generator range. Comparing emission rates alone cannot establish facility classification or shielding requirements.

[06-target-and-capture](06-target-and-capture.md) considers neutron counting separately, with illustrative detector efficiencies and background rates.

### 6.2 Point-source screening

Assume an isotropic point source at the **canonical conditional** rate and an approximate few-MeV fluence-to-dose coefficient of 4.0 × 10⁻¹⁰ Sv per n/cm². At 1 m without shielding this gives

```
  flux at 1 m   = 4.29e8 / (4 pi x 1e4 cm2)   =  3.41e3 n/cm2/s
  dose rate     = 3.41e3 x 4.0e-10            =  1.36e-6 Sv/s  =  4.9e-3 Sv/h
```

Relative to an illustrative 1 µSv/h reference level, the calculated dose rate is higher by a factor of 4.9 × 10³, or 3.7 decades. This comparison establishes neither a concrete thickness nor the adequacy of any existing wall or vault.

At the unreachable 1 kW ceiling, the same arithmetic gives 2.41 × 10⁹ n/cm²/s at 1 m and 3.5 × 10³ Sv/h, or 9.5 decades above the same reference level. This bound assumes 100% conversion and absorption.

Neither case predicts a boundary dose. Source geometry, scatter, streaming, capture gammas, the beam dump, collimator, activation and occupancy remain outside this calculation. See [06-target-and-capture](06-target-and-capture.md) §7.

### 6.3 Activation

These reactions illustrate possible activation products. Their half-lives alone cannot establish the inventory, dose after shutdown or maintenance schedule.

| Reaction | Product half-life | Where it bites |
|---|---|---|
| ²⁷Al(n,α)²⁴Na | 15.0 h | aluminium structure and cryostat components |
| ⁵⁴Fe(n,p)⁵⁴Mn | 312 d | steel structure and vessels |
| ⁵⁹Co(n,γ)⁶⁰Co | 5.27 yr | cobalt impurity in steels and hard-facing alloys |
| ²³Na(n,γ)²⁴Na | 15.0 h | concrete, if used |

The cryostat sits close to the target, so activation could affect maintenance access. The electron beam dump can produce photoneutrons independently of the helium reaction. The relative contributions of the target, dump and collimator to facility dose and activation await calculation.

### 6.4 What this does to the selling point, stated honestly

The primary D-³He reaction produces charged particles, but side reactions can produce neutrons, as [01-overview](01-overview.md) explains. The ⁴He(γ,n)³He production channel itself emits **one neutron per helium-3 atom**.

- **Neutron production occurs upstream.** Any assessment of the fuel cycle must include the production facility and its shielding requirements.
- **The neutron energy depends on the photon energy.** The approximate energy shares in §5.1 alone cannot establish material damage or activation in the production facility.
- **The energy balance is negative even before conversion losses.** Using the separation energy of 20.578 MeV as a lower bound on input and 18.353 MeV as fusion output gives a ratio of 0.892. The stationary-target photon threshold is higher once recoil is included. See [03-feasibility](03-feasibility.md) for the full balance.

One can also put an upper bound on the additional yield from neutron capture in lithium.

```
  ⁶Li + n  ->  ⁴He + ³H     Q = 4.78 MeV, thermal capture cross-section 940 b
  ³H  ->  ³He                t½ = 12.32 yr
```

Even if every target neutron produced tritium and every decay product were recovered, the eventual yield would at most double. Doubling the canonical conditional 68 ng/yr gives 136 ng/yr, and doubling the unreachable 1 kW ceiling of 0.048 g/yr gives only 0.096 g/yr. Actual capture efficiency, cost and shielding performance remain unknown.

The productive step in this whole chain is a neutron being captured in lithium, so compare the neutron supplies directly. **This target supplies 4.29 × 10⁸ n/s in the canonical conditional case. A 100 MW(th) VHTR would produce 7.58 × 10¹⁸ n/s, a factor of 1.8 × 10¹⁰ or about ten orders of magnitude more.** The lithium scenario assumes only 1 to 5% of those are captured in targets, in a reactor that is assumed to be built and paid for by electricity sales. Even against this target's unreachable 1 kW ceiling the reactor produces twenty-five thousand times as many neutrons. That comparison, not the laser physics, is the argument of [11-alternative-routes](11-alternative-routes.md).

---

## Open questions

- [ ] Which absolute scale is correct for ⁴He(γ,n)³He. §4.3 measures the spread. At 26.5 MeV the two laser-Compton active-target tables differ by 2.26 / 0.8 = 2.825, and the 26-28 MeV central values run from 0.8 mb to 2.26 mb. The residual is the scale itself: neutron efficiency, photon flux, bremsstrahlung unfolding, the Partovi monitor, curve digitisation, and a pure (γ,n) cross-section against the (γ,n)+(γ,np) neutron yield. Every yield figure in this set scales linearly with the 1.3 mb working value until that scale is settled. Resolving it is both a programme need and the programme's most defensible scientific deliverable.
- [ ] How does σ(γ,p)/σ(γ,n) vary across 20-30 MeV? [01-overview](01-overview.md) requirement G-2 calls for measuring the tritium-to-helium-3 branching ratio in the 25-27 MeV band. The phase-space estimates in §2.2 cannot replace measurements of the beam spectrum and both channel excitation functions.
- [ ] Whether the near-threshold rise really follows (E - E_thr)^(3/2). The p-wave argument is sound for pure E1, but the 0⁺₂ resonance sits at 20.21 MeV, immediately below the (γ,n) threshold, and its tail may distort the threshold region.
- [ ] The true width and centroid of the helium-4 dipole strength, and what fraction of the 60 MeV·mb sum rule actually sits below 40 MeV. This determines whether 26 MeV is the right design point or whether the peak is higher and flatter than assumed.
- [X] Resolve the electron energy envelope against the 27 MeV top of the operating band. [00-summary](00-summary.md) §7 now distinguishes the separation-energy convention, stationary-target nuclear recoil and the separate inverse-Compton recoil correction. The 1.25 GeV figure is a preliminary design allowance, not a validated specification.
- [ ] Whether the ⁴He(γ,d)d channel is weak enough to ignore entirely in the yield model, or whether the isospin-forbidden E1 leaks enough through isospin mixing to matter at the 26-28 MeV design point. Awaiting a literature value.
- [ ] Would the additional helium-3 yield from a lithium blanket (§6.4) justify handling tritium at demonstration scale?

---

*Previous: [01-overview](01-overview.md) | Next: [03-feasibility](03-feasibility.md)*
