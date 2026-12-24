# He-3 Programme - 09 Roadmap

This roadmap describes a proposed autonomous alignment controller and compact gamma source. The original helium-3 production goal falls short by a factor of **2.7 × 10¹¹** under the [canonical conditional assumptions](03-feasibility.md). The hardware stages are hypothetical. The costs, component performance and stability criteria below are planning assumptions or targets, pending supplier quotations and tests.

**Only stage 0 is planned for the alignment proof of concept.** The work is to build the simulator, generate the synthetic training set, train the network and finalise the bill of materials. Procurement, physical assembly, the manual alignment baseline and closed-loop bench measurements were dropped on 25 November 2026. Stage 1 and the later hardware stages below document the reference path.

---

## 1. The stage set at a glance

| Stage | What it is | Duration | Hardware | All-in cost | Exit criterion |
|---|---|---|---|---|---|
| **0** | Simulation and training | Months 1-2 | none | staff time only | The CNN must recover phase on held-out synthetic data and the BOM must be finalised |
| **1** | Proof-of-concept bench, 10 beams | Months 2-6 | $16.7k (ten-source allowance; about $16.9k split-seed) | ~$170k | **autonomous phase-locking of 10 beams** |
| **2** | 20-beam prototype | 3-6 months | ~$25k | ~$325k | coherence held autonomously for over an hour, and a measured scaling law |
| **GATE** | **Decision gate** | - | - | - | **see [section 6](#6-the-decision-gate-after-stage-2)** |
| **3** | 100-beam system with a wakefield stage | 24-36 months | see [section 7](#7-stage-3---100-beam-system-with-a-wakefield-stage) | **$19-68M** | characterised gamma beam above the stationary-target photon threshold, one published cross-section point |
| **4** | 500-beam production system | 12-24 months per unit | see [section 8](#8-stage-4---500-beam-production-system) | **$60-200M** | sustained operation as a user facility |

Two features of this table matter more than the individual rows.

The first is that **stages 0 to 2 are estimated at about $495,000 in total, while the stage 3 planning range is $19-68M.** That is roughly 38-137 times the stage 0-2 estimate. The concept note put the 100-beam stage at $3.075M, which omits the accelerator and facility scope. This jump is a change of project category, and the revised range is still an unquoted planning estimate.

The second is that the early stages address alignment and control. No nuclear measurement is proposed in stages 0 to 2. Safety and regulatory requirements would depend on the specific equipment and site.

---

## 2. Stage 0 - simulation and training

**Months 1-2. Cost: staff time only, no hardware.**

### Goal

Use open-source tooling to validate the optical simulator and train and evaluate the phase prediction network on synthetic interference patterns. Finalise the bill of materials for the reference bench.

### Deliverables

- Build an optics simulator to compute the Fresnel diffraction pattern of N mutually coherent beams, given per-beam position, angle, amplitude and phase. Validate it against the analytic two-beam fringe pattern, for which a closed-form answer exists.
- Generate a synthetic training set of 50,000 interference patterns with known per-beam phase offsets, varying beam count (5 to 10), wavelength, phase error, pointing error, detector noise and background.
- Train a CNN to map a single camera frame to per-beam phase estimates. A ResNet-18 class backbone is the sensible starting point. Inference must fit in the control loop budget.
- Finalise and price the hardware bill of materials.

See [07-ai-control](07-ai-control.md) for the three control approaches and why the supervised CNN comes first. The reference plan also described a reinforcement learning environment to compare controllers across hardware stages.

### Exit criterion

To pass, the trained network must recover per-beam phase on a **held-out** synthetic set to better than 0.3 rad RMS across 5 to 10 beams, and the simulator must reproduce the analytic two-beam fringe spacing and contrast to numerical tolerance. The bill of materials must be ready for review. If the network cannot recover phases in simulation, where the labels are exact and the noise model is the one it was trained on, it will not do it on a bench.

**Failure here is cheap and informative.** A simulator that cannot be inverted is a sign that the observation is under-determined, which is a design problem to fix in software before the optics ($16,700 of hardware on the original ten-source allowance, about $16,900 with one seed split ten ways) are committed.

---

## 3. Stage 1 - the proof-of-concept bench

Stage 1 is a reference experiment outside the current scope.

**Months 2-6. Hardware $16,700 on the original ten-source allowance (about $16,900 with one seed split ten ways), one FTE, roughly $170k all-in.**

### Goal

Demonstrate that a learned controller can align and phase-lock ten channels, split from one cheap seed laser, from commodity camera feedback alone, with no wavefront sensor and no human in the loop. This is the claim the whole programme rests on, and it is the cheapest claim in the programme to test.

[08-proof-of-concept](08-proof-of-concept.md) describes the reference bench, its hardware estimate, test phases and success criteria. This roadmap gives the proposed schedule, costs and conditions for moving to the next stage.

### Deliverables

- Optical bench assembled: one seed laser split ten ways ([08-proof-of-concept](08-proof-of-concept.md) §2.1), ten channels collimated and mounted, a piezo stack per channel for fine phase, motorised kinematic mounts on three degrees of freedom per beam for coarse alignment, spatial filtering, combining optics, focal lens.
- The candidate loop sensor at the observation plane is a monochrome USB3 machine-vision CMOS camera with a global shutter and no IR-cut filter. It must stream at 10 Hz or better. An external IR-pass filter cannot recover light blocked inside the camera. See [the sensor assessment](08-proof-of-concept.md#32-the-ir-cut-filter-which-is-the-trap).
- Microcontroller and stepper driver stack for the coarse axes, and a DAC and high-voltage amplifier for the piezo stacks, with a Python control interface.
- Human alignment baseline documented: time taken, fringe contrast achieved, drift over five minutes. The controller has to beat a person, and nobody can say whether it has without this number.
- Computer vision pipeline as a fallback and a cross-check on the network: FFT-based fringe frequency extraction and contrast measurement.
- The stage 0 network deployed on the live camera feed, closing the phase loop through the piezo stacks and coarse alignment through the motors.
- Disturbance rejection demonstrated: a deliberate mirror nudge and an induced thermal drift, both recovered from without intervention.

### Cost

| Item | Cost |
|---|---|
| Hardware (see [08-proof-of-concept](08-proof-of-concept.md) for the itemised estimate), original ten-source allowance | $16,700 |
| Shipping, spares, a replacement-source allowance, consumables | $3,000 |
| Software and simulation tooling | $0, open source |
| Personnel, 6 months at 1 FTE | $150,000 |
| **Total** | **~$170,000** |

**The hardware line is the $16,700 ten-source allowance, not the concept note's "~$12,000".** The note's eight rows in fact sum to $12,200, and they omit fine phase actuation entirely - without which the bench cannot demonstrate phase locking at all, which is the one thing it exists to demonstrate. The piezo stacks and their drive electronics add $4,500. That line keeps the concept note's allowance for ten separate sources; the reference design is one seed split ten ways, which [08-proof-of-concept](08-proof-of-concept.md) §5 estimates at about $16,900. The itemised estimate is in [08-proof-of-concept](08-proof-of-concept.md) §5 and the canonical figure is in [00-summary](00-summary.md) §9. **Shipping, spares and consumables stay a separate $3,000 line and are not hardware**, so the under-$20,000 metric below is met with $3,300 of margin on the ten-source allowance and about $3,100 on the split-seed estimate, as [08-proof-of-concept](08-proof-of-concept.md) §5 states. The cash committed before the bench runs would be $19,700 on the ten-source allowance, or about $19,900 with one seed split ten ways.

### Exit criterion

**Autonomous phase-locking of 10 beams**, meaning all of the following, unassisted:

| Metric | Threshold |
|---|---|
| Alignment time from a cold, misaligned start | under 10 minutes |
| Fringe contrast at lock | > 0.8 |
| Residual phase error, **proof-of-concept acceptance bar** | < 1 rad RMS, target π/4 rad (λ/8) |
| Continuous hold without intervention | > 30 minutes |
| Recovery from an induced disturbance | yes, without retraining |
| Reproducibility | 4 attempts in 5, no retraining between attempts |
| Hardware spend | under $20,000 |

**The phase bar above is the proof-of-concept acceptance criterion and not the array's combining requirement.** Two different bars apply at two different stages and they must never be quoted without saying which is meant. The **full-system combining requirement is λ/20 RMS** (51.5 nm at 1.03 µm, target λ/40), which is what delivers the 0.91 combining efficiency the full array is specified against; the **proof-of-concept acceptance bar is < 1 rad RMS with a π/4 rad (λ/8) target**. λ/20 is 0.31 rad, so the π/4 target is 2.5× looser than the array requirement and the 1 rad bar is 3.2× looser. Both are legitimate and [00-summary](00-summary.md) §10 carries both. A ten-beam bench holding π/4 rad has demonstrated the control principle; it has not met the array specification and does not claim to.

### A correction to the concept note's schedule

The concept note placed its go/no-go at the end of month 4. With a four-to-six week procurement lead time starting in month 1, hardware lands around month 2.5 and assembly runs into month 3, which leaves roughly four weeks of bench time before the decision. That is not enough to distinguish a controller that does not work from one that has not been debugged yet. **The gate moves to the end of month 6.** Everything else in the note's phasing is preserved.

---

## 4. Stage 2 - the 20-beam prototype

**3-6 months following stage 1. Hardware ~$25k, two FTE, roughly $325k all-in.**

### Goal

Establish that the control approach scales, and measure *how* it scales. Doubling the element count is not interesting on its own. What is interesting, and what licenses any claim about 100 or 500 beams, is whether the convergence time and the steady-state phase error grow linearly with element count or faster than linearly. The optimisation landscape has one more dimension per beam and a combinatorially larger set of local optima, and nobody can assert from ten beams which regime the problem is in.

### The substantive hardware change

Stage 1 already separates the actuators: stepper motors handle coarse alignment, and a piezo stack per channel trims piston phase inside a 10 Hz camera loop. At twenty beams held for an hour that is not enough: the phase noise that has to be tracked includes acoustic and thermal terms at frequencies a 10 Hz loop cannot reach.

**Stage 2 therefore upgrades the fine actuation to a faster phase actuator per channel** - a piezoelectric fibre stretcher or an electro-optic modulator - in a kilohertz loop. This splits the control problem into a slow spatial loop and a fast phase loop, which is how coherent beam combining is done at scale and is the architecture stage 3 would inherit. See [04-laser-array](04-laser-array.md) for the combining architecture and [07-ai-control](07-ai-control.md) for how the two loops divide.

This is the single most important thing stage 2 buys, and it is worth being explicit that it is a change of approach rather than a scale-up of stage 1.

### Deliverables

- 20 channels aligned and phase-locked, with per-channel fast phase actuation.
- Two-loop controller: learned spatial alignment at roughly 1 Hz, phase locking at kilohertz.
- Scaling study across N = 5, 10, 15, 20 with the same controller and the same tuning, reporting convergence time, steady-state phase error and combining efficiency as functions of N.
- Long-hold record: continuous autonomous coherence for over an hour, with the drift and disturbance history logged so the failure modes are characterised rather than merely survived.
- A written, evidenced position on whether the approach reaches 100 elements, and on what actuator and sensing architecture it would need there.

### Cost

| Item | Cost |
|---|---|
| Hardware: 10 further channels, fast phase actuators, drive electronics, larger breadboard | $25,000 |
| Personnel, 6 months at 2 FTE | $300,000 |
| **Total** | **~$325,000** |

### Exit criterion

- 20 beams held in autonomous coherence for **over one hour continuously**, fringe contrast > 0.8 throughout, with no manual intervention.
- The scaling law measured and reported over N = 5 to 20, with an explicit extrapolation and an explicit statement of its uncertainty.

The second half of that criterion is the one that matters. A programme that reaches 20 beams and cannot say how the control effort scales has not earned the right to describe 100 beams as an engineering problem.

---

## 5. What stages 0 to 2 have delivered

By the end of stage 2 the programme has spent roughly **$495,000 over about a year** and holds:

- An open optics simulator and a labelled synthetic dataset for coherent-array phase retrieval.
- A learned controller that aligns and phase-locks twenty beams autonomously from a commodity camera.
- A measured scaling law for control effort against element count.
- Two or three publishable papers ([section 9](#9-what-gets-published-at-each-stage)).
- No radiation licence, no accelerator, no shielded space, and no regulatory exposure of any kind.

That body of work stands on its own. It is useful to anyone building a coherent array for any purpose, it does not depend on the helium-3 mission being viable, and it is complete in the sense that a reader of the resulting papers gets something they can use. **This is the point at which the programme has definitively succeeded at the thing it was most likely to succeed at.**

---

## 6. The decision gate after stage 2

> **This is a gate, not a milestone. It should be taken as a genuine decision with a real possibility of stopping, and not passed through on momentum.**

### What is being decided

Continuing to stage 3 is not "the next stage of the laser programme". It is a decision to build, license and operate a radiation facility containing a GeV-class electron beam, a photon field above 20 MeV and the neutron field that comes with it. That is a different kind of undertaking from a bench in a laboratory, and it differs on every axis that determines whether a project succeeds:

| Axis | Stages 0-2 | Stage 3 |
|---|---|---|
| Capital | under $0.5M | $19-68M, excluding the conventional linac fallback |
| Funding source | a research grant, a single sponsor | a facility-scale programme, usually multi-party |
| Siting | any laboratory bench | a shielded vault, or a host facility with one |
| Regulator | none | radiation licensing before construction, with an unverified planning allowance of 12-24 months |
| Staff | 1-2 FTE, optical and software | 10-15 FTE, adding health physics, accelerator operations, cryogenics |
| Reversibility | walk away, keep the code | a licensed facility is a long-lived commitment |
| Time to a result | months | years |

### The three honest options at the gate

**Option A: stop, and publish.** The control work is complete at stage 2 and is publishable on its own. This is not a failure outcome. It is the outcome in which the programme spent under half a million dollars, produced a genuinely novel and useful result, and correctly declined to spend two orders of magnitude more chasing a mission that [03-feasibility](03-feasibility.md) had already ruled out.

**Option B: continue to stage 3 as a gamma-source programme**, with the helium-3 framing dropped entirely and the deliverable stated as a compact high-flux quasi-monochromatic photon source. This is a defensible decision, but it should be made on the gamma source's own merits and funded by people who want a gamma source. See [10-economics](10-economics.md) for what that business case looks like and [05-gamma-source](05-gamma-source.md) for the physics.

**Option C: hand the control technology on and redirect the production mission.** The alignment controller could be licensed or released independently. [Section 11](11-alternative-routes.md) identifies lithium-6 breeding in a proposed VHTR as a candidate for further assessment. The steady-state estimate of 12-60 g/yr assumes 1-5% neutron capture. Capture, tritium retention and recovery, host availability and licensing remain unverified.

### Why the gate needs protecting

The failure mode here is specific and common: stage 2 succeeds, the team is enthusiastic, the hardware ladder looks continuous, and the programme walks into a facility-scale commitment on the strength of a bench result, having never separately justified the accelerator. The hardware ladder *looks* continuous because the concept note costed the 100-beam stage as though the accelerator were an optical component. It is not.

Two practical protections are worth building in from month 1:

1. **Cost stage 3 properly before stage 2 finishes**, not after. The range in [section 7](#7-stage-3---100-beam-system-with-a-wakefield-stage) is an estimate with wide error bars and it needs replacing with quotes and a siting decision.
2. **Approach candidate host facilities early.** The licensing lead time is an unverified planning assumption of 12-24 months. A site-specific regulatory path and schedule are needed before the gate. The current ranges are $19-43M hosted and $27-68M standalone; they do not support a factor-of-four cost claim.

---

## 7. Stage 3 - 100-beam system with a wakefield stage

**24-36 months following the gate. $19-68M depending on siting, excluding the conventional linac fallback.**

### Goal

Produce and characterise a quasi-monochromatic photon beam above the stationary-target threshold for ⁴He(γ,n)³He (about 20.635 MeV; the 20.578 MeV value is the neutron separation energy), using the array to drive a laser-wakefield electron accelerator and inverse-Compton scattering off the resulting beam. Then use that beam to measure the reaction cross-section, for which two laser-Compton tables report 0.80 and 2.26 mb at 26.5 MeV. Their central values differ by a factor of 2.825; that discrepancy is a research motivation, not proof that either value is correct. See [05-gamma-source](05-gamma-source.md) and [02-nuclear-physics](02-nuclear-physics.md).

**The goal is not helium-3 production, and stating a production target here would be dishonest.**

### This is where the programme stops being a laboratory project

At 100 elements the array reaches 1 kW average and 100 TW peak, which is squarely in laser-wakefield territory and is the genuine strength of the architecture. It is also the point at which the following all become true at once, and none of them appear in the concept note's costing:

- **A GeV-class electron accelerator is required.** Reaching the approximately 20.635 MeV stationary-target photon threshold by inverse Compton scattering off 1.03 µm light requires a Lorentz factor γ of about 2,070, or **1.06 GeV**, in the [Thomson approximation](00-summary.md#7-the-missing-subsystem-a-gev-electron-accelerator). Reaching the 26-28 MeV measurement region needs **about 1.21 GeV**. The 20.578 MeV value is the reaction separation energy, before recoil. The concept note's architecture diagram showed this as a single block labelled "Compton backscatter converter" costed at $500k, as though it were an optical element.
- **A radiation-controlled facility is required.** A GeV electron beam, a >20 MeV photon field and the photoneutrons that come with it need a shielded vault, interlocks, area monitoring, a beam dump and a radiation protection programme. A wakefield stage does nothing to reduce the shielding; the share of the system cost that this takes has not been established.
- **Licensing before construction.** The plan allows 12-24 months for licensing. The site-specific schedule remains unverified.
- **A cryogenic target is required.** [00-summary](00-summary.md) gives the reacting fraction as 3.14 × 10⁻⁶ for 10 bar gas over 10 cm against 2.83 × 10⁻³ for liquid helium-4 over a metre. The gas target is not worth building; the liquid one brings a cryoplant and a helium inventory.

### The array reference budget

**Every figure in this stage, and in [stage 4](#8-stage-4---500-beam-production-system) below, is built on the originating reference case of 100-500 channels at 0.10 J each.** [04-laser-array](04-laser-array.md) §2.4 rejects that case as a fibre architecture. 0.10 J in 100 fs per element is roughly 100× more pulse energy than fibre chirped-pulse amplification delivers, the B-integral and facet-damage limits land near a ~0.6 mJ ceiling independently of one another, and lengthening the compressed pulse does not rescue it because the amplifier sees the stretched nanosecond pulse. Section 04's recommendation is route (a): **about 10,000-50,000 channels at ~1 mJ**, which holds the array's total average power at the same 1-5 kW.

Three consequences follow, and only the second is comfortable:

- **No rate, energy-balance or feasibility figure moves.** Those depend on total average power, which is identical in both cases, so nothing in [03-feasibility](03-feasibility.md) or in [section 8](#8-stage-4---500-beam-production-system) changes.
- **The control work gets more valuable, not less.** At 10⁴ independent phases the convergence time of a hand-tuned dithering scheme becomes the binding constraint, which is the case for a learned controller stated at its strongest.
- **The capital cost is expected to rise substantially.** Channel count is expected to be a major capital driver, but neither case is priced, and a hundredfold increase in channels cannot be assumed to fit inside the ranges below, wide as they are. The same limit applies to the ranges in [10-economics](10-economics.md).

**The budget below illustrates the original array scenario. Its cost has yet to be established.** The programme closed the restaging decision in [00-summary](00-summary.md) §3. The stage 3 facility totals below include personnel and the wakefield stage but exclude the conventional GeV linac fallback ($25-60M). They are planning ranges assembled from unquoted assumptions, not supplier quotations or a funded estimate.

### Corrected cost estimate

**These are estimates with wide error bars, awaiting proper costing.** The accelerator and facility lines depend on whether the wakefield stage performs or a conventional linac is needed as a fallback, and on whether an existing host is available.

| Item | Concept note | Corrected | Note |
|---|---|---|---|
| Laser array, 100 × 10 W, combining optics, phase control | $1.9M | $4-8M | the note implies ~$19k per channel all-in; femtosecond fibre CPA with per-channel phase control is more. **Reference case only** - at route (a)'s ~10⁴ channels this is expected to become the largest line, possibly by orders of magnitude; unpriced |
| "Compton backscatter converter" | $0.5M | withdrawn | not an optical component |
| Laser-wakefield stage: gas target, plasma diagnostics, magnetic transport, spectrometer, beam dump | not costed | $3-6M | assumes the wakefield route works |
| Conventional GeV linac fallback | not costed | $25-60M | only if the wakefield stage cannot deliver the beam quality or rep rate |
| Shielded facility, interlocks, monitoring - new build | not costed | $10-30M | |
| Shielded facility - fit-out within an existing host | not costed | $2-5M | replaces the new-build line |
| Licensing and radiation protection programme | not costed | $2-6M | 12-24 months for licensing, an unverified planning assumption |
| Cryogenic liquid helium-4 target and handling | not costed | $1-3M | |
| Photon and neutron diagnostics, data acquisition | not costed | $1-3M | |
| Personnel | $675k (3 FTE × 18 mo) | $6-12M (10-15 FTE × 3 yr) | a facility needs health physics, accelerator operations and cryogenics as well as optics |
| **Total, hosted at an existing accelerator facility** | - | **$19-43M** | Includes personnel and wakefield stage; excludes conventional linac fallback |
| **Total, standalone new build** | - | **$27-68M** | Includes personnel and wakefield stage; excludes conventional linac fallback |
| *Concept note total* | *$3.075M* | - | *omitted the accelerator and the facility entirely* |

### Deliverables

- 100-channel array at 1 kW average, 100 TW peak, phase-locked under the stage 2 controller scaled up.
- Laser-wakefield electron stage delivering 1.06-1.21 GeV with characterised energy spread, charge, emittance and shot-to-shot pointing stability.
- Inverse Compton interaction region, with the photon spectrum and flux measured, not inferred.
- Liquid helium-4 target with cryogenic handling and product extraction.
- Neutron shielding and activation management, designed and commissioned.
- A measured ⁴He(γ,n)³He cross-section point, or better a scan across 20-30 MeV.

### Exit criterion

- Electron beam at 1.06-1.21 GeV, characterised, with a stated and reproducible rep rate.
- Photon beam above the approximately 20.635 MeV stationary-target threshold, with **measured** flux and spectrum.
- At least one ⁴He(γ,n)³He cross-section datum published, with an uncertainty budget.

**Explicitly not an exit criterion:** any helium-3 production figure. The concept note set "photodisintegration signal detected" and "cost per He-3 under $100 per gram" as stage 3 success metrics. The first is retained and is a good criterion; the second is unreachable by a margin of several orders of magnitude and is withdrawn. See [10-economics](10-economics.md).

---

## 8. Stage 4 - 500-beam production system

**12-24 months per unit following stage 3. $60-200M, estimate with wide error bars.**

### Goal

Operate the 500-element array and its gamma beamline as a user facility: scheduled beam time for photonuclear cross-section measurement, nuclear resonance fluorescence assay work, photonuclear isotope production and photofission research.

### What it would actually produce

This is the question the concept note answered with "50-100 grams of He-3 per day", and it needs answering honestly, because it is the whole reason the stage exists in the original plan.

At 500 elements the array reaches 5 kW average and 500 TW peak. That element count is the originating reference case, and [04-laser-array](04-laser-array.md) §2.4 requires about 50,000 channels at ~1 mJ for this 5 kW stage; the total average power is 5 kW either way, so every figure in the table below stands for either case. See [section 7](#the-array-reference-budget) and [00-summary](00-summary.md) §3. From [00-summary](00-summary.md):

| Quantity | Value |
|---|---|
| Ceiling at 100% laser-to-gamma conversion **and** 100% absorption | 1.52 × 10¹⁵ reactions/s = 0.656 mg/day = **0.240 g/yr** |
| Canonical conditional figure after conversion and target efficiencies | 2.83 × 10⁻⁷ of that: 4.29 × 10⁸ reactions/s = **6.78 × 10⁻⁸ g/yr, or 67.8 nanograms per year** |
| Needed for the originating 50 g/day target | 1.16 × 10²⁰ reactions/s, **381 MW of absorbed gamma power** |
| Needed for 100 g/day | **762 MW** |

The originating target is short by a factor of roughly 10⁵ **at the ceiling**, before any efficiency is applied, and by **2.7 × 10¹¹** in the canonical conditional case - eleven orders of magnitude, or nine if the optimistic 10⁻² conversion figure is granted. A 500-element array is not a production system for helium-3 and no amount of further replication makes it one: reaching 50 g/day requires 381 MW of gamma power absorbed in the target, which is not a laser array, it is a power station.

The conditional model gives **4.29 × 10⁸ reactions per second**. A useful cross-section measurement would require measured flux, detector efficiency, background rates and uncertainty estimates. The calculation alone establishes no instrument ranking.

### Deliverables

- 500-channel array, 5 kW average, 500 TW peak, with the thermal management that implies.
- Beamline and end stations for external users.
- Published cross-section dataset across the giant dipole resonance region for helium-4 and, plausibly, other light nuclei.
- Scheduled user programme with allocated beam time.

### Exit criterion

Sustained operation as a user facility: a stated availability figure, delivered beam time against an allocation process, and user-generated publications. Not a production tonnage.

### Cost

$60-200M, covering the same accelerator and facility terms as stage 3 at five times the array scale. **This range is a placeholder awaiting proper costing** and should not be quoted as though it were an estimate. The concept note's figure of $1.5M per unit derives from the same omission as its stage 3 figure and is withdrawn.

---

## 9. What gets published at each stage

Publication is a real output of this programme, not a byproduct. Stages 0 to 2 in particular are worth doing partly *because* they are publishable, and the gate in [section 6](#6-the-decision-gate-after-stage-2) is defensible partly because the work is already written up by the time it is reached.

| Stage | Output | Venue character | The claim it supports |
|---|---|---|---|
| 0 | Coherent-array optics simulator and labelled synthetic phase-retrieval dataset, released as code and data | software or dataset note, preprint | Reproducibility, and a benchmark the field currently lacks |
| 1 | Autonomous alignment of a 10-beam array from commodity camera feedback | applied optics journal | A learned controller can phase-lock a small array with no wavefront sensor |
| 2 | How control effort scales with element count in coherently combined arrays | optics journal | The extrapolation to 100+ elements, with a measured basis |
| 2 | Corrective note: why multi-photon photodisintegration of helium-4 does not work | short comment or preprint | Records the reasoning in [03-feasibility](03-feasibility.md) so the next person does not repeat it |
| 3 | Characterisation of a fibre-array-driven laser-wakefield inverse Compton photon source | accelerator physics journal | The source itself, as an instrument |
| 3 | Measurement of the ⁴He(γ,n)³He cross-section in the 20-30 MeV region | nuclear physics journal | The genuinely disputed nuclear datum. At 26.5 MeV the laser-Compton tables differ by 2.26 / 0.8 = 2.825 |
| 4 | Facility description and user programme, plus user-generated results | facility or instrumentation journal | The source as a shared research capability |

**One proposed paper is withdrawn.** The concept note listed *"Proof-of-Concept Multi-Photon Photodisintegration of Helium-4 for Fusion Fuel"* as a target. Helium-4 has no bound excited state below breakup and therefore no ladder of intermediate states to climb, so the multi-photon mechanism is not merely inefficient, it is negligible by tens of orders of magnitude ([03-feasibility](03-feasibility.md)). The corrective note in the table above replaces it and is worth writing precisely because the reasoning is not obvious: multiphoton absorption *does* work in atoms, for a reason that does not carry over.

---

## 10. Immediate next steps, month 1

The current work is simulation and training (§10.2) and finalising the bill of materials (§10.3). The other steps describe the reference hardware plan.

### 10.1 Finalise the laser source

The reference design takes one seed laser split ten ways ([08-proof-of-concept](08-proof-of-concept.md) §2.1), so the choice is the seed: single frequency, linewidth below 1 MHz, polarisation-maintaining fibre output. The concept note's choice between ten separate fibre or diode sources no longer applies, because independent free-running lasers cannot be phase-locked at the camera rate. Its $5,000 allowance is what the $16,700 ten-source allowance carries, against about $5,200 for the seed, splitter and patch cords. A quiet seed keeps source noise from being mistaken for control failure. See [04-laser-array](04-laser-array.md).

### 10.2 Simulate first

Allow **2-3 weeks** to build the Fresnel diffraction simulator, generate 50,000 synthetic training patterns and train the baseline CNN. The open-source tools cost $0. The [full stage 0 schedule](#2-stage-0---simulation-and-training) spans **months 1-2** and includes validating the simulator, testing the CNN on held-out data and finalising the priced bill of materials. Staff time is the only cost, included in the [reference stage 1 estimate](10-economics.md#1-budget-by-stage).

### 10.3 Bill of materials and reference procurement

Use this reference parts list to complete the stage 0 bill of materials. Ordering would apply only if the hardware stage resumed.

| Item | Quantity |
|---|---|
| Laser sources (original ten-source allowance; the reference design is one seed, a 1 × 10 splitter and ten patch cords) | 10 |
| Motorised kinematic mounts, 3 degrees of freedom | 10 |
| Stepper motors and drivers | 30 |
| Optical elements: lenses, filters, combiners | 1 set |
| Monochrome machine-vision CMOS camera without an IR-cut filter ($800 allowance pending datasheet checks and measurement at 1.03 µm) | 1 |
| Control computer and microcontroller | 1 each |
| Optical breadboard and table | 1 |
| Cables, brackets, power supplies | 1 set |
| Piezo actuators, 10 µm stack, one per channel | 10 |
| Piezo drive electronics: 10-channel HV amplifier and DAC board | 1 |

Total **$16,700** on the original ten-source allowance, about $16,900 with the split-seed design. Adding $3,000 for shipping, spares and a replacement-source allowance gives **$19,700** and about $19,900 respectively. The under-$20,000 metric in [section 3](#3-stage-1---the-proof-of-concept-bench) is a hardware metric, so hardware alone is measured against it: $3,300 of margin on the ten-source allowance and about $3,100 with one seed split ten ways. The concept note's "~$12,000" omitted the fine phase actuators, which are the last two rows above and are not optional; see [08-proof-of-concept](08-proof-of-concept.md) §5. The reference hardware schedule assumes a **4-6 week procurement lead time**, which sets its month 1-2 timing if hardware work resumes.

### 10.4 Form the team

| Role | Responsibility |
|---|---|
| Optical engineer | Bench layout, alignment, combining optics, beam diagnostics |
| Software engineer | Simulator, training, controller, real-time loop |
| Electronics technician | Motor drivers, piezo drive, microcontroller firmware, later the faster phase actuators |
| Project lead | Integration, success criteria, and ownership of the stage 2 gate decision |

At stage 1 this is one FTE spread across four skill sets in practice, not four people. The staffing in the cost tables reflects that. Stage 2 doubles it; stage 3 changes it entirely, adding health physics, accelerator operations and cryogenics.

### 10.5 Establish the success criteria document

For a future bench, record the numeric thresholds in [section 3](#3-stage-1---the-proof-of-concept-bench) and who decides whether they have been met. Weekly check-ins, a monthly written progress report, and a **go/no-go at the end of month 6** (moved from the concept note's month 4, for the reason in [section 3](#3-stage-1---the-proof-of-concept-bench)). If 10-beam autonomous alignment is achieved, proceed to stage 2; if not, diagnose before iterating, because "try again with more training data" is not a diagnosis.

### 10.6 Start the stage 3 siting question now

The reference plan places siting work before the gate. The current planning ranges are $19-43M hosted and $27-68M standalone, so their endpoints do not support a fourfold cost claim. Actual difference depends on the site, scope and regulatory path; no facility quote or licensing schedule is established here. See [section 6](#6-the-decision-gate-after-stage-2).

---

## 11. Schedule summary

The reference schedule shows the hardware work that would follow the software and bill of materials. The current scope is the first row.

| Month | Activity |
|---|---|
| 1-2 | Stage 0 calls for building the simulator, generating the synthetic dataset, training the CNN and finalising the BOM |
| 2-3 | Hardware arrives; bench assembly, collimation, motorised mounts, camera, control stack |
| 3-4 | Manual alignment baseline; computer vision pipeline |
| 4-5 | Controller deployed on live feed; closed-loop alignment |
| 5-6 | Autonomous operation, disturbance rejection, reproducibility runs |
| 6 | **Stage 1 go/no-go** |
| 7-12 | Stage 2: 20 channels, fast phase actuators, two-loop control, scaling study |
| 12 | **Decision gate** ([section 6](#6-the-decision-gate-after-stage-2)) |
| 13-24 | If continuing: siting, licensing, detailed design, procurement of long-lead items |
| 25-48 | Stage 3: array build-out, wakefield stage, inverse Compton, cryogenic target, commissioning |
| 49+ | Stage 4, per unit |

The 13-24 month band is the one most often left out of roadmaps of this kind. It contains no hardware and no experiment, and it is not optional.

---

## Open questions

- **Piezo fibre stretchers or electro-optic modulators for the stage 2 fast phase loop?** The choice determines the stage 3 combining architecture and the per-channel cost at 100 elements. Not resolvable until the stage 1 phase noise spectrum is measured.
- **Can the wakefield stage deliver the beam quality inverse Compton needs at 100 Hz**, or does the practical rep rate collapse towards single-shot? Rep rate is what makes the source useful to external users, and it is the single largest unknown in stage 3.
- **Hosted or standalone for stage 3?** The planning ranges are $19-43M hosted and $27-68M standalone, excluding the conventional linac fallback. Site-specific scope and quotes are needed; approaching candidate hosts is an information-gathering step, not a settled month-one cost decision.
- **Which stage 3 cost should guide the decision after stage 2?** [Section 7](#7-stage-3---100-beam-system-with-a-wakefield-stage) lists the wakefield stage ($3-6M) and the conventional GeV linac fallback ($25-60M) separately. The fallback alone is comparable to the $27-68M standalone budget. If the hosted project incurs the full fallback cost after trying the wakefield stage, its range rises from $19-43M to $44-103M ($19M + $25M to $43M + $60M). The ranges overlap, but the hosted upper estimate then exceeds the $68M standalone ceiling without the fallback. [Section 05](05-gamma-source.md) recommends assessing access to an existing facility for the initial measurement. Beam time remains uncosted and suitability is unverified. The linac fallback applies only if the wakefield stage falls short on beam quality or repetition rate.
- **Answered: 0.10 J per laser per pulse is above the estimated fibre limit.** [04-laser-array](04-laser-array.md) §2.4 works the B-integral and the facet-damage limit independently and both land near a ~0.6 mJ design estimate, roughly 100× below the reference case, and lengthening the compressed pulse does not rescue it. The recommendation is route (a), about 10,000-50,000 channels at ~1 mJ for 1-5 kW. The stage 2 to stage 3 hardware continuity is **not** broken by this - the bench is 5-10 fibre channels either way - and the case for stages 0-2 as control research is strengthened, because 10⁴ independent phases is the regime in which a learned controller stops being a convenience. [00-summary](00-summary.md) §3 records the decision to retain the reference case as an illustrative budget.
- **What is the minimum publishable control result?** The gate recommendation in [section 6](#6-the-decision-gate-after-stage-2) assumes stage 2 stands alone as a publication. That assumption is worth testing against a real venue early, because it is load-bearing for the "stop and publish" option.
- **Does the lithium-6 route deserve a roadmap of its own?** Its modelled output is far larger than the laser route's ([11-alternative-routes](11-alternative-routes.md)), but the neutron balance, leakage, outage plan and impacts are unassessed, and it has no staged plan.

---

*Previous: [08 Proof of Concept](08-proof-of-concept.md) · Next: [10 Economics](10-economics.md) · [Summary](00-summary.md) · [References](../references.md)*
