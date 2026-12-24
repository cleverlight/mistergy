# 12 · Economics

## Design Thesis

This section is an internal scenario model, not a vendor-backed estimate or a demonstrated cost advantage. It assumes a direct helium Brayton cycle and air-cooled heat rejection, which omit a steam-water power cycle and its associated systems. Licensing, safety classification, confinement requirements, site works, qualification, financing and supply-chain costs remain uncertain. No cost saving is established by the concept alone.

The economic objective is firm, low-carbon electricity. Competitiveness against other generation technologies has not been established; the comparisons below are illustrative assumptions and are not used to validate the cost model.

### Terminology

This section uses standard power-industry cost terminology:

- **FOAK** — First-Of-A-Kind: the first unit built, carrying full development, licensing, and engineering costs.
- **NOAK**: Nth-Of-A-Kind, a hypothetical later unit after design, supply chain and licensing maturity. This model does not establish when or whether that state is reached.
- **LCOE** — Levelized Cost of Electricity: the all-in cost per MWh over the plant's lifetime, including capital recovery, fuel, operations, and decommissioning. The standard metric for comparing generation technologies.
- **WACC** — Weighted Average Cost of Capital: the blended financing rate (debt + equity) used to discount future cash flows.
- **BOP** — Balance of Plant: all systems outside the nuclear island and power conversion — instrumentation, electrical distribution, site services.

## Proposed Cycle Differences

