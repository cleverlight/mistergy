# 10 · Fuel Cycle

## Enrichment Decision: LEU (< 5% ²³⁵U)

This concept specifies **low-enriched uranium** below 5% U-235. Enrichment and fabrication availability depend on fuel form, jurisdiction, safeguards, supplier qualification and capacity. The choice does not by itself establish a proliferation assessment or an available supply chain for the proposed fuel.

This is a binding constraint that shapes core and fuel design, not an optimization variable.

### What LEU Costs Us

The following trade-offs assume a comparison with fuel of higher enrichment within the low-enriched category. The 5% boundary is a project constraint.

- **Lower reactivity** per unit fuel mass — requires more fuel or a larger core for equivalent power and cycle length
- **Shorter burnup** per fuel cycle — LEU TRISO reaches criticality limits sooner
- **More frequent refuelling** (prismatic) or higher fuel throughput (pebble bed)
- **Larger core volume** to achieve the same k-effective with adequate shutdown margin

These are expected trade-offs that require a neutronics model for the specified core. Safeguards and proliferation implications need a separate assessment.

### What LEU Gives Us

- Potential access to established enrichment services, subject to jurisdiction, contract and fuel qualification
- Regulatory, safeguards and export requirements depend on the material, facility and jurisdiction
- Enrichment alone does not determine material attractiveness or proliferation risk

## Fuel Form

TRISO particles in a graphite matrix are the proposed fuel form. The SiC coating is intended as a fission-product barrier in qualified fuel designs; it does not establish this design's fuel performance or qualify a SiC turbine component (see §08).

## Sweating the Fuel: High Burnup Strategy

The goal is to extract maximum energy from every fuel load — minimising fuel throughput, spent fuel volume, and cost per kWh generated. This is an explicit design principle, not an optimisation afterthought.

### Target Burnup

Irradiation and safety-test results exist for specific TRISO fuel designs. They do not qualify the proposed kernel, coating, compact, graphite, burnup or operating conditions.

| Evidence | Scope |
|---|---|
| US AGR irradiation and post-irradiation tests | UCO and UO₂ fuel variants, with specified irradiation and heating conditions; not a qualification of this concept |
| Historical HTGR fuel experience | Different fuel designs, materials and operating conditions; not transferable without analysis |

**Target discharge burnup: 80-100 GWd/tHM.** This is an unverified target. The required fissile loading, cycle length, power distribution, coating performance and fuel qualification have not been demonstrated for LEU at < 5% enrichment. No comparative claim about LWR fuel is made.

### Multi-Batch Fuel Management

In a prismatic core, fuel blocks remain in fixed positions between outages. Single-batch operation — fresh fuel in, all fuel out at end of cycle — wastes reactivity and produces uneven burnup across the core.

Multi-batch management reshuffles blocks at each outage:

```
  Fresh fuel   →  Zone A  →  Zone B  →  Zone C  →  Discharge
  (outermost        (high flux)          (lower flux)
   or innermost,
   depending on
   zone design)
```

At each outage, the highest-burnup blocks (Zone C) are discharged. Others shift inward or outward. Fresh blocks fill the vacated positions. This:

- Flattens the radial and axial power profile across the cycle
- Allows every block to approach the 80–100 GWd/tHM target before discharge
- Reduces peak-to-average power ratio → lower peak fuel temperature → more margin

A 6–10 batch scheme is the baseline (see §04 neutronics). More batches push average discharge burnup closer to the target and reduce per-batch reactivity swing, at the cost of more fuel management complexity at outages.

### Cycle Length

**Refuelling interval: 12 months** is an operating assumption. Fuel handling, outages, discharge criteria and on-site inventory depend on a fuel-cycle and facility design.

With a 12-month interval and 6–10 batches, each batch would nominally remain in-core for 6–10 years. Achievable burnup depends on fissile loading, power density, fuel performance and operating history. A full neutronics and fuel-performance analysis is required; feasibility is unknown.

The proposed refuelling schedule has not been reconciled with turbine maintenance, fuel handling, inspection or outage duration.

## Spent Fuel: A Manageable Waste Form

### Spent Fuel Isotopic Composition

Spent-fuel composition depends on fuel loading, irradiation history and discharge burnup. The following draft composition estimates are not supported by a depletion calculation and are withdrawn pending one.

Residual uranium, plutonium, minor actinides and fission-product inventories are unknown for this concept. They require a depletion calculation with a specified fuel loading, neutron spectrum, power history and discharge point. Release to the compact and coolant also requires fuel-specific modelling and tests.

### Proliferation Assessment of Spent TRISO Fuel

The safeguards and proliferation properties of spent fuel require a material-flow and facility-specific assessment. The following points are design considerations, not a conclusion:

1. **Isotopic composition:** Plutonium isotope fractions have not been calculated for this fuel cycle. No material classification or weapon-usability conclusion is made.

2. **Physical form:** Coating and compact geometry may affect material access and processing, but the design has no process-resistance analysis. No IAEA classification of this spent fuel is asserted.

No comparative proliferation-risk conclusion is supported.

### Annual Removal Model

The annual removal proposal is not established. On-site inventory, safeguards accounting, transport and receiving-facility arrangements require a licensed fuel-handling and storage design.

### TRISO Spent Fuel as a Waste Form

- Some fission products may remain in intact coatings; release depends on isotope and conditions
- Decay heat, waste classification and storage configuration require analysis
- Reprocessing and waste-form claims require a process-specific assessment
- Conditioning, packaging and disposal requirements are undetermined

No disposal route has been selected. Interim storage, conditioning, transport and repository acceptance remain open.

Spent-fuel volume per unit energy has not been calculated or compared on a common system boundary.

### The Graphite Waste Stream

The graphite moderator is a potential additional waste stream. Its activation and waste properties depend on graphite composition, fluence, operating history and jurisdiction:

- **Activation products:** may include ¹⁴C from nitrogen and oxygen reactions and ³H; inventories require a neutron activation calculation
- Waste classification is jurisdiction-specific and requires an activity and waste-acceptance assessment
- **Irradiation damage:** neutron displacement can change graphite properties; stored energy and its relevance require material-specific assessment

Waste quantities, packaging, classification and any separation of fuel and reflector blocks are unresolved. No comparison of graphite mass per unit power or disposal burden has been calculated.

Waste classification and any separation during refuelling depend on handling, activation and disposal requirements and are unresolved.

## Fresh Fuel Supply Chain

LEU TRISO fabrication requires:
1. UO₂ kernel production from standard UF₆ feedstock (≤ 5% enriched)
2. Fluidized-bed chemical vapour deposition (FBCVD) of PyC and SiC coatings
3. Overcoating and compaction into fuel compacts (prismatic) or graphite matrix pebbles

TRISO fabrication has been demonstrated in specific programmes. Supplier capacity, licensing, safeguards, fuel specification compatibility and production scale for this design have not been established.

## Open Questions

- [ ] Confirm discharge burnup via neutronics calculation (§04): is 80–100 GWd/tHM achievable with LEU at 4.8% and 12-month cycles?
- [ ] Number of batches within the 6–10 range: optimise for burnup vs. fuel management complexity
- [ ] Spent fuel transport packaging: what container standard applies to TRISO spent fuel blocks for annual removal?
- [ ] Minor actinide inventory: quantify Am/Cm/Np per discharge batch for waste classification purposes

---

*Previous: [09 · Hydrogen Production](09-hydrogen.md) | Next: [11 · Siting](11-siting.md)*
