# Citation and figure traceability audit

This audit covers **30 design sections** at Mistergy revision `c505211374eb`. It traces quoted quantities to summary entries, local derivations, scenario assumptions or published sources and records where the trail breaks. Source checks closed on 25 November 2026 UTC. All 82 central values in the He-4 cross-section plot match the pinned EXFOR records. The audit also found a VHTR cost calculation that fails to reconcile, a He-3 diagram whose bars disagree with its scale, and facility descriptions that conflict with the operators' documentation. [He-4 plot audit](findings/he3-02-nuclear-physics.md#exfor-and-plot), [VHTR economics](findings/vhtr-12-economics.md), [He-3 energy-flow diagram](findings/he3-03-feasibility.md#diagram-comparison), [gamma-source findings](findings/he3-05-gamma-source.md)

Current corrective actions for the historical register are mapped in [citation dispositions](dispositions.md). The original classifications remain in [the register](citation-audit.md).

| Report | What it contains |
|---|---|
| [Citation register](citation-audit.md) | Source checks with design locations, evidence and verified, unverifiable or wrong dispositions. |
| [Figure trace matrix](figure-trace-matrix.md) | A map of drawing comparisons and numeric line ledgers for all 30 sections. |
| [Evidence briefs](../evidence-briefs/index.md) | Recommendations for the open VHTR neutronics validation and the He-4 measurement review. |

## How the evidence was checked

The audit inventoried named sources, facilities, products and datasets, along with implicit attributions where the design relied on them. It checked source identity against publisher records, official facility or manufacturer material and underlying data where accessible. The evidence column states which claim the source supports and records unresolved access or provenance. Verification of a quoted specification or a measured value in a reference case does not extend to the proposed design's performance. Repeated claims can share an entry. The total counts entries in the register, including its VHTR bibliography cross-check.

Numeric ledgers start with a broad search for lines containing quantities, ranges, units and arithmetic. They preserve the occurrence's design line and attach a source trail to the corresponding summary, calculation, figure or source group. The manual findings mark checked agreements and discrepancies. A literal summary match is a lead for contextual review, and repeated numbers can refer to different operating cases. Source searches also surface unsourced estimates and uncertainty about what a figure measures. The matrix links each section's full ledger and drawing comparison.

## Independently reproduced checks

For VHTR mature-case economics, the published design assumptions of $180M capital, a 0.08386 capital-recovery factor and 483,552 MWh annual generation give **about $31.2/MWh in capital recovery**. The displayed term is $26/MWh. Substituting the reproduced term alone moves the displayed levelised cost from about $42/MWh to about $47/MWh. The source leaves the difference unexplained. [VHTR economics audit](findings/vhtr-12-economics.md)

The He-4 survey reproduces the two central values of **0.80 and 2.26 mb at an effective 26.5 MeV**. Their spread remains a disagreement between experiments. The feasibility assessment uses 1.3 mb as a working input. Substituting 2.26 mb with the other inputs fixed gives a canonical realistic shortfall of **1.55 × 10¹¹**. The status of the production endpoint remains unchanged. [Nuclear physics audit](findings/he3-02-nuclear-physics.md), [measurement brief](../evidence-briefs/he4-cross-section-spread.md)

The He-3 gamma-source section describes HIgS and the current ELI-NP VEGA design as linac-based. The facility references describe storage rings in both cases, and the earlier ELI-NP EuroGammaS design explains the linac reference. Separately, the energy-flow sheet's 5 kW bar ends at about x=1137 on a scale that places 5 kW near x=858. Its data labels and bar positions need to be checked independently. [Facility citation checks](citation-audit.md#he-3-sections-00-to-08), [energy-flow diagram audit](findings/he3-03-feasibility.md#diagram-comparison)

## Coverage and limits

The ledgers are inventories of numeric candidate lines, so some rows contain identifiers, dates or examples and others contain several quantities. Candidate detection does not guarantee capture of every number written in words. Topic-level trails and literal matches mark source leads. Some local design estimates lack measurements or quotations, and some primary articles are accessible only through metadata or exchange records. The audit records those limits at the relevant entries. It preserves unresolved differences and supplies evidence for later corrections, without a new physics model, procurement check or validation campaign.
