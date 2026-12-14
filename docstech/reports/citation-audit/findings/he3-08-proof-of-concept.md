# He-3 08 Proof of Concept audit

Source [he3/design/08-proof-of-concept.md](../../../../he3/design/08-proof-of-concept.md). Revision `c505211374eb`. Web and data cut-off 25 November 2026 UTC.

The scope is software and a parts list. Bench costs, optical dimensions and acceptance targets are preserved as a reference experiment.

## Findings

- Lines 20-55 and 334-373 reflect the 25 November board scope. Physical acceptance numbers are retained for reference. Budget lines are estimates and design requirements are not recorded results.
- Lines 60-112's common seed, path lengths, focal geometry and fringe scale trace to local optical assumptions and the ICAN/XCAN lineage. The nominal hardware line items have no specific model-level source on the design page. [XCAN experiment](https://pubmed.ncbi.nlm.nih.gov/32680081/)
- Lines 130-154's live-view rates, latency and camera prices have neither a dated product quote nor a captured measurement. The camera table in 07 gives a different device for the full-array proposal.
- Lines 296-332 sum to $16,700 for the itemised reference and ~$16,900 with the replacement shared seed and splitter. Summary §9 carries only the $16,700 base and $20,000 cap. The retained rows are underdetermined as vendor prices and the labels for laser and camera differ from the described equipment replacing those rows.
- Lines 378-393 retain the <1 rad RMS, target π/4 and λ/8 from summary §10.1. The contrast, cold-start, elapsed-time, disturbance and scaling targets are local acceptance definitions with no bench results.

