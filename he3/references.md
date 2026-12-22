# References

**This reading map combines pointers to programmes, facilities and databases with citations to specific papers and reports.** Some entries suggest where to start a literature search. Others identify the source of a particular result. In [Nuclear isomers and gamma-ray lasers](#nuclear-isomers-and-gamma-ray-lasers), most checks relied on abstracts or secondary accounts. Consult the original papers before drawing conclusions beyond the results quoted here.

Two standing cautions apply to everything below.

- **Every quantitative figure in `he3/design/` should be traceable to [`design/00-summary.md`](design/00-summary.md) and identified as evaluated data, measurement, calculation, assumption, target or forecast.** No full system has been built or measured in this programme; that does not mean the cited experiments or evaluated nuclear data do not exist.
- **The published ⁴He(γ,n)³He measurements have a material spread.** At 26.5 MeV the two cited laser-Compton active-target central values differ by 2.26 / 0.8 = 2.825. The 1.3 mb value used in rate scenarios is an internal working assumption, not a measurement or settled peak. [02-nuclear-physics](design/02-nuclear-physics.md) §4.3 identifies the EXFOR subentries, conditions and uncertainties.

## Nuclear data and evaluated files

Evaluated nuclear data provide masses and level information. Separation energies are mass differences; the incident photon threshold for a stationary target is higher by the recoil term. Other derived values still depend on the stated convention and should not be mistaken for direct measurements.

- **ENSDF** (Evaluated Nuclear Structure Data File), maintained by the National Nuclear Data Center at Brookhaven National Laboratory. The authority for level schemes, separation energies and half-lives, including the tritium half-life of 12.32 yr used in [11-alternative-routes](design/11-alternative-routes.md) and the position of the helium-4 0⁺₂ resonance near 20.21 MeV that [02-nuclear-physics](design/02-nuclear-physics.md) turns on.
- **AME2020**, the 2020 Atomic Mass Evaluation. Its masses give separation energies of 20.578 MeV for (γ,n), 19.814 MeV for (γ,p) and 23.847 MeV for (γ,d). For a stationary helium-4 target, adding S²/(2M₄c²) gives approximate photon thresholds of 20.635, 19.867 and 23.923 MeV. [NIST CODATA constants](https://physics.nist.gov/cuu/pdf/all.pdf) provide the constants used in unit conversions; [TUNL's evaluated helium-4 review](https://nucldata.tunl.duke.edu/nucldata/HTML/A%3D4/04He_1992.shtml) is the nuclear-data entry point.
- **ENDF/B**, the US evaluated nuclear data library, and the NNDC's Sigma retrieval interface over it. The source for the Li-6(n,α)T cross-section behind the breeding estimate in section 11.
- **EXFOR**, the IAEA Nuclear Data Section's database of experimental reaction data, compiled by the international NRDC network. [Section 02 §4.3](design/02-nuclear-physics.md#43-the-measured-spread) plots the ⁴He(γ,n) measurements. At 26.5 MeV the reported central values range from 0.8 mb to 2.26 mb, a ratio of 2.825. The rate tables use 1.3 mb as a working assumption.
- **The IAEA Photonuclear Data Library**, first issued as a handbook of photonuclear cross-sections and spectra in 2000 and revised roughly two decades later. The evaluated counterpart to the EXFOR compilation, and the practical starting point for giant dipole resonance parameters.
- **The Centre for Photonuclear Experiments Data (CDFE)** at the Skobeltsyn Institute, Moscow State University. Maintains photonuclear compilations and giant dipole resonance parameter systematics that are useful for cross-checking the IAEA library.

**On the helium-4 measurement spread.** The angle-integrated central values read from IAEA-NDS/exfor_master commit 2efecedd on 2026-11-11 run from 0.8 mb (Shima et al. 2005, M0680003, at 26.5 MeV) to 2.26 mb (Murata et al. 2023, K2755002, at 26.5 MeV). The primary papers are [Shima et al.](https://doi.org/10.1103/PhysRevC.72.044004) and [Murata et al.](https://doi.org/10.1103/PhysRevC.107.064317); the published values use different experimental arrangements and uncertainty budgets. The live EXFOR web retrieval returned HTTP 403, so the tabulated values were read from that master snapshot. The spread is a reason to consider a matched independent measurement, not evidence that nobody has measured the reaction.

## Photonuclear physics and the giant dipole resonance

Context for why helium-4 behaves as it does. The giant dipole resonance is the collective oscillation of protons against neutrons that dominates photoabsorption for most nuclei in the 10-30 MeV band, and the Thomas-Reiche-Kuhn sum rule sets the total integrated strength available to it. The reason helium-4 is a poor photonuclear target is not obscure - it is the most tightly bound nucleus per nucleon in the light mass region, it has no bound excited state at all, and its dipole strength is spread thinly above a high threshold rather than concentrated in a strong resonance.

- Standard graduate nuclear structure texts covering collective excitations, the giant dipole resonance and the dipole sum rule. Any of the established ones will do; this set does not depend on a particular treatment.
- Few-body and ab initio calculations of the helium-4 photoabsorption cross-section. This is an active theoretical area precisely because helium-4 is small enough to compute from a nucleon-nucleon interaction and awkward enough that the answers have historically disagreed with each other and with experiment. Search on helium-4 photodisintegration alongside the method names used in the field.
- Nuclear resonance fluorescence assay literature, as the application area that makes a quasi-monochromatic MeV gamma source useful for something other than this programme's original purpose.

## Compton gamma sources

Relevant facilities show that laser-Compton gamma beams are used for photonuclear work, but their accelerator types, operating modes and performance measures differ. These examples are a starting point for a matched comparison, not an exhaustive global inventory.

| Facility | Location | Electron source | What it demonstrates |
|---|---|---|---|
| **HIgS** | Duke University / TUNL, USA | Storage ring with free-electron laser | Long-running photonuclear physics programme on a Compton source; the reference for what such a beam is actually used for |
| **ELI-NP VEGA** | Magurele, Romania | Storage-ring design specified up to 19.5 MeV | Earlier EuroGammaS linac design is distinct; label claims by design, commissioning or measured status |
| **NewSUBARU BL01** | SPring-8 campus, Japan | Storage ring | Facility description reports laser-Compton beams in the 1-40 MeV range and photonuclear research |

Primary facility descriptions: [TUNL facilities](https://tunl.duke.edu/research/our-facilities), [ELI-NP VEGA design contribution](https://indico.jlab.org/event/722/contributions/13769/), and [NewSUBARU BL01](https://www.lasti.u-hyogo.ac.jp/NS/facility/bl01/). For comparisons, distinguish total flux, flux inside the selected energy band and spectral density (photons/s/eV), and record energy, bandwidth, acceptance and duty conditions. The earlier EuroGammaS linac design is not the VEGA storage-ring design.

- The general body of inverse Compton scattering source work, covering the ~4γ²E_laser scaling, the bandwidth-versus-flux trade against collimation angle, and the spectral density figures of merit these facilities are compared on. [05-gamma-source](design/05-gamma-source.md) applies that scaling to 1.03 µm light. The 20.578 MeV separation energy gives γ ≈ 2,067. Including nuclear recoil raises the stationary-target photon threshold to about 20.635 MeV (γ ≈ 2,070). Both electron energies round to 1.06 GeV.
- Facility design reports and technical design reports for the machines above, which are the realistic place to find engineering numbers rather than physics scaling laws.

## Laser-wakefield acceleration

The step proposed to reach GeV electrons without a conventional accelerator. The scaling literature can inform a design assessment, but quoted results do not establish that this array or accelerator will meet its targets.

- **BELLA**, the Berkeley Lab Laser Accelerator at Lawrence Berkeley National Laboratory. Multi-GeV electron beams from centimetre-scale capillary discharge plasma channels, and the staged-acceleration work that follows from them. This is the closest existing demonstration of the accelerator stage this programme needs.
- The original laser-wakefield proposal (Tajima and Dawson, 1979) and the body of scaling work that followed it, covering the bubble or blowout regime, dephasing and depletion limits, the a₀ parameter and matched-spot conditions. These are the relations [05-gamma-source](design/05-gamma-source.md) uses to argue that 100-500 TW is in wakefield territory.
- The 2004 experiments that first produced quasi-monoenergetic wakefield beams, and the review literature that consolidated them. Worth reading for how quickly the field moved and how much of the early promise turned into engineering difficulty.
- **Apollon** (France) and the other multi-petawatt user facilities, as the class of machine wakefield work is currently done on, and therefore as the thing a fibre-array driver would have to compete with on repetition rate and wall-plug efficiency rather than on peak power.

## Coherent beam combining

**The most directly relevant prior art in this file.** The array architecture in [04-laser-array](design/04-laser-array.md) is not a new idea; it is a specific instance of a concept that has been argued for, funded and prototyped in Europe for over a decade, and the argument made for it there is the same one this programme makes: fibre lasers have the wall-plug efficiency and repetition rate that accelerator drivers need, and the only way to get useful pulse energy out of them is to combine many of them coherently.

- **ICAN**, the International Coherent Amplification Network, a European collaboration led from Ecole Polytechnique that set out the case for large coherently combined fibre arrays as the drivers for laser-plasma accelerators. Its concept paper is the origin of the framing this programme has arrived at independently, and reading it is the fastest way to see which problems are already understood.
- **XCAN**, the ICAN successor programme at Ecole Polytechnique with Thales, which built the actual demonstrator: a tiled-aperture array of tens of fibre amplifiers, actively phase-locked, with the combining efficiency measured rather than asserted. The engineering constraints reported there apply directly to sections 04 and 08.
- The general body of work on phase-locked fibre arrays, covering tiled versus filled aperture, the stochastic parallel gradient descent and LOCSET phase-locking approaches, combining efficiency versus element count, and the residual phase error budget that determines it. Search on coherent beam combining of fibre lasers; there are several well-established review articles.
- The femtosecond coherent combining literature specifically, which is a harder problem than continuous-wave combining because it requires matching spectral phase and pulse timing as well as optical phase. This is where the constraint behind the 0.10 J per-laser pulse energy problem lives: fibre chirped-pulse amplification is limited to the millijoule scale per channel by nonlinearity and damage, and no combining scheme relaxes that per-channel limit.

## Focused intensity, records and the commercial catalogue

Added with [12-intensity-limits](design/12-intensity-limits.md), which is the only section that leans on vendor literature. Catalogue specifications change without notice, so every figure in that section should be re-checked against a current datasheet before it is relied on, and none of them has been confirmed by quotation.

- **J. W. Yoon et al., "Realization of laser intensity over 10^23 W/cm^2", Optica 8(5), 630-635 (2021), doi:10.1364/OPTICA.420520.** This paper reports a focused-intensity result under its stated setup and repetition conditions. It is not presented here as a current world record or as a directly comparable array benchmark; matching pulse duration, focal definition, aperture and duty conditions is necessary for such a comparison.
- **"First experimental demonstration of coherent beam combining of more than 100 beams", Photonics Research 8(12), 1943 (2020).** The channel-count record for coherent combining, at 107 phase modulators with fringe contrast above 96%. It is a continuous-wave fibre result, not femtosecond and not thin-disk, which is exactly the gap section 12's open questions record.
- **Manufacturer datasheets** for the systems tabulated in section 12 section 3.1: TRUMPF Scientific Lasers (Dira series, thin-disk, to 1 J), Light Conversion (PHAROS and CARBIDE, to 5 mJ), Amplitude (Satsuma and Tangor, fibre, to 1 mJ). All three publish specification tables and none publishes a price.
- **The high-average-power coherent combining literature from Jena and its collaborators**, covering 10.4 kW from twelve coherently combined step-index fibre amplifiers at 254 fs, and 10 mJ at 1 kW and 120 fs from sixteen rod-type amplifiers. These are the measured data points behind section 04's claim that the millijoule per channel ceiling is physical rather than an effort problem, and they are the closest thing in the record to the array this programme describes.

## Machine learning for adaptive optics and beam control

An active field rather than a settled one, which is exactly why item 1 in the rescoped programme is worth doing. The concept note cited several items in this area that could not be verified as real publications, so they are deliberately not reproduced here; what follows describes where the field is instead.

- **Wavefront-sensorless adaptive optics using learned controllers.** Reinforcement learning and supervised approaches that optimise a metric read off a camera rather than reconstructing a wavefront from a Shack-Hartmann sensor. This is the shape of the control problem at proof-of-concept scale in [07-ai-control](design/07-ai-control.md) and the reason the proof-of-concept bench in [08-proof-of-concept](design/08-proof-of-concept.md) can omit a wavefront sensor entirely. It is not the full-scale formulation: §9 of that section replaces the camera metric with pairwise pick-off sensing, so this literature covers the bench rather than the array.
- **Deep learning applied to coherent beam combining phase control**, which has been an actively published topic in the optics literature over the last several years. Search on deep learning or reinforcement learning together with coherent beam combining and phase locking; results appear across the main optics journals rather than concentrated in one venue.
- **Astronomical adaptive optics** as the mature parent field, whose predictive control and sensorless-optimisation work predates the machine learning framing and is where the well-characterised benchmarks live.
- Standard reinforcement learning and Bayesian optimisation references for the algorithms themselves. Section 07 treats the algorithm choice as a design decision with three named options rather than as a research contribution, so any current textbook treatment is sufficient.

## Helium-3 supply, demand and the fusion fuel cycle

Company statements describe possible fuel cycles but do not establish future demand. Current supply and procurement data require current primary sources; this set does not make a current market estimate.

- **Helion Energy** (Everett, Washington). [Helion's account of its fuel choice](https://www.helionenergy.com/blog/explaining-helions-fusion-fuel-choice-d-he-3) describes a deuterium-helium-3 cycle with direct electrical recovery and a plan to produce helium-3 through deuterium-deuterium reactions.
- **TAE Technologies** (Foothill Ranch, California). [TAE's company FAQ](https://tae.com/faq-company/) identifies proton-boron-11 as its target fuel and lists deuterium-helium-3 as compatible with its design. The FAQ gives no plan to use deuterium-helium-3 as an intermediate stage. The releases reviewed in the [forecast](../landscape/timeline.md#26-which-fuel) leave the first plant's fuel unspecified.
- **The US DOE Isotope Program** and its National Isotope Development Center, primary sources to consult for current availability and pricing. This set does not state a current global supply or price.
- **US Government Accountability Office reporting on the helium-3 shortage** (early 2010s), historical analysis of the shortage and its then-current supply and demand context. It does not establish present-day availability, price or demand; see [10-economics](design/10-economics.md) for the programme's cost scenarios.
- **The University of Wisconsin Fusion Technology Institute's body of work on lunar helium-3**, from the 1980s onwards. The origin of the lunar regolith mining proposals assessed and set aside in [11-alternative-routes](design/11-alternative-routes.md); worth reading for the regolith concentration figures, which are the part of that argument that does not depend on the launch economics.

## Lithium-6 breeding and tritium handling

The programme assigned the production mission to lithium-6 breeding before closing that mission on 2026-09-11. [11-alternative-routes](design/11-alternative-routes.md) retains the assessment as a recorded finding. The Li-6(n,α)T reaction has a large, well-measured thermal cross-section, and reactors have produced tritium deliberately for decades. The open engineering questions concern target form, neutron economy and containment.

- **ENDF/B evaluated cross-sections for Li-6(n,α)T**, retrieved through the NNDC. The thermal capture cross-section is large and well characterised, and it is the input the 12-60 g/yr estimate rests on.
- **The ITER tritium breeding blanket programme** and the wider fusion blanket literature, covering solid lithium ceramic breeders, liquid lithium-lead, tritium release and recovery from breeder materials, and achievable tritium breeding ratios. This is the mature source for target form-factor decisions.
- **The US tritium production programme at TVA Watts Bar**, which produces tritium in a commercial light water reactor using tritium-producing burnable absorber rods. The working demonstration that lithium-bearing targets can be irradiated in an operating power reactor and the tritium recovered, which is the closest existing analogue to the VHTR option assessed in section 11.
- **Tritium permeation and containment literature for helium-cooled systems**, which is the specific reason the VHTR set specifies low-lithium graphite in the first place. See [`../vhtr/design/06-materials.md`](../vhtr/design/06-materials.md) and the tritium entries in [`../vhtr/references.md`](../vhtr/references.md), which cover HTTR tritium measurements and helium circuit chemistry directly.

## Nuclear isomers and gamma-ray lasers

Added with [16-hafnium-isomer-propulsion](design/16-hafnium-isomer-propulsion.md), which records a disproved idea. The citations below were checked for existence and for the figures section 16 takes from them, mostly through abstracts and secondary accounts rather than the full primary text, so read the originals before relying on a detail beyond what section 16 quotes.

- **ENSDF evaluation for A = 178**: E. Achterberg, O. A. Capurro and G. V. Marti, Nuclear Data Sheets 110, 1473 (2009). The authority for the isomer's 2.446 MeV excitation, 16⁺ spin, 31 yr half-life and decay cascade. Quote the energy to four figures only; evaluations differ in the next digit.
- **The triggering claim**: C. B. Collins et al., "Accelerated Emission of Gamma Rays from the 31-yr Isomer of ¹⁷⁸Hf Induced by X-Ray Irradiation", Physical Review Letters 82, 695 (1999).
- **The null repetitions**: I. Ahmad et al., Physical Review Letters 87, 072503 (2001), and I. Ahmad et al., Physical Review C 67, 041305(R) (2003), both at Argonne's Advanced Photon Source. The 2001 paper sets limits more than five orders of magnitude below the claim over 20-60 keV.
- **The reviews and the programme**: B. M. Schwarzschild, Physics Today 57(5) (May 2004), doi:10.1063/1.1768663, is the accessible account of the 1999 JASON review, the 2002 Institute for Defense Analyses review and the funding history. The JASON report's own number and title have not been verified and are deliberately not given. The 2004 congressional action on DARPA's Stimulated Isomer Energy Release programme is in House Armed Services Committee Report 108-491. S. Weinberger, *Imaginary Weapons* (Nation Books, 2006), is a book-length history, not read for this set.
- **The graser dilemma**: G. C. Baldwin, J. C. Solem and V. I. Gol'danskii, "Approaches to the development of gamma-ray lasers", Reviews of Modern Physics 53, 687 (1981), and the follow-up review by G. C. Baldwin and J. C. Solem, Reviews of Modern Physics 69, 1085 (1997).
- **Modern isomer depletion.** C. J. Chiara et al., [Nature 554, 216 (2018)](https://www.nature.com/articles/nature25483), reported evidence of nuclear excitation by electron capture in molybdenum-93m. The abstract gives no numerical probability. S. Guo et al., [Physical Review Letters 128, 242502 (2022)](https://pubmed.ncbi.nlm.nih.gov/35776479/), saw no depletion signal and estimated an upper limit of 2 × 10⁻⁵ for the excitation probability.
- **NERVA XE-Prime.** J. L. Finseth, [Overview of Rover Engine Tests, NASA, February 1991, PDF page 123](https://ntrs.nasa.gov/api/citations/19920005899/downloads/19920005899.pdf#page=123), reports an overall specific impulse of 710 s at rated conditions for the ground-test engine.
- **Project Orion.** The General Dynamics [Nuclear Pulse Vehicle Study, Condensed Summary Report](https://ntrs.nasa.gov/citations/19760065935) provides historical context. Section 16 quotes no specific impulse for Orion because a comparable configuration and rating basis have yet to be established.

## On the originating concept note's reference list

The originating concept note is retained, superseded and clearly marked as such, at [`origin-note.md`](origin-note.md), so that the corrections this set makes to it stay checkable against the source rather than against a paraphrase. It carries a short reference list in its Appendix C. Several entries in it could not be verified as real, specifically-identified publications: some name a journal or repository without an article, one names a web publisher rather than a research source, and one cites a university department rather than a paper. They have not been carried over. Where the underlying topic is real and relevant - deep learning for coherent beam combining, sensorless adaptive optics, helium-4 photodisintegration measurements, the Helion and TAE fuel cycles - it is covered generically in the groups above, which is the honest form for material nobody in this programme has read in the original.
