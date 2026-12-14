# High-power thin-disk laser frontier

Search window January 2024 through 25 November 2026. Older demonstrations appear only where they establish the baseline already used by the design.

## Which combinations have actually been demonstrated?

### Takeaway

Thin-disk amplifiers have substantiated the few-hundred-millijoule, kilohertz regime. The shorter-pulse literature makes post-compression credible, with distinct evidence limits for compressed energy, duration, duty and stability.

### Cited findings

| Evidence | Simultaneous operating point and measurement boundary |
|---|---|
| Current Dira 1000-1 vendor specification | The vendor gives 500 mJ and 500 W at 1 kHz, with minimum pulse duration ≤ 600 fs and M² ≤ 1.5. The 1,000 mJ and 1,000 W figures share an on-request footnote. The catalogue is primary evidence of an offer. It supplies no delivered-unit acceptance data for the 1 J option. [TRUMPF Dira technical data](https://www.trumpf-scientific-lasers.com/products/dira-series/) |
| Osolodkov et al., 2026, Dira 300-1 research demonstration | After grating compression, 310 mJ at 1 kHz, 250 mJ at 2 kHz and 150 mJ at 3 kHz. Those modes correspond to 310 W, 500 W and 450 W from energy × rate. Pulse durations were about 700 fs at 1 kHz and 650 fs at 2 and 3 kHz, with M² < 1.4 and pulse-to-pulse energy variation < 1% RMS. At 1 kHz the paper reports 0.26% RMS pulse-energy variation over 40 minutes and < 3 µrad RMS pointing variation per axis over 20 minutes. [Optics Express 34, 15953-15962, sections 2 and 3](https://doi.org/10.1364/OE.595511) |
| Liu et al., 2026, directly liquid-cooled Yb:YAG head | > 200 mJ at 1 kHz and 1.3 ps after grating compression, corresponding to > 200 W average optical output. Reported power stability was 0.55% RMS. This demonstrates a thermal-management option at the measured operating point. [Optics Letters 51, 4056](https://doi.org/10.1364/OL.605594) |
| Xu et al., 2024, multipass Yb:YAG amplifier | 1.075 kW at 800 kHz (1.34 mJ) and 6.26 ps, with M² < 1.51, at the amplifier output. The extraction efficiency was 54% at that setting and peaked at 57% at a different pump point. Both are optical-stage quantities. [High Power Laser Science and Engineering, section 3](https://doi.org/10.1017/hpl.2024.48) |

### Inferences

- Retain the 500 mJ, 1 kHz, 500 W reference calculation in [Summary §12](../../../he3/design/00-summary.md#12-intensity-temperature-and-the-commercial-ceiling) and [12 §4](../../../he3/design/12-intensity-limits.md#4-what-an-array-of-catalogue-hardware-reaches) as a vendor-supported nominal point. Amend the [catalogue table](../../../he3/design/12-intensity-limits.md#31-what-one-box-delivers) in a later design revision to show both members of the 1 J option pair, and qualify the option as vendor-stated.
- The Dira 300-1 data give [04 route (b)](../../../he3/design/04-laser-array.md#23-the-three-ways-out) a measured single-head comparator with stated test intervals. Its 39 mm output diameter (Gaussian 1/e², 1 kHz) is architecture-specific. The [12 array geometry](../../../he3/design/12-intensity-limits.md#41-the-geometry-closes-which-is-the-surprising-part) assumes 15 mm beamlets and needs an explicit optical plane and transport prescription before adopting another head. Stable pulse energy and pointing leave multi-head optical-carrier phase and timing unmeasured.

### Gaps

- No public acceptance test located for simultaneous 1 J, 1 kHz and ≤ 600 fs on a delivered Dira 1000-1 configuration. No directly comparable 100 Hz acceptance test located.
- Head-of-array and delivered-to-experiment power depend on additional compression, transport and combining losses. Independent records with different pulse widths or operating rates should stay out of a single row.

## What can post-compression deliver?

### Takeaway

The broadening measurement, compressed pulse duration and main-pulse energy must be recorded at the same operating point. Bench demonstrations improve the case for a separate post-compression stage.

### Cited findings

| Evidence | Compression boundary |
|---|---|
| Pfaff et al., 2023 baseline, Dira 1000-5 | The laser delivered 200 mJ at 5 kHz, below 500 fs. The multipass cell accepted up to 200 mJ and transmitted about 96%. Compression below 45 fs was demonstrated on an attenuated beam. Full-energy compression was identified as future work. [Optics Express 31, 22740-22756, sections 5 and 6](https://doi.org/10.1364/OE.494359) |
| Manz et al., 2025 | A Dira 1000-5 provided 10 mJ at 5 kHz to the broadening experiment. Argon-cell broadening and subsequent compression of the attenuated output gave 34 fs. The double-pass bulk experiment reached below 50 fs on attenuated output, with 85% optical efficiency of the multipass stage. [Optics Express 33, 24413-24428, conclusions](https://doi.org/10.1364/OE.561758) |
| Schönberg et al., 2025, folded multipass cell | The experiment post-compressed 8 mJ input pulses from 1 ps to 51 fs. The paper's 200 mJ compact configuration is a modelled scaling case. [Photonics Research 13, 761-771](https://doi.org/10.1364/PRJ.540977) |
| Barbiero et al., October 2025 conference digest | Reports sub-50 fs at kilohertz rates. The public abstract gives no paired energy or full-duty output value for that result. [Optica Laser Congress, ATu1A.3](https://doi.org/10.1364/ASSL.2025.ATu1A.3) |
| TRUMPF Herz, current vendor literature | The Herz 200 table lists maximum 200 mJ, up to 1 kW and minimum duration ≤ 40 fs for 500 fs inputs. Herz 400 is on request and lists 400 mJ, up to 400 W and ≤ 50 fs. The literature lists maxima and minima with no serialised acceptance test stating the output energy and pulse quality at every limit together. [Herz model data](https://www.trumpf-scientific-lasers.com/filestorage/TRUMPF_Master/Products/Lasers/Scientifical_lasers/TRUMPF-Scientific-Lasers-flyer-Herz.pdf) |
| Koltalo et al., November 2026, commercial Yb:YAG driver comparator | The final paper reports 12.5 mJ output at 6.2 fs and 1 kHz, or 12.5 W average. It reports 1.4 TW effective peak power and an 18 mJ input, equivalent to 12.5 / 18 ≈ 69% energy throughput. This is Yb-based post-compression evidence at lower energy than the route (b) reference. [Optics Letters 51, 6307-6310](https://doi.org/10.1364/OL.616464) |

### Inferences

- The component-market comparison in [12 §3](../../../he3/design/12-intensity-limits.md#3-the-commercial-laser-survey) could carry a separate source-plus-post-compressor row when the simultaneous delivered point is verified. The 500 mJ row should continue to use the as-specified pulse length in design comparisons.
- The [04 compressor and final optics](../../../he3/design/04-laser-array.md#43-the-compressor-and-the-final-optics) retain a separate qualification burden for phase, dispersion, spectral phase, thermal drift and the energy within the desired temporal pulse. Average optical power quoted at the broadener differs from compressed main-pulse power.

### Gaps

- This search did not identify a measured combination of 500 mJ delivered, 100 fs and kilohertz operation in a standard product. No measured phase-locking efficiency at 100 independent thin-disk channels was identified in the thin-disk papers.

## What moves the wall-plug, cooling and cost assumptions?

### Takeaway

Recent experiments support feasible component heat removal and quantify optical losses. A metered, full-system energy balance for the proposed unit and operating mode remains open.

### Cited findings

- Osolodkov et al. measured > 20% optical-to-optical efficiency before compression in the Dira 300-1 and 88% throughput in the grating compressor. The 3 kHz mode had lower maximum output than the 2 kHz mode due to increased thermal load. The system included active board temperature, pointing and pulse-energy control. [Optics Express 34, 15953-15962, section 2](https://doi.org/10.1364/OE.595511)
- The older 550 mJ research configuration stored that energy before compression and recompressed a fraction. The follow-on paper explicitly says it used pulsed pumping at 1 kHz. This empirical counterexample shows that kHz operation alone cannot identify a system's electrical waveform. [2021 Optica Laser Congress](https://doi.org/10.1364/ASSL.2021.AM2A.5), [2023 Optics Express 31, 22740-22756, section 2](https://doi.org/10.1364/OE.494359)
- TRUMPF publishes specifications and invites customers to request a quote. The product pages give neither a system price nor a priced integration package. [Dira product page](https://www.trumpf-scientific-lasers.com/products/dira-series/), [Herz product page](https://www.trumpf-scientific-lasers.com/products/herz-series/)

### Inferences

- [04 electrical supply](../../../he3/design/04-laser-array.md#45-electrical-supply-and-why-there-is-no-capacitor-bank) and [Summary §13](../../../he3/design/00-summary.md#13-neutron-free-routes-and-array-electrical-supply) should retain the 10 to 16.5% wall-plug range as an estimate and make pump mode conditional on the actual head. The gain lifetime permits continuous pumping in some architectures. Model-specific electrical measurements are needed to establish the waveform, peak demand and cabinet or service requirements. Compressor optical throughput, diode electrical efficiency, supporting loads and wall-plug performance have different measurement boundaries.
- The [09 Stage 3 reference budget](../../../he3/design/09-roadmap.md#the-array-reference-budget) and [10 budget](../../../he3/design/10-economics.md#1-budget-by-stage) remain planning figures. A commercial head and an add-on compressor do not establish integration cost, installed uptime or operating expenditure. No new purchase or programme architecture decision follows.
- None of these optical results changes the [canonical realistic He-3 production shortfall](../../../he3/design/03-feasibility.md#the-verdict-up-front) of 2.7 × 10¹¹. The advances remain relevant to standalone optical and civil experimental applications.

### Gaps

- No public evidence located for AC input, heat rejection, mains ripple or whole-chain wall-plug efficiency of an appropriate Dira 1000-1 and post-compressor package at project duty. No task-matched volume quote, annual availability figure or full-array thermal stability data was found.
