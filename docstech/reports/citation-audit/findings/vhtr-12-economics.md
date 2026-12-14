# VHTR 12 · Economics

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/12-economics.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The three capex columns add to $326M, $349M and $218M. Their reference output gives rounded specific costs near $5,900, $5,800 and $3,600/kW(e). The mature estimate $180M/60 MW(e) gives $3,000/kW(e).
- The 8%, 40-year capital recovery factor is 0.08386 and the 60 MW(e)/92% production basis is 483,552 MWh/year. Applying those to $180M gives ~$31.2/MWh, against the mature $26/MWh capital-recovery line. Replacing only that term moves displayed mature LCOE from ~$42 to ~$47/MWh. The manuscript provides no separate mature financing or output assumption that reproduces $26.
- Two weeks' annual shutdown alone implies about 96.2% availability, so 92% includes additional outage/derating scope that is not shown. The 850 °C rounded annual generation, with 55 MW and 92%, evaluates to 443,256 MWh.
- The $4.1M reload and ~$8.5/MWh NOAK contribution reproduce the printed cost and mass inputs. No supplier quote supports the small-batch and scaled TRISO prices. The proposed ~$3.3 t core inventory and ~0.41 t reload need reconciliation with the stated reactor power and burnup.
- External capex, O&M and market benchmarks are missing harmonised currencies, real-price dates, financing scope or capacity denominators. NuScale cancellation, GE's commercial CMC development and Hinkley's status can be sourced. They do not validate the claimed comparator terms or this design's licensing, staffing, learning curve or cost path.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 85 | Vogtle AP1000 ~$13,000/kW(e) | unverifiable | Operator filings document project costs in stated ownership and accounting boundaries. The draft quotes a single number without vintage, scope or denominator. [Georgia Power regulatory filing](https://services.psc.ga.gov/api/v1/External/Public/Get/Document/DownloadFile/205572/86912) |
| 86, 228 | Hinkley Point C ~$12,000/kW(e), 4-5% financing | unverifiable | EDF's update uses its own sterling and reference-price boundaries. A $/kW conversion must state date, price basis and scope. The cited project update does not establish a 4-5% WACC. [EDF project update](https://www.edf.fr/en/edf/update-on-hinkley-point-c-project) |
| 87 | NuScale SMR cancellation and capital estimate | verified | UAMPS and NuScale confirmed termination of their CFPP. The cancellation is project-specific; their release does not validate the $5,000-9,000/kW range or withdrawal of the design generally. [Joint project termination release](https://www.uamps.com/documents/cfpp/learn-more-press-release-november-8-2023.pdf) |
| 88 | Barakah/APR1400 ~$4,500/kW(e), on schedule | unverifiable | Draft does not name an owner cost release, contract scope, original milestones or currency basis. |
| 110, 128 | Conventional fleet fuel cost and staffing | unverifiable | Industry data establish the existence of a large fleet comparison. The draft omits year, unit/site denominator and staffing basis. [NEI costs report](https://www.nei.org/getContentAsset/47fa8caa-9b0d-4029-932c-07f902e82f4f/8d8ff8d6-b2ae-401b-a63c-f6b108e809d2/2024-Costs-in-Context-final.pdf?disposition=inline&language=en-US), [NEI staffing fact sheet](https://www.nei.org/resources/fact-sheets/nuclear-industry-jobs) |
| 172-177 | Power-generation LCOE comparison | unverifiable | Lazard publishes documented cases. The figures asserted here have no specified vintage, market, incentives, cost boundary or storage-support case. [Lazard LCOE publication](https://www.lazard.com/research-insights/financial-advisory/levelized-cost-of-energyplus-lcoeplus/) |
| 213 | GE Aviation / CFM LEAP CMC production | verified | GE reports LEAP CMC use. That precedent does not establish a quantified learning rate, cost reductions or a serial-production path for a continuous-fibre SiC/SiC blisk. [GE production account](https://www.ge.com/news/reports/rocket-science-new-ceramic-jet-engine-has-space) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 14 | NOAK - Nth-Of-A-Kind: a unit built after the design is proven and the supply chain is established (roughly the 10th-20th unit). Engineering and licensing costs are amortised across the fleet. | Local conventional PWR comparator assumptions; no selected breakdown |
| 23 | Steam generators (2-4 units)  /  Yes - major cost item  /  Eliminated by direct Brayton | Local conventional PWR comparator assumptions; no selected breakdown |
| 35 | A conventional PWR's secondary side and safety systems account for roughly 30-40% of total plant cost. This design replaces all of it with a turbomachine, a recuperator, and a precooler. | Local conventional PWR comparator assumptions; no selected breakdown |
| 39 | The table below shows three configurations: the FOAK unit (850 °C metallic turbine, de-risked; see §08 phased strategy), the NOAK unit (950 °C ceramic blisk, proven design), and a 950 °C FOAK for comparison. All are based on the same ~130 MW(th) thermal power (mid-range of the 100-150 MW(th) envelope; see §03) - electrical output differs due to cycle efficiency. | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 43 | Component  /  FOAK 850 °C ($M)  /  FOAK 950 °C ($M)  /  NOAK 950 °C ($M)  /  Notes | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 46 | Reactor pressure vessel  /  15  /  15  /  12  /  4 MPa → ~65 mm wall | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 47 | Graphite core & reflector  /  30  /  30  /  25  /  ~200 t IG-110, low-Li, TPMS | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 48 | Control rods, drives, internals  /  13  /  13  /  10 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 49 | Helium systems  /  8  /  8  /  7 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 50 | Nuclear island subtotal  /  66  /  66  /  54 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 52 | Gas turbine / compressor  /  18  /  30  /  22  /  FOAK 850 °C: Ni superalloy (proven); 950 °C: ceramic blisk | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 53 | Generator & electrical  /  10  /  10  /  8 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 54 | Recuperator (PCHE)  /  10  /  15  /  12  /  FOAK 850 °C: 316H SS (hot side ~540 °C); 950 °C: Alloy 617 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 55 | Air-cooled precooler  /  8  /  8  /  6 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 56 | Power conversion subtotal  /  46  /  63  /  48 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 58 | Below-grade cavity (modular pre-cast)  /  10  /  10  /  8  /  Pre-cast segments; see §11 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 59 | Confinement building  /  12  /  12  /  10 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 60 | RCCS structure, site works, grid  /  14  /  14  /  11 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 61 | Civil subtotal  /  36  /  36  /  29 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 62 | BOP & I&C  /  20  /  20  /  18 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 63 | Initial fuel load  /  33  /  33  /  28  /  ~3.3 t HM TRISO | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 65 | Engineering & design  /  25  /  25  /  5 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 66 | Licensing & regulatory  /  35  /  35  /  5 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 67 | Project management & commissioning  /  25  /  25  /  13 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 68 | Indirect subtotal  /  85  /  85  /  23 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 69 | Contingency  /  40 (14%)  /  46 (15%)  /  18 (10%)  /  850 °C FOAK: lower turbine risk | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 71 | Total capital  /  ~326  /  ~349  /  ~218 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 72 | Net output (MWe)  /  ~55  /  ~60  /  ~60  /  Same thermal power; efficiency differs | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 73 | $/kW(e)  /  ~5,900  /  ~5,800  /  ~3,600 | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 75 | The 850 °C FOAK has a similar $/kW(e) to the 950 °C FOAK despite lower output, because the turbine and recuperator savings roughly offset the output penalty. The real advantage is risk: the metallic turbine is off-the-shelf, the contingency is lower, and total capital is $23M less. | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 77 | ### Mature Fleet Projection (50th+ Unit) | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 79 | All mature fleet units use the 950 °C ceramic blisk with modular pre-cast cavity: ~$3,000/kW(e), potentially falling to ~$2,500/kW(e) with sustained production beyond 50 units. | S19-21,221-225 and local itemised estimate; vessel/graphite/uranium inputs §§03/05/10 |
| 85 | AP1000 at Vogtle (USA)  /  ~13,000  /  Built; massive overruns | S222 for own cost; public external construction evidence in citation table |
| 86 | Hinkley Point C (UK)  /  ~12,000  /  Under construction | S222 for own cost; public external construction evidence in citation table |
| 87 | NuScale SMR (projected)  /  5,000-9,000  /  Cancelled | S222 for own cost; public external construction evidence in citation table |
| 88 | Korean APR1400 (UAE)  /  ~4,500  /  Built on schedule | S222 for own cost; public external construction evidence in citation table |
| 89 | This design (FOAK 850 °C)  /  ~5,900  /  Projected; de-risked metallic turbine | S222 for own cost; public external construction evidence in citation table |
| 90 | This design (FOAK 950 °C)  /  ~5,800  /  Projected; ceramic blisk | S222 for own cost; public external construction evidence in citation table |
| 91 | This design (NOAK)  /  ~3,600  /  Projected | S222 for own cost; public external construction evidence in citation table |
| 92 | This design (mature fleet)  /  ~3,000  /  Projected | S222 for own cost; public external construction evidence in citation table |
| 98 | TRISO is more expensive per kilogram than conventional UO₂ pellets, but the high burnup target (80-100 GWd/tHM vs. 45-60 for UO₂) means each kilogram produces roughly twice the energy. | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 102 | Initial core load  /  ~3.3 t HM (6-10 batches, all loaded) | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 103 | Annual reload  /  ~0.41 t HM (one batch per 12-month cycle) | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 104 | Current TRISO cost (small batch)  /  $20,000-40,000/kg(U) | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 105 | Projected cost at scale  /  $5,000-10,000/kg(U) | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 106 | Estimate used (NOAK)  /  $10,000/kg(U) | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 107 | Annual reload cost (NOAK)  /  ~$4.1M | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 108 | Fuel cost per MWh  /  ~$8.5/MWh | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 110 | For comparison, conventional nuclear fuel cycle cost (mining + conversion + enrichment + fabrication): ~$6-8/MWh. TRISO is only marginally more expensive per MWh despite being several times more expensive per kilogram - the high burnup largely compensates. | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 112 | As TRISO production scales and competition enters the market, fuel cost could fall to ~$6-7/MWh, reaching parity with conventional fuel on a per-MWh basis. | S108-111 and §10; local cost figures and annual load arithmetic; vendor basis untraced |
| 122 | Control room monitoring  /  5-10  /  Continuous (potentially remote) | Local staffing and O&M assumptions; external comparison in citation table |
| 123 | Annual refuelling campaign  /  20-30  /  2-4 weeks per year | Local staffing and O&M assumptions; external comparison in citation table |
| 124 | Periodic maintenance & inspection  /  5-10  /  As scheduled | Local staffing and O&M assumptions; external comparison in citation table |
| 126 | Estimated annual staffing cost: $3-5M. | Local staffing and O&M assumptions; external comparison in citation table |
| 128 | For comparison, a conventional nuclear plant employs 500-1,000 people at $50-100M/year. On a per-MWh basis the difference is less dramatic (conventional plants produce more MWh), but the absolute cost is an order of magnitude lower. | Local staffing and O&M assumptions; external comparison in citation table |
| 134 | Staffing  /  4  /  8 | Local staffing and O&M assumptions; external comparison in citation table |
| 135 | Maintenance & consumables  /  1.5  /  3 | Local staffing and O&M assumptions; external comparison in citation table |
| 136 | Insurance & fees  /  1  /  2 | Local staffing and O&M assumptions; external comparison in citation table |
| 137 | Total fixed O&M  /  6.5  /  ~13 | Local staffing and O&M assumptions; external comparison in citation table |
| 139 | These are FOAK estimates. For NOAK with operational experience, total O&M could fall to ~$8-10/MWh. | Local staffing and O&M assumptions; external comparison in citation table |
| 147 | Discount rate (WACC)  /  8% | S221-223 and local LCOE build; mature recovery discrepancy |
| 148 | Plant life  /  40 years | S221-223 and local LCOE build; mature recovery discrepancy |
| 149 | Capacity factor  /  92% (2-week annual refuelling outage) | S221-223 and local LCOE build; mature recovery discrepancy |
| 150 | Annual generation  /  ~443,000 MWh (FOAK 850 °C, 55 MWe) / ~483,000 MWh (60 MWe variants) | S221-223 and local LCOE build; mature recovery discrepancy |
| 151 | Capital recovery factor  /  0.0839 | S221-223 and local LCOE build; mature recovery discrepancy |
| 155 | Component  /  FOAK 850 °C ($/MWh)  /  FOAK 950 °C ($/MWh)  /  NOAK ($/MWh)  /  Mature Fleet ($/MWh) | S221-223 and local LCOE build; mature recovery discrepancy |
| 157 | Capital recovery  /  62  /  61  /  38  /  26 | S221-223 and local LCOE build; mature recovery discrepancy |
| 158 | Fuel (TRISO reload)  /  9  /  9  /  8  /  7 | S221-223 and local LCOE build; mature recovery discrepancy |
| 159 | O&M  /  15  /  13  /  8  /  7 | S221-223 and local LCOE build; mature recovery discrepancy |
| 160 | Decommissioning provision  /  2  /  2  /  2  /  2 | S221-223 and local LCOE build; mature recovery discrepancy |
| 161 | Total LCOE  /  ~88  /  ~85  /  ~56  /  ~42 | S221-223 and local LCOE build; mature recovery discrepancy |
| 163 | The 850 °C FOAK has a slightly higher LCOE than the 950 °C FOAK (~$88 vs ~$85/MWh) because fixed O&M costs are spread over fewer MWh. The difference is small - and the 850 °C variant eliminates the ceramic blisk from the FOAK critical path. | S221-223 and local LCOE build; mature recovery discrepancy |
| 167 | Source  /  LCOE ($/MWh)  /  Firm 24/7?  /  Notes | S223 for own LCOE; comparator vintage/configuration not selected |
| 169 | This design (FOAK 850 °C)  /  ~88  /  Yes  /  De-risked metallic turbine | S223 for own LCOE; comparator vintage/configuration not selected |
| 170 | This design (NOAK)  /  ~56  /  Yes  /  92% CF, baseload | S223 for own LCOE; comparator vintage/configuration not selected |
| 171 | This design (mature)  /  ~42  /  Yes  /  50th+ unit | S223 for own LCOE; comparator vintage/configuration not selected |
| 172 | Large nuclear (AP1000 FOAK)  /  90-150  /  Yes  /  Western construction experience | S223 for own LCOE; comparator vintage/configuration not selected |
| 173 | CCGT (natural gas)  /  40-70  /  Yes  /  Exposed to fuel price; carbon cost extra | S223 for own LCOE; comparator vintage/configuration not selected |
| 174 | Onshore wind  /  25-50  /  No  /  30-45% CF; intermittent | S223 for own LCOE; comparator vintage/configuration not selected |
| 175 | Solar PV  /  20-40  /  No  /  15-25% CF; intermittent | S223 for own LCOE; comparator vintage/configuration not selected |
| 176 | Wind/solar + 4 h battery  /  55-90  /  Partial  /  Not fully firm | S223 for own LCOE; comparator vintage/configuration not selected |
| 177 | Wind/solar + long-duration storage  /  70-120  /  Yes  /  Hydrogen / compressed air; early stage | S223 for own LCOE; comparator vintage/configuration not selected |
| 179 | The key comparison: at ~$42-56/MWh for firm, 24/7, zero-carbon power with no fuel price exposure, this design is competitive with natural gas, significantly cheaper than conventional nuclear, and cheaper than firmed renewables at current storage costs. | S223 for own LCOE; comparator vintage/configuration not selected |
| 183 | The modular design is explicitly intended for scale by replication. A 4-unit site (240 MWe total): | Local replicated-unit estimates; §11 scope and sharing concept |
| 187 | Shared control room & operators  /  ~$6M/year across site | Local replicated-unit estimates; §11 scope and sharing concept |
| 188 | Shared security perimeter  /  ~$2M/year | Local replicated-unit estimates; §11 scope and sharing concept |
| 189 | Single grid connection  /  ~$5M capital | Local replicated-unit estimates; §11 scope and sharing concept |
| 190 | Single operating licence (design cert)  /  ~$25M capital | Local replicated-unit estimates; §11 scope and sharing concept |
| 191 | Shared civil works (site, RCCS structure)  /  ~$15M capital (vs. 4× individual site works) | Local replicated-unit estimates; §11 scope and sharing concept |
| 192 | Shared BOP & I&C infrastructure  /  ~$10M capital | Local replicated-unit estimates; §11 scope and sharing concept |
| 193 | Sequential refuelling (stagger outages)  /  Maintains ~75% site output during any refuelling | Local replicated-unit estimates; §11 scope and sharing concept |
| 195 | Effective 4-unit NOAK site cost: ~$3,200/kW(e) for the cluster, with site LCOE approaching ~$48/MWh. | Local replicated-unit estimates; §11 scope and sharing concept |
| 201 | ### 1. Factory Learning Curve | S188,108 and internal repeat unit targets; learning and acquisition costs not externally traced |
| 203 | The 20 m envelope is designed for factory assembly. Historical manufacturing learning rates of 10-15% per doubling of cumulative production apply to the nuclear island and power conversion system. Over 50 units, this could reduce equipment costs by 30-40%. | S188,108 and internal repeat unit targets; learning and acquisition costs not externally traced |
| 207 | ### 2. TRISO Supply Chain Scale-Up | S188,108 and internal repeat unit targets; learning and acquisition costs not externally traced |
| 209 | Current TRISO production is small-batch and expensive ($20,000-40,000/kg). At commercial scale with dedicated production lines, costs are projected to fall to $5,000-10,000/kg. The high burnup (80-100 GWd/tHM) means each kilogram produces roughly twice the energy of conventional UO₂, so TRISO reaches per-MWh cost parity with conventional fuel even at a significant per-kg premium. | S188,108 and internal repeat unit targets; learning and acquisition costs not externally traced |
| 211 | ### 3. Ceramic Blisk Maturation | S188,108 and internal repeat unit targets; learning and acquisition costs not externally traced |
| 219 | Ceramic blisk cost  /  Very high  /  ±$500/kW(e)  /  No commercial precedent for full blisk | Local sensitivity assumptions; financing comparator mis-specified |
| 220 | TRISO at scale  /  High  /  ±$3/MWh fuel cost  /  Projected but not demonstrated at volume | Local sensitivity assumptions; financing comparator mis-specified |
| 223 | Capacity factor  /  Low  /  ±$2-4/MWh  /  Prismatic HTGR refuelling well understood | Local sensitivity assumptions; financing comparator mis-specified |
| 224 | Discount rate  /  Moderate  /  ±$8-12/MWh per ±2% WACC  /  Capital-intensive; sensitive to financing | Local sensitivity assumptions; financing comparator mis-specified |
| 228 | Nuclear projects are capital-intensive and front-loaded. The discount rate assumption (8%) reflects typical utility financing. Government-backed financing at 4-5% (as used for Hinkley Point C) would reduce the capital component of LCOE by ~30%, bringing NOAK LCOE to ~$42/MWh and mature fleet to ~$33/MWh. The economic case strengthens considerably with policy support during the FOAK phase. | Local sensitivity assumptions; financing comparator mis-specified |
| 232 | Metric  /  FOAK 850 °C  /  FOAK 950 °C  /  NOAK  /  Mature Fleet | S221-225 and local tail-of-table assumptions |
| 234 | Capital cost  /  ~$326M  /  ~$349M  /  ~$218M  /  ~$180M | S221-225 and local tail-of-table assumptions |
| 235 | Net output (MWe)  /  ~55  /  ~60  /  ~60  /  ~60 | S221-225 and local tail-of-table assumptions |
| 236 | $/kW(e)  /  ~5,900  /  ~5,800  /  ~3,600  /  ~3,000 | S221-225 and local tail-of-table assumptions |
| 237 | LCOE  /  ~$88/MWh  /  ~$85/MWh  /  ~$56/MWh  /  ~$42/MWh | S221-225 and local tail-of-table assumptions |
| 238 | Annual fuel cost  /  ~$4.1M  /  ~$4.1M  /  ~$4.1M  /  ~$3.5M | S221-225 and local tail-of-table assumptions |
| 239 | Annual O&M  /  ~$6.5M  /  ~$6.5M  /  ~$5M  /  ~$4.5M | S221-225 and local tail-of-table assumptions |

## Figure trace

This section has no linked SVG.
