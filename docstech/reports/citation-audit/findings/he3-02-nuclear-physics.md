# He-3 02 Nuclear Physics audit

Source [he3/design/02-nuclear-physics.md](../../../../he3/design/02-nuclear-physics.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The tabulated light-nucleus inputs and plotted measurements follow separate source paths. The EXFOR curve values are independently reproduced from the pinned master. Lab-photon thresholds need recoil beyond the separation-energy subtraction.

## Findings

- Lines 80-96 calculate nuclear separation energies correctly to their stated precision. In the target rest frame the incident photon also supplies final-system recoil. Writing S for the separation energy and M for the target mass, the threshold is S + S²/(2Mc²), which raises each threshold by roughly 0.05-0.08 MeV. A photon energy of 19.8 MeV is below even the stated 19.814 MeV separation energy. This affects the literal 19.8 MeV claim and propagates to summary §2 and the corresponding chapter 01 and chapter 05 references. [AME2020](https://nds3.westeurope.cloudapp.azure.com/amdc/)
- Lines 151-162 use a 12.32-year half-life consistent with the ENSDF dataset. The fraction decayed by the first anniversary is 1 minus exp(-ln 2 / 12.32), about 5.47%; 5.6% is the rounded instantaneous annual rate, used as a first-order approximation. [ENSDF decay data](https://www.nndc.bnl.gov/nudat3/getdecaydataset.jsp?dsid=3h+bM+decay&nucleus=3HE)
- Lines 175-190 agree with the TUNL light-nucleus level evaluation on the 20.21 MeV first excitation, its 0⁺ state and 0.50 MeV width. The comparison table alone is insufficient to substantiate the universal largest-gap claim. [TUNL table 4.3](https://nucldata.tunl.duke.edu/nucldata/ourpubs/04_1992.pdf)
- Lines 214-265 use an established 60 NZ/A MeV mb sum-rule scale. The inference from total area to a specific peak height additionally depends on width and line shape. [IAEA systematics](https://www-nds.iaea.org/publications/indc/indc-mgl-0001.pdf)
- Lines 320-335 correctly distinguish the values for Shima and Murata and identify the 1.3 mb rate input as a working estimate. The 26-28 MeV range is meaningful for those data and does not establish a single evaluated peak.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [cross-section spread drawing](../../../../he3/diagrams/he4-photoneutron-spread.svg) is the sole inline SVG in chapters 00-08. Its source is checked below.

## EXFOR and plot

The GitHub tree API returned the full repository tree for commit `2efecedd83bd22133350a3e1b15bf74839a1c0c7`. All 24 named entries were retrieved from the raw archive using its three-character subdirectory. The comparisons use the published exchange records, with tables and digitised curves identified separately.

In the plot the horizontal transform is 48 pixels per MeV from x=88 at 20 MeV. The vertical transform is approximately 161.538 pixels per mb from y=548 at 0 mb. Inverting the two transforms reproduces every in-range data value from all ten series, 82 points in total, within 0.005 MeV and 0.005 mb. The 1.3 mb horizontal line and 26-28 MeV shaded interval also match. The Malcom and Irish traces are dashed and Berman is marked neutron yield.

| Design location | Dataset | Status | Evidence |
|---|---|---|---|
| 02:320-322 | M0680003 | Verified | TABLE and reference match, including 0.80 mb, 0.06 mb statistical and 0.02 mb systematic at 26.5 MeV, and 1.35 mb at 29.8 MeV. [M0680003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0680.x4) |
| 02:323 | L0051002 | Verified | Reaction code sums the two neutron-producing channels. DATA gives 1.00 mb at 26.301 MeV and 1.09 mb at 24.302 MeV. The entry records the 26.1 MeV second-channel threshold and about 15% possible systematic error. [L0051002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L00/L0051.x4) |
| 02:324 | L0118003 | Verified | REFERENCE matches Balestra; data are digitised from Fig. 2. DATA gives 1.43 mb near 27.4 MeV, with ERR-ANALYS unavailable. [L0118003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L01/L0118.x4) |
| 02:325 | M0489002 | Verified | REFERENCE and Fig. 1 provenance match. Values at 26.5 and 24.5 MeV are 1.73 and 1.96 mb. BIB notes the roughly 6% beam-intensity systematic. [M0489002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0489.x4) |
| 02:326 | G4076003 | Verified | Digitised Fig. 1 DATA gives 1.6253 mb at 26.8133 MeV and 1.8391 mb at 28.8085 MeV. [G4076003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/G40/G4076.x4) |
| 02:327 | M0708016 | Verified | DATA gives 1.610 mb, 0.064 mb statistical and 0.287 mb systematic at 26.7 MeV. See also [journal abstract](https://doi.org/10.1103/PhysRevC.75.014007). [M0708016 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M07/M0708.x4) |
| 02:328 | L0175002 | Verified | DATA gives 1.58 mb at 27.0 MeV and 1.77 mb at 27.5 MeV, with the tabulated upper and lower errors. See also [journal abstract](https://doi.org/10.1103/PhysRevC.85.061001). [L0175002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L01/L0175.x4) |
| 02:329 | K2755002 | Verified | TABLE II DATA and COMMON match. At 26.5 MeV the central value is 2.26 mb, the statistical contribution is 0.25 mb, and the systematic contributions are +0.25 and -0.24 mb. [K2755002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/K27/K2755.x4) |
| 02:330 | M0485002 | Verified | DATA gives 2.07 mb at 26 MeV. Entry-level MONITOR/MONIT-REF supplies the deuteron lineage, citing Shin et al. and Partovi. Their original papers were not separately consulted. [M0485002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0485.x4) |
| 02:331 | M0327018 | Verified | DATA gives 1.84 mb at 27.3 MeV. Entry-level MONIT-REF and subentry dependencies agree with the normalisation note. [M0327018 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M03/M0327.x4) |
| 02:331 | L0228 | Verified | REFERENCE agrees with Irish et al., Phys. Rev. C 8, 1211 (1973). The dependent absolute-scale inference comes from M0327. [L0228 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L02/L0228.x4) |
| 02:333 | M0626003 | Verified | STATUS gives PRELM plus SPSDD with replacement M0680003. [M0626003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0626.x4) |
| 02:333 | M0669003 | Verified | DATA gives 1.613 mb at 27 MeV and supports numerical agreement; the decision to treat the two sets as one campaign remains an inference. [M0669003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0669.x4) |
| 02:333 | M0998002 | Verified | EXFOR primary and translation bibliographic data and 1.705 mb in the 25.0-27.5 MeV bin match. A common scale is neither specified nor assumed. [M0998002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M09/M0998.x4) |
| 02:333 | M0047002 | Verified | The electric-dipole selection and POLAR = 1 agree; 1.56 mb is listed at 26 MeV. [M0047002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0047.x4) |
| 02:337 | M0404003 | Verified | REACTION is the proton-to-neutron cross-section ratio. [M0404003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0404.x4) |
| 02:337 | M0483002 | Verified | REACTION is a partial differential cross section. [M0483002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0483.x4) |
| 02:337 | M0010002 | Verified | Bremsstrahlung total begins at 40 MeV in DATA. [M0010002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0010.x4) |
| 02:337 | M0034004 | Verified | REACTION has the electric-multipole selection. [M0034004 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0034.x4) |
| 02:337 | G4074 | Verified | REACTION codes give polarised angular distributions and asymmetries. [G4074 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/G40/G4074.x4) |
| 02:337 | M0523002 | Verified | REACTION is a ratio; the subentry is marked derived. [M0523002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0523.x4) |
| 02:337 | M0579 | Verified | Angular-distribution data and relative observables are excluded as described. [M0579 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0579.x4) |
| 02:337 | M0591 | Verified | REACTION codes give angular distributions. The helium-4 neutron channels are differential. [M0591 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0591.x4) |
| 02:337 | M0667 | Verified | Entry reaction codes describe differential and asymmetry observables. [M0667 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0667.x4) |

## Numeric occurrence ledger

254 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 3 | This section establishes the nuclear data the whole programme rests on: why helium-4 is the most | summary §2 |  |
| 4 | awkward target in the periodic table, where the three photodisintegration channels open and which one | summary §2 |  |
| 5 | gives helium-3, why the measured (γ,n) central values run from 0.8 mb to 2.26 mb while the rate | summary §2 | 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 6 | tables keep a 1.3 mb working value inside that range, and why the concept note's 8 mb sits above it, | summary §2 | 8 mb → 52, 56, 57 |
| 11 | to 03-feasibility. | summary §2 |  |
| 21 | \| ²H (deuteron) \| 2.2246 \| 1.112 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 22 | \| ³H (triton) \| 8.4818 \| 2.827 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 23 | \| ³He \| 7.7180 \| 2.573 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 24 | \| **⁴He** \| **28.2957** \| **7.074** \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 25 | \| ⁶Li \| 31.994 \| 5.332 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 26 | \| ⁸Be \| 56.4995 \| 7.062 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 27 | \| ¹²C \| 92.1620 \| 7.680 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 30 | climbs from 1.1 MeV at A = 2 to **7.07 MeV at A = 4**, then *falls back* to 5.33 at A = 6, and does | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 31 | not exceed the helium-4 value again until carbon-12. Helium-4 is a spike, not a step. | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 33 | A neat confirmation sits in the table. Beryllium-8 is bound by 7.062 MeV per nucleon, marginally | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 34 | *less* than helium-4's 7.074: | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 37 | Q(⁸Be -&gt; 2 ⁴He) = 2 x 28.2957 - 56.4995 = +0.092 MeV | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 40 | Helium-4 is so tightly bound that two of them are more stable than the beryllium-8 nucleus made of | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 41 | them, which is why beryllium-8 falls apart in about 10⁻¹⁶ s and why stellar nucleosynthesis has to | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 42 | route around A = 8 through the triple-alpha process. That is the same 92 keV, arrived at from the | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 47 | Helium-4 is **doubly magic at the smallest possible magic number**. Two protons and two neutrons fill | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 48 | the 1s₁/₂ shell completely for both species. The consequences compound: | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 52 | - The ground state is Jᵖ = 0⁺, T = 0: spin-saturated, isospin-scalar, spatially compact. | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 61 | \| **⁴He** \| **20.578** \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 62 | \| ¹²C \| 18.72 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 63 | \| ¹⁶O \| 15.66 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 64 | \| ⁵⁶Fe \| 11.2 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 65 | \| ²⁰⁸Pb \| 7.37 \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 66 | \| ²³⁸U \| 6.15 \| | summary §2 and AME2020; separation energy versus incident threshold finding | 6.15 → 56, 163 |
| 68 | Helium-4 has the largest neutron separation energy of any stable nucleus. **This single fact is the | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 83 | ⁴He + γ -&gt; ³H + p S_p = 28.2957 - 8.4818 = 19.8139 MeV | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 84 | ⁴He + γ -&gt; ³He + n S_n = 28.2957 - 7.7180 = 20.5777 MeV | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 85 | ⁴He + γ -&gt; d + d S_d = 28.2957 - 2 x 2.2246 = 23.8465 MeV | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 90 | \| ⁴He(γ,p)³H \| **19.814 MeV** \| tritium + proton \| **no.** Makes tritium, not helium-3 \| | summary §2 and AME2020; separation energy versus incident threshold finding | 19.814 MeV → 42, 52 |
| 91 | \| ⁴He(γ,n)³He \| **20.578 MeV** \| helium-3 + neutron \| **yes.** This is the programme's reaction \| | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 92 | \| ⁴He(γ,d)d \| **23.847 MeV** \| two deuterons \| no, but see §5.3 - it is weak and costs little \| | summary §2 and AME2020; separation energy versus incident threshold finding | 23.847 MeV → 43 |
| 94 | The 0.764 MeV gap between the first two is the number the originating concept note fell into. It gave | summary §2 and AME2020; separation energy versus incident threshold finding | 0.764 MeV → 61, 451 |
| 95 | the threshold as 19.8 MeV, which is the proton channel. **A gamma source tuned to 19.8 MeV produces | summary §2 and AME2020; separation energy versus incident threshold finding | 19.8 MeV → 52 |
| 96 | tritium and nothing else**, because the helium-3 channel is not yet open. | summary §2 and AME2020; separation energy versus incident threshold finding |  |
| 100 | Two effects compound against the wanted channel: | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 102 | - **It opens 0.764 MeV lower.** At any photon energy above 20.578 MeV, the proton channel has | summary §§2, 8 and 13; local branching estimate and ENSDF | 0.764 MeV → 61, 451 |
| 103 | 0.764 MeV more excess energy, and therefore more available phase space, than the neutron channel. | summary §§2, 8 and 13; local branching estimate and ENSDF | 0.764 MeV → 61, 451 |
| 104 | - **Charge symmetry makes the two intrinsically comparable.** ³H + p and ³He + n are mirror final | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 105 | states, so in the absence of Coulomb effects the two matrix elements should be nearly equal. | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 108 | Near threshold the difference is dramatic. The ground state is 0⁺, an E1 photon takes it to 1⁻, and | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 109 | the final state (³He at ½⁺, a neutron at ½⁺) must therefore be emitted with odd orbital angular | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 110 | momentum, so l = 1 dominates. A p-wave threshold gives | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 113 | sigma ~ k^(2l+1) = k^3 ~ (E_gamma - E_threshold)^(3/2) | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 116 | which is a very steep suppression. Taking the ratio of phase-space factors for the two channels | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 117 | (ignoring, for the moment, the resonance shape and the modest ~0.4 MeV Coulomb barrier that | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 120 | \| Photon energy \| (γ,p) excess \| (γ,n) excess \| Approximate ³H per ³He produced \| | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 122 | \| 21 MeV \| 1.19 MeV \| 0.42 MeV \| ~4.8 \| | summary §§2, 8 and 13; local branching estimate and ENSDF | 21 MeV → 63 |
| 123 | \| 22 MeV \| 2.19 MeV \| 1.42 MeV \| ~1.9 \| | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 124 | \| 24 MeV \| 4.19 MeV \| 3.42 MeV \| ~1.4 \| | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 125 | \| 26 MeV \| 6.19 MeV \| 5.42 MeV \| ~1.2 \| | summary §§2, 8 and 13; local branching estimate and ENSDF | 26 MeV → 48, 373, 441 |
| 126 | \| 28 MeV \| 8.19 MeV \| 7.42 MeV \| ~1.2 \| | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 128 | **This reverses the naive intuition.** Sitting just above the helium-3 threshold, where the deuteron | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 130 | the wanted channel has almost no phase space and the unwanted one has plenty, so nearly five tritium | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 131 | atoms are made per helium-3 atom. The branching only becomes tolerable well above threshold. This | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 138 | 20 MeV photons, delivers a continuum: every photon between 19.814 and 20.578 MeV can *only* make | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 139 | tritium, and every photon below 19.814 MeV does nothing at all except deposit dose and activate the | summary §§2, 8 and 13; local branching estimate and ENSDF | 19.814 MeV → 42, 52 |
| 142 | 05-gamma-source: a quasi-monochromatic source is not merely more elegant here, | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 144 | continuum is not the factor-of-five threshold row. 12-intensity-limits §6.5 | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 145 | estimates it at 1.15 tritium per helium-3, close to the 1.2 of the 26 MeV row, under equal channel | summary §§2, 8 and 13; local branching estimate and ENSDF | 1.15 → 440, 26 MeV → 48, 373, 441 |
| 149 | and the unfolding problem in §4.2; a worse branching ratio is not established here. | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 156 | ³H -&gt; ³He + e⁻ + ν̄ t½ = 12.32 yr, lambda = ln2 / 12.32 = 0.0563 /yr | summary §§2, 8 and 13; local branching estimate and ENSDF | 12.32 → 578, 0.0563 → 578 |
| 159 | Tritium and helium-3 have essentially the same molar mass (3.01605 against 3.01603 g/mol), so every | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 160 | gram of tritium made in the "wasted" channel becomes a gram of helium-3 eventually. The word doing | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 161 | the work is *eventually*: 5.6% of the inventory converts in the first year, half of it in 12.32 years. | summary §§2, 8 and 13; local branching estimate and ENSDF | 12.32 → 578 |
| 166 | helium-3 is to make tritium and wait, then the figure of merit is not photons at all, it is | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 168 | It is a neutron source pointed at lithium. That is 11-alternative-routes, | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 169 | and §6.4 below closes the same loop from the neutron side. | summary §§2, 8 and 13; local branching estimate and ENSDF |  |
| 175 | Helium-4's first excited state is the 0⁺₂ resonance at an excitation energy of about **20.21 MeV**, | TUNL A=4 evaluation and 03 part 1 |  |
| 176 | with a width of roughly 0.5 MeV. Compare: | TUNL A=4 evaluation and 03 part 1 |  |
| 180 | \| **⁴He** \| **~20.21 MeV** (0⁺₂, and it is unbound) \| | TUNL A=4 evaluation and 03 part 1 |  |
| 181 | \| ¹²C \| 4.44 MeV \| | TUNL A=4 evaluation and 03 part 1 |  |
| 182 | \| ¹⁶O \| 6.05 MeV \| | TUNL A=4 evaluation and 03 part 1 |  |
| 183 | \| ²³⁸U \| 0.045 MeV \| | TUNL A=4 evaluation and 03 part 1 |  |
| 187 | - **It is above the particle-emission threshold.** The proton channel opens at 19.814 MeV, so the | TUNL A=4 evaluation and 03 part 1 | 19.814 MeV → 42, 52 |
| 188 | 0⁺₂ state sits 0.4 MeV *into* the continuum. It is a resonance that decays by emitting a proton, | TUNL A=4 evaluation and 03 part 1 |  |
| 189 | not a bound level that can hold excitation energy while more is delivered. Helium-4 has **no bound | TUNL A=4 evaluation and 03 part 1 |  |
| 190 | excited state at all**, and its 20.21 MeV first-excitation gap is the largest of any nucleus. | TUNL A=4 evaluation and 03 part 1 |  |
| 191 | - **It is invisible to a single photon anyway.** A 0⁺ to 0⁺ transition is an electric monopole (E0) | TUNL A=4 evaluation and 03 part 1 |  |
| 192 | transition, and E0 cannot proceed by emission or absorption of a single real photon, which carries | TUNL A=4 evaluation and 03 part 1 |  |
| 193 | at least one unit of angular momentum. The one excited state helium-4 possesses cannot be reached | TUNL A=4 evaluation and 03 part 1 |  |
| 198 | the process proceeds as a sequence of near-resonant steps. Helium-4 offers no rung. A scheme that | TUNL A=4 evaluation and 03 part 1 |  |
| 199 | absorbs ten photons of about 2.35 MeV would be a tenth-order perturbative process in which every | TUNL A=4 evaluation and 03 part 1 |  |
| 200 | intermediate step is off-shell by of order 20 MeV, and the amplitude carries that energy denominator | TUNL A=4 evaluation and 03 part 1 |  |
| 201 | nine times over. The resulting effective cross-section is not merely small; it is negligible by tens | TUNL A=4 evaluation and 03 part 1 |  |
| 205 | estimate, is in 03-feasibility Part 1 and is not repeated here. | TUNL A=4 evaluation and 03 part 1 |  |
| 207 | This is why the architecture in 01-overview §4.2 makes **single** photons above | TUNL A=4 evaluation and 03 part 1 |  |
| 208 | 20.578 MeV instead of trying to add up small ones. | TUNL A=4 evaluation and 03 part 1 |  |
| 216 | The (γ,n) central values in the 26-28 MeV window run from **0.8 mb to 2.26 mb**. Section 4.3 | summary §2, EXFOR and IAEA sum-rule systematics | 26-28 MeV → 45, 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 217 | lists the EXFOR entry behind each end. The concept note used ~8 mb, which is a reasonable figure | summary §2, EXFOR and IAEA sum-rule systematics | 8 mb → 52, 56, 57 |
| 222 | 8 / 1.3 = 6.15 | summary §2, EXFOR and IAEA sum-rule systematics | 6.15 → 56, 163 |
| 223 | 8 / 2.26 = 3.54 | summary §2, EXFOR and IAEA sum-rule systematics | 3.54 → 56, 164 |
| 232 | integral sigma_abs dE = 60 x (NZ/A) MeV.mb | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 235 | For helium-4, N = Z = 2 and A = 4, so **NZ/A = 1**, the smallest value any nucleus of A &gt; 1 can have. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 236 | The entire dipole strength available to helium-4 is 60 MeV·mb, full stop. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 240 | \| **⁴He** \| **1.0** \| **60** \| ~26-28 MeV, very broad \| **0.8 to 2.26 mb** for (γ,n), §4.3 \| | summary §2, EXFOR and IAEA sum-rule systematics | 26-28 MeV → 45, 2.26 mb → 45, 55, 159 |
| 241 | \| ¹²C \| 3.0 \| 180 \| ~23 MeV \| ~10 mb \| | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 242 | \| ⁵⁶Fe \| 13.9 \| 836 \| ~18 MeV \| ~90 mb \| | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 243 | \| ²⁰⁸Pb \| 49.7 \| 2,980 \| ~13.4 MeV \| ~640 mb \| | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 245 | Spreading 60 MeV·mb over a Lorentzian of width Γ gives a peak of 2·(sum)/(π·Γ). Helium-4's resonance | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 246 | is exceptionally broad, of order 10 MeV or more, because there is no collective restoring structure | summary §2, EXFOR and IAEA sum-rule systematics | 10 MeV → 541 |
| 250 | sigma_peak(total absorption) ~ 2 x 60 / (pi x 10) = 3.8 mb | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 253 | Split between the (γ,p) and (γ,n) channels, that is roughly 1.9 mb each before any correction. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 254 | The measured (γ,n) central values, 0.8 mb to 2.26 mb, sit around that estimate rather than on one | summary §2, EXFOR and IAEA sum-rule systematics | 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 255 | side of it. The rate tables keep **1.3 mb** as a working value inside the same range. It is not | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 257 | helium-4 a substantial part of the dipole strength is pushed to very high excitation energy, tens to | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 261 | The same arithmetic applied to lead-208 with Γ = 4 MeV gives 474 mb against an observed ~640 mb, an | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 262 | enhancement of about 1.35, which is the usual result. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 265 | of NZ/A = 1**, and it cannot be engineered around by any choice of source, target or geometry. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 269 | It has to be said plainly: the ⁴He(γ,n)³He cross-section in and around the giant dipole resonance is | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 270 | **not well determined**. At 26.5 MeV the two laser-Compton active-target tables differ by the | summary §2, EXFOR and IAEA sum-rule systematics | 26.5 MeV → 32, 45 |
| 271 | factor measured in §4.3: | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 274 | 2.26 / 0.8 = 2.825 | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 283 | \| Detailed-balance inference \| the cross-section is also extracted from the inverse capture reaction ³He(n,γ)⁴He, which is a different experiment with different systematics and does not always agree \| | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 287 | The canonical yields use the 1.3 mb working value, so they move with whichever scale is right. | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 291 | 2.26 / 1.3 = 1.74 | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 292 | 1.3 / 0.8 = 1.625 | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 297 | in its own right.** A tunable, quasi-monochromatic, well-calibrated gamma source in the 20-30 MeV | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 298 | band pointed at a liquid helium-4 target is close to the ideal instrument for settling it, which is | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 299 | why 00-summary §1 ranks this third among the things the programme should actually | summary §2, EXFOR and IAEA sum-rule systematics |  |
| 301 | exist and do this class of measurement; none of them is optimised for helium-4 at 26 MeV. | summary §2, EXFOR and IAEA sum-rule systematics | 26 MeV → 48, 373, 441 |
| 305 | The numbers below were read on 2026-11-11 from the IAEA Nuclear Data Section master, | pinned EXFOR data and the EXFOR and plot audit |  |
| 306 | IAEA-NDS/exfor_master commit 2efecedd. The live EXFOR retrieval at nds.iaea.org returned | pinned EXFOR data and the EXFOR and plot audit |  |
| 307 | HTTP 403, so this is the exchanged master rather than a web session. Every cross-section in the | pinned EXFOR data and the EXFOR and plot audit |  |
| 311 | 4He(gamma,n)3He measurement spread | pinned EXFOR data and the EXFOR and plot audit |  |
| 313 | The plot shows angle-integrated central values from 20 to 34 MeV. Dashed traces use the external | pinned EXFOR data and the EXFOR and plot audit |  |
| 315 | plotted campaign. The horizontal line at 1.3 mb is the working value the rate tables multiply by. | pinned EXFOR data and the EXFOR and plot audit |  |
| 320 | \| Campaign \| EXFOR \| What was measured \| Scale \| Value in or nearest 26-28 MeV \| | pinned EXFOR data and the EXFOR and plot audit | 26-28 MeV → 45 |
| 322 | \| Shima et al., Phys. Rev. C 72, 044004 (2005), AIST TERAS, laser Compton, 4π TPC \| M0680003, TABLE \| (γ,n) \| own absolute scale \| **0.8 mb at 26.5 MeV** (the file writes .8; stat 0.06, sys 0.02). 1.35 mb at 29.8 MeV. Still rising. The entry comment records no peak at 26-27 MeV \| | pinned EXFOR data and the EXFOR and plot audit | 0.8 mb → 45, 55, 26.5 MeV → 32, 45 |
| 323 | \| Berman, Faul, Meyer and Olson, Phys. Rev. C 22, 2273 (1980), Livermore, positron annihilation in flight, 4π BF3 \| L0051002 \| neutron yield, (γ,n)+(γ,np) \| own absolute scale. Pure (γ,n) only below the 26.1 MeV (γ,np) threshold the entry states \| **1.00 mb at 26.301 MeV**. 1.09 mb at 24.302 MeV, below that threshold. The tabulated error is statistical. The entry text puts the systematic uncertainty as large as 15% at about 25.3, 26.3 and 28.3 MeV \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 324 | \| Balestra et al., Nuovo Cimento A 38, 145 (1977), Turin, 85 MeV bremsstrahlung, cloud chamber \| L0118003, CURVE from Fig. 2 \| (γ,n), BRS \| own scale as far as the entry shows. ERR-ANALYS says no information \| **1.43 mb at 27.4 MeV** \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 325 | \| Gorbunov, Phys. Lett. B 27, 436 (1968), Lebedev, cloud chamber \| M0489002, CURVE from Fig. 1 \| (γ,n) \| own scale. Systematic from the photon-beam intensity about 6% \| **1.73 mb at 26.5 MeV**. 1.96 mb at 24.5 MeV \| | pinned EXFOR data and the EXFOR and plot audit | 26.5 MeV → 32, 45 |
| 326 | \| Arkatov et al., JETP Lett. 17, 253 (1973), Kharkov, bremsstrahlung \| G4076003, CURVE, digitised in the entry by GSYS2.4.7 \| (γ,n), BRS \| own scale. Statistical errors only \| **1.63 mb at 26.8133 MeV** (file value 1.6253) and **1.84 mb at 28.8085 MeV** (file value 1.8391) \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 327 | \| Nilsson et al., Phys. Rev. C 75, 014007 (2007), MAX-lab, tagged bremsstrahlung, liquid ⁴He, time of flight \| M0708016, TABLE VI \| (γ,n), angle-integrated \| own absolute scale \| **1.61 mb at 26.7 MeV** (stat 0.064, sys 0.287) \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 328 | \| Tornow et al., Phys. Rev. C 85, 061001 (2012), HIgS, laser Compton, high-pressure ⁴He-Xe scintillator \| L0175002, TABLE \| (γ,n) \| own absolute scale \| **1.77 mb at 27.5 MeV** (total uncertainty +0.07, −0.12). 1.58 mb at 27.0 MeV \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 329 | \| Murata et al., Phys. Rev. C 107, 064317 (2023), NewSUBARU, laser Compton, MAIKo TPC \| K2755002, TABLE II \| (γ,n) \| own absolute scale. COMMON systematics: efficiency simulation 10% (ERR-1), incident photon number 4% (ERR-2), target density below 0.1% (ERR-3) \| **2.26 mb at 26.5 MeV** (stat 0.25, sys +0.25, −0.24). Highest central value in the window \| | pinned EXFOR data and the EXFOR and plot audit | 2.26 mb → 45, 55, 159, 26.5 MeV → 32, 45, 0.25 → 168 |
| 330 | \| Malcom, Webb, Shin and Skopik, Phys. Lett. B 47, 433 (1973), Saskatchewan, time of flight \| M0485002, CURVE from Fig. 1 \| (γ,n) \| **external deuteron normalisation.** MONITOR is ²H(γ,n), via Shin et al., Nucl. Phys. A 154, 482 (1970), normalised to Partovi, Ann. Phys. 27, 79 (1964). No shared normalisation with another plotted campaign is established \| 2.07 mb at 26 MeV. Plotted dashed \| | pinned EXFOR data and the EXFOR and plot audit | 26 MeV → 48, 373, 441 |
| 331 | \| Irish et al., Can. J. Phys. 53, 802 (1975), Toronto, bremsstrahlung time of flight \| M0327018 \| (γ,n), BRS \| **normalised to an earlier Irish measurement.** The entry says the total was obtained by normalising to the cross-section measured by Irish et al., and MONIT-REF is Irish et al., Phys. Rev. C 8, 1211 (1973), EXFOR L0228, a 98-degree differential. STATUS is DEP on M0327002 through M0327007. The earlier measurement is not a separate trace here \| 1.84 mb at 27.3 MeV. Plotted dashed \| | pinned EXFOR data and the EXFOR and plot audit |  |
| 333 | **One campaign, counted once.** M0626003 (Shima et al. 2001) is STATUS (SPSDD,M0680003), superseded by the 2005 table, and is not a second scale. M0669003 (Nilsson et al., Phys. Lett. B 626, 65, 2005) is the same MAX-lab facility, the same detector description and agreeing numbers (1.613 mb at 27 MeV against 1.61 mb at 26.7 MeV in the 2007 table). The entry does not mark it superseded. Treating the two as one campaign is an inference from that agreement, and the plot uses M0708016. M0998002 (Gorbunov and Spiridonov, JETP 7, 596, 1958) is the same Lebedev cloud-chamber laboratory and method; the 25.0 to 27.5 MeV bin reads 1.705 mb. The entries do not state a shared normalisation constant, and 1958 is not plotted as a second scale. M0047002 (Arkatov et al. 1976) is the same Kharkov linac and is the electric-dipole component, reaction code ,EP,SIG with POLAR = 1 (1.56 mb at 26 MeV), not a second total. | pinned EXFOR data and the EXFOR and plot audit | 27 MeV → 235, 26 MeV → 48, 373, 441 |
| 335 | **The honest range of central values in the 26-28 MeV window is 0.8 mb to 2.26 mb.** The low end is Shima, M0680003, at 26.5 MeV. The high end is Murata, K2755002, at the same energy. Both are TABLE data from a laser-Compton beam on an active target, and neither entry ties its scale to the other or to the deuteron calculation. Their ratio is 2.26 / 0.8 = 2.825. Berman's 1.00 mb at 26.3 MeV sits inside the range and is a neutron yield above 26.1 MeV. Malcom's 2.07 mb and Irish's 1.84 mb also sit inside it, on scales the entries say are borrowed. The 1.3 mb working value sits inside the range. It is the value 00-summary §5 multiplies into n·σ·L, and it is not attributed to any row above. | pinned EXFOR data and the EXFOR and plot audit | 26-28 MeV → 45, 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159, 26.5 MeV → 32, 45 |
| 337 | Subentries that are ratios, differentials, multipole components or data outside this window were read and left off the plot: M0404003 is a (γ,p)/(γ,n) ratio, M0483002 is a differential, M0010002 is a bremsstrahlung (γ,n) total that starts at 40.0 MeV, M0034004 and M0047002 are electric-multipole components, and G4074, M0523002, M0579, M0591 and M0667 are asymmetries, ratios or differentials. | pinned EXFOR data and the EXFOR and plot audit |  |
| 345 | \| Band \| (γ,p) \| (γ,n) \| (γ,d) \| σ(γ,n) \| ³H per ³He \| Neutron energy \| Electron energy needed \| | summary §2 and 05 §2; operating-band model |  |
| 347 | \| **20.6-21 MeV** at threshold \| open, 0.8-1.2 MeV excess \| just open \| closed \| near zero, suppressed as (E-E_thr)^(3/2) \| ~5 or worse \| &lt; 0.32 MeV \| 1.06-1.07 GeV \| | summary §2 and 05 §2; operating-band model |  |
| 348 | \| **22-24 MeV** intermediate \| open \| open, rising \| closed below 23.847 \| climbing, perhaps 0.3-0.7 mb, awaiting measurement \| ~1.4-1.9 \| 1.1-2.6 MeV \| 1.09-1.14 GeV \| | summary §2 and 05 §2; operating-band model |  |
| 349 | \| **26-28 MeV** near peak \| open \| open, at peak \| open but weak, see §5.3 \| 0.8 to 2.26 mb; working value 1.3 mb \| ~1.2 \| 4.1-5.6 MeV \| 1.19-1.23 GeV \| | summary §2 and 05 §2; operating-band model | 26-28 MeV → 45, 2.26 mb → 45, 55, 159 |
| 351 | Neutron energies are the kinematic share, E_n ≈ (3/4)(E_γ - 20.578), the three quarters coming from | summary §2 and 05 §2; operating-band model |  |
| 352 | the mass ratio of the neutron to the recoiling helium-3. Electron energies use the same inverse | summary §2 and 05 §2; operating-band model |  |
| 353 | Compton relation as 00-summary §7, E_γ ≈ 4γ²E_laser with a 1.03 µm laser photon at | summary §2 and 05 §2; operating-band model |  |
| 354 | 1.2037 eV; the canonical anchors are 1.06 GeV at 20.578 MeV and 1.21 GeV at 27 MeV. | summary §2 and 05 §2; operating-band model | 1.06 GeV → 234, 1.21 GeV → 235, 27 MeV → 235 |
| 358 | The appeal of sitting just above 20.578 MeV is that the deuteron channel is closed and the source | summary §2 and 05 §2; operating-band model |  |
| 361 | channel, open 0.764 MeV lower, is already running. Nothing is gained by the deuteron channel being | summary §2 and 05 §2; operating-band model | 0.764 MeV → 61, 451 |
| 366 | ⁴He has T = 0 and the deuteron has T = 0, so the d + d final state is T = 0. For a self-conjugate | summary §2 and 05 §2; operating-band model |  |
| 367 | N = Z nucleus the E1 operator is purely isovector, requiring ΔT = 1, so **E1 absorption into the | summary §2 and 05 §2; operating-band model |  |
| 368 | d + d channel is isospin-forbidden**. It proceeds only through E2, through the small isoscalar E1 | summary §2 and 05 §2; operating-band model |  |
| 376 | **Design point 26 MeV, operating band 25-27 MeV.** The reasoning, in order of weight: | summary §2 and 05 §2; operating-band model | 26 MeV → 48, 373, 441, 25-27 MeV → 48, 240, 373 |
| 378 | 1. The (γ,n) central values in the 26-28 MeV band run from 0.8 mb to 2.26 mb (§4.3). The design | summary §2 and 05 §2; operating-band model | 26-28 MeV → 45, 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 379 | point sits in that band, and the rate tables use the 1.3 mb working value, which is inside the | summary §2 and 05 §2; operating-band model |  |
| 381 | 2. The tritium-to-helium-3 branching is at its best there, roughly 1.2 : 1, against roughly 5 : 1 at | summary §2 and 05 §2; operating-band model |  |
| 383 | 3. The deuteron channel, though open, is isospin-suppressed and takes little flux (§5.3). | summary §2 and 05 §2; operating-band model |  |
| 384 | 4. The 4.1 MeV neutron is below the (n,2n) threshold of every common structural element, which keeps | summary §2 and 05 §2; operating-band model |  |
| 385 | the activation problem in §6 as small as it can be made. | summary §2 and 05 §2; operating-band model |  |
| 386 | 5. The whole band lies within a 1.06-1.23 GeV electron energy range, so tuning across it is a 16% | summary §2 and 05 §2; operating-band model |  |
| 390 | This was briefly inconsistent with 00-summary, which rounded the envelope to | summary §2 and 05 §2; operating-band model |  |
| 391 | 1.0-1.2 GeV while its own kinematics table put 27 MeV at 1.21 GeV. It is now settled in | summary §2 and 05 §2; operating-band model | 27 MeV → 235, 1.21 GeV → 235 |
| 392 | 00-summary §7: the canonical envelope is **1.06-1.21 GeV** on the ideal two-body | summary §2 and 05 §2; operating-band model | 1.06-1.21 GeV → 239, 377, 527 |
| 393 | kinematics, about 1% higher once the Compton recoil correction is applied, so the top of the band | summary §2 and 05 §2; operating-band model |  |
| 394 | sits nearer 1.22 GeV, and an accelerator should be specified to **1.25 GeV** so the whole band is | summary §2 and 05 §2; operating-band model | 1.22 GeV → 238, 1.25 GeV → 239, 377 |
| 395 | reachable with margin. The 1.23 GeV quoted in the table above is the recoil-corrected 28 MeV edge and | summary §2 and 05 §2; operating-band model |  |
| 404 | The reaction is ⁴He(γ,n)³He. There is no version of it that does not liberate a free neutron. The | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 410 | \| **Canonical realistic** (5 kW array, 10⁻⁴ conversion, liquid target) \| **4.29 × 10⁸** \| **4.29 × 10⁸** \| **shielding, activation, facility design, detection** \| | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 411 | \| 1 kW ceiling \| 3.03 × 10¹⁴ \| 3.03 × 10¹⁴ \| stating the bound only \| | summary §§4 and 6, local isotropic estimate and 06 §7 | 3.03 × 10¹⁴ → 126, 212 |
| 412 | \| 5 kW ceiling \| 1.52 × 10¹⁵ \| 1.52 × 10¹⁵ \| stating the bound only \| | summary §§4 and 6, local isotropic estimate and 06 §7 | 1.52 × 10¹⁵ → 127, 213 |
| 414 | The two ceiling rows assume 100% conversion of laser light into threshold-energy gammas and 100% of | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 416 | exist and they must not be used to size anything. See 00-summary §4 and §6. Section | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 417 | 06-target-and-capture already makes the same correction for beam heating, | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 418 | where the ceiling asks for 200 W into the liquid and the realistic deposit is about 20 mW; this is | summary §§4 and 6, local isotropic estimate and 06 §7 | 200 W → 221, 20 mW → 221 |
| 425 | \| **This target, canonical realistic** \| **4.29 × 10⁸ n/s** \| | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 426 | \| Sealed D-T neutron generator \| 10⁸ to 10¹¹ n/s \| | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 427 | \| Accelerator Be(d,n) source, mA class \| 10¹² to 10¹³ n/s \| | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 428 | \| *This target at the 1 kW ceiling (bound only)* \| *3.03 × 10¹⁴ n/s* \| | summary §§4 and 6, local isotropic estimate and 06 §7 | 3.03 × 10¹⁴ → 126, 212 |
| 429 | \| *This target at the 5 kW ceiling (bound only)* \| *1.52 × 10¹⁵ n/s* \| | summary §§4 and 6, local isotropic estimate and 06 §7 | 1.52 × 10¹⁵ → 127, 213 |
| 430 | \| 1 MW(th) fission reactor \| 7.6 × 10¹⁶ n/s \| | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 431 | \| 100 MW(th) VHTR \| 7.58 × 10¹⁸ n/s \| | summary §§4 and 6, local isotropic estimate and 06 §7 | 100 MW → 261, 268 |
| 433 | **At 4.29 × 10⁸ n/s the target sits at the bottom of the sealed D-T generator range**, which is a | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 436 | 1 kW ceiling in that comparison and concluded the target emitted about as many neutrons as a | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 437 | 4 kW(th) fission reactor. That comparison is against a rate the machine cannot reach and it is | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 440 | **The correction cuts both ways, and the sceptical direction is the honest one.** 4.29 × 10⁸ n/s is | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 443 | facility is set by the GeV electron beam dump and the 20-27 MeV photon field (§6.3), not by the | summary §§4 and 6, local isotropic estimate and 06 §7 | 20-27 MeV → 229 |
| 448 | Taking the standard few-MeV fluence-to-dose conversion of about 4.0 × 10⁻¹⁰ Sv per n/cm², a point | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 449 | source at the **canonical realistic** rate gives, unshielded at 1 metre: | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 452 | flux at 1 m = 4.29e8 / (4 pi x 1e4 cm2) = 3.41e3 n/cm2/s | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 453 | dose rate = 3.41e3 x 4.0e-10 = 1.36e-6 Sv/s = 4.9e-3 Sv/h | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 456 | Reaching an unrestricted-area target of about 1 µSv/h needs an attenuation of 4.9 × 10³, which is | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 457 | 3.7 decades. At a fast-neutron tenth-value layer of 20-25 cm in ordinary concrete, that is roughly | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 458 | **0.75 to 0.95 metres of concrete** - a shielded enclosure of entirely ordinary construction, and | summary §§4 and 6, local isotropic estimate and 06 §7 | 0.75 → 318 |
| 461 | For the record, and for the record only, the same arithmetic at the unreachable 1 kW ceiling gives | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 462 | 2.41 × 10⁹ n/cm²/s at 1 m, 3.5 × 10³ Sv/h, 9.5 decades of attenuation and **1.9 to 2.4 metres of | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 463 | concrete**, with the 5 kW ceiling adding a further 15-18 cm. That is a major building element rather | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 465 | design case. It is not: it is a bound on a source that assumes 100% conversion and 100% absorption. | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 470 | 06-target-and-capture's and is awaiting calculation. Note that it will be | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 471 | dominated by the electron beam dump and the collimator (§6.3), not by the target. | summary §§4 and 6, local isotropic estimate and 06 §7 |  |
| 476 | 4.29 × 10⁸ n/s the target's own contribution to that is small, and the reactions below are listed | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 482 | \| ²⁷Al(n,α)²⁴Na \| 15.0 h \| aluminium structure and cryostat components; dominates the short-term dose rate after shutdown \| | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 483 | \| ⁵⁴Fe(n,p)⁵⁴Mn \| 312 d \| steel structure and vessels; sets the medium-term hands-on wait \| | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 484 | \| ⁵⁹Co(n,γ)⁶⁰Co \| 5.27 yr \| cobalt trace impurity in steels and in any hard-facing alloy; sets the long-term problem \| | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 485 | \| ²³Na(n,γ)²⁴Na \| 15.0 h \| the concrete shield itself \| | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 489 | which makes its material selection a radiological decision rather than only a cryogenic one. Second, | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 491 | one**. A 1.2 GeV electron beam dumped into any high-Z material produces bremsstrahlung well above the | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 499 | Section 1 of 01-overview makes the case for helium-3 on the grounds that D-³He | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 500 | fusion emits no 14.1 MeV neutron and therefore avoids first-wall activation, tritium breeding and | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 502 | one neutron per helium-3 atom manufactured**. Three things follow, and all three should be on the | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 508 | - **The neutron has also been downgraded, which is a genuine gain.** A 4.1 MeV neutron at the 26 MeV | 06 §§7-8 and 11; activation and preference estimates remain conditional | 26 MeV → 48, 373, 441 |
| 509 | design point sits below the (n,2n) threshold of essentially every structural element and produces | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 510 | one to two orders of magnitude less helium in the lattice per dpa than a 14.1 MeV neutron does. The | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 513 | - **The energy bookkeeping is adverse before any efficiency is counted.** Making one helium-3 atom | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 514 | costs at least 20.578 MeV of photon energy delivered into a nucleus. Burning it later releases | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 515 | 18.353 MeV. The ratio is 0.892, so the cycle is **nuclear-energy-negative at 100% efficiency in both | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 518 | 03-feasibility's. | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 524 | ⁶Li + n -&gt; ⁴He + ³H Q = 4.78 MeV, thermal capture cross-section 940 b | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 525 | ³H -&gt; ³He t½ = 12.32 yr | 06 §§7-8 and 11; activation and preference estimates remain conditional | 12.32 → 578 |
| 529 | of those neutrons into tritium and hence, on a decade clock, into a **second helium-3 atom per | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 531 | the route: doubling the canonical realistic 68 ng/yr gives 136 ng/yr, and even doubling the | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 532 | unreachable 1 kW ceiling of 0.048 g/yr gives only 0.096 g/yr. What it does is point at the finding | 06 §§7-8 and 11; activation and preference estimates remain conditional | 0.048 g/yr → 126 |
| 536 | neutron supplies directly. **This target supplies 4.29 × 10⁸ n/s at the canonical realistic rate. A | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 537 | 100 MW(th) VHTR supplies 7.58 × 10¹⁸ n/s, a factor of 1.8 × 10¹⁰ - about ten orders of magnitude | 06 §§7-8 and 11; activation and preference estimates remain conditional | 100 MW → 261, 268 |
| 539 | unreachable 1 kW ceiling the VHTR is twenty-five thousand times better. That comparison, not the | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 540 | laser physics, is the argument of 11-alternative-routes. | 06 §§7-8 and 11; activation and preference estimates remain conditional |  |
| 546 | - [ ] Which absolute scale is correct for ⁴He(γ,n)³He. §4.3 measures the spread. At 26.5 MeV the | open questions and explicit unmeasured inputs | 26.5 MeV → 32, 45 |
| 547 | two laser-Compton active-target tables differ by 2.26 / 0.8 = 2.825, and the 26-28 MeV central | open questions and explicit unmeasured inputs | 26-28 MeV → 45 |
| 548 | values run from 0.8 mb to 2.26 mb. The residual is the scale itself: neutron efficiency, photon | open questions and explicit unmeasured inputs | 0.8 mb → 45, 55, 2.26 mb → 45, 55, 159 |
| 551 | linearly with the 1.3 mb working value until that scale is settled. Resolving it is both a | open questions and explicit unmeasured inputs |  |
| 553 | - [ ] The measured ratio σ(γ,p)/σ(γ,n) as a function of photon energy across 20-30 MeV. §2.2 gives a | open questions and explicit unmeasured inputs |  |
| 556 | 01-overview requirement G-2 is written as a branching-ratio target of roughly | open questions and explicit unmeasured inputs |  |
| 557 | 1.3 : 1 in the 25-27 MeV band, because there is no bandwidth at which the proton channel is | open questions and explicit unmeasured inputs | 25-27 MeV → 48, 240, 373 |
| 559 | - [ ] Whether the near-threshold rise really follows (E - E_thr)^(3/2). The p-wave argument is sound | open questions and explicit unmeasured inputs |  |
| 560 | for pure E1, but the 0⁺₂ resonance sits at 20.21 MeV, immediately below the (γ,n) threshold, and | open questions and explicit unmeasured inputs |  |
| 562 | - [ ] The true width and centroid of the helium-4 dipole strength, and what fraction of the 60 MeV·mb | open questions and explicit unmeasured inputs |  |
| 563 | sum rule actually sits below 40 MeV. This determines whether 26 MeV is the right design point or | open questions and explicit unmeasured inputs | 26 MeV → 48, 373, 441 |
| 565 | - [X] Resolve the 1.2 GeV against 1.21 GeV boundary between the electron energy envelope in | open questions and explicit unmeasured inputs | 1.21 GeV → 235 |
| 566 | 00-summary **§7** (not §9, which this list previously cited) and the 27 MeV top | open questions and explicit unmeasured inputs | 27 MeV → 235 |
| 567 | of the operating band (§5.4 above). **Settled.** The canonical envelope is 1.06-1.21 GeV on the | open questions and explicit unmeasured inputs | 1.06-1.21 GeV → 239, 377, 527 |
| 568 | ideal two-body kinematics, about 1.22 GeV at the top of the band once the ~1% Compton recoil | open questions and explicit unmeasured inputs | 1.22 GeV → 238 |
| 569 | correction is applied, and an accelerator for this programme is specified to 1.25 GeV so the | open questions and explicit unmeasured inputs | 1.25 GeV → 239, 377 |
| 570 | whole 20.578-27 MeV band is reachable with margin. §5.4 above now states this and so does | open questions and explicit unmeasured inputs | 20.578-27 MeV → 240 |
| 571 | 01-overview §6. | open questions and explicit unmeasured inputs |  |
| 572 | - [ ] Whether the ⁴He(γ,d)d channel is weak enough to ignore entirely in the yield model, or whether | open questions and explicit unmeasured inputs |  |
| 573 | the isospin-forbidden E1 leaks enough through isospin mixing to matter at the 26-28 MeV design | open questions and explicit unmeasured inputs | 26-28 MeV → 45 |
| 575 | - [ ] Whether a lithium blanket around the target is worth building at demonstration scale (§6.4). It | open questions and explicit unmeasured inputs |  |
| 577 | 11-alternative-routes concrete rather than rhetorical, but it turns | open questions and explicit unmeasured inputs |  |
| 582 | *Previous: 01-overview \| Next: 03-feasibility* | open questions and explicit unmeasured inputs |  |
