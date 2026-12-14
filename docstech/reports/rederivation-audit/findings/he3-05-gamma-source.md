# He-3 05 gamma source

Baseline: [Section 05](../../../../he3/design/05-gamma-source.md), opening and §§2-8, at `ed841d42f778`.

| Claim | Independent check | Disposition |
|---|---|---|
| 1.204 eV optical photon at 1.03 µm in §2.1 | In SI units hc/λ = (6.62607015 × 10⁻³⁴ J s)(299,792,458 m/s) ÷ (1.03 × 10⁻⁶ m). Dividing by 1.602176634 × 10⁻¹⁹ J/eV gives 1.203730 eV (-0.022%). [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure). | Agree |
| §3 groups HIγS and the ELI-NP Gamma Beam System as operating linac examples | HIγS uses a storage-ring free-electron laser, with an injector linac in the accelerator chain. VEGA is a distinct linac-based facility and its operator's November 2026 notice reports progress implementing its Gamma Beam System. [TUNL facilities](https://tunl.duke.edu/research/our-facilities), [ELI-NP Gamma System](https://www.eli-np.ro/gsd_second.php), [ELI-NP November 2026 status](https://www.eli-np.ro/117-article.html). | Disagree with architecture grouping. The VEGA design envelope is not demonstrated operating performance |
| Inverse Compton scattering is an established experimental source class | The NewSUBARU beamline experimental paper provides a further demonstration of the class distinct from the proposed facility. [NewSUBARU beamline development and measurements](https://doi.org/10.1038/s41598-019-54862-z). | Agree on existence of an experimental analogue |
| §4.3 calls the fibre-array repetition rate essentially unlimited | Any pulse train obeys average power = pulse energy × repetition rate. At fixed useful pulse energy and finite thermal handling, the repetition rate has a finite ceiling, even if combining or downstream subsystems limit first. The XCAN experimental team uses pulse-train shaping expressly to balance peak and average operation. [XCAN pulse-train experiments](https://www.cambridge.org/core/journals/high-power-laser-science-and-engineering/article/tailoring-coherent-beam-combined-laser-pulse-trains-for-high-peak-and-average-power-applications/D29713CE0C40D45A6E480501A48C251D). | Disagree with unqualified wording. Cannot derive a project-specific ceiling from the analogy |

## Coverage limits

Beam and radiation-source operating parameters, flux, spectral bandwidth, conversion, overlap, source geometry and shielding were outside the numerical scope. Facility evidence establishes the source class and the difference between demonstrated and planned performance. It provides no operating validation for the proposed facility.
