# He-3 06 target and capture

Baseline: [Section 06](../../../../he3/design/06-target-and-capture.md), §§4, 4.1 and 6.2-6.3, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| 3.19 K normal boiling point for helium-3 in §6.2 | The independent NIST cryogenic reference table gives 3.19 K, with no difference at its quoted precision. [NIST normal boiling points](https://www.nist.gov/ncnr/neutron-instruments/sample-environment/sample-mounting/reference-tables). | Agree |
| 4.21 K normal boiling point for helium-4 in §6.2 | The NIST thermophysical evaluation gives 4.2221 K at 101.325 kPa (+0.287%). For §4's lower precision 4.2 K value the difference is +0.53%. [NIST helium-4 evaluation](https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1334.pdf). | Disagree within 0.29% for §6.2. Agree at §4 precision |
| 2.17 K lambda point in §6.3 | NIST gives 2.1768 K at the lower lambda point (+0.313%), which rounds to 2.18 K at two decimal places. Pressure is part of the reference condition. [NIST helium-4 evaluation](https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1334.pdf). | Disagree within 0.32% |
| 1.4% reversible cooling-to-work ratio at 4.2 K against a 300 K reservoir in §4 | For a reversible refrigerator, Qhot/Thot = Qcold/Tcold and input work is Qhot - Qcold. Hence Qcold/work = 4.2/(300 - 4.2) = 0.0141988, or 1.4199% (+1.42% relative to 1.4%). The design uses the small-temperature-ratio approximation and its quoted percentage rounds correctly. | Agree at stated precision. Distinguish reversible cooling ratio from the assumed real fraction of that ratio |

## Coverage limits

Beam deposition, phase dependent target densities as deployed, target geometry, separation methods, radiation source terms and engineered cooling loads were outside the scope of this audit. The phase-point and thermodynamic checks identify precision and definition issues, with no implication for the feasibility verdict.
