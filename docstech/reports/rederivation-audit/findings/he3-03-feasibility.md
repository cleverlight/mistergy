# He-3 03 feasibility assessment

Baseline: [Section 03](../../../../he3/design/03-feasibility.md), verdict and Part 2 steps 1-6, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| 50-100 g/day target | A 365-day accounting year gives 18,250-36,500 g/yr. This is a historical requirement supplied by the design, so the conversion is the only check here. | Agree on conversion |
| Canonical realistic shortfall of 2.7 × 10¹¹ | Compare the annual target with the already-aggregated model output. 18,250 g/yr ÷ (6.78 × 10⁻⁸ g/yr) = 2.69174 × 10¹¹, or -0.31% against the displayed 2.7 × 10¹¹. | Agree at stated precision, conditional on output estimate |
| Optimistic shortfall of 2.7 × 10⁹ | 18,250 g/yr ÷ (6.8 × 10⁻⁶ g/yr) = 2.68382 × 10⁹, or -0.60%. This uses only the labelled optimistic output. | Agree at stated precision, conditional on optimistic output estimate |
| 381 MW and 762 MW ideal minimum at the historical targets | At the section's stipulated energy cost of 20.578 MeV per event, one gram requires (6.02214076 × 10²³ mol⁻¹ ÷ 3.01602932 g/mol) events. Using the exact SI electronvolt conversion gives 6.5831 × 10¹¹ J/g. Multiplying by 50 g / 86,400 s gives 380.965 MW (-0.0092%), and 100 g gives 761.930 MW (-0.0092%). | Agree as an ideal energy floor conditional on the stipulated energy cost |
| 0.656 mg/day at the ideal 5 kW ceiling | A 5 kW supply used continuously provides 432 MJ/day, giving 432 MJ/day ÷ (6.5831 × 10¹¹ J/g) = 0.65623 mg/day (+0.035%). The 50 g/day target is 7.6193 × 10⁴ times that ceiling (+0.25% versus 7.6 × 10⁴). | Agree as a perfect-efficiency exclusion bound |

The SI constants and neutral helium isotope mass are independent of the design. The historical rate and the quoted reaction energy are design inputs to these checks. [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure), [AME2020 atomic masses](https://www-nds.iaea.org/amdc/ame2020/mass_1.mas20.txt).

The level evaluation supports the absence of a bound excited-state ladder. The two calculations above test distinct claims. The canonical realistic rate is a model assumption at this level of the audit, whereas the ideal energy bound follows from conservation of energy with the stipulated cost per event. Even ideal conversion leaves the 50 g/day target more than four orders of magnitude away. [TUNL evaluated helium-4 levels](https://nucldata.tunl.duke.edu/nucldata/HTML/A%3D4/04He_main.shtml).

## Coverage limits

Cannot derive independently here: the canonical and optimistic rates' source conversion and reaction probabilities, pulse saturation, target transport, and the detailed estimates for the proposed irradiation setup. The ratio check validates the reported comparison given its inputs. It supplies no independent measurement of those inputs.
