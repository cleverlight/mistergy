# He-3 Programme - 10 Economics

This section estimates programme costs and compares them with the modelled helium-3 output. The output and cost figures are conditional calculations, not vendor quotes or market prices. It also sketches a possible scientific-instrument case for a gamma source and considers the alignment-control work separately. Every stage 3 and stage 4 cost is an unquoted planning estimate, and the proposed product-market assumptions are not validated.

---

## 1. Budget by stage

Stages 0 to 2 are taken from the originating concept note and survive largely intact, because their costs were realistic. Stages 3 and 4 do not survive, because the note costed the accelerator as an optical component and did not cost the facility at all. See [09-roadmap](09-roadmap.md) for what each stage delivers.

The planned proof of concept is limited to stage 0. It calls for building the simulator, generating a synthetic training set, training the network and finalising the bill of materials. Stage 1 and the later hardware stages are costed as a reference path.

| Stage | Hardware | Personnel | Other | **Total** | Status of the estimate |
|---|---|---|---|---|---|
| **0** Simulation, training and bill of materials | $0 | folded into the reference stage 1 estimate | $0 | **staff time only** | Concept note, retained. Open-source tooling throughout |
| **1** Reference proof-of-concept bench, 10 beams | $16.7k (ten-source allowance; about $16.9k split-seed) | $150k (1 FTE × 6 mo) | $3k misc | **~$170k** | **Corrected.** Concept note said ~$12k; its rows sum to $12,200 and omit fine phase actuation. Itemised estimate in [08-proof-of-concept](08-proof-of-concept.md) §5 |
| **2** 20-beam prototype | $25k | $300k (2 FTE × 6 mo) | - | **~$325k** | Concept note, retained |
| **3** 100 beams + wakefield stage, hosted | $7-14M | $6-12M | hosted fit-out $2-5M, licensing $2-6M, cryogenic target $1-3M, diagnostics $1-3M | **$19-43M** | Reconciled to [09-roadmap](09-roadmap.md); excludes the conventional linac fallback |
| **3** 100 beams + wakefield stage, standalone | $7-14M | $6-12M | new facility $10-30M, licensing $2-6M, cryogenic target $1-3M, diagnostics $1-3M | **$27-68M** | Reconciled to [09-roadmap](09-roadmap.md); excludes the conventional linac fallback |
| **4** 500-beam production system | - | - | - | **$60-200M** | **Corrected.** Concept note said $1.5M per unit. Placeholder awaiting costing |

**Reference cost through stage 2: roughly $495,000 over about a year.** That path would deliver the alignment controller, the scaling law and two or three papers.

### Why stage 3 moved by an order of magnitude

The concept note's $3.075M for the 100-beam stage broke down as $1.9M of optics and integration, $500k for a "Compton backscatter converter", and $675k of personnel. The optics figure is the right order. The other two are not.

- **The converter is a GeV-class particle accelerator.** Reaching the approximately 20.635 MeV stationary-target photon threshold by inverse Compton scattering off 1.03 µm light requires an electron beam at about **1.06 GeV**, and about 1.21 GeV for the 26-28 MeV measurement region ([00-summary](00-summary.md), [05-gamma-source](05-gamma-source.md)). The 20.578 MeV figure is the neutron separation energy before recoil. A wakefield stage is a proposed accelerator concept, not a demonstrated cost reduction for this system.
- **Nothing was costed for the facility.** A GeV electron beam, a photon field above 20 MeV and the photoneutrons that come with it need a shielded vault, interlocks, area monitoring, a beam dump, a radiation protection programme and a licence. The 12-24 months allowed for licensing before construction are an unverified planning assumption. The wakefield approach does not reduce any of these. Its share of the capital has not been established by a quotation, and it is one reason [09-roadmap](09-roadmap.md) puts a decision gate in front of stage 3 rather than a milestone.
- **Three FTE for 18 months does not staff a facility.** Health physics, accelerator operations and cryogenics are additional to the optical and software team, and they are continuing costs, not build costs.

