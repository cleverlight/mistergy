# Coherent beam combining

Search window 1 January 2024 to 25 November 2026. Earlier experiments are included where they identify the origin and limits of benchmarks already used in the design. The comparison concerns civil laboratory and industrial optics.

## Which demonstrations compare with the proposed array?

### Takeaway

XCAN is the closest measured fibre precedent for a many-channel tiled aperture. Its practical central-lobe fraction fell to around 40% at kilowatt-class operation, which makes the design's 60% assumption an engineering target with a downside case. The 107-beam result establishes phase control at that count for a low-power CW experiment.

### Cited findings

| Demonstration | Optical configuration | Relevant measured result |
|---|---|---|
| Ranély-Vergé-Dépré et al., online January 2025 | 61 independently amplified Yb fibre channels, ultrafast tiled aperture | About 50% of energy in the central lobe in practice, decreasing to around 40% at kilowatt-class operation, against an ideal up to 66% for the authors' geometry. A portion of the remaining power is distributed between discrete lobes in diffuse speckle. [High Power Laser Science and Engineering 12, e93, §2.2](https://doi.org/10.1017/hpl.2024.77) |
| Chang et al., December 2020, prior benchmark | 107 phase-modulated tiled CW fibre paths fed by a common source, with no second amplification in the separate paths | About 51.7 mW aggregate, 22.5% measured power in the focal bucket, 56.4% ideal bucket fraction, and about 40% measured-to-ideal ratio. Fringe contrast exceeded 96%, a different observable. [Photonics Research 8, 1943, §§2-3](https://doi.org/10.1364/PRJ.409788) |
| Q. Chang et al., May 2022, prior benchmark | 397 spatially modulated beamlets in an optical testbed, with applied phase noise sampled from a powered fibre amplifier | The authors report a 59.51% central-lobe fraction in the closed-loop test of spatially modulated beamlets. [Infrared and Laser Engineering 51, 20220276](https://doi.org/10.3788/IRLA20220276) |
| Shi et al., 2026 | Eight femtosecond Yb fibre amplifier paths, filled-aperture combination before a common compressor | Up to 1.18 kW compressed average, 1.18 mJ per pulse, 1 MHz and 270 fs. The paper reports approximately 89% combining efficiency at high pump power, down from above 93% at lower power. This is the useful-port combining efficiency of that architecture, measured separately from the compressor loss. [Chinese Physics B 35, 024210, §§2-3](https://doi.org/10.1088/1674-1056/ae1952) |
| Beam-shaping experiment, December 2025 | 61 spatially segmented beamlets emulated with a spatial light modulator | Demonstrated wavefront and focal-distribution shaping under known relative phases. The apparatus provides a geometry and sensing precedent with no measurement of independent high-power amplifier performance. [Communications Engineering, methods](https://doi.org/10.1038/s44172-025-00562-8) |

### Inferences

- Update the terminology in [12 open questions](../../../he3/design/12-intensity-limits.md#open-questions) and the [reference guide](../../../he3/references.md) to describe 107 as a dated low-power CW fibre phase-control benchmark. The 397-beamlet test shows why an unrestricted channel-count record is misleading. Quote fringe contrast, power in a specified bucket, and fraction of the geometry-specific ideal separately. The 22.5% / 56.4% ratio is about 40%, which accounts for the 107-path paper's two different percentages.
- In [04 §3.1](../../../he3/design/04-laser-array.md#31-tiled-aperture-versus-filled-aperture) and [04 open questions](../../../he3/design/04-laser-array.md#open-questions), use XCAN's reported 40% to 50% absolute central-lobe fraction as a measured downside comparator. The adopted aperture, observation bucket and per-channel errors would determine the actual design fraction. The 89% result measures a useful output port in a different optical topology.

### Gaps

The literature examined here leaves the global channel-count record across all architectures unresolved. The measured central-lobe fraction for an ultrafast tiled array at the proposed 10,000 to 50,000 fibre channels remains unknown. The largest reported array, the largest powered array and the largest temporally stacked pulse count can name different experiments.

## Does thin-disk phase locking transfer?

### Takeaway

There is already a low-output thin-disk phase-control precedent. The 100-channel thin-disk array and its assumed central-lobe efficiency remain unverified.

### Cited findings

Zwilich and Ewers phase-locked two multipass paths in 2020, one containing a thin-disk amplifier, with signal outputs below 100 mW. Their heterodyne experiment measured about λ/69 RMS in one test condition and associated much of the observed phase noise with mechanical vibration from disk cooling. [DLR author copy](https://elib.dlr.de/137093/), [OSA Continuum 3, 3176](https://doi.org/10.1364/OSAC.404658)

### Inferences

The statement in [12 open questions](../../../he3/design/12-intensity-limits.md#open-questions) that the evidence is exclusively fibre needs qualification. Low-output piston sensing and correction have been demonstrated on a thin-disk path. The result supports keeping cooling-driven mechanical phase noise in the budget alongside any slower thermal term. It supplies no measured array fill factor, timing stability or high-power combination efficiency for the [100-box scenario](../../../he3/design/12-intensity-limits.md#4-what-an-array-of-catalogue-hardware-reaches).

### Gaps

The 2024 to 2026 search located no public civil laboratory demonstration or vendor disclosure of an independently amplified ultrafast thin-disk array with a measured selected-lobe fraction under comparable operating conditions. A catalogue rating or a demonstration of one oscillator does not resolve that question.

## What changes in the ultrafast control and scaling evidence?

### Takeaway

Recent work separates carrier phase, envelope delay and pointing measurements in an operating kilowatt-class system. Temporal stacking also extends what one amplifier can extract. These results strengthen the research options while leaving the project's array-level compressor tolerances and diagnostics open.

### Cited findings

| Evidence | Boundary of the comparison |
|---|---|
| Shi et al. stabilised carrier phase, group delay and pointing on eight fibre amplifier paths. In their separate 12 h run at 1.12 kW compressed output, the measured RMS average-power instability was 0.32%. | The 12 h result is average-power stability at the stated operating point. It gives no per-channel residual-delay distribution or camera-only acquisition evidence for thousands of independently compressed channels. [Chinese Physics B 35, 024210, §3 and Fig. 4](https://doi.org/10.1088/1674-1056/ae1952) |
| Peng et al. produced 403 W combined output from two fibre amplifier channels. Spectral-phase correction reduced the compressed pulse duration from 488 fs to 260 fs and raised the fraction of energy in the main temporal peak from 65% to 92%. | This is a temporal-pulse-quality metric for one apparatus. It illustrates the importance of dispersion even after phase locking, without measuring differential compressor tolerances across a tiled array. [Frontiers of Optoelectronics 17, 3, Fig. 3](https://doi.org/10.1007/s12200-024-00107-5) |
| Rainville et al. measured up to 9.5 mJ extracted from one large-core fibre as an 81-pulse burst. After coherent temporal stacking and compression the authors report a 4.2 mJ pulse with a bandwidth-limited duration of 313 fs. | The 81 replicas are time slots in one amplifier. Neither the extracted burst energy nor its duration belongs in the design table as a delivered single-pulse result. The paper's compressed result is relevant to a different architecture from the conventional single-pulse channel. [Optica 11, 1540, abstract](https://doi.org/10.1364/OPTICA.533803) |
| Civan announced a Dynamic Beam Laser acquisition for University of Wisconsin-Madison additive manufacturing research in January 2025. | The manufacturer identifies this as an optical phased-array product. The announcement supplies commercial context for industrial spatial beam shaping and gives no independent ultrafast pulse, compressor or tiled-array qualification. [Civan delivery announcement](https://www.civanlasers.com/post/civan-lasers-provides-first-dynamic-beam-laser-for-lpbf-research-to-uw-madison), [manufacturer technology description](https://www.civanlasers.com/products) |
| Logantha et al. presented a broadband spatial and temporal combining programme at CLEO 2026. | The stated pulse energy, average power and duration are design goals. The conference abstract does not report those as a simultaneous measurement. [CLEO 2026, JTU.220](https://doi.org/10.1364/CLEO_AT.2026.JTU.220) |

### Inferences

- Use the 2024 stacking result to qualify the scope of the single-pulse limit in [04 §2.1](../../../he3/design/04-laser-array.md#21-the-number-that-does-not-work). It is evidence for evaluating a distinct architecture, with its own compression loss, temporal contrast, operating duty and cost. It does not justify setting a new per-channel reference energy.
- For the [04 §3.2 phase and delay budget](../../../he3/design/04-laser-array.md#32-what-phase-locking-actually-requires), separately report selected-lobe spatial yield, residual optical phase, envelope timing, and energy in the main temporal peak. The reference [phase and delay criteria](../../../he3/design/00-summary.md#10-phase-and-delay-criteria) should be assessed on the same basis. None of the cited power or contrast records is a proxy for all four metrics.

### Gaps

The search did not establish an allowable distribution of group-delay dispersion across the specified independently compressed array, a tested drift diagnostic at the proposed scale, or a wall-plug figure at the proposed duty. The thermal-correlation and vacuum-boundary items in [04 open questions](../../../he3/design/04-laser-array.md#open-questions) remain project-specific. The optical findings do not change the [canonical He-3 production assessment](../../../he3/design/03-feasibility.md#the-verdict-up-front).
