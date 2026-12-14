# He-3 02 nuclear physics

Baseline: [Section 02](../../../../he3/design/02-nuclear-physics.md), §§1 and 3-6, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| Helium-4 total binding energy 28.2957 MeV and 7.074 MeV per nucleon | The neutral-atom mass deficit is 2m(¹H) + 2m(n) - m(⁴He). The AME2020 masses give 0.03037664147 u. Multiplying by 931.49410242 MeV/u gives 28.295662 MeV and dividing by four gives 7.073916 MeV. Differences are -0.00013% and -0.0012%, respectively, at this atomic-mass convention. | Agree |
| Helium-3 total binding energy 7.7180 MeV | The AME2020 evaluation gives 2.572680 MeV per nucleon. Multiplying by three gives 7.718040 MeV (+0.00052%). This is evaluated data confirmation. | Agree |
| Helium-4 has no bound excited-state ladder | The evaluated level scheme treats the first nuclear excitation as a resonance outside the bound spectrum. | Agree with the level classification |
| The single working cross-section represents a design input | §4.3 documents differing experimental scales. The use of a working input across a model does not establish the accuracy of one measured scale or provide a statistical estimate of their common mean. | Cannot derive a unique measured value |

Sources for the mass-defect check, mass-energy conversion and level classification. [AME2020 atomic masses](https://www-nds.iaea.org/amdc/ame2020/mass_1.mas20.txt), [NIST CODATA 2022](https://physics.nist.gov/cuu/pdf/JPCRD2022CODATA.pdf), [TUNL evaluated helium-4 levels](https://nucldata.tunl.duke.edu/nucldata/HTML/A%3D4/04He_main.shtml).

## Coverage limits

The comparison of model-ready reaction cross-sections, operating energies, secondary source inventory and activation or shielding calculations is outside the scope of these checks. The mass and level checks establish why a bound excitation ladder is unavailable. They do not test the proposed irradiation regime.