**The stage 3 and stage 4 totals are planning ranges, not cost floors.** They use a $4-8M array allowance for the originating reference case of 100-500 channels at 0.10 J each. [04-laser-array](04-laser-array.md) §2.4 rejects that as a fibre architecture - 0.10 J in 100 fs is roughly 100× beyond fibre chirped-pulse amplification, with the B-integral and facet-damage limits landing near a ~0.6 mJ ceiling independently - and recommends about **10,000-50,000 channels at ~1 mJ** instead, at the same 1-5 kW total average power. **Nothing in the helium-3 verdict moves**, because that rests on average power and average power is identical in both cases. The capital allowance for that recommended architecture is not established by these estimates. [00-summary](00-summary.md) §3 records the decision to retain the reference case for budget comparisons. Stage 3 totals include the array, wakefield stage, facility scope, licensing, target, diagnostics and personnel; they exclude the conventional linac fallback and any alternative accelerator. The standalone row replaces the hosted fit-out with a new facility allowance. These categories are additive planning allowances, not overlapping quotes.

The largest listed facility cost lever in stage 3 is whether it is hosted at an existing accelerator facility (fit-out, $2-5M) or built standalone (new vault, $10-30M). The stage 3 totals are $19-43M hosted and $27-68M standalone. These ranges do not establish a fourfold cost difference or a month-one decision; facility suitability, scope and cost need site-specific assessment.

---

## 2. Cost per gram of helium-3

This is the calculation the programme exists to justify, so it is worked in full.

### 2.1 The reference price

GAO reports a 2011 allocation price of $1,000 per litre for commercial and nonfederal customers. One litre of helium-3 gas at 0 °C and 101.325 kPa contains:

- n = PV/RT = (101,325 × 1.0 × 10⁻³) / (8.314 × 273.15) = **0.0446 mol**
- mass = 0.0446 × 3.016 g/mol = **0.135 g per litre**

| Historical allocation price | Implied price per gram at the stated gas conditions |
|---|---|
| $1,000 per litre, commercial and nonfederal allocation in 2011 | ~$7,400/g |

GAO's [2011 report, table 3](https://www.gao.gov/assets/gao-11-472.pdf#page=19) documents a historical US commercial price, not the present global price, current supply or market size. The figure is included only as a dated comparison point. This analysis does not establish a current helium-3 market price.

### 2.2 The output, at the ceiling and in reality

From [00-summary](00-summary.md), for the full 500-element array at 5 kW average power:

| Case | Assumption | Output |
|---|---|---|
| **Ceiling** | 100% of laser power converted to threshold-energy gammas **and** 100% of those gammas causing a reaction | 1.52 × 10¹⁵ reactions/s = 0.656 mg/day = **0.240 g/yr** |
| **Canonical conditional** | Inverse Compton conversion ~10⁻⁴, target reacting fraction 2.83 × 10⁻³ for liquid helium-4 over a metre | 2.83 × 10⁻⁷ of the ceiling: 4.29 × 10⁸ reactions/s = **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)** |

The ceiling is not an estimate of output. It is a floor on the impossibility: a bound that cannot be exceeded no matter how good the engineering gets, because it already assumes every efficiency in the chain is unity.

### 2.3 The annualised cost

| Parameter | Value |
|---|---|
| Discount rate | 8% |
| Facility life | 20 years |
| Capital recovery factor | 0.08 / (1 - 1.08⁻²⁰) = **0.1019** |

These illustrative annualised-cost cases are separate sensitivity points, not a recosting of stage 4. The $30M low-capital case is a counterfactual below the current $60-200M stage 4 planning range; no connection between those totals has been established.

Three capital sensitivity cases:

| Case | Capital | Annual operating | Annualised total | **Cost per gram at the CEILING** |
|---|---|---|---|---|
| Low | $30M | $3M | $6.06M/yr | **~$25M per gram** |
| Central | $100M | $5M | $15.2M/yr | **~$63M per gram** |
| High | $200M | $8M | $28.4M/yr | **~$118M per gram** |

