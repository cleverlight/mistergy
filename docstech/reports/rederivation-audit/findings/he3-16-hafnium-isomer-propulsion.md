# He-3 16 hafnium isomer propulsion

Baseline: [Section 16](../../../../he3/design/16-hafnium-isomer-propulsion.md), §§4.1, 5 and 9, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| Independently repeated work found no induced decay | The published 2001 and 2005 experiments reported no induced decay in their tested regimes. The later report places bounds below the prior claims in the compared domain. This is evidence against the claimed effect under those conditions. [2001 replication](https://doi.org/10.1103/PhysRevLett.87.072503), [2005 follow-up](https://journals.aps.org/prc/abstract/10.1103/PhysRevC.71.024311). | Agree for the tested regimes |
| A perfectly collimated photon exhaust gives 3.34 mN per MW | Photon momentum is E/c. A directional energy flow P carries axial momentum P/c per second, so 1 MW ÷ 299,792,458 m/s = 3.33564 mN (-0.13%). Isotropic emission has zero net axial momentum. [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). | Agree at stated precision |
| 451 s ideal specific impulse on the section's total fuel mass basis | With the section's stipulated energy fraction ε and complete axial photon emission, the impulse per unit initially carried fuel mass is εc. Dividing by standard gravity gives 451.218 s (+0.048% against 451 s). If only escaping photons were counted as spent mass, this metric would describe a different mass basis and would not support the same vehicle-level comparison. [NASA specific impulse definition](https://www.grc.nasa.gov/www/BGH/specimp.html), [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). | Agree as a kinematic upper bound conditional on the quoted energy fraction and bookkeeping |
| Equal power gives about 6.0 × 10⁴ times the thrust with nonrelativistic matter at 10 km/s | The exhaust kinetic-power relation P = ṁv²/2 gives thrust ṁv = 2P/v when nozzle pressure thrust is omitted. Its ratio to photon thrust is 2c/v = 59,958.5 (-0.069% against 6.0 × 10⁴). [NASA thrust equations](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/thrust-equations-summary/), [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). | Agree on ideal momentum accounting |

## Coverage limits

Isomer production, excitation or triggering methods, directed gamma amplification, heat-source engineering and historical nuclear-pulse implementation are outside the numerical scope of the audit. The ideal thrust comparison remains valid as conservation-law arithmetic even with no viable means of realising the ideal.
