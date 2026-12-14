# Independent rederivation audit

Baseline `ed841d42f778`, 25 November 2026. The [ranked findings](audit.md) summarise decision-relevant discrepancies. The files below cover the 30 design sections in the pinned tree. Each finding records which claims were checked and which remain open.

## Method

1. Read the section for values that drive a conclusion, set a system requirement or are reused elsewhere. Identify the quantity, units, reference conditions, denominator and relationship to the design summary. Treat assumptions, measurements, model predictions and proposed acceptance criteria according to their evidence.
2. Use first principles, independent published inputs, or both where feasible. Identify primary data close to each result. When the only available input is a project-specific design assumption, hold it fixed and state that agreement is conditional. For input values requiring measurement or simulation, explain why a closed-form check is insufficient. A benchmark can establish plausibility and cannot validate a different installation.
3. Compare against the pinned statement using signed difference, `100 × (recomputed - quoted) / quoted`, when the quantities share a nonzero denominator, units and basis. Use absolute units or percentage points where clearer. Retain important rounding and uncertainty. Keep the lower and upper production targets distinct, and identify the optimistic He-3 scenario explicitly.
4. Record **agree** at the quoted precision, **disagree within x%** for a quantified difference beyond rounding whose impact is small, **disagree** for a material inconsistency in arithmetic, units, basis or evidence, and **cannot derive** for claims that require missing assumptions, data, simulations or measurements. Some findings use **agree** with the exact deviation shown because the design stated an approximate value. The status applies to the specific check, which may be narrower than a headline claim.
5. Rank disagreements by what they could change: a design conclusion or safety margin, choice of instrument or investment, budget reconciliation, or interpretation of the record.

## Coverage limits

One file per section provides section coverage. The files record the scope and evidence of the checks rather than asserting validation of every line. Published constants, civilian engineering balances, software benchmarks and economic identities can be checked directly. Concept estimates without the pertinent inputs remain unresolved. Operational calculations for producing sensitive isotopes, developing radiation sources for that purpose, or engineering nuclear weapon-relevant systems are outside the audit. The feasibility verdict is reproduced as a ratio of the published aggregate output and target. The physical conversion model remains an input to that comparison.

## Section findings

### VHTR

- [Design Summary](findings/vhtr-00-summary.md)
- [01 · Design Overview](findings/vhtr-01-overview.md)
- [02 · Fuel Design](findings/vhtr-02-fuel.md)
- [03 · Core Design](findings/vhtr-03-core.md)
- [04 · Neutronics](findings/vhtr-04-neutronics.md)
- [05 · Thermal-Hydraulics](findings/vhtr-05-thermal-hydraulics.md)
- [06 · Materials](findings/vhtr-06-materials.md)
- [07 · Safety](findings/vhtr-07-safety.md)
- [08 · Power Conversion](findings/vhtr-08-power-conversion.md)
- [09 · Hydrogen Production](findings/vhtr-09-hydrogen.md)
- [10 · Fuel Cycle](findings/vhtr-10-fuel-cycle.md)
- [11 · Siting and Civil Layout](findings/vhtr-11-siting.md)
- [12 · Economics](findings/vhtr-12-economics.md)

### He-3

- [Design Summary](findings/he3-00-summary.md)
- [01 Overview](findings/he3-01-overview.md)
- [02 Nuclear Physics](findings/he3-02-nuclear-physics.md)
- [03 Feasibility Assessment](findings/he3-03-feasibility.md)
- [04 Laser Array](findings/he3-04-laser-array.md)
- [05 Gamma Source](findings/he3-05-gamma-source.md)
- [06 Target and Capture](findings/he3-06-target-and-capture.md)
- [07 AI Control](findings/he3-07-ai-control.md)
- [08 Proof of Concept](findings/he3-08-proof-of-concept.md)
- [09 Roadmap](findings/he3-09-roadmap.md)
- [10 Economics](findings/he3-10-economics.md)
- [11 Alternative Routes](findings/he3-11-alternative-routes.md)
- [12 Intensity Limits and the Commercial Laser Survey](findings/he3-12-intensity-limits.md)
- [13 Neutron-Free Routes](findings/he3-13-neutron-free-routes.md)
- [14 The Surviving Mission](findings/he3-14-surviving-mission.md)
- [15 Kilogram-Scale Closure](findings/he3-15-kilogram-scale-closure.md)
- [16 Hafnium Isomer Propulsion](findings/he3-16-hafnium-isomer-propulsion.md)
