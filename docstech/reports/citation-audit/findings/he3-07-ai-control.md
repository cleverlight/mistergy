# He-3 07 AI Control audit

Source [he3/design/07-ai-control.md](../../../../he3/design/07-ai-control.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

Section 07's local calculations are most traceable at the points reproduced in summary §10. The camera brochure independently supplies inputs, while the graph noise and optics remain predicted.

## Findings

- Lines 36-60 and 864-955 trace 51.5 nm full-system RMS and 0.222 rad per edge to summary §10.1. The divide-by-square-root-of-graph-depth assumption requires sufficiently independent random edge errors. The graph test and optical test remain open.
- Lines 957-1075 separate the 1,422-edge all-neighbour geometry from the 1,121 instrumented edge recommendation. Their counts and the 923 closure-loop number agree with summary §10.1, which also distinguishes the 26 routed top-tier edges.
- Lines 1076-1275 carry the 68.0 µm synthetic wavelength, 20.3-photon bound, 213.1-electron noise example and pick-off fractions reproduced in summary §10. These are computed design quantities. Measured identification, optical losses and throughput are outside the results in the design.
- Lines 1209-1224 match the dated Princeton camera brochure. Its full-frame rate is 93 frames/s in the parameter table, and it reports 385 frames/s at a 512 × 512 subarray. The reduced format changes which sensing rows fit. The pixel count and camera rate do not establish simultaneous capture of 1,121 edges on every 100 Hz shot. [1280SCICAM v6, pp. 1-2](https://s3.amazonaws.com/jo.www.bucket/princetonirtech/ckeditor_assets/data/76/3110-0006_1280scicam_v6.pdf)
- Lines 541-562's latency values and the 50-150 ms mirrorless comparison lack a measured or documented device-specific setup. This legacy small-bench paragraph is separate from the dated datasheet at line 1210.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The [two-arm drawing](../../../../he3/diagrams/two-arm-synchronisation.svg) line 159 says the photon budget and fringe visibility remain uncomputed. Chapter 07 §9.7 now computes examples for both. The physical measurement remains open. Its 68.0 µm synthetic wavelength and 30 µm envelope length match chapter 00 and chapter 07.

## Numeric occurrence ledger

486 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 9 | channel count goes from 10 to 100 to 500, and finally the pairwise sampling architecture that has to | summary §§3 and 10, 04 §3 and local control justification |  |
| 12 | in 03-feasibility. The alignment problem is real whatever the array is pointed | summary §§3 and 10, 04 §3 and local control justification |  |
| 21 | A tiled-aperture coherent array controls, per channel: one piston phase, two pointing angles (tip and | summary §§3 and 10, 04 §3 and local control justification |  |
| 27 | \| 10 \| 10 \| 20 \| 10 \| 30 \| 40 \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 28 | \| 100 \| 100 \| 200 \| 100 \| 300 \| 400 \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 29 | \| 500 \| 500 \| 1,000 \| 500 \| 1,500 \| 2,000 \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 31 | The array specification in 00-summary is 100-500 channels at 100 fs, so the | summary §§3 and 10, 04 §3 and local control justification | 100 fs → 80, 95, 347 |
| 32 | full-scale control problem is 400 to 2,000 coupled degrees of freedom, all of which must be held | summary §§3 and 10, 04 §3 and local control justification |  |
| 42 | eta = exp(-sigma^2) | summary §§3 and 10, 04 §3 and local control justification |  |
| 45 | which sets the phase budget directly. At the array wavelength of 1.03 µm: | summary §§3 and 10, 04 §3 and local control justification |  |
| 49 | \| λ/10 \| 0.628 \| 103 nm \| 51.5 nm \| 0.674 \| | summary §§3 and 10, 04 §3 and local control justification | 51.5 nm → 299, 519 |
| 50 | \| λ/20 \| 0.314 \| 51.5 nm \| 25.8 nm \| 0.906 \| | summary §§3 and 10, 04 §3 and local control justification | 51.5 nm → 299, 519 |
| 51 | \| λ/30 \| 0.209 \| 34.3 nm \| 17.2 nm \| 0.957 \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 52 | \| λ/50 \| 0.126 \| 20.6 nm \| 10.3 nm \| 0.984 \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 54 | λ/20 RMS is the usual working target and is where this programme should aim. The corresponding | summary §§3 and 10, 04 §3 and local control justification |  |
| 55 | mechanical tolerance, 26 nm on a fold mirror, is the single number that governs the actuator choice | summary §§3 and 10, 04 §3 and local control justification |  |
| 56 | in 08-proof-of-concept, and it is roughly three orders of magnitude finer | summary §§3 and 10, 04 §3 and local control justification |  |
| 60 | for D = 5 mm that is 206 µrad. Holding pointing to a tenth of that, 21 µrad, on a kinematic mount | summary §§3 and 10, 04 §3 and local control justification |  |
| 61 | with a 50 mm lever arm, requires the actuator to be positioned to about 1 µm. | summary §§3 and 10, 04 §3 and local control justification | 1 µm → 106, 112 |
| 64 | instinct runs the other way. 05-gamma-source §4.2 records that the wakefield | summary §§3 and 10, 04 §3 and local control justification |  |
| 65 | stage wants a *matched* spot of 18-30 µm radius, and that focusing harder than the plasma wants is | summary §§3 and 10, 04 §3 and local control justification |  |
| 67 | budget untouched: λ/20 comes from the combining efficiency exp(-sigma^2) and λ/(10 D) comes from | summary §§3 and 10, 04 §3 and local control justification |  |
| 69 | exactly as hard for a 30 µm spot as for a 1 µm one. | summary §§3 and 10, 04 §3 and local control justification | 30 µm → 361, 1 µm → 106, 112 |
| 74 | measuring the actual spectrum of the proof-of-concept bench is the first Phase 1 deliverable in | summary §§3 and 10, 04 §3 and local control justification |  |
| 75 | 08-proof-of-concept, because every control bandwidth argument below rests | summary §§3 and 10, 04 §3 and local control justification |  |
| 80 | \| Thermal drift of mounts, bench and fibre \| DC to ~10 mHz \| 1-50 µm over minutes \| ~0.1 Hz \| | summary §§3 and 10, 04 §3 and local control justification | 0.1 Hz → 394 |
| 81 | \| Convection and air currents across open paths \| 0.1-10 Hz \| 10-100 nm \| 10-100 Hz \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 82 | \| Building and equipment vibration \| 5-200 Hz \| 10-1,000 nm \| 200 Hz to 2 kHz \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 83 | \| Acoustic coupling into fibre and mounts \| 100 Hz to 5 kHz \| 10-100 nm \| 5-50 kHz \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 84 | \| Mutual phase noise of *independent* laser sources \| DC to &gt; 100 kHz \| many waves \| 100 kHz to 1 MHz \| | summary §§3 and 10, 04 §3 and local control justification |  |
| 86 | The rule of thumb is that suppressing a disturbance by 20 dB needs a loop whose unity-gain frequency | summary §§3 and 10, 04 §3 and local control justification |  |
| 87 | is roughly ten times the disturbance frequency. Two consequences follow immediately and both matter: | summary §§3 and 10, 04 §3 and local control justification |  |
| 89 | - **A 10 Hz camera loop is a thermal-drift controller.** With one sample of latency it can reach a | summary §§3 and 10, 04 §3 and local control justification |  |
| 90 | unity-gain crossover of perhaps 0.5-1 Hz. It rejects thermal drift and slow convection completely | summary §§3 and 10, 04 §3 and local control justification |  |
| 96 | 1-2 MHz for DFB diodes and far worse for multimode devices. No camera loop can track that. Every | summary §§3 and 10, 04 §3 and local control justification |  |
| 98 | per-channel phase actuation. See 08-proof-of-concept section 2. | summary §§3 and 10, 04 §3 and local control justification |  |
| 102 | Let t_c be the time a skilled operator needs to bring one channel into phase against a live fringe | summary §§3 and 10, 04 §3 and local control justification |  |
| 103 | display, and tau_drift the time for uncontrolled drift to push a typical channel past the λ/20 | summary §§3 and 10, 04 §3 and local control justification |  |
| 110 | On an unstabilised open bench, a 0.3 m aluminium path (CTE 23 × 10⁻⁶ K⁻¹) drifting at 0.01 K/min | summary §§3 and 10, 04 §3 and local control justification |  |
| 111 | moves 69 nm of OPD per minute, so tau_drift for a λ/20 budget of 51.5 nm is about 45 s. At an | summary §§3 and 10, 04 §3 and local control justification | 51.5 nm → 299, 519 |
| 112 | optimistic t_c of 30 s that gives N_max ≈ 1.5. Stabilise the bench a further factor of ten, to | summary §§3 and 10, 04 §3 and local control justification |  |
| 113 | 0.001 K/min, and N_max ≈ 23. Beyond a few tens of channels a human cannot close the loop at all, no | summary §§3 and 10, 04 §3 and local control justification |  |
| 114 | matter how skilled, because the first channels drift out before the last are touched. That is why | summary §§3 and 10, 04 §3 and local control justification |  |
| 130 | point where a single global metric carries usable information (section 7). Those are learning | summary §§3 and 10, 04 §3 and local control justification |  |
| 132 | laser array ever built. A negative result on the He-3 route does not touch them. | summary §§3 and 10, 04 §3 and local control justification |  |
| 142 | \| Piston phase \| λ/20 RMS, 26 nm of mirror travel \| directly, but only modulo 2π \| piezo stack, 10-20 µm travel \| | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 143 | \| Tip and tilt \| ~λ/(10 D), 21 µrad at D = 5 mm \| indirectly, as the position and envelope of the fringe pattern \| motorised kinematic mount \| | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 144 | \| Group delay \| ≲ τ/10, i.e. 10 fs, i.e. 3 µm of OPD \| **not at all** \| delay line, mm travel, 0.1 µm resolution \| | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 151 | A camera watching an interference pattern measures the phase of the optical carrier. At 1.03 µm the | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 152 | carrier period is λ/c = 3.44 fs, so a fringe measurement is periodic in delay with a 3.44 fs period | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 155 | A 100 fs pulse has an envelope roughly c·τ = 30 µm long, which is 29 carrier periods. So even once | summary §10, 04 §3 and 05 §5; local mathematical invariances | 100 fs → 80, 95, 347, 30 µm → 361 |
| 156 | the envelopes overlap, a single monochromatic-style fringe measurement is 29-fold ambiguous; and if | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 166 | \| Spectral interferometry (fringes in the combined spectrum, spacing Δν = 1/Δt) \| ~30 fs to 2 ps \| a 100 fs transform-limited pulse at 1.03 µm has ~15.6 nm of bandwidth (4.4 THz), so delays below ~30 fs give less than one spectral fringe and cannot be read \| | summary §10, 04 §3 and 05 §5; local mathematical invariances | 2 ps → 314, 100 fs → 80, 95, 347 |
| 167 | \| Scanning or single-shot cross-correlation against a reference channel \| ~10 fs to 10 ps \| slow if scanned channel by channel; the standard way to acquire delay initially \| | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 169 | \| Fringe camera \| 0 to λ (3.44 fs), ambiguously \| the only fast, massively parallel sensor of the three, and the least informative \| | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 187 | pattern exactly unchanged, because the pattern depends only on phase *differences*. Only N-1 relative | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 205 | The image produced by the negated phase set is the 180-degree rotation of the original about the | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 210 | positions off the ideal ring, or make one channel's amplitude or aperture distinguishable. The | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 211 | generator in section 5 does this. | summary §10, 04 §3 and 05 §5; local mathematical invariances |  |
| 221 | in section 4 is a sequence, not an elimination. | locally specified controller options and training assumptions |  |
| 227 | \| **Training data** \| synthetic patterns from a diffraction model, 10⁴-10⁵ images, with known relative phases \| | locally specified controller options and training assumptions |  |
| 228 | \| **Network** \| ResNet-18 or EfficientNet-B0 class; input a 256 × 256 or 512 × 512 mono crop; output 2(N-1) values, the (sin, cos) of each relative phase \| | locally specified controller options and training assumptions |  |
| 229 | \| **Inference** \| 15-25 ms on a modern CPU, 2-5 ms on a small GPU \| | locally specified controller options and training assumptions |  |
| 230 | \| **Deployment** \| direct feedforward controller inside the 10 Hz loop \| | locally specified controller options and training assumptions |  |
| 238 | **Challenges.** Everything rests on simulation-to-reality transfer, which is section 5's subject and | locally specified controller options and training assumptions |  |
| 260 | **Challenges.** Sample cost is the problem. Model-free continuous control typically wants 10⁵-10⁷ | locally specified controller options and training assumptions |  |
| 261 | environment steps; at 10 Hz that is between three hours and eleven days of continuous bench time, and | locally specified controller options and training assumptions |  |
| 263 | assignment problem that gets quantitatively worse with N (section 7). Online exploration on hardware | locally specified controller options and training assumptions |  |
| 266 | **Verdict: add it second, as a refinement layer over A, not as a replacement.** Initialise from the | locally specified controller options and training assumptions |  |
| 297 | \| Hardware time to first result \| none \| days to weeks \| hours to days \| | locally specified controller options and training assumptions |  |
| 309 | 1. **Build the differentiable forward model.** It is the shared dependency of all three approaches and | locally specified controller options and training assumptions |  |
| 311 | 2. **Train the supervised CNN on simulated patterns with heavy domain randomisation** (section 5) and | locally specified controller options and training assumptions |  |
| 312 | deploy it as the proportional element of a 10 Hz loop. | locally specified controller options and training assumptions |  |
| 313 | 3. **Generate a real labelled dataset using commanded piezo phase ramps** and fine-tune on it. This is | locally specified controller options and training assumptions |  |
| 314 | the single highest-value step in the whole plan and it is described in section 5.3. | locally specified controller options and training assumptions |  |
| 315 | 4. **Add a PPO layer initialised from the supervised controller**, constrained to small corrections, | locally specified controller options and training assumptions |  |
| 317 | 5. **Keep a classical fallback** - SPGD dither, or a hill-climb on encircled energy - permanently | locally specified controller options and training assumptions |  |
| 321 | The reasoning for this order is that step 2 gives an answer in weeks with no hardware risk, step 3 | locally specified controller options and training assumptions |  |
| 323 | problem on real data, and step 4 only then spends bench time on the residue. Reversing the order | locally specified controller options and training assumptions |  |
| 343 | \| Exposure \| mean level over a 20:1 range, occasional saturation of the central lobe \| | proposed validation and synthetic-to-real modelling parameters |  |
| 344 | \| Background \| stray light gradients, room-light leakage, ghost reflections at 10⁻³ of peak \| | proposed validation and synthetic-to-real modelling parameters |  |
| 345 | \| Beams \| amplitude imbalance ±30%, one channel dropped entirely, per-channel wavelength offset, partial polarisation mismatch \| | proposed validation and synthetic-to-real modelling parameters |  |
| 346 | \| Wavefront \| low-order Zernike aberration to λ/4 per channel (defocus, astigmatism, coma) \| | proposed validation and synthetic-to-real modelling parameters |  |
| 347 | \| Geometry \| sub-aperture position jitter, imaging scale ±10%, rotation ±5°, defocus of the imaging system, vignetting \| | proposed validation and synthetic-to-real modelling parameters |  |
| 348 | \| Count \| beam count from 5 to 10, so the network is not tied to one N \| | proposed validation and synthetic-to-real modelling parameters |  |
| 355 | Train 5-10 networks from independent seeds on independently randomised data. Use the spread of their | proposed validation and synthetic-to-real modelling parameters |  |
| 373 | The bench can label its own data. Command a known phase ramp on one channel's piezo and record the | proposed validation and synthetic-to-real modelling parameters |  |
| 378 | - sweeping one channel over 2π while the rest are held gives a few hundred images with exactly known | proposed validation and synthetic-to-real modelling parameters |  |
| 382 | - at 10 fps, a few thousand labelled real images per hour, unattended. | proposed validation and synthetic-to-real modelling parameters |  |
| 391 | which is precisely the relative-phase quantity section 2.3 says is the only observable one. The | proposed validation and synthetic-to-real modelling parameters |  |
| 401 | The concept note's generate_interference_pattern sums np.abs(field) ** 2 inside the beam loop. That | local examples and code inputs |  |
| 406 | transverse wavevector omits the 2π/λ factor, so the pattern has no physical scale and about one fringe | local examples and code inputs |  |
| 412 | WAVELENGTH_M = 1.03e-6 | local examples and code inputs |  |
| 416 | sensor_width_m=2.0e-3, grid_size=512, | local examples and code inputs |  |
| 417 | focal_length_m=0.75, wavelength_m=WAVELENGTH_M, | local examples and code inputs | 0.75 → 318 |
| 418 | read_noise_frac=0.005, rng=None): | local examples and code inputs |  |
| 423 | wave with transverse wavevector k_perp = (2*pi/lambda) * r / f. The complex fields | local examples and code inputs |  |
| 426 | Defaults correspond to the proof-of-concept bench in 08-proof-of-concept: a 512 px | local examples and code inputs |  |
| 427 | crop at 3.9 um per pixel, a 750 mm combining lens, and sub-apertures on a ring of | local examples and code inputs |  |
| 428 | 40 mm diameter, which puts the finest fringe period at lambda*f/D = 19.3 um, or | local examples and code inputs |  |
| 429 | about 4.9 pixels. | local examples and code inputs |  |
| 434 | beam_positions_m: (N, 2) transverse centre of each sub-aperture. | local examples and code inputs |  |
| 447 | half = 0.5 * sensor_width_m | local examples and code inputs |  |
| 451 | k = 2.0 * np.pi / wavelength_m | local examples and code inputs |  |
| 457 | field += amp * np.exp(1j * (k_x * x_grid + k_y * y_grid + phase)) | local examples and code inputs |  |
| 461 | intensity = np.abs(field) ** 2 | local examples and code inputs |  |
| 462 | intensity += rng.normal(0.0, read_noise_frac * intensity.mean(), intensity.shape) | local examples and code inputs |  |
| 463 | return np.clip(intensity, 0.0, None) | local examples and code inputs |  |
| 471 | return (angle + np.pi) % (2.0 * np.pi) - np.pi | local examples and code inputs |  |
| 474 | def make_labelled_example(num_beams, ring_radius_m=0.020, rng=None): | local examples and code inputs |  |
| 476 | One (image, label) pair for supervised phase regression. | local examples and code inputs |  |
| 478 | The label is the phase of each channel RELATIVE to channel 0, encoded as a | local examples and code inputs |  |
| 481 | unchanged, so only N-1 relative phases are observable and regressing N | local examples and code inputs |  |
| 488 | phase set produces the 180-degree rotation of the same image; an inversion | local examples and code inputs |  |
| 494 | ring = 2.0 * np.pi * np.arange(num_beams) / num_beams | local examples and code inputs |  |
| 495 | positions = ring_radius_m * np.stack([np.cos(ring), np.sin(ring)], axis=1) | local examples and code inputs |  |
| 496 | positions += rng.normal(0.0, 0.1 * ring_radius_m, positions.shape) | local examples and code inputs |  |
| 498 | phases = rng.uniform(0.0, 2.0 * np.pi, num_beams) | local examples and code inputs |  |
| 499 | amplitudes = rng.uniform(0.7, 1.3, num_beams) | local examples and code inputs |  |
| 503 | relative = wrap_to_pi(phases - phases[0])[1:] | local examples and code inputs |  |
| 504 | label = np.stack([np.sin(relative), np.cos(relative)], axis=1).ravel() | local examples and code inputs |  |
| 508 | def build_dataset(num_examples=10_000, seed=0): | local examples and code inputs |  |
| 509 | """Generate a training set spanning 5 to 10 beams.""" | local examples and code inputs |  |
| 511 | return [make_labelled_example(int(rng.integers(5, 11)), rng=rng) | local examples and code inputs |  |
| 528 | every 100 ms: | summary §10 and 08 §4; local latency and actuator model |  |
| 529 | 1. trigger camera, read one frame (mono, 512 x 512 crop) | summary §10 and 08 §4; local latency and actuator model |  |
| 530 | 2. preprocess: subtract dark, apply flat field, normalise | summary §10 and 08 §4; local latency and actuator model |  |
| 531 | 3. ensemble inference -&gt; (N-1) relative phases + per-channel concentration | summary §10 and 08 §4; local latency and actuator model |  |
| 532 | 4. gate on uncertainty: | summary §10 and 08 §4; local latency and actuator model |  |
| 535 | 5. wrap the error against the target relative phases | summary §10 and 08 §4; local latency and actuator model |  |
| 536 | 6. proportional-integral correction -&gt; piezo voltages | summary §10 and 08 §4; local latency and actuator model |  |
| 537 | 7. if any piezo is near an end of travel, hand whole waves to its stepper | summary §10 and 08 §4; local latency and actuator model |  |
| 538 | 8. write DAC (fine) and, at most once per second, serial (coarse) | summary §10 and 08 §4; local latency and actuator model |  |
| 545 | \| Camera exposure \| 5 ms \| 5 ms \| set by signal level, not by the loop \| | summary §10 and 08 §4; local latency and actuator model |  |
| 546 | \| Readout and USB3 transfer, 512 × 512 mono 8-bit \| 3 ms \| 3 ms \| a mirrorless live-view feed is 50-150 ms and not deterministic; use a machine-vision camera \| | summary §10 and 08 §4; local latency and actuator model |  |
| 547 | \| Preprocess \| 2 ms \| 2 ms \| \| | summary §10 and 08 §4; local latency and actuator model |  |
| 548 | \| Ensemble inference, 5 × ResNet-18 at 256 × 256 \| 100 ms \| 15 ms \| a single network is 20 ms / 3 ms; the ensemble is the cost of knowing when you are wrong \| | summary §10 and 08 §4; local latency and actuator model |  |
| 549 | \| Control law, wrap, gain, range check \| 1 ms \| 1 ms \| \| | summary §10 and 08 §4; local latency and actuator model |  |
| 550 | \| DAC write and piezo settle \| 5 ms \| 5 ms \| flexure-mounted stack, first resonance ~1 kHz, damped \| | summary §10 and 08 §4; local latency and actuator model | 1 kHz → 398, 507, 512 |
| 551 | \| **Total** \| **116 ms** \| **31 ms** \| \| | summary §10 and 08 §4; local latency and actuator model |  |
| 553 | The CPU-only ensemble does not fit a 100 ms budget; either run a single network on CPU (43 ms, which | summary §10 and 08 §4; local latency and actuator model |  |
| 555 | the full ensemble at 30 Hz. The second is the better trade and costs a few hundred dollars. Either | summary §10 and 08 §4; local latency and actuator model |  |
| 559 | The stepper path is deliberately outside this budget. A stepper move takes 0.1-1 s to complete and | summary §10 and 08 §4; local latency and actuator model |  |
| 560 | settle, so it belongs in a slow outer loop running at about 1 Hz, not in the 10 Hz phase loop. That | summary §10 and 08 §4; local latency and actuator model |  |
| 561 | separation is what makes the two-stage actuation of | summary §10 and 08 §4; local latency and actuator model |  |
| 562 | 08-proof-of-concept work. | summary §10 and 08 §4; local latency and actuator model |  |
| 566 | The concept note's mapping used dx = lambda * phi / (2 * pi), then multiplied metres by 10⁶ and | summary §10 and 08 §4; local latency and actuator model |  |
| 567 | returned the result as stepper steps. Three faults: the factor is wrong for a fold mirror, the units | summary §10 and 08 §4; local latency and actuator model |  |
| 570 | 2*dx, so the phase change is 4*pi*dx/lambda and the correct inverse is dx = lambda*phi/(4*pi). | summary §10 and 08 §4; local latency and actuator model |  |
| 575 | WAVELENGTH_M = 1.03e-6 | summary §10 and 08 §4; local latency and actuator model |  |
| 576 | PIEZO_TRAVEL_M = 10.0e-6 # stack travel at full drive voltage | summary §10 and 08 §4; local latency and actuator model |  |
| 577 | STEPPER_STEP_M = 0.156e-6 # 0.5 mm pitch, 200 steps/rev, 1/16 microstepping | summary §10 and 08 §4; local latency and actuator model |  |
| 581 | gain=0.5, wavelength_m=WAVELENGTH_M): | summary §10 and 08 §4; local latency and actuator model |  |
| 587 | dx along the beam axis at normal incidence changes the optical path by 2*dx, so | summary §10 and 08 §4; local latency and actuator model |  |
| 588 | d_phi = 4*pi*dx / lambda =&gt; dx = lambda * d_phi / (4*pi) | summary §10 and 08 §4; local latency and actuator model |  |
| 591 | predicted_rel_phase: (N-1,) phases of channels 1..N-1 relative to channel 0. | summary §10 and 08 §4; local latency and actuator model |  |
| 592 | target_rel_phase: (N-1,) desired relative phases, normally zeros. | summary §10 and 08 §4; local latency and actuator model |  |
| 593 | piezo_position_m: (N-1,) currently commanded piezo extension. | summary §10 and 08 §4; local latency and actuator model |  |
| 594 | gain: proportional loop gain, kept below 1 for stability against the one-sample | summary §10 and 08 §4; local latency and actuator model |  |
| 598 | piezo_command_m: (N-1,) new absolute piezo extension to command. | summary §10 and 08 §4; local latency and actuator model |  |
| 599 | stepper_steps: (N-1,) integer coarse moves, zero except on a range reset. | summary §10 and 08 §4; local latency and actuator model |  |
| 602 | correction_m = -gain * wavelength_m * error / (4.0 * np.pi) | summary §10 and 08 §4; local latency and actuator model |  |
| 607 | # a mechanical displacement of lambda/2 is one full wave of optical path, so | summary §10 and 08 §4; local latency and actuator model |  |
| 609 | wave_m = 0.5 * wavelength_m | summary §10 and 08 §4; local latency and actuator model |  |
| 611 | if position &lt; 0.1 * PIEZO_TRAVEL_M or position &gt; 0.9 * PIEZO_TRAVEL_M: | summary §10 and 08 §4; local latency and actuator model |  |
| 612 | waves = np.round((position - 0.5 * PIEZO_TRAVEL_M) / wave_m) | summary §10 and 08 §4; local latency and actuator model |  |
| 621 | channel's phase away and the loop re-acquires over the next few iterations. Three ways to keep that | summary §10 and 08 §4; local latency and actuator model |  |
| 622 | rare: stabilise the bench thermally so drift is slow, choose a longer-travel piezo (30-40 µm buys | summary §10 and 08 §4; local latency and actuator model |  |
| 623 | 60-80 waves of range), and put the stepper on a separate coarse delay element rather than on the same | summary §10 and 08 §4; local latency and actuator model |  |
| 624 | mirror the piezo drives. A 10 µm stack gives 19.4 waves of optical path, while 1 K of drift on a 1 m | summary §10 and 08 §4; local latency and actuator model |  |
| 625 | aluminium path is 23 µm - so on an unstabilised bench the range will be exhausted, and the reset | summary §10 and 08 §4; local latency and actuator model |  |
| 634 | The action space grows linearly: 3N mechanical axes plus N piezo channels. That part is an | summary §§3 and 10 and local reward and scale derivations |  |
| 636 | volume is (range / resolution)^{3N}, which is exponential in N; the number of local optima in any | summary §§3 and 10 and local reward and scale derivations |  |
| 642 | Take the on-axis field of N equal, locked channels, E = N·a, so I = N²a². Dither one channel by δ | summary §§3 and 10 and local reward and scale derivations |  |
| 646 | \|E\|^2 = a^2 [ (N-1)^2 + 2(N-1) cos(delta) + 1 ] | summary §§3 and 10 and local reward and scale derivations |  |
| 647 | ~ a^2 [ N^2 - (N-1) delta^2 ] for small delta | summary §§3 and 10 and local reward and scale derivations |  |
| 650 | so the fractional signal from one channel's dither is | summary §§3 and 10 and local reward and scale derivations |  |
| 653 | dI / I ~ - delta^2 / N | summary §§3 and 10 and local reward and scale derivations |  |
| 656 | The system is at a maximum when locked, so the first-order term vanishes and what remains is | summary §§3 and 10 and local reward and scale derivations |  |
| 657 | curvature, which dilutes as 1/N. With a dither amplitude of δ = 0.3 rad: | summary §§3 and 10 and local reward and scale derivations |  |
| 659 | \| Channels \| Fractional intensity change from one channel \| Detected photons needed per measurement for a 1σ shot-noise detection \| | summary §§3 and 10 and local reward and scale derivations |  |
| 661 | \| 10 \| 9.0 × 10⁻³ \| 1.2 × 10⁴ \| | summary §§3 and 10 and local reward and scale derivations |  |
| 662 | \| 100 \| 9.0 × 10⁻⁴ \| 1.2 × 10⁶ \| | summary §§3 and 10 and local reward and scale derivations |  |
| 663 | \| 500 \| 1.8 × 10⁻⁴ \| 3.1 × 10⁷ \| | summary §§3 and 10 and local reward and scale derivations |  |
| 666 | single scalar built from the whole array contains a 1/N share of information about each channel, and | summary §§3 and 10 and local reward and scale derivations |  |
| 674 | \| **Frequency-tagged sensing** (LOCSET-like) \| dither each channel at a distinct frequency and demodulate one fast photodiode, giving an independent error signal per channel \| a few hundred, limited by detector bandwidth divided by N \| one fast detector, N modulators, demodulation electronics \| | summary §§3 and 10 and local reward and scale derivations |  |
| 676 | \| **Sub-aperture grouping / hierarchical control** \| combine in tiers of 7-19 hexagonal clusters; each tier is a small, well-conditioned problem with its own local metric, and the top tier sees ~30 super-channels \| 500 and beyond \| one extra combining stage and one detector per cluster \| | summary §§3 and 10 and local reward and scale derivations |  |
| 677 | \| **Permutation-equivariant policy** \| parameterise the controller over the aperture lattice (a graph or convolution over sub-aperture index) so parameter count is independent of N \| any N \| none, it is a modelling choice, and it lets a policy trained at N = 19 transfer to N = 500 \| | summary §§3 and 10 and local reward and scale derivations |  |
| 679 | \| **Pairwise pick-off sampling** (§9) \| split a small fraction of each beam and interfere the pairs directly, so each measurement reads one relative phase at unit visibility rather than a 1/N share of a global intensity \| indefinitely, subject to the graph-depth constraint in §9.4 \| N beamsplitters, a sensing bench, and the non-common-path problem of §9.6 \| | summary §§3 and 10 and local reward and scale derivations |  |
| 683 | proof of concept uses is correct at 10 channels and should not be assumed to scale; the transition | summary §§3 and 10 and local reward and scale derivations |  |
| 685 | one frame, which on these numbers is somewhere between 30 and 100 channels. | summary §§3 and 10 and local reward and scale derivations |  |
| 687 | **Section 9 develops the last row of that table into the sensing architecture the full array should | summary §§3 and 10 and local reward and scale derivations |  |
| 689 | also change the measurement in the way §8.2 demands, and §9.6's recommended intra-cluster form is the | summary §§3 and 10 and local reward and scale derivations |  |
| 690 | nearest-neighbour option. What §9 adds is the composition, pairwise sensing carried on the | summary §§3 and 10 and local reward and scale derivations |  |
| 692 | second justification: §9.4 shows that the clustering chosen for | summary §§3 and 10 and local reward and scale derivations |  |
| 716 | Section 8 establishes that a single global metric cannot scale, and that what has to change is the | summary §10.1 and local per-edge graph/noise derivations |  |
| 721 | speed. Nothing here is demonstrated. It is a design argument built on the disturbance figures in §1.3 | summary §10.1 and local per-edge graph/noise derivations |  |
| 722 | and the phase budget in §1.2, both of which are estimates. | summary §10.1 and local per-edge graph/noise derivations |  |
| 726 | The dilution in §8.2 is a property of the far-field metric, not of interferometry. It arises because | summary §10.1 and local per-edge graph/noise derivations |  |
| 727 | one channel's contribution to I = N²a² is a 1/N share. Two beams interfered against each other have | summary §10.1 and local per-edge graph/noise derivations |  |
| 729 | observable is the relative phase itself rather than a second-order intensity change. | summary §10.1 and local per-edge graph/noise derivations |  |
| 734 | sigma_phi ~ 1 / (V sqrt(N_ph)) | summary §10.1 and local per-edge graph/noise derivations |  |
| 737 | so reaching the 0.222 rad per-edge budget derived in §9.4, at V = 1, needs | summary §10.1 and local per-edge graph/noise derivations | 0.222 rad → 301, 313 |
| 740 | N_ph = 1 / (0.222 × 0.222) = 20.3 | summary §10.1 and local per-edge graph/noise derivations | 20.3 → 313, 316, 329 |
| 743 | 20.3 detected photons. Set against the global metric at the same channel count: | summary §10.1 and local per-edge graph/noise derivations | 20.3 → 313, 316, 329 |
| 747 | \| Global far field, one channel dithered at δ = 0.3 rad, N = 500 \| 1.8 × 10⁻⁴ fractional intensity change (§8.2) \| 3.1 × 10⁷ for a 1σ detection \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 748 | \| Pairwise interferogram, V = 1 \| the relative phase directly \| 20.3 for 0.222 rad RMS \| | summary §10.1 and local per-edge graph/noise derivations | 20.3 → 313, 316, 329, 0.222 rad → 301, 313 |
| 753 | 3.1 × 10⁷ / 20.3 = 1.5 × 10⁶ | summary §10.1 and local per-edge graph/noise derivations | 20.3 → 313, 316, 329, 1.5 × 10⁶ → 322 |
| 758 | is not shared out among 500 channels. | summary §10.1 and local per-edge graph/noise derivations |  |
| 760 | Read it as an idealised bound in the same spirit as §4.1 of 00-summary. §9.7 | summary §10.1 and local per-edge graph/noise derivations |  |
| 767 | A scheme that cycles through pairs, aligning each in turn, is §1.4's inequality with a machine | summary §10.1 and local per-edge graph/noise derivations |  |
| 775 | microseconds and a piezo stack settles in 100 µs to 1 ms, so the actuator dominates and t_c = 1 ms | summary §10.1 and local per-edge graph/noise derivations |  |
| 776 | is the realistic figure with 100 µs as the optimistic one. | summary §10.1 and local per-edge graph/noise derivations |  |
| 778 | tau_drift is not one number. Each band in §1.3 consumes the λ/20 budget of 51.5 nm at its own rate, | summary §10.1 and local per-edge graph/noise derivations | 51.5 nm → 299, 519 |
| 779 | and for a band of amplitude A at frequency f the peak optical-path slew is 2 pi f A. Worked at the | summary §10.1 and local per-edge graph/noise derivations |  |
| 780 | top of each band, taking amplitudes from §1.3: | summary §10.1 and local per-edge graph/noise derivations |  |
| 783 | peak OPD slew of a band at amplitude A and frequency f = 2 pi f A | summary §10.1 and local per-edge graph/noise derivations |  |
| 784 | time to consume the budget = 51.5 nm / slew | summary §10.1 and local per-edge graph/noise derivations | 51.5 nm → 299, 519 |
| 786 | thermal drift, 69 nm/min from §1.4 | summary §10.1 and local per-edge graph/noise derivations |  |
| 787 | 69 / 60 = 1.15 nm/s | summary §10.1 and local per-edge graph/noise derivations |  |
| 788 | 51.5 / 1.15 = 44.8 s | summary §10.1 and local per-edge graph/noise derivations | 1.15 → 440 |
| 790 | convection, 100 nm at 10 Hz | summary §10.1 and local per-edge graph/noise derivations |  |
| 791 | 2 × 3.1416 × 10 × 100 = 6,283 nm/s | summary §10.1 and local per-edge graph/noise derivations |  |
| 792 | 51.5 / 6,283 = 8.2 × 10⁻³ s | summary §10.1 and local per-edge graph/noise derivations |  |
| 794 | building vibration, 1,000 nm at 200 Hz | summary §10.1 and local per-edge graph/noise derivations |  |
| 795 | 2 × 3.1416 × 200 × 1,000 = 1.26 × 10⁶ nm/s | summary §10.1 and local per-edge graph/noise derivations |  |
| 796 | 51.5 / 1.26 × 10⁶ = 4.1 × 10⁻⁵ s | summary §10.1 and local per-edge graph/noise derivations | 4.1 × 10⁻⁵ → 537 |
| 798 | acoustic, 100 nm at 5 kHz | summary §10.1 and local per-edge graph/noise derivations |  |
| 799 | 2 × 3.1416 × 5,000 × 100 = 3.14 × 10⁶ nm/s | summary §10.1 and local per-edge graph/noise derivations |  |
| 800 | 51.5 / 3.14 × 10⁶ = 1.6 × 10⁻⁵ s | summary §10.1 and local per-edge graph/noise derivations |  |
| 803 | \| Disturbance (§1.3) \| Amplitude and frequency used \| Peak OPD slew \| Time to consume 51.5 nm \| | summary §10.1 and local per-edge graph/noise derivations | 51.5 nm → 299, 519 |
| 805 | \| Thermal drift \| 69 nm/min, from §1.4 \| 1.15 nm/s \| 45 s \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 806 | \| Convection \| 100 nm at 10 Hz \| 6.28 µm/s \| 8.2 ms \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 807 | \| Building vibration \| 1,000 nm at 200 Hz \| 1.26 mm/s \| 41 µs \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 808 | \| Acoustic \| 100 nm at 5 kHz \| 3.14 mm/s \| 16 µs \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 812 | \| Band \| τ_drift \| N_max at t_c = 1 ms \| N_max at t_c = 100 µs \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 814 | \| Thermal drift \| 45 s \| 45,000 \| 450,000 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 815 | \| Convection \| 8.2 ms \| 8 \| 82 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 816 | \| Building vibration \| 41 µs \| &lt; 1 \| &lt; 1 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 817 | \| Acoustic \| 16 µs \| &lt; 1 \| &lt; 1 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 820 | at single-digit channel counts, and against vibration it cannot hold one channel, which is the same | summary §10.1 and local per-edge graph/noise derivations |  |
| 821 | conclusion §1.3 reaches for the 10 Hz camera loop and for the same reason. The fast inner loop has to | summary §10.1 and local per-edge graph/noise derivations |  |
| 824 | The cycle-length arithmetic says the same thing from the other side. At 500 channels a spanning tree | summary §10.1 and local per-edge graph/noise derivations |  |
| 825 | is 499 edges and the complete graph is | summary §10.1 and local per-edge graph/noise derivations |  |
| 828 | 500 × 499 / 2 = 124,750 | summary §10.1 and local per-edge graph/noise derivations |  |
| 831 | At t_c = 1 ms the tree cycles in 0.499 s, a 2.0 Hz per-channel update, and the complete graph in | summary §10.1 and local per-edge graph/noise derivations |  |
| 832 | 124.75 s, a 0.0080 Hz update. Against the unity-gain bandwidths §1.3 requires - 0.1 Hz for thermal | summary §10.1 and local per-edge graph/noise derivations | 0.1 Hz → 394 |
| 833 | drift, 10 to 100 Hz for convection, 200 Hz to 2 kHz for vibration - tree cycling holds thermal drift | summary §10.1 and local per-edge graph/noise derivations |  |
| 834 | with margin and misses convection by one to two orders. Cycling the complete graph fails to hold even | summary §10.1 and local per-edge graph/noise derivations |  |
| 838 | there, and §9.5 and §9.8 say what. | summary §10.1 and local per-edge graph/noise derivations |  |
| 843 | pick-off per channel, interfere the pairs simultaneously, and image the set onto one sensor as | summary §10.1 and local per-edge graph/noise derivations |  |
| 848 | Two consequences follow from treating the result as a graph over channels, with an edge wherever a | summary §10.1 and local per-edge graph/noise derivations |  |
| 851 | **The graph needs N-1 edges, not N(N-1)/2.** Phase differences on a connected graph determine every | summary §10.1 and local per-edge graph/noise derivations |  |
| 852 | node phase relative to a nominated reference, which is the same N-1 observable relative phases §2.3 | summary §10.1 and local per-edge graph/noise derivations |  |
| 853 | already identifies. At 500 channels that is 499 measurements rather than 124,750: | summary §10.1 and local per-edge graph/noise derivations |  |
| 856 | 124,750 / 499 = 250 | summary §10.1 and local per-edge graph/noise derivations |  |
| 859 | Any scheme that visits all pairs is doing 250 times more work than the physics requires. | summary §10.1 and local per-edge graph/noise derivations |  |
| 862 | fault detection rather than reach. See §9.5. | summary §10.1 and local per-edge graph/noise derivations |  |
| 872 | chain of 500, d = 499, root d = 22.34 | summary §10.1 and local per-edge graph/noise derivations |  |
| 873 | 0.314 / 22.34 = 0.01406 rad | summary §10.1 and local per-edge graph/noise derivations |  |
| 875 | two tiers, d = 2, root d = 1.414 | summary §10.1 and local per-edge graph/noise derivations |  |
| 876 | 0.314 / 1.414 = 0.222 rad | summary §10.1 and local per-edge graph/noise derivations | 0.222 rad → 301, 313 |
| 879 | Setting that against the λ/20 combining budget of 0.314 rad from §1.2 gives the per-edge measurement | summary §10.1 and local per-edge graph/noise derivations |  |
| 884 | \| Chain of 500 \| up to 499 \| 0.01406 rad \| λ/447 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 885 | \| Two tiers, 27 clusters of up to 19 \| 2 \| 0.222 rad \| λ/28 \| | summary §10.1 and local per-edge graph/noise derivations | 0.222 rad → 301, 313 |
| 886 | \| Star, one global reference \| 1 \| 0.314 rad \| λ/20 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 890 | a per-edge measurement thirty times better than the budget it is trying to meet. | summary §10.1 and local per-edge graph/noise derivations |  |
| 892 | A star is optimal on depth and unacceptable on failure: one reference channel carries every | summary §10.1 and local per-edge graph/noise derivations |  |
| 893 | measurement in the array, and 04-laser-array §6.2 treats a silent single-channel | summary §10.1 and local per-edge graph/noise derivations |  |
| 896 | The two-tier hierarchy is the compromise and it costs nothing new, because it is the clustering §8.3 | summary §10.1 and local per-edge graph/noise derivations |  |
| 897 | already recommends on combining grounds. At 500 channels | summary §10.1 and local per-edge graph/noise derivations |  |
| 900 | 500 / 19 = 26.3 | summary §10.1 and local per-edge graph/noise derivations |  |
| 903 | so 27 clusters of up to 19, and the top tier sees 27 super-channels, which is the ~30 §8.3 assumes. | summary §10.1 and local per-edge graph/noise derivations |  |
| 907 | The 27 clusters are sized evenly, not as 26 full hexagons and a remainder of 6: | summary §10.1 and local per-edge graph/noise derivations |  |
| 910 | 14 × 19 = 266 | summary §10.1 and local per-edge graph/noise derivations |  |
| 911 | 13 × 18 = 234 | summary §10.1 and local per-edge graph/noise derivations |  |
| 912 | 266 + 234 = 500 | summary §10.1 and local per-edge graph/noise derivations |  |
| 915 | A cluster of 19 is the radius-2 hexagon. Count nearest-neighbour edges from the degrees. The | summary §10.1 and local per-edge graph/noise derivations |  |
| 916 | radius-1 interior has 7 sites, each of degree 6; the six corners are degree 3; the other six boundary | summary §10.1 and local per-edge graph/noise derivations |  |
| 917 | sites are degree 4. | summary §10.1 and local per-edge graph/noise derivations |  |
| 920 | 3 × 1 × 1 + 3 × 1 + 1 = 7 | summary §10.1 and local per-edge graph/noise derivations |  |
| 921 | 6 × 7 + 3 × 6 + 4 × 6 = 84 | summary §10.1 and local per-edge graph/noise derivations |  |
| 922 | 84 / 2 = 42 | summary §10.1 and local per-edge graph/noise derivations |  |
| 923 | 3 × 2 × (3 × 2 + 1) = 42 | summary §10.1 and local per-edge graph/noise derivations |  |
| 926 | An 18-site cluster is that hexagon with one corner removed. The corner had three neighbours, so the | summary §10.1 and local per-edge graph/noise derivations |  |
| 927 | edge count falls by 3: | summary §10.1 and local per-edge graph/noise derivations |  |
| 930 | 42 - 3 = 39 | summary §10.1 and local per-edge graph/noise derivations |  |
| 933 | The shearing form in §9.6 instruments every intra-cluster nearest neighbour, not only a spanning tree: | summary §10.1 and local per-edge graph/noise derivations |  |
| 936 | 14 × 42 = 588 | summary §10.1 and local per-edge graph/noise derivations |  |
| 937 | 13 × 39 = 507 | summary §10.1 and local per-edge graph/noise derivations |  |
| 938 | 588 + 507 = 1,095 | summary §10.1 and local per-edge graph/noise derivations |  |
| 941 | The top tier adds the 26 routed edges of §9.6 and nothing else, because that tier is a tree. Edges | summary §10.1 and local per-edge graph/noise derivations |  |
| 945 | 1,095 + 26 = 1,121 | summary §10.1 and local per-edge graph/noise derivations |  |
| 948 | Closure loops sit inside the clusters. With 27 components the cyclomatic count is | summary §10.1 and local per-edge graph/noise derivations |  |
| 951 | 1,095 - 500 + 27 = 622 | summary §10.1 and local per-edge graph/noise derivations |  |
| 954 | and the top-tier tree adds none. The 1,500 figure in §9.5 is a different graph, the all-neighbour | summary §10.1 and local per-edge graph/noise derivations |  |
| 962 | delta_ij + delta_jk + delta_ki = 0 (mod 2 pi) | summary §10.1 and local per-edge graph/noise derivations |  |
| 965 | This holds identically whatever the true channel phases are, because each true phase enters twice with | summary §10.1 and local per-edge graph/noise derivations |  |
| 967 | array: a bad edge, a 2π wrap, a dropped sensor, a channel that has silently lost power. It is the only | summary §10.1 and local per-edge graph/noise derivations |  |
| 969 | 04-laser-array §6.2 is explicit that the silent failure is the one that matters. | summary §10.1 and local per-edge graph/noise derivations |  |
| 972 | six neighbours and each edge is shared by two, so the edge count is exactly 3N. Against the N-1 a | summary §10.1 and local per-edge graph/noise derivations |  |
| 973 | spanning tree needs, that is a redundancy of about 3. The boundary of a finite aperture lowers it. | summary §10.1 and local per-edge graph/noise derivations |  |
| 974 | For N = 500 the interior formula is | summary §10.1 and local per-edge graph/noise derivations |  |
| 977 | 3 × 500 = 1,500 | summary §10.1 and local per-edge graph/noise derivations |  |
| 980 | and the compact aperture below is 1,422, which is 78 fewer. | summary §10.1 and local per-edge graph/noise derivations |  |
| 983 | nearest-neighbour pair on a flat lattice of 500, whereas §9.4 and §9.6 recommend 27 sheared clusters | summary §10.1 and local per-edge graph/noise derivations |  |
| 984 | plus a tree of 26 routed top-tier edges, which instruments far fewer pairs and has no top-tier | summary §10.1 and local per-edge graph/noise derivations |  |
| 986 | recommended topology trades away in exchange for confining the non-common-path problem to 26 edges. | summary §10.1 and local per-edge graph/noise derivations |  |
| 988 | \| Quantity \| Value at N = 500, all neighbours instrumented \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 990 | \| Spanning-tree edges \| 499 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 991 | \| Nearest-neighbour edges, interior formula 3N \| 1,500 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 992 | \| Nearest-neighbour edges, compact 500-site aperture \| 1,422 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 993 | \| Independent closure loops on that aperture, E - N + 1 \| 923 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 994 | \| Redundancy factor, E / (N - 1) \| 2.85 \| | summary §10.1 and local per-edge graph/noise derivations |  |
| 1000 | 1,500 - 500 + 1 = 1,001 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1003 | The compact aperture is the radius-12 hexagon plus a 31-site arc of ring 13. Radius R holds | summary §10.1 and local per-edge graph/noise derivations |  |
| 1004 | 3R² + 3R + 1 sites. The edge count is the same degree count as the 19-site cluster: every site inside | summary §10.1 and local per-edge graph/noise derivations |  |
| 1005 | radius R-1 has degree 6, six corners have degree 3, and the remaining boundary sites have degree 4. | summary §10.1 and local per-edge graph/noise derivations |  |
| 1006 | At R = 12 that is | summary §10.1 and local per-edge graph/noise derivations |  |
| 1009 | 3 × 12 × 12 + 3 × 12 + 1 = 469 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1010 | 3 × 11 × 11 + 3 × 11 + 1 = 397 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1011 | 6 × (12 - 1) = 66 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1012 | 6 × 397 + 3 × 6 + 4 × 66 = 2,664 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1013 | 2,664 / 2 = 1,332 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1014 | 3 × 12 × (3 × 12 + 1) = 1,332 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1017 | Ring 13 has 6 × 13 = 78 sites. Six of them are corners and touch the filled disk at one site; the | summary §10.1 and local per-edge graph/noise derivations |  |
| 1018 | other 72 lie on the flat sides and touch it at two. Corners are spaced 78 / 6 = 13 sites apart. The | summary §10.1 and local per-edge graph/noise derivations |  |
| 1019 | compact placement is a run of 31 that starts just after a corner, so it contains the corners 13 and | summary §10.1 and local per-edge graph/noise derivations |  |
| 1020 | 26 sites along and not the corner at 39. That is 2 corners and 29 side sites. Bonds into the disk, | summary §10.1 and local per-edge graph/noise derivations |  |
| 1021 | plus the 30 bonds along the run: | summary §10.1 and local per-edge graph/noise derivations |  |
| 1024 | 2 × 29 + 1 × 2 = 60 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1025 | 60 + 30 = 90 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1026 | 1,332 + 90 = 1,422 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1027 | 1,422 - 500 + 1 = 923 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1028 | 1,500 - 1,422 = 78 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1029 | 1,422 / 499 = 2.85 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1032 | A run of 31 that includes three corners instead of two has one fewer edge: | summary §10.1 and local per-edge graph/noise derivations |  |
| 1035 | 2 × 28 + 3 = 59 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1036 | 59 + 30 = 89 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1037 | 1,332 + 89 = 1,421 | summary §10.1 and local per-edge graph/noise derivations |  |
| 1040 | The figure in the table is the compact one, 1,422. Taking the square root of the edge redundancy | summary §10.1 and local per-edge graph/noise derivations |  |
| 1041 | would give about 1.7, but that is only a count-based heuristic. Least-squares phase covariance depends | summary §10.1 and local per-edge graph/noise derivations |  |
| 1054 | sensing bench inherits the whole disturbance problem of §1.3, at the same 51.5 nm tolerance, over paths | summary §10.1 and local per-edge graph/noise derivations | 51.5 nm → 299, 519 |
| 1059 | Three mitigations, in increasing order of how much they actually solve: | summary §10.1 and local per-edge graph/noise derivations |  |
| 1065 | is a legitimate use for the rotation §9.2 rejects as an inner loop. | summary §10.1 and local per-edge graph/noise derivations |  |
| 1068 | is §8.3's nearest-neighbour option, and it is free of non-common-path error very nearly by | summary §10.1 and local per-edge graph/noise derivations |  |
| 1073 | That confines the non-common-path problem to the 26 top-tier edges. The all-neighbour ceiling would | summary §10.1 and local per-edge graph/noise derivations |  |
| 1074 | have put it on all 1,422 edges of §9.5; the recommended graph puts it on 26 of the 1,121. | summary §10.1 and local per-edge graph/noise derivations |  |
| 1078 | The open questions below previously carried "what group-delay sensor architecture serves 500 channels?" | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1079 | on the grounds, from §2.2, that spectral interferometry and cross-correlation are both per-channel | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1085 | fringe. The physics is unchanged: this is the spectral interferometry §2.2 already lists. What changes | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1086 | is that it is acquired for every edge in one frame instead of one channel at a time, which is precisely | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1090 | 100 fs transform-limited pulse at 1.03 µm carries 15.6 nm of bandwidth (§2.2), so with | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 100 fs → 80, 95, 347 |
| 1091 | λ₁ = 1.0222 µm and λ₂ = 1.0378 µm: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1094 | Lambda = lambda_1 lambda_2 / (lambda_2 - lambda_1) | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1095 | 1.0222 × 1.0378 / 0.0156 = 68.0 µm | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 68.0 µm → 359 |
| 1098 | against the 30 µm envelope length §2.2 gives. The synthetic wavelength exceeds the envelope, so the | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 30 µm → 361 |
| 1099 | fringe order is determined everywhere the envelopes overlap at all, which is exactly the 29-fold | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1100 | ambiguity §2.2 identifies as unresolvable by a single fringe camera. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1102 | What it does not solve is the other half of §2.2: where the envelopes do not overlap there are still no | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1104 | architecture §2.2 describes is unchanged. This proposal replaces the middle layer's per-channel scan | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1109 | is the group-delay layer. 04-laser-array §3.4 keeps the kHz phase lock on the | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1112 | **Spectral elements.** §2.2's useful range runs to 2 ps across 4.4 THz. Fringes across the band, and | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 2 ps → 314 |
| 1116 | 4.4 × 2 = 8.8 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1117 | 2 × 8.8 = 17.6 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1120 | **Photons.** The N = 500 specification in 04-laser-array is 0.10 J per channel. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1121 | With the 1.204 eV photon energy from 05-gamma-source: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 1.204 eV → 603 |
| 1124 | 1.204 × 1.602 × 10⁻¹⁹ = 1.929 × 10⁻¹⁹ | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1125 | 0.10 / (1.204 × 1.602 × 10⁻¹⁹) = 5.185 × 10¹⁷ | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 5.185 × 10¹⁷ → 315 |
| 1126 | 5.185 × 10¹⁷ / 17.6 = 2.946 × 10¹⁶ | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 5.185 × 10¹⁷ → 315, 17.6 → 314 |
| 1129 | If a fraction f of one channel pulse reaches one edge and is spread evenly over those 17.6 elements, | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1130 | the budget per element is 2.946 × 10¹⁶ × f photons, before quantum efficiency. The fraction | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1131 | at which each element holds the 20.3 photons of the §9.1 shot-noise bar, at unit quantum efficiency, is | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1134 | 20.3 × 17.6 / (5.185 × 10¹⁷) = 6.89 × 10⁻¹⁶ | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329, 17.6 → 314, 5.185 × 10¹⁷ → 315, 6.89 × 10⁻¹⁶ → 316 |
| 1137 | Route (a) in 04-laser-array is about 1 mJ rather than 0.10 J: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 1 mJ → 76, 86 |
| 1140 | 0.10 / 0.001 = 100 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1143 | a factor of 100 fewer photons, so the same bar sits at 100 times that fraction. Either way the | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1148 | **Visibility.** Two beams whose intensities differ by a ratio r have fringe visibility 2√r / (1 + r). | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1149 | At a fourfold imbalance the square root is 2, and the §9.1 count rises from 20.3 to 31.7: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1152 | 2 × 2 / (1 + 4) = 0.8 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1153 | 0.8 × 0.8 = 0.64 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1154 | 20.3 / 0.64 = 31.7 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1157 | The imbalance that doubles the photon count, taking the square root of 2 as 1.414: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1160 | 1 + 1.414 = 2.414 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1161 | 2.414 × 2.414 = 5.827 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1162 | 2 × 2.414 / (1 + 5.827) = 0.707 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1163 | 0.707 × 0.707 = 0.500 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1164 | 1 / 0.500 = 2 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1168 | Averaging that fringe over a resolution element does. At the 17.6-element minimum the element is half | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1169 | a fringe wide at 2 ps, and the average of a unit sine over half a period is 2/π: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 2 ps → 314 |
| 1172 | 8.8 / 17.6 = 0.5 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1173 | 2 / 3.1416 = 0.637 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1174 | 0.637 × 0.637 = 0.406 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1175 | 1 / 0.406 = 2.46 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1176 | 20.3 × 2.46 = 49.9 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1179 | At 30 fs, the short end of the §2.2 range, that argument shrinks with the delay and the washout goes | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1183 | 0.5 × 30 / 2,000 = 0.0075 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1186 | Both effects together, at 2 ps and a fourfold imbalance: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 2 ps → 314 |
| 1189 | 0.637 × 0.8 = 0.510 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1190 | 0.510 × 0.510 = 0.260 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1191 | 1 / 0.260 = 3.85 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1192 | 20.3 × 3.85 = 78.2 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1195 | Visibility survives. It does not stay at 1. At that worked point the shot-noise count rises from 20.3 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 20.3 → 313, 316, 329 |
| 1196 | photons to 78.2, which is still the same kind of number as §9.1, not an extinction. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1198 | **Sensor.** The recommended graph instruments 1,121 edges, one row each. The 1,422-edge ceiling of | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1199 | §9.5 is the bound that graph trades away, not the format it has to fill. The delay bar the frame has | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1200 | to hold is 3 µm, which is 3,000 nm, against the 1.15 nm/s thermal slew from §9.2: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1203 | 3,000 / 1.15 = 2,609 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 1.15 → 440 |
| 1206 | seconds to consume the bar. Vibration in §1.3 is 1,000 nm and acoustic coupling is 100 nm, both | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1207 | under 3,000 nm, so those bands do not walk the envelope out of the delay bar. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1209 | Princeton Infrared Technologies' [1280SCICAM brochure, 3110-0006 v6, 30 January | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1210 | 2020](), | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1211 | for model 1280SC-12-A1-InGaAs-1.7, specifies: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1215 | \| Array \| 1,280 × 1,024 InGaAs pixels \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1216 | \| Response band \| 0.4-1.7 µm \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1217 | \| Quantum efficiency \| above 75% from 1.0-1.6 µm in the feature list; the table quotes 0.75 at 1.5 µm \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 0.75 → 318 |
| 1218 | \| Full-frame rate \| 93 frames/s in the table, above 93 in the feature list, at 14 bits \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1219 | \| Read noise at 20 °C \| 35 electrons RMS typical, 45 maximum \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1220 | \| Full well \| 38,000 electrons minimum, 45,000 typical \| | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1222 | The laser line at 1.03 µm is inside the feature list's quantum-efficiency band. These are published | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1225 | The 1,280-pixel axis covers the recommended edge list and misses the all-neighbour ceiling: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1228 | 1,280 - 1,121 = 159 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1229 | 1,422 - 1,280 = 142 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1232 | The 1,024-pixel axis is available for the spectrum. It is finer than the 17.6-element minimum, so | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1236 | 1,024 / 17.6 = 58.2 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 17.6 → 314 |
| 1239 | Use the brochure's maximum read noise of 45 electrons at 20 °C in the same idealised estimator as | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1240 | §9.1. At unit visibility, with n detected electrons and read noise r, it gives | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1243 | sigma_phi = sqrt(n + r^2) / n | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1244 | sigma_phi^2 n^2 - n - r^2 = 0 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1245 | n = (1 + sqrt(1 + 4 sigma_phi^2 r^2)) / (2 sigma_phi^2) | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1247 | 0.222 × 0.222 = 0.049284 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1248 | 45 × 45 = 2,025 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1249 | 4 × 0.049284 × 2,025 = 399.2004 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1250 | √(1 + 399.2004) = 20.0050 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1251 | (1 + 20.0050) / (2 × 0.049284) = 213.1 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 213.1 → 317, 331 |
| 1252 | 213.1 / 20.3 = 10.5 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 213.1 → 317, 331, 20.3 → 313, 316, 329, 10.5 → 317 |
| 1255 | The model requires **213.1 detected electrons**, 10.5 times the 20.3-photon shot-noise bound, at unit | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 213.1 → 317, 331, 10.5 → 317, 20.3 → 313, 316, 329 |
| 1258 | With quantum efficiency taken conservatively as 0.75, the fraction of one 0.10 J pulse that supplies | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 0.75 → 318 |
| 1259 | 213.1 detected electrons to each of the 1,024 spectral pixels is | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 213.1 → 317, 331 |
| 1262 | 213.1 × 1,024 = 218,214 | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 213.1 → 317, 331 |
| 1263 | 218,214 / (0.75 × 5.185 × 10¹⁷) = 5.611 × 10⁻¹³ | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget | 0.75 → 318, 5.185 × 10¹⁷ → 315, 5.611 × 10⁻¹³ → 318 |
| 1267 | 38,000-electron well is far above this illustrative signal floor. A 93 frames/s read is the same | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1268 | order as the 100 Hz shot rate, without guaranteeing a frame for every shot, and is much faster than | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1269 | the 2,609 s thermal consumption of the delay bar. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1272 | 1,121-edge graph under the one-row-per-edge assumption. They do not establish an optical layout: | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1274 | does not cover 1,422 rows. No achieved phase error or pick-off fraction has been measured here. | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1278 | Section 8.4 argues that the learned element should target what a classical loop does badly. A dense | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1282 | - **capture from a large excursion**, unchanged from §8.4 and now better posed, because a pairwise | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1284 | - **wrap resolution**, deciding which 2π branch each edge sits on, informed by the closure residuals of | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1285 | §9.5 and the spectral read of §9.7; | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1290 | which is exactly the unmodelled non-stationary quantity §8.4 lists and which the classical loop has | summary §§10.1-10.2, 05 §2 and vendor brochure; local photon budget |  |
| 1292 | - **actuator inversion**, hysteresis and creep, unchanged from §8.4. | conditional controls and open tests |  |
| 1294 | Note what has left the list: regressing N phases from one far-field image, which is approach A in §3.1 | conditional controls and open tests |  |
| 1296 | where §8.3 puts the crossover between 30 and 100 channels, and **it should not be carried into the | conditional controls and open tests |  |
| 1297 | full-array design**. The proof of concept in 08-proof-of-concept tests the | conditional controls and open tests |  |
| 1306 | order-of-magnitude figures typical of an optical table. The real spectrum is one accelerometer and | conditional controls and open tests |  |
| 1308 | - **How large is the sim-to-real gap in practice?** Section 5.3 gives a way to measure it rather than | conditional controls and open tests |  |
| 1310 | - **Where does the camera-only architecture break?** Section 8.2 puts the crossover somewhere between | conditional controls and open tests |  |
| 1311 | 30 and 100 channels on a shot-noise argument alone. Read noise, background and finite dynamic range | conditional controls and open tests |  |
| 1313 | - **Is the phase-sign degeneracy of section 2.3 a practical problem or only a theoretical one?** It is | conditional controls and open tests |  |
| 1316 | - **Does the dispersed pick-off array of §9.7 actually multiplex the group-delay measurement?** Resolved | conditional controls and open tests |  |
| 1317 | as a calculation, not as a bench result. The Nyquist count across the 2 ps range is 17.6 spectral | conditional controls and open tests | 2 ps → 314, 17.6 → 314 |
| 1318 | elements. A 0.10 J channel holds 5.185 × 10¹⁷ photons, so each element holds 2.946 × 10¹⁶ × f | conditional controls and open tests | 5.185 × 10¹⁷ → 315 |
| 1319 | photons for a pick-off fraction f, and the §9.1 bar of 20.3 photons per element sits at | conditional controls and open tests | 20.3 → 313, 316, 329 |
| 1320 | f = 6.89 × 10⁻¹⁶. Visibility survives a fourfold intensity imbalance (the shot-noise count rises | conditional controls and open tests | 6.89 × 10⁻¹⁶ → 316 |
| 1321 | from 20.3 to 31.7) and survives half-fringe spectral averaging at 2 ps (it rises to 49.9); both | conditional controls and open tests | 20.3 → 313, 316, 329, 2 ps → 314 |
| 1322 | together take it to 78.2. The Princeton Infrared Technologies 1280SCICAM brochure states a | conditional controls and open tests |  |
| 1323 | 1,280 × 1,024 InGaAs sensor, quantum efficiency above 75% from 1.0 µm to 1.6 µm, 93 | conditional controls and open tests |  |
| 1324 | frames/s, maximum read noise of 45 electrons at 20 °C and a 38,000-electron minimum well. Its long | conditional controls and open tests |  |
| 1325 | axis covers the 1,121 edges of the recommended graph, with 159 pixels spare, and is 142 pixels short of the 1,422 | conditional controls and open tests |  |
| 1327 | wants 213.1 detected electrons, 10.5 times the shot-noise floor. Including 0.75 quantum efficiency, | conditional controls and open tests | 213.1 → 317, 331, 10.5 → 317, 0.75 → 318 |
| 1328 | the illustrative detector-input fraction is 5.611 × 10⁻¹³ for 1,024 pixels; optical packing and the | conditional controls and open tests | 5.611 × 10⁻¹³ → 318 |
| 1329 | full noise budget remain unverified. See 04-laser-array. | conditional controls and open tests |  |
| 1331 | decides whether §9.6's routed form is usable at all, and unlike most questions here it is a | conditional controls and open tests |  |
| 1333 | source, and watch. If it exceeds the 51.5 nm budget over the control interval, the shearing form is | conditional controls and open tests | 51.5 nm → 299, 519 |
| 1335 | - **What per-edge measurement error does a real bench achieve?** §9.4 derives a requirement of | conditional controls and open tests |  |
| 1336 | 0.222 rad RMS per edge for the two-tier graph, from the λ/20 budget and a depth of 2. §9.7 moves | conditional controls and open tests | 0.222 rad → 301, 313 |
| 1337 | the shot-noise floor of 20.3 photons to an illustrative 213.1 detected electrons in the | conditional controls and open tests | 20.3 → 313, 316, 329, 213.1 → 317, 331 |
| 1339 | that a bench meets 0.222 rad. Awaiting measurement. | conditional controls and open tests | 0.222 rad → 301, 313 |
| 1340 | - **Does the ~3N nearest-neighbour edge count survive the aperture boundary?** Resolved for the compact | conditional controls and open tests |  |
| 1341 | aperture. The interior formula is exactly 1,500. The radius-12 hexagon plus a 31-site arc of ring 13 | conditional controls and open tests |  |
| 1342 | has 1,422 nearest-neighbour edges and 923 closure loops, 78 edges below the interior formula, at a | conditional controls and open tests |  |
| 1343 | redundancy of 2.85. Edge count alone does not establish the least-squares noise improvement; | conditional controls and open tests |  |
| 1345 | This remains the all-neighbour ceiling. The recommended 27-cluster graph instruments 1,121 edges | conditional controls and open tests |  |
| 1346 | (1,095 intra-cluster, 26 on the top-tier tree) and does not use this count. | conditional controls and open tests |  |
| 1349 | 09-roadmap are the place it would be tested. | conditional controls and open tests |  |
