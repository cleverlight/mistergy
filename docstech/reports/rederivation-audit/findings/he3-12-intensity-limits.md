# He-3 12 intensity limits and commercial survey

Baseline: [Section 12](../../../../he3/design/12-intensity-limits.md), §§1 and 5, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| N² ideal pointwise gain against one beamlet and N gain against N incoherent beamlets | With equal complex field E and phase at the comparison point, the coherent field amplitude is N times the single-beamlet amplitude, so its squared magnitude is N² times larger. For uncorrelated phases the time-averaged cross terms vanish and the pointwise intensity is N times the single-beamlet intensity. Coherent interference redistributes power. The experiment at XCAN treats point intensity and collected lobe energy as separate outcomes. [XCAN experimental paper](https://www.cambridge.org/core/journals/high-power-laser-science-and-engineering/article/tailoring-coherent-beam-combined-laser-pulse-trains-for-high-peak-and-average-power-applications/D29713CE0C40D45A6E480501A48C251D). | Agree with ideal equal-amplitude premises |
| Total power is N × P in all three §1.3 cases | If the table refers to the single-beamlet reference as one case, its total power is P. The coherent and incoherent N-beam cases each have N incident powers of P before losses. The N versus N² pointwise gains are unaffected. | Disagree with table wording |
| 18.83 MeV corresponds to 2.2 × 10¹¹ K in §5.2 | Dividing the quoted model energy by the exact Boltzmann constant expressed in eV/K gives 2.185 × 10¹¹ K (-0.68%). This is an energy-scale conversion, without evidence of a thermalised target at this temperature. [NIST Boltzmann constant](https://www.nist.gov/si-redefinition/kelvin/kelvin-boltzmann-constant), [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). | Agree at stated precision, conditional on quoted model energy |
| §5.1 calls the lower expression about 40% lower than the upper expression at the intensities of interest | At the bold comparison row in §5.2, the relative deficit is 1 - 18.83/26.83 = 29.82%. The reciprocal framing gives 26.83/18.83 - 1 = 42.49%, meaning the upper value is about 40% higher. In the high-amplitude limit the ratio of the two formulas as written tends to 1/√2, a 29.29% deficit. | Disagree on percentage denominator. The two model outputs themselves are unverified |

## Coverage limits

Absolute focal-field predictions, catalogue operating envelopes in the proposed application, high-energy particle generation, radiation conversion and target-specific branch ratios were outside the numerical scope. A model characteristic energy expressed in kelvin does not by itself establish a thermal distribution, the availability of useful particles or product yield.
