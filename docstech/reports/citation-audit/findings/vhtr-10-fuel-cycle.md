# VHTR 10 · Fuel Cycle

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/10-fuel-cycle.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The design target of 80-100 GWd/tHM, the batch count and the annual visit match the summary. Heritage numbers mix irradiation maxima, design targets and lifetime fuel burnup, and need the exact campaign and fuel form.
- Reconciliation with §§04 and 12 is open. A ~3.3 t HM core at 130 MW(th) implies ~39 MW(th)/tHM, above §04's 15-25 MW(th)/tHM assumption. At steady-state, the same power, 92% capacity factor and ~0.41 t HM annual reload imply ~106 GWd/tHM; the printed burnup target therefore depends on which power and fuel accounting assumptions are used.
- The spent-fuel inventory and asserted isotope fractions are draft estimates pending a design-specific depletion calculation. The safeguards wording is wrong: the IAEA safeguards glossary treats ordinary separated plutonium compositions as direct-use material. Material form alters handling and processing, but does not support the draft's categorical suitability claim or a formal TRISO exemption.
- §10 describes roughly one batch onsite and disposal at each visit. §11 allows a two-year storage buffer and says the preceding batch is collected at the next visit. These can be operational scenarios, but the limit and sequence need an explicit basis.
- Dry storage, radiological characterisation and transport approval remain subject to design-specific package, heat and dose analysis. Generic safety guidance cannot confirm the particular arrangements.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 3-25, 153 | LEU <5% terminology | wrong | The 5% cutoff is this project's conventional-feed specification. DOE describes HALEU within low-enriched fuel above conventional commercial enrichment. This is a project choice, not general LEU nomenclature. [DOE HALEU explanation](https://www.energy.gov/ne/articles/what-high-assay-low-enriched-uranium-haleu) |
| 41-42 | AVR/THTR and HTR-10 burnup heritage | unverifiable | The operator's design paper documents HTR-10's design basis; the equivalence of nominal/design and achieved campaign-average burnup is unsupported. No named AVR/THTR irradiation dataset accompanies their shared range. [Tsinghua design paper](https://www.gen-4.org/gif/upload/docs/application/pdf/2022-11/the-design-features-of-the-htr-10_2002_nuclear-engineering-and-design.pdf) |
| 43 | NRC/BWXT ~170 GWd/tHM | unverifiable | AGR-1 verifies high-burnup UCO irradiation under its own conditions. Licensing scope and the claimed precise supplier provenance are not given. [AGR-1 publication](https://www.sciencedirect.com/science/article/pii/S0029549315004136), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 99, 113 | IAEA safeguards classification | wrong | The safeguards glossary defines direct-use material by use without transmutation or further enrichment and treats ordinary plutonium compositions accordingly. It does not adopt the draft's dismissal of reactor-grade material. [IAEA Safeguards Glossary, direct-use material](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB2003_web.pdf) |
| 115 | IAEA formal recognition of TRISO intrinsic resistance | unverifiable | Physical handling is distinct from the formal safeguards category. No identified IAEA finding supports the precise claim. [IAEA Safeguards Glossary](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB2003_web.pdf) |
| 163 | Unspecified spent-fuel transport standards | unverifiable | This is an open question. SSR-6 design approval requirements are relevant, with national implementation and applicable packaging still to determine. [IAEA SSR-6 Rev. 2 approval requirements](https://nucleus.iaea.org/sites/nss-oui/Published%20Chunks/m_b03c4897-38e3-41f4-a2d4-f3670bd8b300/c_0f85e17d-9cad-40ab-86cf-0cd3ee837dff__1_0.Html) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 3 | ## Enrichment Decision: LEU (< 5% ²³⁵U) | Local numerical context or label. Canonical or external derivation not established. |
| 5 | This design uses low-enriched uranium - below the 5% threshold that can be handled by the existing global enrichment and fuel fabrication infrastructure. The rationale is explicit: if this reactor type is to become widespread, it cannot depend on a material that creates proliferation risk or requires special-access supply chains. | S76,107; design procurement constraint vs public low-enriched uranium definition |
| 11 | Compared to HALEU (5-20%), LEU means: | S76,107; design procurement constraint vs public low-enriched uranium definition |
| 41 | AVR / THTR (Germany)  /  ~80-100 GWd/tHM | S108 with external burnup references and technologies cited below |
| 42 | HTR-10 (China)  /  ~80 GWd/tHM | S108 with external burnup references and technologies cited below |
| 43 | NRC-qualified US TRISO (BWXT)  /  ~170 GWd/tHM (irradiation test) | S108 with external burnup references and technologies cited below |
| 45 | Target discharge burnup: 80-100 GWd/tHM. This is achievable with LEU at < 5% enrichment and proven TRISO coating performance. It represents roughly 2× the discharge burnup of a typical LWR fuel assembly. | S108 with external burnup references and technologies cited below |
| 64 | Allows every block to approach the 80-100 GWd/tHM target before discharge | S107-111 and §04; local batch model, fuel feasibility not demonstrated |
| 67 | A 6-10 batch scheme is the baseline (see §04 neutronics). More batches push average discharge burnup closer to the target and reduce per-batch reactivity swing, at the cost of more fuel management complexity at outages. | S107-111 and §04; local batch model, fuel feasibility not demonstrated |
| 71 | Refuelling interval: 12 months - fixed by the annual site visit model. Each visit inserts a fresh batch and removes the discharged batch. The reactor does not accumulate spent fuel on site beyond the current discharge batch. | S107-111 and §04; local batch model, fuel feasibility not demonstrated |
| 73 | With a 12-month interval and 6-10 batch management, each fuel batch spends 6-10 years in the core before discharge. The exact discharge burnup achieved depends on the fissile loading and power density - this requires a full neutronics calculation (§04) to confirm. Preliminary estimate: 80-100 GWd/tHM is achievable at reasonable power density with LEU at 4.8% enrichment. | S107-111 and §04; local batch model, fuel feasibility not demonstrated |
| 81 | At 80-100 GWd/tHM discharge burnup in a thermal graphite-moderated spectrum, the spent fuel contains: | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 84 | U-238: largely intact (~99% remains - only a small fraction is transmuted) | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 85 | U-235: mostly burned; a small residual remains (~5-10% of original loading) | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 86 | U-236: minor activation product, not fissile | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 88 | Plutonium - inevitable in any uranium reactor; U-238 neutron capture always produces Pu-239. Net inventory at discharge is approximately 4-8 kg per tonne of heavy metal. High burnup fissions much of the early-cycle Pu in-situ, reducing the net inventory compared to a lightly-irradiated core. | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 90 | Approximate isotopic split at 80-100 GWd/tHM: | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 94 | Pu-239  /  ~45-50%  /  Fissile; the weapons-relevant fraction | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 95 | Pu-240  /  ~30-35%  /  Spontaneous fission source - the proliferation barrier | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 96 | Pu-241  /  ~10-15%  /  Fissile; decays to Am-241 (t½ = 14.4 yr) | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 97 | Pu-242  /  ~5-10%  /  Non-fissile, long-lived | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 99 | This is firmly reactor-grade plutonium. The IAEA classification requires >93% Pu-239 for weapons-grade material. Pu-240 emits spontaneous fission neutrons that cause pre-initiation (fizzle) in simple weapon designs - the reason reactor-grade plutonium is considered essentially unusable for first-generation weapons without sophisticated implosion engineering beyond most actors' reach. | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 102 | Np-237, Am-241, Am-243, Cm-244: produced by successive neutron captures | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 103 | These dominate repository dose after ~1,000 years | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 107 | Fission products - retained within TRISO coatings under normal burnup conditions: Cs-137, Sr-90 (30-yr half-lives, dominant short-to-medium term heat source), Kr-85, I-129, Tc-99. | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 113 | Isotopic quality: The Pu-240 content (~30-35%) makes the material unsuitable for reliable weapons without sophisticated implosion designs. The IAEA classifies material of this composition as requiring substantial further processing before it is of direct weapons concern. | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 115 | Physical form: Extracting plutonium from TRISO spent fuel requires breaking the SiC coating layer on millions of sub-millimetre particles, dissolving the UO₂ kernels, and running a chemical separation. The SiC layer is specifically designed to resist chemical attack. This is far more difficult than reprocessing LWR spent fuel rods, which can be dissolved directly. The IAEA formally recognises TRISO spent fuel as having high intrinsic proliferation resistance. | Design depletion/SNF estimates and external IAEA attribution; not in summary |
| 121 | Spent fuel is removed at every 12-month refuelling visit - it does not accumulate on site. This limits the at-any-time on-site inventory to approximately one batch, keeps safeguards accounting straightforward, and allows central facility storage and monitoring. The annual service model is a natural fit with international safeguards frameworks. | S109 and §11; storage residence/contingency discrepancy |
| 132 | At 80-100 GWd/tHM discharge burnup, the spent fuel volume per unit energy generated is substantially lower than LEU LWR fuel at ~45-55 GWd/tHM. | S109 and §11; storage residence/contingency discrepancy |
| 138 | Activated: primarily ¹⁴C (t½ = 5,730 yr) from ¹⁴N(n,p)¹⁴C and ¹⁷O(n,α)¹⁴C reactions, and ³H (tritium, t½ = 12.3 yr) | S109 and §11; storage residence/contingency discrepancy |
| 153 | UO₂ kernel production from standard UF₆ feedstock (≤ 5% enriched) | S107-110 with generic fabrication/supply and transport references |
| 161 | Confirm discharge burnup via neutronics calculation (§04): is 80-100 GWd/tHM achievable with LEU at 4.8% and 12-month cycles? | S107-110 with generic fabrication/supply and transport references |
| 162 | Number of batches within the 6-10 range: optimise for burnup vs. fuel management complexity | S107-110 with generic fabrication/supply and transport references |

## Figure trace

This section has no linked SVG. Inline sketches or show-your-work blocks begin at lines 53. Their quantitative labels are included in the line ledger.