### 2.4 The verdict

> **At the model's idealised ceiling, the facility scenarios imply $25 million to $118 million per gram. This is thousands of times the historical 2011 commercial price reported by GAO, but no current market-price comparison is established.** The comparison is illustrative; the ceiling uses the separation-energy scale rather than a recoil-corrected photon energy.

At the canonical conditional rate, 2.83 × 10⁻⁷ of the idealised ceiling, the same facility scenarios produce **6.78 × 10⁻⁸ g/yr (67.8 ng/yr)**. Dividing the annualised costs by this output gives about $8.9 × 10¹³ to $4.2 × 10¹⁴ per gram under the stated scenario assumptions. This is a ratio of modelled costs to modelled output, not a sale price or a market valuation.

The present output ratio is 2.83 × 10⁻⁷ of the idealised ceiling. Earlier calculations used the target shortfall as a fraction of the ceiling, which is not the right denominator ([00-summary](00-summary.md) §4.2). The arithmetic is included so that the scenario can be checked; no current commodity-market conclusion follows from it.

### 2.5 Why this does not improve with engineering

The instinct on seeing a cost like that is to assume a learning curve fixes it. It does not, and the reason is worth stating precisely, because it is the difference between a hard problem and a closed one.

The shortfall lives in three multipliers, and two of them are already pinned against their physical ceilings in the calculation above:

| Multiplier | Current | Physical ceiling | Headroom |
|---|---|---|---|
| Laser to threshold-energy gammas | ~10⁻⁴ | 1 | 10⁴, and unreachable |
| Fraction of gammas reacting in the target | 2.83 × 10⁻³ (liquid He-4, 1 m) | 1 | ~350, and a 3.5 m liquid helium path would buy only the first factor of 3.5 |
| Array average power | 1-5 kW | no physical limit, only an economic one | this is the only term with real headroom |