| System | Present in Conventional PWR | Impact |
|---|---|---|
| Steam generators (2–4 units) | Yes — major cost item | Eliminated by direct Brayton |
| Steam condenser | Yes | Not part of the proposed direct Brayton cycle |
| Cooling towers / circulating-water system | Common in water-cooled steam plants | Air-cooled precooler proposed; site-specific output and water use remain unassessed |
| Feedwater system (pumps, heaters, deaerator) | Yes | No water in cycle |
| Moisture separator reheaters | Yes | No wet steam |
| Containment or confinement | Plant and licensing dependent | [Vented confinement](07-safety.md#confinement-approach) is proposed; building classification and licensing basis are unresolved |
| Emergency core cooling (ECCS) | Design dependent | No water-based ECCS is proposed; accident response has not been demonstrated |
| Emergency power | Design dependent | Safety-related loads and backup-power requirements remain to be determined |
| Secondary loop piping | Yes | No secondary loop |
| Intermediate heat exchanger | Steam generators transfer heat to the secondary circuit | No intermediate heat exchanger in the proposed direct cycle |
| Cooling water supply infrastructure | Design dependent | Air cooling avoids a power-cycle cooling-water supply; hydrogen production and site services may require water |

These differences describe the proposed cycle arrangement. They do not establish a quantified reduction in plant cost or safety-system scope.

## Capital Cost Estimate

The table shows three hypothetical configurations: a first unit at 850 °C with a nickel-alloy turbine, a first unit at 950 °C with a CMC turbine concept, and a later 950 °C unit. The entries are unquoted planning assumptions. All use ~130 MW(th) input and assumed cycle outputs; detailed design, supplier quotations, site scope, licensing basis and contingency method are absent.

### Component Breakdown

| Component | FOAK 850 °C ($M) | FOAK 950 °C ($M) | NOAK 950 °C ($M) | Notes |
|---|---|---|---|---|
| **Nuclear island** | | | | *Same scope assumed across the three variants* |
| Reactor pressure vessel | 15 | 15 | 12 | 4 MPa → ~65 mm wall |
| Graphite core & reflector | 30 | 30 | 25 | ~200 t IG-110, low-Li, TPMS |
| Control rods, drives, internals | 13 | 13 | 10 | |
| Helium systems | 8 | 8 | 7 | |
| *Nuclear island subtotal* | *66* | *66* | *54* | |
| **Power conversion** | | | | *Turbine and recuperator allowances vary between the first units* |
| Gas turbine / compressor | 18 | 30 | 22 | 850 °C nickel-alloy and 950 °C CMC concepts; unquoted |
| Generator & electrical | 10 | 10 | 8 | |
| Recuperator (PCHE) | 10 | 15 | 12 | FOAK 850 °C: 316H SS (hot side ~540 °C); 950 °C: Alloy 617 |
| Air-cooled precooler | 8 | 8 | 6 | |
| *Power conversion subtotal* | *46* | *63* | *48* | |
| **Civil** | | | | |
| Below-grade cavity (modular pre-cast) | 10 | 10 | 8 | Pre-cast segments; see §11 |
| Confinement building | 12 | 12 | 10 | |
| RCCS structure, site works, grid | 14 | 14 | 11 | |
| *Civil subtotal* | *36* | *36* | *29* | |
| **BOP & I&C** | 20 | 20 | 18 | |
| **Initial fuel load** | 33 | 33 | 28 | ~3.3 t HM TRISO |
| **Indirect** | | | | |
| Engineering & design | 25 | 25 | 5 | |
| Licensing & regulatory | 35 | 35 | 5 | |
| Project management & commissioning | 25 | 25 | 13 | |
| *Indirect subtotal* | *85* | *85* | *23* | |
| **Contingency** | 40 (14%) | 46 (15%) | 18 (9%) | Approximate percentages of the subtotal before contingency |
| | | | | |
| **Total capital** | **~326** | **~349** | **~218** | |
| **Net output (MWe)** | **~55** | **~60** | **~60** | Same thermal power; efficiency differs |
| **$/kW(e)** | **~5,900** | **~5,800** | **~3,600** | |

The confinement building line has not been re-estimated for the larger building of at least 20 m × 20 m in plan ([§11](11-siting.md#above-grade-surface-expression)). The building vent, filter and sealed cooling ducts are not costed; the cost lines are unchanged.

These totals are arithmetic sums of the assumed line items. They do not establish that either configuration can be procured at these values or that the turbine at 850 °C is qualified for the stated helium service.

### Mature Fleet Scenario (assumed 50th+ unit)

The mature-fleet case assumes $180 million capital and 60 MW(e) net output, or $3,000/kW(e). The additional reduction to $2,500/kW(e) has no supporting cost breakdown and is withdrawn.

## Fuel Cost

### TRISO Fabrication

The proposed burnup and fuel price assumptions do not establish a fuel cost advantage over conventional UO₂. Burnup, enrichment, fabrication scope and waste costs have not been compared on a common basis.

| Parameter | Value |
|---|---|
| Initial core load | ~3.3 t HM (6–10 batches, all loaded) |
| Annual reload | ~0.41 t HM (one batch per 12-month cycle) |
| Current-cost sensitivity input | $20,000-40,000/kg(U), unverified and not a supplier quotation |
| Scaled-cost sensitivity input | $5,000-10,000/kg(U), unverified planning range |
| Estimate used for FOAK and NOAK cases | $10,000/kg(U), a scenario input |
| Annual reload mass | ~0.41 t HM, a fuel-cycle assumption; see [reload and burnup](#reload-and-burnup) |
| Annual fuel cost at $10,000/kg(U) | ~$4.1M for FOAK and NOAK cases |
| Annual fuel cost in mature-fleet case | $3.5M, a separate scenario input |
| Fuel cost at $20,000-40,000/kg(U) for 0.41 t/year | ~$8.2-16.4M/year, unverified price sensitivity |
| Fuel cost at $5,000-10,000/kg(U) for 0.41 t/year | ~$2.05-4.1M/year, unverified price sensitivity |
| Fuel cost per MWh at $4.1M/year | ~$9.25/MWh at 443,256 MWh/year; ~$8.48/MWh at 483,552 MWh/year |
| Fuel cost per MWh at $3.5M/year | ~$7.24/MWh at 483,552 MWh/year |

The assumed prices cover a wide range. A comparison with conventional fuel would also need the same fuel-cycle boundary, burnup and price year. This model cannot establish parity.

### Reload and Burnup

The ~0.41 t HM annual reload and the 80-100 GWd/tHM burnup target do not agree at every power. At the 92% capacity factor used here:

| Thermal power | Energy per year | Burnup implied by 0.41 t/year |
|---|---|---|
| 100 MW(th) | 100 × 365 × 0.92 = 33,580 MWd | ~82 GWd/tHM |
| ~130 MW(th), the cost cases | 130 × 365 × 0.92 = 43,654 MWd | ~106 GWd/tHM |

The second figure is above the target. The mismatch is open: neither the reload nor any cost figure is changed here.

## Operating Cost

### Staffing

The following staffing counts are scenario inputs. The concept has no operating, security, maintenance or licensing study that establishes staffing levels:

| Function | People | Frequency |
|---|---|---|
| Control room monitoring | 5–10 | Continuous (potentially remote) |
| Annual refuelling campaign | 20–30 | 2–4 weeks per year |
| Periodic maintenance & inspection | 5–10 | As scheduled |

The scenario assumes $4 million annual staffing cost. No comparison with conventional plant staffing is made.

### Total O&M

Divide each annual cost in dollars by 443,256 MWh at 55 MW(e) or 483,552 MWh at 60 MW(e), using the generation assumptions below.

| Item | Annual cost ($M) | 55 MW(e) ($/MWh) | 60 MW(e) ($/MWh) |
|---|---|---|---|
| Staffing | 4 | 9.02 | 8.27 |
| Maintenance & consumables | 1.5 | 3.38 | 3.10 |
| Insurance & fees | 1 | 2.26 | 2.07 |
| **Total fixed O&M** | **6.5** | **14.66** | **13.44** |

The $6.5 million listed total is a FOAK scenario input. The NOAK case uses $5 million and the mature-fleet case uses $4.5 million. These assumptions do not have a staffing or maintenance study behind them.

## LCOE (Levelized Cost of Electricity)

### Assumptions

| Parameter | Value |
|---|---|
| Discount rate (WACC) | 8% |
| Plant life | 40 years |
| Capacity factor | 92% assumed, including refuelling and other downtime |
| Annual generation at 55 MW(e) | 443,256 MWh (55 × 8,760 × 0.92) |
| Annual generation at 60 MW(e) | 483,552 MWh (60 × 8,760 × 0.92) |
| Capital recovery factor | 0.08 / (1 - 1.08^-40) = 0.08386016150058534 |
| Decommissioning provision | $2/MWh, a scenario input |

### LCOE Breakdown

| Component | FOAK 850 °C ($/MWh) | FOAK 950 °C ($/MWh) | NOAK ($/MWh) | Mature Fleet ($/MWh) |
|---|---|---|---|---|
| Capital recovery | 61.68 | 60.53 | 37.81 | 31.22 |
| Fuel | 9.25 | 8.48 | 8.48 | 7.24 |
| O&M | 14.66 | 13.44 | 10.34 | 9.31 |
| Decommissioning provision | 2.00 | 2.00 | 2.00 | 2.00 |
| **Scenario total LCOE** | **87.59** | **84.45** | **58.63** | **49.76** |

Calculation: annualised capital = capital × 0.08 / (1 - 1.08^-40); each annual cost is divided by generation; the $2/MWh decommissioning provision is then added. For example, the mature case is ($180m × 0.08 / (1 - 1.08^-40) + $3.5m + $4.5m) / 483,552 MWh + $2/MWh = $49.76/MWh. Totals are rounded to two decimal places after calculation. These values are scenario outputs, not forecasts or market quotes.

### Comparison to Alternatives

| Source | LCOE ($/MWh) | Firm 24/7? | Notes |
|---|---|---|---|
| **This design (FOAK 850 °C)** | **87.59** | Assumed | 55 MW(e), 92% capacity factor |
| **This design (FOAK 950 °C)** | **84.45** | Assumed | 60 MW(e), 92% capacity factor |
| **This design (NOAK)** | **58.63** | Assumed | $218m capital, $4.1m fuel, $5m O&M |
| **This design (mature fleet)** | **49.76** | Assumed | $180m capital, $3.5m fuel, $4.5m O&M |
| Other generation technologies | Not compared | Not assessed | Common geography, price year, financing and system boundary not established |

No competitiveness conclusion follows from this internal scenario model. A comparison would require normalised external cost data and a common financing, location, system and reliability basis.

## Multi-Unit Site Economics

Replication could allow shared site infrastructure, but the proposed savings, staffing reduction and outage profile have no costed four-unit layout or operating model. The previously stated cluster totals are withdrawn. A shared-site case remains unquantified.

## Potential Cost Drivers

Three factors could affect future cost, but the design has no learning or supply-chain cost model:

### 1. Factory Learning Curve

The 20 m envelope is a target. Factory assembly, repeat-unit scope, site-specific engineering and design changes have not been costed. No generic learning rate is applied to this design.

### 2. TRISO Supply Chain Scale-Up

TRISO fuel price ranges are unverified sensitivities, not current market quotations or scale projections. Their arithmetic is listed in the fuel-cost table above; the proposed burnup does not establish cost parity.

### 3. Ceramic Blisk Maturation

CMC shroud production in aircraft engines does not establish the cost or production learning for a rotating reactor blisk. No price, qualification path or fleet learning case is available.

## Key Sensitivities and Uncertainties

| Item | Uncertainty | Impact on $/kW(e) | Notes |
|---|---|---|---|
| Ceramic blisk cost | Unknown | Not calculated | No supplier quotation or qualified design |
| TRISO at scale | Unknown | Price sensitivity in fuel section | No supplier quotation or production cost model |
| Regulatory timeline | Unknown | Not calculated | Licensing basis and schedule are undefined |
| Factory learning rate | Unknown | Not calculated | No design-specific learning model |
| Capacity factor | Assumed at 92% | Requires site and outage model | Refuelling and availability are not validated |
| Discount rate | Scenario sensitivity at 4%, 5% and 8% | Recalculated below | No financing offer is represented |

### Financing Note

The 4% and 5% values below are sensitivities, not available financing offers. They keep the 40-year life, 92% capacity factor and all non-capital cost assumptions unchanged. The 8% case is the base ledger above.

| Discount rate | FOAK 850 °C | FOAK 950 °C | NOAK | Mature fleet |
|---|---:|---:|---:|---:|
| 4% | $63.07/MWh | $60.39/MWh | $43.60/MWh | $37.35/MWh |
| 5% | $68.78/MWh | $65.98/MWh | $47.09/MWh | $40.24/MWh |
| 8% | $87.59/MWh | $84.45/MWh | $58.63/MWh | $49.76/MWh |

## Economic Summary

| Metric | FOAK 850 °C | FOAK 950 °C | NOAK | Mature Fleet |
|---|---|---|---|---|
| Capital cost | ~$326M | ~$349M | ~$218M | ~$180M |
| Net output (MWe) | ~55 | ~60 | ~60 | ~60 |
| $/kW(e) | ~5,900 | ~5,800 | ~3,600 | ~3,000 |
| LCOE scenario | $87.59/MWh | $84.45/MWh | $58.63/MWh | $49.76/MWh |
| Annual fuel cost | ~$4.1M | ~$4.1M | ~$4.1M | ~$3.5M |
| Annual O&M | ~$6.5M | ~$6.5M | ~$5M | ~$4.5M |

These results are scenario arithmetic only. The design's neutronics, thermal hydraulics, fuel qualification, safety case, licensing path, buildability and operating performance remain unresolved; the physics and manufacturing challenges are not established as solved.

---

*Previous: [11 · Siting](11-siting.md) · [References](../references.md)*