External citation dispositions are recorded in the [citation register](../citation-audit.md#he-3-sections-00-to-08).

## Diagram comparison

The chapter has no inline SVG or labelled external diagram. Its equations, code and bench tables are represented in the numeric occurrence ledger.

## Numeric occurrence ledger

174 candidate lines. The context column points to the governing summary area, section derivation, historical case, assumption or data source. The summary line hints are literal-token matches in chapter 00 and require contextual confirmation. This capture includes numeric examples, some identifiers and code constants as well as engineering claims. Manually confirmed discrepancies and qualifications are above. Numeric words without units or quantitative context may require separate reading.

| Source line | Wording at the occurrence | Source trail | Summary line hints |
|---:|---|---|---|
| 6 | chain and its constraints, the two-stage actuation the concept note did not have, a revised hardware | scope decision on board, summary §1 and legacy bench scope |  |
| 11 | 03-feasibility.** That verdict is about a nuclear reaction: helium-4 has no | scope decision on board, summary §1 and legacy bench scope |  |
| 13 | helium-3 production route fails by orders of magnitude for reasons that have nothing to do with beam | scope decision on board, summary §1 and legacy bench scope |  |
| 15 | (05-gamma-source), to a wakefield driver, to directed-energy and free-space | scope decision on board, summary §1 and legacy bench scope |  |
| 24 | bench measurements were dropped on 25 November 2026. The physical design and test criteria below | scope decision on board, summary §1 and legacy bench scope |  |
| 29 | **Demonstrate autonomous alignment and phase-locking of 5-10 beams using commodity hardware and camera | scope decision on board, summary §1 and legacy bench scope |  |
| 35 | - fine phase control, autonomously. **Two bars apply and they must not be confused**: λ/20 RMS is the | scope decision on board, summary §1 and legacy bench scope |  |
| 36 | full-system combining requirement this bench is a rehearsal for, while **&lt; 1 rad RMS, target π/4 | scope decision on board, summary §1 and legacy bench scope | 1 rad → 300 |
| 37 | (λ/8), is the acceptance bar for the bench itself** (§7, metric 7). Reaching λ/20 on 10 beams would | scope decision on board, summary §1 and legacy bench scope |  |
| 39 | 00-summary §10. | scope decision on board, summary §1 and legacy bench scope |  |
| 40 | - holding that state against real disturbance for 30 minutes without intervention; | scope decision on board, summary §1 and legacy bench scope |  |
| 42 | - measuring how the effort scales from 2 to 10 channels, which is the only part of the experiment | scope decision on board, summary §1 and legacy bench scope |  |
| 43 | that speaks directly to the 100- and 500-channel array. | scope decision on board, summary §1 and legacy bench scope |  |
| 48 | in 07-ai-control section 2.2 does not arise and is not tested. | scope decision on board, summary §1 and legacy bench scope |  |
| 49 | - **acoustic-band disturbance rejection.** A 10 Hz camera loop reaches a unity-gain crossover of | scope decision on board, summary §1 and legacy bench scope |  |
| 50 | roughly 0.5-1 Hz. It rejects thermal drift and slow convection. It does not touch vibration above a | scope decision on board, summary §1 and legacy bench scope |  |
| 60 | The concept note proposed 5-10 **independent** laser sources. That cannot work, and the reason is | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 63 | Two free-running lasers have a mutual phase that random-walks at their combined linewidth. For good | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 64 | single-frequency DFB diodes that is 1-2 MHz; for the multimode Fabry-Perot diodes at the cheap end of | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 66 | phase-lock two such sources to each other, the control loop must have a bandwidth well above their | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 67 | mutual linewidth: megahertz, against the 10 Hz a camera can deliver. The gap is five to six orders of | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 70 | **Use one seed laser split N ways.** Then the only relative phase noise between channels comes from | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 72 | in 07-ai-control section 1.3, and the slow end of it is precisely what a 10 Hz | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 80 | \| Seed source \| single-frequency, 1030-1064 nm, &gt; 10 mW, linewidth &lt; 1 MHz, polarisation-maintaining fibre output \| one only; DFB diode with a low-noise current driver and TEC \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 81 | \| Splitter \| 1 × 10 PM fused fibre splitter \| equal split; per-channel imbalance is tolerable, see section 6 \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 82 | \| Per-channel patch cord \| PM fibre, lengths matched to ±10 mm \| matching is not critical for a narrowband source but keeps the coherence budget uninteresting \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 83 | \| Collimator \| f = 11 mm PM fibre collimator, ~2 mm 1/e² beam \| one per channel \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 84 | \| Fold mirror \| 12.7 mm dielectric mirror on a piezo stack \| the fine phase actuator, section 4 \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 85 | \| Kinematic mount \| motorised, 3 stepper axes: tip, tilt, axial \| the coarse actuator \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 86 | \| Tiling geometry \| 10 collimators on a ring of 40 mm diameter, positions deliberately jittered off the ideal ring \| the jitter breaks the inversion symmetry that makes the phase sign near-degenerate, see 07-ai-control section 2.3 \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 87 | \| Combining lens \| f = 750 mm achromat, ≥ 50 mm clear aperture \| forms the far field on the sensor \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 88 | \| Focal plane \| sensor placed directly at the focus, no diffuser \| see section 3.3 \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 89 | \| Enclosure \| boxed bench with foam-lined lid, bench on passive isolators \| not optional; it is what makes a 10 Hz loop sufficient \| | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 100 | With λ = 1.03 µm, f = 750 mm and D = 40 mm: | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 103 | Lambda_min = 1.03e-6 * 0.75 / 0.040 = 1.93e-5 m = 19.3 um | 04 §3 and local optical rules, original note and XCAN provenance | 0.75 → 318 |
| 108 | (D = 40 mm, f = 750 mm) is chosen so that the finest fringes land at about 5 pixels on a 3.9 µm | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 109 | sensor, which is comfortably above the Nyquist limit of 2. | 04 §3 and local optical rules, original note and XCAN provenance |  |
| 117 | The concept note proposed sources at 1.0-1.55 µm read by a standard mirrorless camera. Those two | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 122 | \| 1030 nm \| ~2-6% \| usable with modest exposure \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 123 | \| 1064 nm \| ~1-3% \| usable, dimmer \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 124 | \| 1310 nm \| effectively zero \| silicon is transparent, no signal \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 125 | \| 1550 nm \| effectively zero \| needs an InGaAs camera, $15-25k, which breaks the budget outright \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 127 | **The source must be at or below about 1064 nm.** That is also the right choice for the full-scale | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 128 | array, which is specified at 1.03 µm in 00-summary, so the constraint costs nothing. | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 133 | It attenuates 1030 nm by several orders of magnitude, and an IR-pass filter screwed onto the front of | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 138 | Two ways out, both inside the existing $800 camera line: | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 142 | \| Full-spectrum-converted mirrorless (IR-cut filter removed) \| ~$700-900 including conversion \| USB live view ~30 fps at reduced resolution, 50-150 ms latency, not deterministic \| good for documentation images, poor for a control loop \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 143 | \| Monochrome machine-vision CMOS, USB3, no IR-cut, global shutter \| ~$500-800 \| 60-200 fps full frame, &lt; 10 ms latency, hardware trigger \| **recommended as the loop sensor** \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 152 | \| Finest fringe period at the focus \| 19.3 µm \| λf/D, section 2.3 \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 153 | \| Sensor pixel pitch \| 2.4-3.9 µm \| typical machine-vision or APS-C \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 154 | \| Pixels per finest fringe \| 4.9 to 8.0 \| above the Nyquist limit of 2, and enough for reliable FFT phase extraction \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 155 | \| Crop used by the loop \| 512 × 512 px, ~2.0 mm at 3.9 µm/px \| about 100 of the finest fringes across the frame \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 156 | \| Loop rate \| 10 Hz target, 20-30 Hz achievable \| see the latency budget in 07-ai-control section 7.2 \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 157 | \| Exposure \| ~5 ms \| set by signal level; low silicon QE at 1030 nm is the reason the seed wants ≥ 10 mW \| | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 160 | harmful: it costs two or three orders of magnitude of signal at a wavelength where the sensor is | local detector assumptions and small-bench sample settings; model and latency gaps |  |
| 174 | The numbers, from 07-ai-control section 1.2: | 07 §§1 and 7; local stage and firmware examples |  |
| 178 | \| Piston phase to λ/20 RMS (stretch target) \| 26 nm of mirror travel \| 5-20 µm real positioning accuracy \| 200-800× too coarse \| | 07 §§1 and 7; local stage and firmware examples |  |
| 179 | \| Pointing to λ/(10D) at D = 5 mm \| ~1 µm of actuator travel on a 50 mm lever arm \| 5-20 µm \| 5-20× too coarse for fine pointing, adequate for capture \| | 07 §§1 and 7; local stage and firmware examples | 1 µm → 106, 112 |
| 180 | \| Beam overlap at the focus \| tens of µm \| 5-20 µm \| adequate \| | 07 §§1 and 7; local stage and firmware examples |  |
| 182 | The nominal microstep resolution of a NEMA 17 on a 0.5 mm-pitch screw at 1/16 microstepping is | 07 §§1 and 7; local stage and firmware examples |  |
| 183 | 0.156 µm, which looks sufficient on paper. It is not: microstep nonlinearity, screw backlash and | 07 §§1 and 7; local stage and firmware examples |  |
| 184 | mount hysteresis dominate, and real repeatability is in the 5-20 µm range quoted above. Never size a | 07 §§1 and 7; local stage and firmware examples |  |
| 191 | \| **Coarse** \| 3 × stepper per channel on a motorised kinematic mount \| 5-10 mm \| 5-20 µm real \| ~1 Hz command rate, 0.1-1 s per move \| tip, tilt, axial position; beam capture and overlap; piezo range resets \| | 07 §§1 and 7; local stage and firmware examples |  |
| 192 | \| **Fine** \| 1 × piezo stack per channel under the fold mirror \| 10 µm (30-40 µm optional) \| sub-nanometre open loop \| first resonance ~1 kHz loaded, 5 ms settle \| piston phase \| | 07 §§1 and 7; local stage and firmware examples | 1 kHz → 398, 507, 512 |
| 194 | The two stages live in different control loops. The fine loop runs at 10 Hz inside the latency budget | 07 §§1 and 7; local stage and firmware examples |  |
| 195 | in 07-ai-control section 7.2; the coarse loop runs at about 1 Hz and never inside | 07 §§1 and 7; local stage and firmware examples |  |
| 196 | the phase loop, because a stepper move takes 0.1-1 s and would blow the budget by an order of | 07 §§1 and 7; local stage and firmware examples |  |
| 201 | A 10 µm stack under a normal-incidence fold mirror gives 20 µm of optical path, which is 19.4 waves at | 07 §§1 and 7; local stage and firmware examples |  |
| 202 | 1.03 µm. One kelvin of drift on a 1 m aluminium path (CTE 23 × 10⁻⁶ K⁻¹) is 23 µm. So on an | 07 §§1 and 7; local stage and firmware examples |  |
| 208 | 1. **Box and thermally stabilise the bench.** Also required for the acoustic budget, so it is free. | 07 §§1 and 7; local stage and firmware examples |  |
| 209 | 2. **Specify 30-40 µm stacks** instead of 10 µm, buying 60-80 waves of range for a modest premium. | 07 §§1 and 7; local stage and firmware examples |  |
| 210 | 3. **Put the stepper on a separate coarse delay element** rather than on the mirror the piezo drives, | 07 §§1 and 7; local stage and firmware examples |  |
| 213 | A hard metric follows from this and is listed in section 7: a range reset must not cost more than 5 s | 07 §§1 and 7; local stage and firmware examples |  |
| 222 | host --USB serial, ~1 Hz--&gt; MCU --&gt; stepper drivers --&gt; 30 stepper axes (coarse) | 07 §§1 and 7; local stage and firmware examples |  |
| 223 | host --USB, 10-30 Hz------&gt; DAC --&gt; HV amplifier --&gt; 10 piezo stacks (fine) | 07 §§1 and 7; local stage and firmware examples |  |
| 226 | Prefer an RP2040 or Teensy over an ATmega-class Arduino for the coarse path: more SPI throughput, | 07 §§1 and 7; local stage and firmware examples |  |
| 236 | // piezo, because a blocking stepper move takes 0.1-1 s and a phase correction has a | 07 §§1 and 7; local stage and firmware examples |  |
| 237 | // 100 ms budget. Mixing them puts the phase loop behind the slowest thing on the bench. | 07 §§1 and 7; local stage and firmware examples |  |
| 244 | const int NUM_BEAMS = 10; | 07 §§1 and 7; local stage and firmware examples |  |
| 245 | const int AXES_PER_BEAM = 3; // tip, tilt, axial | 07 §§1 and 7; local stage and firmware examples |  |
| 246 | const long MAX_SPEED_STEPS_PER_S = 800; | 07 §§1 and 7; local stage and firmware examples |  |
| 247 | const long ACCEL_STEPS_PER_S2 = 4000; | 07 §§1 and 7; local stage and firmware examples |  |
| 250 | AccelStepper(AccelStepper::DRIVER, 2, 3), | 07 §§1 and 7; local stage and firmware examples |  |
| 251 | AccelStepper(AccelStepper::DRIVER, 4, 5), | 07 §§1 and 7; local stage and firmware examples |  |
| 252 | // ... one (step, direction) pin pair per axis; a 30-axis bench needs a driver | 07 §§1 and 7; local stage and firmware examples |  |
| 253 | // expander or a second MCU rather than 60 GPIO pins on one board | 07 §§1 and 7; local stage and firmware examples |  |
| 257 | Serial.begin(115200); // 9600 is too slow for 30 axes of traffic | 07 §§1 and 7; local stage and firmware examples |  |
| 258 | for (int i = 0; i &lt; NUM_BEAMS * AXES_PER_BEAM; i++) { | 07 §§1 and 7; local stage and firmware examples |  |
| 260 | axes[i].setAcceleration(ACCEL_STEPS_PER_S2); | 07 §§1 and 7; local stage and firmware examples |  |
| 266 | if (Serial.available() &gt; 0) { | 07 §§1 and 7; local stage and firmware examples |  |
| 269 | if (comma &gt; 0) { | 07 §§1 and 7; local stage and firmware examples |  |
| 270 | int axis = line.substring(0, comma).toInt(); | 07 §§1 and 7; local stage and firmware examples |  |
| 271 | long steps = line.substring(comma + 1).toInt(); | 07 §§1 and 7; local stage and firmware examples |  |
| 272 | if (axis &gt;= 0 && axis &lt; NUM_BEAMS * AXES_PER_BEAM) { | 07 §§1 and 7; local stage and firmware examples |  |
| 279 | // being serviced and 30 axes move concurrently | 07 §§1 and 7; local stage and firmware examples |  |
| 281 | for (int i = 0; i &lt; NUM_BEAMS * AXES_PER_BEAM; i++) { | 07 §§1 and 7; local stage and firmware examples |  |
| 283 | if (axes[i].distanceToGo() != 0) moving = true; | 07 §§1 and 7; local stage and firmware examples |  |
| 298 | \| Lasers (1 W fibre or diode) \| 10 \| $500 \| $5,000 \| | summary §9, originating concept-note budget and local BOM |  |
| 299 | \| Motorised mounts (3 DOF) \| 10 \| $150 \| $1,500 \| | summary §9, originating concept-note budget and local BOM |  |
| 300 | \| Stepper motors + drivers \| 30 \| $20 \| $600 \| | summary §9, originating concept-note budget and local BOM |  |
| 301 | \| Optical elements (lenses, filters, combiners) \| 1 \| $1,500 \| $1,500 \| | summary §9, originating concept-note budget and local BOM |  |
| 302 | \| Mirrorless camera + IR filter \| 1 \| $800 \| $800 \| | summary §9, originating concept-note budget and local BOM |  |
| 303 | \| Control computer (Raspberry Pi / Arduino) \| 1 \| $300 \| $300 \| | summary §9, originating concept-note budget and local BOM |  |
| 304 | \| Optical breadboard + table \| 1 \| $2,000 \| $2,000 \| | summary §9, originating concept-note budget and local BOM |  |
| 305 | \| Miscellaneous (cables, brackets, power supplies) \| 1 \| $500 \| $500 \| | summary §9, originating concept-note budget and local BOM |  |
| 306 | \| **Piezo actuators (10 µm stack, one per channel)** \| **10** \| **$250** \| **$2,500** \| | summary §9, originating concept-note budget and local BOM |  |
| 307 | \| **Piezo drive electronics (10-channel HV amplifier + DAC board)** \| **1** \| **$2,000** \| **$2,000** \| | summary §9, originating concept-note budget and local BOM |  |
| 308 | \| \| \| **TOTAL** \| **$16,700** \| | summary §9, originating concept-note budget and local BOM |  |
| 310 | The concept note rounded its eight rows to "~$12,000"; they in fact sum to $12,200, and the piezo | summary §9, originating concept-note budget and local BOM |  |
| 311 | stage adds $4,500 for a revised total of **$16,700**. That leaves $3,300 of margin against the | summary §9, originating concept-note budget and local BOM |  |
| 312 | under-$20k success metric in section 7. | summary §9, originating concept-note budget and local BOM |  |
| 317 | driver come in near $1,200 for ten channels; a turnkey laboratory multi-channel controller runs to | summary §9, originating concept-note budget and local BOM |  |
| 318 | $12,000 and would break the budget. $4,500 buys commodity stacks with a compact multi-channel | summary §9, originating concept-note budget and local BOM |  |
| 321 | - **The seed-and-split architecture of section 2.1 replaces the $5,000 laser line**, with a | summary §9, originating concept-note budget and local BOM |  |
| 322 | single-frequency seed and driver at ~$3,000, a 1 × 10 PM splitter at ~$1,200 and ten PM patch cords | summary §9, originating concept-note budget and local BOM |  |
| 323 | at ~$1,000. That is $5,200 against $5,000: **cost-neutral to within the noise of the estimate**, and | summary §9, originating concept-note budget and local BOM |  |
| 325 | variant is ~$16,900. | summary §9, originating concept-note budget and local BOM |  |
| 326 | - **The $800 camera line buys the machine-vision camera recommended in section 3.2**, not a stock | summary §9, originating concept-note budget and local BOM |  |
| 327 | mirrorless body. A stock body will not see 1030 nm at all. | summary §9, originating concept-note budget and local BOM |  |
| 337 | the disturbance measurement. The current scope includes the synthetic training in Phase 2 and the | local proposed measurements and scope decision |  |
| 338 | software and bill of materials listed in §1. | local proposed measurements and scope decision |  |
| 344 | 07-ai-control currently rests on typical figures rather than measured ones. | local proposed measurements and scope decision |  |
| 345 | - [ ] Manually align 5 beams to a visible interference pattern (human baseline) | local proposed measurements and scope decision |  |
| 346 | - [ ] Capture interference images at 10 Hz with deterministic latency | local proposed measurements and scope decision |  |
| 347 | - [ ] Extract phase information from images with classical CV (2D FFT of the fringe field) | local proposed measurements and scope decision |  |
| 350 | - [ ] Record the two-beam visibility for all 45 channel pairs as a baseline health matrix | local proposed measurements and scope decision |  |
| 355 | - Generate 10,000+ simulated patterns with known **relative** phases, per | local proposed measurements and scope decision |  |
| 356 | 07-ai-control section 6 | local proposed measurements and scope decision |  |
| 357 | - Train a ResNet-18 class network to predict per-channel relative phase as (sin, cos) pairs | local proposed measurements and scope decision |  |
| 361 | - [ ] Closed-loop control: network predicts, piezos correct, camera re-images, repeat at 10 Hz | local proposed measurements and scope decision |  |
| 368 | - [ ] Hold coherence for &gt; 10 minutes continuously, then &gt; 30 minutes | local proposed measurements and scope decision |  |
| 369 | - [ ] Execute a piezo range reset via the stepper stage without losing lock for more than 5 s | local proposed measurements and scope decision |  |
| 370 | - [ ] Repeat the whole sequence at N = 2, 3, 5, 7 and 10 channels and record convergence time against | local proposed measurements and scope decision |  |
| 371 | N, which is the only measurement on this bench that speaks to the 100-channel array | local proposed measurements and scope decision |  |
| 381 | \| 1 \| Autonomous alignment time \| &lt; 10 minutes for a 10-beam system, from a scrambled start \| wall clock from loop start to sustained fringe contrast above target \| | summary §10.1 and local acceptance metrics |  |
| 382 | \| 2 \| Coherence maintenance \| &gt; 30 minutes continuous, no manual input \| contrast logged every second, no excursion below target for more than 5 s \| | summary §10.1 and local acceptance metrics |  |
| 383 | \| 3 \| Robustness \| recovers from induced disturbance (mirror nudge, thermal step) \| time to re-acquire, over 10 repeats \| | summary §10.1 and local acceptance metrics |  |
| 384 | \| 4 \| Cost \| total hardware &lt; $20,000 \| $16,700 as budgeted, section 5 \| | summary §10.1 and local acceptance metrics |  |
| 385 | \| 5 \| Reproducibility \| works 4 attempts out of 5 without retraining \| cold start on five separate days \| | summary §10.1 and local acceptance metrics |  |
| 386 | \| 6 \| Fringe contrast \| &gt; 0.7, target &gt; 0.8 \| (I_max - I_min) / (I_max + I_min) over the central lobe \| | summary §10.1 and local acceptance metrics |  |
| 387 | \| 7 \| Phase stability \| &lt; 1 rad RMS, target &lt; π/4 rad (λ/8) \| residual from the network estimate, cross-checked by FFT phase extraction \| | summary §10.1 and local acceptance metrics | 1 rad → 300, 4 rad → 300 |
| 388 | \| 8 \| Range reset cost \| &lt; 5 s of lost lock per reset \| contrast log during a commanded reset \| | summary §10.1 and local acceptance metrics |  |
| 389 | \| 9 \| Scaling behaviour \| convergence iterations grow no faster than linearly from N = 2 to N = 10 \| fit to the Phase 3 sweep \| | summary §10.1 and local acceptance metrics |  |
| 391 | Metrics 6 and 7 need one caveat about their relationship. Two-beam visibility with unequal intensities | summary §10.1 and local acceptance metrics |  |
| 392 | is V = 2*sqrt(I1*I2)/(I1+I2), which for a 2:1 intensity ratio is still 0.943, so amplitude imbalance | summary §10.1 and local acceptance metrics |  |
| 394 | V = 0 regardless of phase. That asymmetry is what makes contrast a useful diagnostic in section 8 | summary §10.1 and local acceptance metrics |  |
| 397 | Metric 9 is the one that carries the most information about the rest of the programme, and it is the | summary §10.1 and local acceptance metrics |  |
| 411 | \| No fringes anywhere, at any alignment \| the sources are not mutually coherent, or the paths are mismatched beyond the coherence length \| run two channels only, scan the coarse axial stage over ±5 mm while logging one pixel; visibility nowhere means a source-architecture fault, visibility in a narrow window means a path-matching fault \| source architecture, not control; fix per section 2.1 and continue \| | local diagnosis assumptions and open questions |  |
| 412 | \| Fringes present, contrast stuck below 0.3 \| amplitude imbalance, polarisation mismatch, or per-channel wavefront error \| pairwise contrast matrix over all 45 pairs, then rotate a half-wave plate in one arm; contrast insensitive to the waveplate rules out polarisation \| optical hygiene, not control; fixable \| | local diagnosis assumptions and open questions |  |
| 414 | \| Two distinct phase sets give near-identical simulated images \| the chosen geometry is degenerate \| search the simulated dataset for near-duplicate images with distant labels \| change the tiling geometry before touching the network; this is checkable before any hardware exists \| | local diagnosis assumptions and open questions |  |
| 416 | \| Holds for minutes then loses lock abruptly and repeatedly \| piezo range exhaustion \| log commanded piezo positions; a saw-tooth ending at a rail is diagnostic \| thermal stabilisation or longer-travel stacks, section 4.3 \| | local diagnosis assumptions and open questions |  |
| 417 | \| Works at 5 beams, degrades sharply at 10 \| **the scaling hypothesis is in trouble** \| fit convergence iterations against N over the Phase 3 sweep; super-linear growth points at the single global reward \| the fix is per-channel sensing, not a better network; see 07-ai-control section 8 \| | local diagnosis assumptions and open questions |  |
| 421 | would show that a single scalar metric built from the whole array carries a 1/N share of the | local diagnosis assumptions and open questions |  |
| 423 | 07-ai-control section 8.2, and that the 100-channel system therefore needs | local diagnosis assumptions and open questions |  |
| 424 | per-channel sensing rather than a camera watching one combined pattern. 07-ai-control | local diagnosis assumptions and open questions |  |
| 425 | §9 develops that specification into pairwise pick-off sensing on a two-tier graph. The bench itself | local diagnosis assumptions and open questions |  |
| 427 | That is a specification for the next machine, extracted for $16,700 instead of discovered at | local diagnosis assumptions and open questions |  |
| 428 | $3,000,000. It is the most valuable thing this bench can produce short of outright success. | local diagnosis assumptions and open questions |  |
| 430 | Conversely, a negative result here says nothing at all about 03-feasibility, and | local diagnosis assumptions and open questions |  |
| 441 | - **What is the real disturbance spectrum of the bench?** Phase 1 measures it. Until then every claim | local diagnosis assumptions and open questions |  |
| 442 | about 10 Hz being sufficient is an inference from typical optical-table figures, not a measurement. | local diagnosis assumptions and open questions |  |
| 443 | - **Is 10 Hz actually enough once the enclosure is built?** It follows from the disturbance | local diagnosis assumptions and open questions |  |
| 444 | measurement, not from argument. If the residual acoustic-band phase noise exceeds λ/20 RMS with the | local diagnosis assumptions and open questions |  |
| 445 | lid on, the bench needs a fast photodiode inner loop at 10-100 kHz with the learned controller as | local diagnosis assumptions and open questions |  |
| 447 | - **How much does silicon's low quantum efficiency at 1030 nm cost in practice?** 2-6% QE with a 5 ms | local diagnosis assumptions and open questions |  |
| 448 | exposure and a 10 mW seed split ten ways should be ample, but the number depends on the attenuation | local diagnosis assumptions and open questions |  |
| 450 | - **Is 10 µm of piezo travel enough, or should the budget carry 30-40 µm stacks from the start?** It | local diagnosis assumptions and open questions |  |
| 451 | turns entirely on how well the enclosure holds temperature, which Phase 1 measures. Buying the | local diagnosis assumptions and open questions |  |
| 452 | larger stacks up front costs perhaps $1,000 and removes the question. | local diagnosis assumptions and open questions |  |
| 453 | - **What is the right reference channel?** Section 2.3 of 07-ai-control fixes | local diagnosis assumptions and open questions |  |
| 454 | phases relative to channel 0. If channel 0 is the one that drifts or drops out, every label moves at | local diagnosis assumptions and open questions |  |
| 456 | - **Does the human baseline in Phase 1 mean anything at 10 channels?** The arithmetic in | local diagnosis assumptions and open questions |  |
| 457 | 07-ai-control section 1.4 suggests a human cannot close a 10-channel loop at all | local diagnosis assumptions and open questions |  |
| 462 | revised scope, and the budget in 10-economics owns the question. | local diagnosis assumptions and open questions |  |