The ceiling calculation in [section 2.3](#23-the-annualised-cost) already sets the first two to unity. **Everything left over has to come from array power**, and the requirement is stark: 50 g/day needs **381 MW** of gamma power absorbed in the target, and 100 g/day needs **762 MW** ([00-summary](00-summary.md)). Two ways of feeling that number:

- At an assumed 1% laser-to-gamma efficiency and perfect absorption, 381 MW of absorbed gamma power requires about **38 GW** of average laser output. Applying an illustrative fibre laser cost of $50 per watt of optical output gives roughly **$2 trillion** for the lasers alone, before the accelerator, facility or electricity costs.
- At the *canonical conditional* efficiencies (10⁻⁴ conversion, 2.83 × 10⁻³ absorption), 381 MW absorbed requires 381 × 10⁶ / (10⁻⁴ × 2.83 × 10⁻³) = **1.35 × 10¹⁵ W**, or about 1,350 TW of average laser power under these assumptions. No global-generation comparison is made here.

Two statements need separating. At a fixed 5 kW, energy conservation alone caps output at 0.240 g/yr, a factor of 7.6 × 10⁴ short of 50 g/day, whatever the technology. The 38 GW and 1,350 TW figures are conditional: they are the power needed under the efficiencies assumed for each, not thermodynamic results. The comparison in [section 3](#3-the-comparison-the-lithium-6-route) is not "a better version of the same idea"; it is a different physical mechanism with an entirely different energy budget.

### 2.6 Two commercial targets from the concept note, withdrawn

| Target as stated | Actual | Disposition |
|---|---|---|
| "Cost per He-3: < $100 per gram (target for commercial viability)" | $25-118M/g at the ceiling | **Withdrawn.** Wrong by six orders of magnitude at the most generous reading |
| "Power efficiency: >1% He-3 atoms per incident hard X-ray photon" | 2.83 × 10⁻³, i.e. 0.28%, for liquid helium-4 over a metre; 1% would need a 3.5 m liquid helium path | **Withdrawn as stated.** Replace with a measured absorption fraction against the target geometry actually built |
| "He-3 supply is the missing piece for fusion energy. Solving this unlocks a multi-billion-dollar market" | The present helium-3 commodity market size is not established here | **Withdrawn as a market claim.** The potential fusion demand is a separate scenario and does not establish commodity revenue. |

Retiring these matters more than it might appear. A stage 3 or stage 4 decision taken against a "$100 per gram" success metric is a decision taken against a target the present model does not approach. The revised stage 3 planning range is $19-68M, excluding the conventional linac fallback.

---

## 3. The comparison: the lithium-6 route

[Section 11](11-alternative-routes.md) treats the lithium-6 route as a candidate for further assessment. The output and costs below depend on unverified assumptions about neutron capture, tritium retention and recovery, host facilities and licensing.

### 3.1 The yield

In a 100 MW(th) VHTR of the kind specified in [`../../vhtr/design/00-summary.md`](../../vhtr/design/00-summary.md): 3.12 × 10¹⁸ fissions/s giving 7.58 × 10¹⁸ neutrons/s, of which 1% captured on lithium-6 yields 3.97 mol of tritium per year and, at steady state, **12.0 g/yr of helium-3**; at 5% capture, 19.9 mol and **59.9 g/yr**.

Two features of that number are easy to miss:

- **It is a steady-state figure.** Tritium decays to helium-3 with a 12.32-year half-life, so the yield equals the tritium production rate only once the held inventory has saturated. Inventory at steady state is N = P/λ with λ = ln2 / 12.32 yr = 0.0563/yr, giving **213 g of tritium** at 1% capture and **1,067 g** at 5%. Reaching half the steady-state yield takes one half-life, about 12 years; reaching 90% takes about 41 years. **The lithium route has a decade-scale ramp**, which is a working-capital problem rather than a physics one, and it is a real cost that belongs in any honest comparison.
- **That inventory bears on licensing.** At 9.6 kCi per gram, 213 g of tritium is roughly 2 MCi and 1,067 g is roughly 10 MCi. This is a substantial inventory to license. No licensing assessment has been made, so whether the inventory or the reactor dominates the regulatory work is not established.

### 3.2 The economic structure, which is the actual point

| | Laser photodisintegration, stage 4 | Li-6 breeding in a 100 MW(th) VHTR |
|---|---|---|
| Canonical conditional output | 6.78 × 10⁻⁸ g/yr (68 ng/yr) | 12-60 g/yr at steady state |
| Ceiling output | 0.240 g/yr | - |
| Capital chargeable to helium-3 | **all of it**, $60-200M stage 4 planning range | **scenario only**: tritium extraction and handling, ~$20-60M placeholder |
| Capital assumed paid for by another revenue stream | none | the reactor, ~$326M, assumed repaid by electricity sales |
| Revenue assumed independently of helium-3 | gamma beam-time funding is unestablished | ~$18.5M/yr in the scenario: 47 MW(e), 90% capacity factor and assumed $50/MWh sale price |
| Marginal annual cost of the isotope | $6-28M/yr | order $10-15M/yr for a single unit |
| Modelled cost per gram | $25-118M at the idealised ceiling; ~10¹⁴ at the canonical conditional output | order $10⁵-10⁶ for one unit and order $10⁵ for a fleet under placeholder costs |
| Ratio to the historical 2011 commercial-price reference | thousands-fold at the idealised ceiling; no current price comparison | not established; modelled costs and historical allocations are not current market data |
| Improves with scale? | output rises with array power, but 50 g/day needs at least 381 MW absorbed | yes in the scenario, which assumes a largely fixed extraction plant |
| Maturity | concept | reaction established; reactor modification and capture yield unvalidated |

**The electricity line is a revenue scenario, not a measured sale.** It assumes 47 MW(e), a 90% capacity factor and $50/MWh from [11-alternative-routes](11-alternative-routes.md) §2.7. The [VHTR first-of-a-kind (FOAK) 850 °C scenario](../../vhtr/design/12-economics.md#lcoe-breakdown) gives a modelled levelised cost of electricity of $87.59/MWh at an 8% discount rate. Whether the assumed sale price or generation applies to a modified plant has not been established.

**The structural difference is the scenario being compared.** The laser route assigns its modelled facility cost to a very small modelled product output. The lithium route assumes target assemblies are added to a reactor that is already funded for electricity production. The allocation depends on that assumed project boundary; neither the modified reactor economics nor its licensing path has been independently costed here.

### 3.3 The marginal cost, worked

Indicative, with wide error bars and awaiting proper costing:

| Term | Single 100 MW(th) unit | Ten-unit fleet, 1 GW(th) |
|---|---|---|
| Tritium extraction and handling plant, annualised at 0.1019 | ~$4M/yr on $40M | ~$8M/yr on $80M, shared |
| Plant operating cost | ~$5M/yr | ~$12M/yr |
| Lithium-bearing target assemblies and hot cell work | ~$3M/yr | ~$25M/yr |
| Generation lost to the reactivity penalty (1-4% of ~$18.5M/yr per unit) | ~$0.5M/yr | ~$5M/yr |
| **Total marginal cost** | **~$12.5M/yr** | **~$50M/yr** |
| Output at 1% capture | 12.0 g/yr | 120 g/yr |
| Output at 5% capture | 59.9 g/yr | 599 g/yr |
| **Cost per gram, 1% capture** | **~$1.0M** | **~$420k** |
| **Cost per gram, 5% capture** | **~$210k** | **~$84k** |

The lithium route's modelled cost per gram is high relative to the dated 2011 allocation price, but the present commodity price and the route's costs are both unverified. The model shows sensitivity to assumed capture fraction and fleet size; it does not establish economic viability.

The lithium scenario could also model tritium sale, but the ~$30,000/g figure has no pinned seller, transaction or date in this document and is not used as a market price. Any revenue from sale is excluded until supported by a current quote and an applicable offtake path.

### 3.4 The scale of the real problem

Neither route solves helium-3 supply for a hypothetical D-³He fusion economy, and the arithmetic is worth working rather than gesturing at. A D-³He plant consumes of order **90 kg of helium-3 per GWe-year** ([01-overview](01-overview.md) §1.4, [00-summary](00-summary.md) §8), so the unit of demand is not "tonnes per year" in the abstract but 90,000 grams per gigawatt-electric per year:

| Capture fraction | Yield per 100 MW(th) unit | Units needed per GWe-year | Reactor thermal capacity |
|---|---|---|---|
| 1% | 12.0 g/yr | **~7,500** | 750 GW(th) |
| 5% | 59.9 g/yr | **~1,500** | 150 GW(th) |

Under the stated yield assumptions, one gigawatt-electric D-³He plant would require 1,500 to 7,500 100 MW(th) reactor-equivalents for helium-3 production. This is arithmetic scale comparison, not a deployment forecast; the capture and reactor-modification assumptions have not been validated. The 5% case is especially uncertain because [11-alternative-routes](11-alternative-routes.md) identifies a reactivity penalty.

The calculation assumes those reactors would be built and operated for another purpose. It does not show that they exist at the required locations or could accept the proposed modification.

That is an order-of-magnitude illustration rather than a projection. This document does not establish current helium-3 consumption by neutron detection, cryogenics or other segments, so it makes no market-size claim for the modelled 12-60 g/yr output.

---

## 4. The honest business case: the gamma source

Strip the helium-3 mission out and stage 3 is intended to build a **quasi-monochromatic photon source in the 10-30 MeV range**. It is a research-instrument concept; delivered flux, footprint, customer demand and commercial case have not been demonstrated. See [05-gamma-source](05-gamma-source.md) for the physics model.

### 4.1 The customers

| Application | Who buys | What they buy | Market character |
|---|---|---|---|
| **Photonuclear cross-section measurement** | National laboratories, nuclear data evaluation programmes, astrophysics groups | Beam time | Competitively allocated, usually free at the point of use and funded by a host agency. Revenue is an operating grant, not a sale |
| **Nuclear resonance fluorescence assay** | Potential safeguards and waste-characterisation users | Research or instrument use, uncosted | Potential application; no buyer evidence, throughput study or fleet requirement is cited |
| **Medical isotope production** | Radiopharmacy supply chain | Production, uncosted | ¹⁰⁰Mo(γ,n)⁹⁹Mo has been studied as a production route; this document does not establish commercial use, revenue or suitability of this source |
| **Photofission research and safeguards** | Research institutes, safeguards agencies | Beam time | Small and academic |

### 4.2 The market character, and why it matters

**This is instrument sales and beam time, not commodity supply.** That distinction changes the shape of the business completely:

- Revenue is lumpy and relationship-driven, not volumetric. There is no price per unit that scales.
- Relevant gamma-beam facilities exist, but the available material here does not establish a global facility count, a fleet-size requirement or market demand. A wakefield-driven source would need to demonstrate beam performance and facility footprint before comparison.
- The buyer is usually a government agency on a multi-year procurement cycle, which means long sales cycles and no ability to grow into demand.

### 4.3 What would have to be true for it to pay back

Stated as conditions rather than projections, because none of them has been tested:

1. **The rep rate has to hold.** A single-shot wakefield source is a physics experiment; a 100 Hz one is an instrument. This is the single largest technical unknown in stage 3 and it is binary for the business case.
2. **The compact form factor has to be worth paying for.** If the source costs the same as a conventional linac and delivers less flux, the footprint advantage does not close a sale.
3. **The market has to absorb two to four systems a year.** At an assumed $15-30M per system and a 30-40% gross margin, simple multiplication gives $9-48M/yr of gross profit. Against the $19-68M stage 3 planning range, this implies an arithmetic span of about 0.4-7.6 years, before operating costs, financing, development overruns, sales costs or the time needed to reach those sales. These are unvalidated assumptions, not a payback forecast. The available facility count does not establish demand at two to four systems per year.
4. **Or the NRF assay application finds an agency buyer with a fleet requirement**, in which case the volume assumption becomes defensible and the business case changes character entirely.

**The honest read: the gamma source is a credible scientific instrument and a marginal business.** It should be funded as scientific infrastructure, on the strength of the measurements it enables, unless and until condition 4 turns out to be true. A programme that raises money against condition 3 without testing it is raising money against a hope.

### 4.4 What the source produces that helium-3 production does not

The canonical model gives **4.29 × 10⁸ reactions per second**. A measurement proposal would need a demonstrated signal above background, a quantified uncertainty budget and evidence of demand for beam time.

---

## 5. The value of the control technology on its own

The alignment controller is the highest-confidence asset in the programme, and it is worth separating from everything above because **its value does not depend on any nuclear claim being true.**

### 5.1 Why the confidence is high

- The planned simulator would generate synthetic data for training the phase-prediction network. The bill of materials for the reference bench still needs finalising. The controller itself is software, with no manufacturing cost, supply chain or unit economics.
- The reference bench demonstration is estimated at **$16,700 of hardware on the original ten-source allowance** (about $16,900 with one seed split ten ways) and **one FTE for six months** ([08-proof-of-concept](08-proof-of-concept.md) §5).
- The applications exist and are funded today, independently of this programme.
- Success is unambiguous and measurable: the criteria in [09-roadmap](09-roadmap.md) are numeric.

### 5.2 Where it applies

| Domain | Why coherent array alignment matters there |
|---|---|
| Directed energy | Fibre coherent beam combining at the 100 kW class is an active procurement area; phase and alignment control is the core problem |
| Free-space optical communication | Ground-to-satellite links use transmit arrays and must compensate atmospheric turbulence in real time |
| Laser-driven inertial fusion | Successor concepts to flashlamp glass lasers use diode and fibre arrays at high repetition rate, which is precisely the ICAN and XCAN rationale |
| Laser material processing, lidar, laser propulsion | Any application where many modest emitters must behave as one aperture |

### 5.3 How the value would be captured

| Route | Assessment |
|---|---|
| **Open source it** | Most likely to create value. Captures returns as reputation, publications, consulting and follow-on funding rather than licence income. Also the fastest route to adoption, which is what makes the reputation worth having |
| **License it** | Possible but thin. The buyers are few and large, and organisations in this space generally build control software in house |
| **Patent the architecture plus algorithm combination** | Defensible if genuinely novel, but the field is active and moving, and a patent on a control method is expensive to enforce |

**Do not build a business plan on licence income from this.** Expected licence revenue is low; expected strategic value is high. The right way to hold it is as the thing that makes the programme credible and fundable, and as a contribution to a field that will use it.

---

## 6. Sensitivity

Which uncertainties actually move which conclusion. The striking feature of this table is that **nothing moves the helium-3 conclusion and almost everything moves the gamma-source conclusion.**

| Parameter | Plausible range | Effect on the helium-3 verdict | Effect on the gamma-source case |
|---|---|---|---|
| Helium-3 price | historical $1,000/L US commercial allocation price reported in 2011 | no current price comparison established | no current price comparison established |
| ⁴He(γ,n)³He cross-section | 0.8 to 2.26 mb, working value 1.3 mb | At 2.26 mb the canonical shortfall is 1.55 × 10¹¹ | **This uncertainty is the reason to build the source** |
| Laser-to-gamma conversion | 10⁻⁴ to 10⁻² (a 100× improvement, not plausible) | Still 2.7 × 10⁹ short of the stated target | 100× on flux; decisive for the instrument |
| Target reacting fraction | 3.14 × 10⁻⁶ gas to 2.83 × 10⁻³ liquid | Already assumes liquid; a 3.5 m path buys 3.5× more | Minor |
| Array average power | 1-5 kW; 381 MW absorbed needed for 50 g/day | Linear, and the gap is 10⁵ at the ceiling | More power is more flux, linearly |
| Stage 3 capital | $19-43M hosted; $27-68M standalone, excluding conventional linac fallback | None | **Dominates the entire business case; unquoted planning ranges** |
| Wakefield repetition rate | single-shot to 100 Hz | None | **Decides whether it is an instrument or an experiment** |
| Discount rate | 6-12% | ±25% on the annualised cost, against a 10³-10¹⁰ gap | Moderate; the capital is front-loaded |
| Li-6 capture fraction | 1-5% | n/a | n/a; moves the lithium route's cost per gram by 5× |
| Fleet size for the lithium route | 1 to 10+ units | n/a | n/a; the extraction plant is largely fixed, so cost per gram falls with scale |

### The standing caveat

**Every figure in this section is an estimate awaiting proper costing.** The stage 0 to 2 numbers are solid in the sense that they are ordinary laboratory procurement and salary, and they came from the originating concept note where they were realistic. The stage 3 and stage 4 numbers are ranges constructed to span plausible siting and technology outcomes, not quotes, and they do not establish which term is the largest. The marginal cost of the lithium route in [section 3.3](#33-the-marginal-cost-worked) is an indicative structure with placeholder values for the extraction plant and the target assemblies. Nothing here has been costed by a supplier, and none of the efficiencies has been measured.

What that caveat does *not* touch is the central verdict. The helium-3 conclusion rests on the reaction threshold, the cross-section and the energy per reaction, which are nuclear data, and on arithmetic that anyone can repeat from [00-summary](00-summary.md). Better costing would move the numbers in [section 2.3](#23-the-annualised-cost) by a factor of a few. It would not move a factor of 10¹⁰.

---

## 7. Economic summary

| Metric | Value |
|---|---|
| Reference cost to demonstrate 10-beam autonomous alignment | **~$170k** |
| Reference cost to demonstrate a 20-beam scaling law | **~$495k cumulative** |
| Cost to a characterised gamma beam above the approximately 20.635 MeV stationary-target threshold | **$19-68M** planning range, siting-dependent; excludes conventional linac fallback |
| Cost per gram of helium-3, at the physical ceiling | **$25-118M** |
| Cost per gram of helium-3, canonical conditional output | **~10¹⁴ dollars** ($8.9 × 10¹³ to $4.2 × 10¹⁴) |
| Historical price comparison | **~$7,400/g** implied by a $1,000/L 2011 commercial allocation price reported by GAO; not a current price |
| Cost per gram by the lithium-6 route, single unit | **~$210k to $1.0M**, capture-dependent |
| Cost per gram by the lithium-6 route, ten-unit fleet | **~$84k to $420k** |
| Highest-confidence asset | the alignment controller, with bench hardware estimated at $16,700 on the original ten-source allowance, about $16,900 with one seed split ten ways |
| Honest commercial framing | a gamma-source instrument, sold as beam time and systems |

The programme's economics invert the concept note's. In the note, the cheap early stages were a means to the expensive productive one. In fact **the cheap early stages are where nearly all the realisable value sits**, the expensive stage buys a scientific instrument rather than a product, and the production mission is closed, with the lithium-6 figures kept as a conditional comparison. That is a better programme than the one originally described. The reference stage 1 bench would cost about a five-hundredth of stage 4 and could test the central control claim in hardware.

---

## Open questions

- **What would the route (a) fibre array cost at volume?** Pricing for 10,000 and 50,000 channels at ~1 mJ remains unknown, including the effect of volume and monolithic integration on the cost of per-channel phase control. The cost of a 10³-channel machine at 1 J is also unknown. The [section 1](#1-budget-by-stage) budget retains the $4-8M reference case for illustration. That estimate is derived from the concept note and remains unverified by suppliers. The programme dropped recosting when it closed the channel-count decision in [00-summary](00-summary.md) §3.
- **Hosted or standalone for stage 3?** The planning ranges are $19-43M hosted and $27-68M standalone. Site-specific scopes and quotes are required; the current arithmetic does not support a factor-of-four difference or a month-one answer.
- **Is there an agency buyer with a fleet requirement for NRF assay?** This is condition 4 in [section 4.3](#43-what-would-have-to-be-true-for-it-to-pay-back) and it is the only thing that turns the gamma source from infrastructure into a business. Nobody has asked.
- **What does a tritium extraction plant for a 100 MW(th) VHTR actually cost?** The $20-60M in [section 3](#3-the-comparison-the-lithium-6-route) is a placeholder, and it is the dominant term in the lithium route's marginal cost.
- **What is the reactivity penalty of a 1-5% lithium-6 capture fraction in the VHTR core**, expressed as lost generation? The 1-4% used in [section 3.3](#33-the-marginal-cost-worked) is an assumption, and it needs a neutronics calculation against the actual core design. It is now the smallest line in the marginal-cost table (~$0.5M/yr against ~$18.5M/yr of electricity), so it is unlikely to change the cost per gram; what it decides is whether the 5% capture case is available at all, and section 11 leaves that open until a neutron balance exists.
- **Is tritium sale relevant to the scenario?** A historical ~$30,000/g allowance appears in the underlying model but lacks a dated quotation, seller and transaction basis; no sale revenue is included.
- **What is the current helium-3 market by segment?** The sources used here do not establish present global consumption or demand for neutron detection, cryogenics or research.
- **Would an open-source release of the controller foreclose the licensing route?** The recommendation in [section 5.3](#53-how-the-value-would-be-captured) assumes licence income is not worth protecting. That assumption should be tested before the controller code is published, because it is not reversible.

---

*Previous: [09 Roadmap](09-roadmap.md) · Next: [11 Alternative Routes](11-alternative-routes.md) · [Summary](00-summary.md) · [References](../references.md)*
