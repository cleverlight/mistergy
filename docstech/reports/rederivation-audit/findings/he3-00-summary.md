# He-3 00 - Design summary

Baseline [design summary](../../../../he3/design/00-summary.md), §§4, 9 and 14. [Audit method](../README.md).

| Design claim | Independent check | Result |
|---|---|---|
| Canonical realistic shortfall, 2.7 × 10¹¹ (§4.3) | Annualise the stated 50 g/day lower target with a 365.25-day year to 18,262.5 g/yr. Divide by the independently unit-converted stated output of 67.8 ng/yr (6.78 × 10⁻⁸ g/yr) to get 2.6936 × 10¹¹. | **Agree**, -0.24%. This corroborates the ratio conditional on the model output. The upper 100 g/day endpoint doubles the ratio to 5.3872 × 10¹¹. |
| Labelled optimistic case, 2.7 × 10⁹ (§4.3) | Apply the separately stated 100-fold optimistic uplift to the already aggregated realistic output. The lower-target ratio falls to 2.6936 × 10⁹. | **Agree**, -0.24%. The result is a scenario sensitivity. |
| Helium-3 gas mass at the stated standard conditions, 0.135 g/L (§9) | The number density is pressure divided by kT. Multiplying by one litre and the mass per atom gives 0.134560 g/L. The calculation uses 101,325 Pa, 273.15 K, and NIST's 3.0160293201 atomic mass for helium-3. | **Agree**, -0.33%. See [economics](he3-10-economics.md) for the price implication. [NIST constants and SI definitions](https://www.nist.gov/pml/special-publication-330/sp-330-section-2). [NIST isotopic masses](https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?all=all&ascii=ascii&ele=&isotype=all). |
| $16,700 reference bench and $20,000 limit (§9) | The original BOM totals $12,200. The two additions total $4,500 and the resulting headroom is $3,300. | **Agree** on the BOM arithmetic. A configured vendor quote is required to validate the budget. See [proof of concept](he3-08-proof-of-concept.md). |
| The instrument's plausible range brackets established instruments (§14) | The table compares a design-wide conversion with an illustrative reference that uses a different power denominator. Its bandwidth-integrated row also has units of photons per second, while a spectral density has units of photons per second per unit energy. | **Cannot derive** like-for-like performance, so the competitive statement exceeds the evidence. See [surviving mission](he3-14-surviving-mission.md). |

The baseline includes unvalidated operating assumptions for laser, accelerator, target, irradiation and alternative isotope-production designs. The audit covers their implications at the level of the aggregate feasibility verdict and evidence quality. The verdict remains that the production target is unreachable at the canonical realistic rate.
