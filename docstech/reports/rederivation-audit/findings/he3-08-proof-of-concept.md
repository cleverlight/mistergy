# He-3 08 - Proof of concept

Baseline [proof of concept](../../../../he3/design/08-proof-of-concept.md), §§2.3, 3.3, 5 and 7. [Audit method](../README.md).

| Design claim | Independent check | Result |
|---|---|---|
| 19.3 µm finest fringe (§2.3) | For two input directions separated by D/f in the paraxial limit, the transverse wave-vector difference is 2πD/(λf). The spatial period is 2π divided by that difference. The three design inputs give 19.3125 µm. | **Agree**, +0.065%. This is an ideal spatial period, conditional on the largest projected baseline along the measured direction. |
| 4.9 to 8.0 pixels per fringe, roughly 2.0 mm and 100 fringes per crop (§3.3) | Divide 19.3125 µm by the stated pixel pitches to get 4.952 to 8.047 pixels. At 3.9 µm/px, 512 pixels span 1.9968 mm or 103.4 periods. | **Agree** within 1.1% for sampling and 3.4% for the approximate fringe count. Sampling alone does not establish usable contrast or phase accuracy. |
| 10 Hz target, 20-30 Hz achievable (§3.3) | Reciprocals give 100 ms, 50 ms and 33.3 ms frame intervals, respectively. The claim depends on measured end-to-end latency, integration dead time, scheduling variation and any compute overlap. | **Cannot derive** actual throughput or jitter from nominal timing. The target is a criterion. |
| $16,700 reference hardware, $3,300 headroom (§5) | Sum the ten row totals as $12,200 + $2,500 + $2,000. Replace the $5,000 source line with the $5,200 reference substitute to obtain $16,900 and $3,100 headroom in that case. | **Agree** on both variants and the standard headroom. The $16,700 heading uses the reference rows. The numbers are budget assumptions pending a quote. |
| 0.943 visibility for a 2:1 intensity ratio (§7) | Add and subtract the two field amplitudes, square each extremum and form their difference over their sum. This reduces to 2√2/3 = 0.942809 for parallel polarisation and perfect coherence. | **Agree**, -0.020%. It is an ideal amplitude-imbalance result. |
| 4/5 reference reproducibility threshold (§7) | The threshold is an observed success fraction of 0.8. Five independent trials give a very wide exact 95% binomial interval, approximately 0.284 to 0.995 for four successes. | **Agree** as an acceptance count. It would be weak evidence of reliability at a specified population success rate. |

The synthetic-data deliverable can validate performance under its specified data generator. The reference bench's recovery, stability, timing and temperature claims require measurements. The [original ResNet paper](https://openaccess.thecvf.com/content_cvpr_2016/html/He_Deep_Residual_Learning_CVPR_2016_paper.html) supports the architecture lineage and reports results on its vision tasks.
