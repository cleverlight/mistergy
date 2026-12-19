# Mistergy

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

Two theoretical engineering programmes explore different uses of helium. One proposes a helium-cooled reactor. The other asks whether a laser array could make enough helium-3 to supply a fusion plant.

| Programme | Directory | What it is | Status |
|---|---|---|---|
| **VHTR** | [`vhtr/`](vhtr/README.md) | Helium-cooled, graphite-moderated Very High Temperature Reactor. TRISO fuel, direct Brayton cycle, 950 °C core outlet, grid AC in a 20 m cube. | Draft design, 13 sections |
| **He-3** | [`he3/`](he3/README.md) | A gamma-ray source and photonuclear instrument: a coherently combined laser array with AI-driven alignment, driving a wakefield accelerator and inverse Compton stage. Began as a helium-3 production scheme by photodisintegration; that mission has been assessed and reassigned. | Rescoped after feasibility assessment |

Alongside them, [`landscape/timeline.md`](landscape/timeline.md) forecasts when fission and fusion technologies will arrive, with a definition of commercial, sources and a test for each forecast. It is context for both programmes and not a design.

Each programme's front page shows a thumbnail of every drawing in that section. Each thumbnail links to the full sheet: [VHTR gallery](vhtr/README.md#drawings), [He-3 gallery](he3/README.md#drawings).

## Why these two sit in one repository

The VHTR is a proposed source of electricity and high-temperature heat. Its performance, safety case, costs and constructability remain open questions.

The [He-3 feasibility assessment](he3/design/03-feasibility.md) gives a negative result. At the canonical conditional rate of 67.8 ng/year, the laser route falls short of the lower target of 50 g/day by a factor of **2.7 × 10¹¹**. Even a deliberately optimistic conversion assumption leaves a **2.7 × 10⁹** shortfall. The project now focuses on a proposed photonuclear instrument.

The [alignment study](he3/design/08-proof-of-concept.md) calls for building a simulator, generating synthetic training data and training a network to estimate beam phases. The bill of materials still needs finalising. The bench specification and test criteria are for reference only.

The [primary deuterium-helium-3 reaction](he3/design/01-overview.md) yields charged particles. Side reactions in a real plasma can also produce neutrons. Fuel demand depends on a hypothetical power plant, and the work here establishes no current market for that scale of supply.

The [comparison of production routes](he3/design/11-alternative-routes.md) considers a separate irradiation target in a reactor of roughly the VHTR's size. Its conditional steady-state output is eight to nine orders of magnitude above the canonical conditional laser estimate. That comparison uses a different denominator from the production shortfall. The reactor design specifies low-lithium graphite to limit tritium production and has no such target or validated production model.

## Reading order

- New here, want the reactor: [`vhtr/design/00-summary.md`](vhtr/design/00-summary.md).
- New here, want the laser array: [`he3/design/00-summary.md`](he3/design/00-summary.md), then the feasibility assessment.
- Want to know what arrives when, and where effort could count: [`landscape/timeline.md`](landscape/timeline.md).
- Want to know whether any of this is real: [`he3/design/03-feasibility.md`](he3/design/03-feasibility.md) is the most sceptical document in the repository and the best test of the rest.

## Research status and limitations

The two programmes draw on evaluated nuclear data and published measurements. The [cross-section comparison](he3/design/02-nuclear-physics.md) illustrates the uncertainty. Two experiments report 0.80 and 2.26 mb at a mean photon energy of 26.5 MeV. Their beam responses differ. The rate model uses 1.3 mb as a working assumption. Neither integrated system has been validated.

Start with the [current citation dispositions](docstech/reports/citation-audit/dispositions.md) to see how the manuscript treats contested claims in the [historical register](docstech/reports/citation-audit/citation-audit.md). The [independent calculations](docstech/reports/rederivation-audit/audit.md) reproduce the production shortfall conditional on the modelled rate. The [literature survey](docstech/reports/literature-frontier/summary.md) identifies the evidence still needed.

Run `pnpm run lint` to parse the SVG files and `pnpm run test-jest` to check local links, structure, spelling, recognised arithmetic expressions and selected tables and chart scales. These checks cannot establish whether a source supports a claim or a physical model applies.

Licensed CC BY 4.0. See [LICENSE](LICENSE).
