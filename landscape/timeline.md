# Landscape - Fission and Fusion Timeline

This document forecasts the order in which fission and fusion technologies will arrive between now and commercial fusion, so that effort can be placed ahead of an arrival rather than behind it. It defines what counts as commercial, gives each milestone a dated forecast and a test that can fail, and lists what could not be checked.

The initial evidence check was on 1 December 2026, followed by the challenge to the assumptions on 4 December (section 11). The cost comparison in section 2.2 uses the November CPI-U published on 10 December 2026 [66]. The fuel comparison in section 2.6 was checked on 15 December 2026 and TAE's targets and merger dates on 18 December 2026.

**Verdict.** This forecast keeps two market tests separate. Under the firm low-carbon test, a commercial fusion plant is judged to reach financial close around 2059 and run around 2065. Under the unabated US gas test, the date remains later than the 2076 horizon. These are judgements, not model outputs.

**The test sets the date.** The 2059 judgement applies only to the firm low-carbon scenario. The separate unabated US gas scenario has not reached its test by the forecast horizon, 2076. The later date is left open rather than assigned a probability.

**AI is a conditional influence, not an isolated date adjustment.** AI could shorten design and analysis work, while demand for data-centre power could affect buyers, financing and competing generation costs. Those effects have different directions and are uncertain. The forecast does not claim a measured four-year AI effect. Section 2.5 separates plausible mechanisms from physical and evidential clocks.

**The early, central and late dates are judgements.** They describe scenarios without assigning probabilities. Section 9 lists the evidence used to distinguish reported milestones from forecasts.

---

## 1. What commercial means

A technology is commercial when a plant is **financed at a competitive cost of electricity**. The test has three parts, and all three must hold for the same plant:

| Part | Passes when | Fails when |
|---|---|---|
| Financed | it reaches financial close (final investment decision with funding committed) | it has a permit, a site or a power contract only |
| On market terms | most capital is private, at a market cost of capital; a carbon price, a buyer's carbon-free requirement and any support open to every firm low-carbon source count as market conditions | support reserved for that technology, state equity, or equity held by the buyer in the seller carries it |
| Competitive | its expected cost of electricity is no higher than the cheapest alternative the same buyer could contract in that market for the same product: firm output delivered at that place by that date, carbon-free in the firm low-carbon scenario and with no carbon condition in the unabated gas scenario | it is justified only as a demonstration, or the buyer pays it more than it pays other sources of the same product |

The commercial date is the date of financial close. The operating date follows by a construction period.

Fusion is assessed at about 1 GWe, as one plant or a multi-unit site. Other technologies are assessed at their natural size and against the alternative their buyer would otherwise contract: diesel for a remote microreactor, firm low-carbon power for a data centre.

A state-financed plant does not pass the market-terms part, so a state fleet, which is the most likely form of China's, is reported as "not forecast, state-financed".

### 1.1 The cost to beat

Lazard's 2026 unsubsidised figures, read from the report itself [1], are the current US markers. The gas range is two different duties, so it is split:

| Source | Cost, $/MWh | Basis |
|---|---|---|
| Gas combined cycle, baseload | 51; about 69 at recent capital quotes | 90% capacity factor, $1,450/kW; the 69 is derived below |
| Gas combined cycle, mid-merit | 129 | 30% capacity factor, $2,100/kW |
| Gas combined cycle with carbon pricing | 59 to 152 | $20 to $60 a tonne |
| Geothermal | 67 to 111 | illustrative new-technology case 107, at $7,000/kW |
| Nuclear restart | 71 | illustrative: Crane, Duane Arnold and Palisades; a finite supply |
| Nuclear, new build | 175 to 255 | Vogtle 3 and 4 only, so two units at one site |
| Small modular reactor | 214 | illustrative: Clinch River, Darlington and Natrium |

Lazard's components for the baseload gas plant are capital 25, fixed operation 1, variable operation 3 and fuel 22 $/MWh. Scaling the capital part to the $2,500/kW of recent quotes:

```
  25 × 2,500 / 1,450 = 43.1    → capital component at recent quotes, $/MWh
  43.1 + 1 + 3 + 22 = 69.1     → baseload gas at recent quotes and $3.45/MMBtu gas
  8 / 20 = 0.40                → Lazard's low-end carbon adder, $/MWh per $/tonne (59 less 51, at $20)
  0.40 × 60 = 24               → adder at $60 a tonne
  69.1 + 24 = 93.1             → baseload gas at recent quotes with a $60 carbon price
```

**Firm low-carbon scenario.** Lazard's illustrative new geothermal case, 107 $/MWh, is the 2026 US marker for the cheapest firm low-carbon alternative a new plant must match [1]. Contract-price reports for existing reactors and enhanced geothermal are not interchangeable with this benchmark because their terms and products differ [37]. The test applies the benchmark at financial close, but no 2050 market price is forecast. Tang et al. report different experience rates across technology classes, with fusion in the slowest class [11]; that supports treating the benchmark as liable to change, not a precise decline rate.

**Unabated gas scenario.** For a US buyer able to contract baseload gas, Lazard's 51 $/MWh figure is the current benchmark at its stated assumptions. The 69 $/MWh recent-quote estimate is a sensitivity using a different capital quote, not a second forecast target. A carbon price or buyer requirement changes the scenario and must be stated explicitly.

### 1.2 By market

| Market | Cheapest firm alternative found | About, $/MWh | Status |
|---|---|---|---|
| US | baseload gas, no carbon price; firm low-carbon about 107 | 51 to 69; 107 | Lazard [1] |
| UK | gas combined cycle commissioning 2030 at 93% load factor, £109/MWh in 2024 prices | about 142 at 1.30 $/£ | DESNZ [44], read in digest; exchange rate assumed |
| China | new nuclear on-grid tariff 0.4153 yuan/kWh | about 58 | search summary only; fails market terms as a state fleet |

The US is a useful reference market because the cost sources and financing evidence used here are US-centred. This document does not rank which country is easiest for financing. Its regulatory status is described in source [35]. The UK estimate is not used to rank the scenarios because its price basis and contract product were not normalised here. The China tariff is not a market-terms comparator for a state-financed fleet.

---

## 2. Fusion

### 2.1 Where it stands

| Project | Published position | Source |
|---|---|---|
| SPARC (Commonwealth Fusion Systems) | about 80% complete in July 2026; first plasma 2027, having moved from 2025 to 2026 to 2027 | [2] |
| ARC (Commonwealth Fusion Systems) | about 400 MWe, "early 2030s"; status is design; Google's 200 MW agreement is contingent on SPARC reaching Q above 1 | [3] |
| Orion (Helion) | 50 MW contract with Microsoft; "initial operations beginning in 2028"; a full-power date of 2029 or 2030 was reported but not confirmed from the original; its Polaris prototype showed D-T fusion at about 150 million °C in February 2026, with D-³He still to come | [4], [76] |
| TAE | TAE targets hydrogen-boron fuel and aims to demonstrate fusion at Da Vinci by 2031. Trump Media shareholders approved the merger on 14 December 2026. It closed on 16 December 2026. | [73]-[75] |
| BEST (China) | construction complete by the end of 2027; deuterium-tritium power generation demonstrations "around 2030" | [38] |
| ITER | research operation 2034, deuterium-tritium 2039, on the 2024 baseline, repeated by DOE in March 2026 | [6], [40] |
| STEP (UK) | prototype plant; first operations in the early 2040s | [7] |
| US regulation | On 26 February 2026 the NRC proposed licensing byproduct material associated with fusion machines under Part 30. Developments after 14 September 2026 are unchecked. | [35] |
| Industry plans | 26 plants planned, eight of them for the early 2030s | [8] |

71% of companies surveyed by the Fusion Industry Association expect a plant to be delivering power to the grid "by the 2030s" [9]. That is a developer survey about first power, so it does not conflict with the forecast here for a financed, competitive plant.

### 2.2 Cost is the binding constraint

The definition makes cost the test, and cost is where the evidence is least favourable. Two studies were read directly.

- **Starting cost.** A 2026 preprint covering 56 references finds a median cost for a first-of-a-kind 1,000 MW magnetic plant of 206.7 $/MWh, and 114.6 $/MWh for the tenth, in constant 2018 dollars at a 7% discount rate. Its authors say the expectations are likely to have been shaped by overly optimistic experts [10].
- **Two camps, not one median.** A 2026 *Nature Energy* analysis compiles first-of-a-kind capital costs from 1,400 to 43,000 $/kW. Private-sector experts averaged 7,000 $/kW and public-sector experts 26,000 $/kW, a gap the authors attribute to optimism bias in firms [11].
- **Rate of improvement.** The same analysis puts the fall in cost per doubling of installed capacity at 2 to 8%, against the 8 to 20% usually assumed. It is an expert rating by analogy with fission, covers tokamaks, stellarators and laser fusion only, and excludes field-reversed and pinch concepts such as Helion's [11].

**One dollar basis.** The study reports 206.7 $/MWh in 2018 dollars. For a dated comparison, the BLS CPI-U all-items index was 251.107 for 2018 annual average and 336.040 in November 2026 [66]. This consumer-price conversion is approximate and does not adjust for energy-sector input prices:

```
  336.040 / 251.107 = 1.338    → 2018 annual average to November 2026 CPI-U
  206.7 × 1.338 = 276.6       → median first-of-a-kind fusion, November 2026 dollars/MWh
```

This is a common consumer-price basis for comparison, not a harmonised project-cost estimate. The converted median remains above Lazard's new-nuclear range.

**The plant count from the median.** The number of doublings is the logarithm of the cost ratio divided by the logarithm of one minus the learning rate. The logarithms of the cost ratios are -0.4578 and -0.9498; those of 0.95 and 0.88 are -0.05129 and -0.1278.

```
  -0.4578 / -0.05129 = 8.93    → doublings to new nuclear at 5% per doubling
  -0.9498 / -0.05129 = 18.52   → doublings to firm low-carbon at 5%
  -0.4578 / -0.1278 = 3.58    → doublings to new nuclear at 12%
  -0.9498 / -0.1278 = 7.43   → doublings to firm low-carbon at 12%
```

| Learning rate per doubling | Plants to match 175 $/MWh, new nuclear | Plants to match 107 $/MWh, firm low-carbon |
|---|---|---|
| 2% | about 6.6 million | about 1.4 × 10^14 |
| 5% | about 486 | about 375,000 |
| 8% | about 45 | about 2,700 |
| 12% | about 12 | about 172 |
| 20% | about 4.15 | about 19.11 |

At 20% learning, the plant count for a target cost of C $/MWh is `2^(ln(C / 276.6) / ln(0.80))`. The table gives the result in plant equivalents. For whole plants of equal capacity, round up to the first fleet size that meets each target. That takes 5 plants for 175 $/MWh and 20 for 107 $/MWh.

**The median design does not get there by learning.** At the cited 2 to 8% rates, the arithmetic requires thousands to vastly more plants to reach 107 $/MWh. This is a sensitivity illustration, not a forecast. The forecast therefore depends on the starting cost and the market test. Lazard's US nuclear figure gives a rough converter from capital cost to cost of electricity for a seven-year build at its cost of capital: a capital component of 147 $/MWh at 12,300 $/kW, plus 28 $/MWh of other costs (15 + 4 + 9).

```
  147 / 12,300 = 0.01195       → $/MWh of capital charge per $/kW
  7,000 × 0.01195 = 83.7       → private-camp capital charge, $/MWh
  83.7 + 28 = 111.7            → private camp, about 112 $/MWh
  26,000 × 0.01195 = 310.7     → public-camp capital charge, $/MWh
  310.7 + 28 = 338.7           → public camp, about 339 $/MWh
  107 - 28 = 79                → capital charge a plant can carry at the firm low-carbon marker
  79 / 0.01195 = 6,611         → capital cost at firm low-carbon parity, $/kW
  51 - 28 = 23                 → capital charge at the gas benchmark
  23 / 0.01195 = 1,925         → capital cost at 51 $/MWh, $/kW
  69 - 28 = 41                 → capital charge at the higher gas sensitivity
  41 / 0.01195 = 3,431         → capital cost at 69 $/MWh, $/kW
```

The low capital-cost case comes close to the firm low-carbon marker. Even that case needs a substantial further reduction against the $51/MWh gas benchmark. This calculation holds the nuclear example's financing, utilisation and other costs fixed. Actual fusion project terms could change all three. An unrelated coal plant cannot establish a cost floor for fusion.

**Early fleet and long run.** Fission evidence distinguishes repeat builds from changes across designs and countries [1], [11], [63]. It does not establish a fusion learning rate or an AI effect. The cost table is therefore a sensitivity range rather than a learning curve assigned to the forecast.

**Cost of capital.** Lazard's nuclear sensitivities [1] illustrate how financing assumptions affect a capital-intensive plant. A fusion project's risk premium, available financing and the effect of AI-related demand on those terms remain unknown.

**What buyers will pay.** Electricity is about 7% of the annual cost of a 1 GW AI data centre in one cost model [45]:

```
  594 × 100 / 83.4 = 712    → $m a year to pay 100 $/MWh more for a 1 GW data centre
  712 / 8,514 = 0.084       → share of its total annual cost
```

This comparison uses modelled annual cost, not revenue or profit margin. It does not establish buyer willingness to pay or a fusion contract price [37], [46].

### 2.3 Three clocks that do not compress easily

- **Fuel.** No device has bred tritium at plant scale. MIT's BABY experiment made the first full measurement of a tritium breeding ratio at 100 mL [13]; its 1 litre campaign improved on that six-fold and matched neutronics predictions [42]. Whether a design can breed is becoming a calculation; whether it does, net of extraction losses, needs a running blanket, first expected on a pilot in the early to mid 2030s rather than on ITER in 2039 [12], [40]. DOE lists its blanket and fuel-cycle test facilities as before mission need and names "low technical maturity of blanket technology" as the gap [40]. After that, fleet growth is limited by tritium doubling time and a civil stock of a few kilograms, which caps how fast plants can be started.
- **Materials.** Compact neutron generators can produce fusion-energy neutrons, but no operating source was verified here that provides the flux and irradiation volume needed for fusion-material qualification. IFMIF-DONES is a planned facility for that purpose [14], [15]. Its operating date was not verified from a primary schedule. DOE's US materials programme includes test-facility concepts, but the cited planning material does not establish that a facility is operating or date a high-dose database [40]. Materials therefore remain an uncertainty for component lifetime, availability and cost.
- **Operating record.** The scenarios assume that lenders seek evidence of availability, maintenance and fuel balance. The time required and whether they would pool experience across plants are uncertain. The launch of a fusion insurance facility [43] does not establish terms for project debt.

### 2.4 Forecast

The central path starts with a pilot in 2038. Three years of operating evidence and a six-year repeat build alone would put the supported site in 2047. The dates in the table allow additional time for financing and deployment. They assume a low-cost design can approach the firm low-carbon benchmark. Without that condition the timetable establishes no commercial close.

```
  2038 + 3 = 2041        → pilot record available
  2041 + 2 = 2043        → supported site financed after a further two years
  2043 + 6 = 2049        → supported multi-unit site operating
  2049 + 10 = 2059       → operating evidence, cost reduction and commercial financing
  2059 + 6 = 2065        → commercial plant operating
```

The early case allows eight years from a 2035 pilot to a 2043 close and six more to operation in 2049. It requires an early competitive design and lenders willing to accept a short operating record. A single large machine requiring a new scale-up or higher financing costs could miss the horizon altogether. These intervals illustrate the timing judgements. No observed financing or learning curve establishes them.

| Milestone | Early | Central | Late |
|---|---|---|---|
| Any electricity from fusion delivered to a grid | 2028 | 2032 | 2040 |
| Net electricity to a grid, more exported than imported over a day | 2030 | 2034 | 2043 |
| Pilot plant, at least 100 MWe net, above 50% capacity factor for one year | 2035 | 2038 | 2050 |
| Supported gigawatt-scale site runs, multi-unit allowed | 2042 | 2049 | 2070 |
| **Commercial financial close** | **2043** | **2059** | **after 2076** |
| Commercial plant runs | 2049 | 2065 | after 2076 |
| Commercial close against unabated US gas | later than 2076 | later than 2076 | open |

The first grid row can be met by a token delivery, so the first fusion headline will say little about commercial readiness. The net electricity row is the one a reader will assume it means. No cumulative probability is reported because the scenario weights are not supported by an elicitation or calibrated model.

### 2.5 What AI can and cannot shorten

| Stage | AI saving | Through | Not through |
|---|---|---|---|
| Fusion before the pilot | possible schedule effect, not quantified | disruption avoidance, scenario design, earlier arrival at the design point [65], [62] | machines already being built still depend on construction and commissioning |
| Fusion, pilot to commercial close | possible schedule effect, not quantified | second-generation design, licensing documents, remote maintenance and availability | neutron fluence, tritium breeding and decay, interconnection queues, operating evidence |
| Fission already under construction | unquantified | commissioning analysis | concrete, components, fuel supply and commissioning |
| Fission designed but not yet committed | unquantified | finishing the design before construction, repeat licensing | forging and module supply, site labour |
| Fission not yet designed (fuel-in-salt power units, 900 °C gas, breeding salt reactors) | unquantified | materials and chemistry modelling, fewer build-and-test loops | validation experiments, long-duration test data a code body accepts |
| Commercial close, every line | possible effect, not quantified | AI demand and available capital | only for designs a buyer has chosen |

**The evidence so far.** DOE describes AI-assisted preparation of licensing documents [41]. The project reports cover a construction permit [52], revised construction and engineering schedules [39], [59], fuel loading and pre-commissioning tests [31], [54], demonstration fuel fabrication [55] and a planned critical experiment [56]. These examples do not establish a general licensing rate or quantify AI's effect on completion dates.

**Where the limit sits.** Four things set it, and capability does not move them:

- **Exposure and proof.** A learned model interpolates measured data. For 14 MeV neutrons there is no validation set at fusion helium-to-damage ratios and high dose, so a better model raises the quality of a hypothesis, not the confidence a regulator or lender can place in it. The same holds for the years of observed operation lenders require.
- **Physical time.** Half-lives, burn-up, creep, tritium doubling, concrete, forgings and separative work run on their own clocks.
- **Few doublings.** A learning rate is per doubling, and nine gigawatt plants are about three doublings. AI may raise the rate; it cannot make a gigawatt plant a small product.
- **The benchmark may move with AI.** Competing technologies could benefit too. Their relative learning rates remain uncertain.

### 2.6 Which fuel

This section compares the fuels a plant could burn, so that a low-neutron fuel is not read as a way round the clocks in section 2.3. Reaction and neutron energies are nuclear data. Temperatures and triple products are modelled values from the sources named, with ion and electron temperatures equal unless the row says otherwise. Everything else is derived below. The evidence was checked on 15 December 2026.

| Fuel | Reaction, nuclear data | Ion temperature at the modelled optimum | Triple product for ignition, m⁻³ keV s | Fuel supply |
|---|---|---|---|---|
| D-T | D + T → ⁴He (3.5 MeV) + n (14.1 MeV), 17.6 MeV | 14 keV, about 162 million K | 2.9 × 10²¹ [69] | deuterium from water; tritium bred from lithium in a blanket not yet shown to work (section 2.3) |
| D-³He | D + ³He → ⁴He (3.6 MeV) + p (14.7 MeV), 18.35 MeV | 68 keV, about 789 million K | 5.2 × 10²², ignoring D-D side reactions [69] | no terrestrial source at plant scale ([01-overview](../he3/design/01-overview.md)); otherwise made in the plant from D-D, below |
| Catalysed D-D | D + D, with its tritium and helium-3 burnt in the plasma | 52 keV, about 603 million K | 1.1 × 10²³ [69] | deuterium only |
| p-¹¹B | p + ¹¹B → 3 ⁴He, 8.7 MeV | a window of 170 to 380 keV, about 2.0 to 4.4 billion K, only with electrons cooler than ions [71] | none: no ignition with equal ion and electron temperatures [69] | hydrogen and natural boron, which is about 80% boron-11 |

```
  14 × 11.6 = 162                     → D-T optimum, million K, at 11.6 million K per keV
  68 × 11.6 = 789                     → D-³He optimum, million K
  52 × 11.6 = 603                     → catalysed D-D optimum, million K
  170 × 11.6 = 1,972                  → lower edge of the p-¹¹B window, million K
  380 × 11.6 = 4,408                  → upper edge of the p-¹¹B window, million K
  5.2 × 10²² / 2.9 × 10²¹ = 17.9      → D-³He ignition triple product over D-T's
  1.1 × 10²³ / 2.9 × 10²¹ = 37.9      → catalysed D-D over D-T's
```

D-T is the fuel the dates in section 2.4 are built on: the lowest temperature and the lowest triple product, paid for with the breeding and materials clocks.

**D-³He is a fuel-supply problem before it is a plasma problem.** One reaction gives one alpha particle and one proton, both charged, so the primary reaction makes no neutrons, but the deuterium also burns against itself [69]. Its ignition condition is 18 times D-T's. Helium-3 has no terrestrial source at plant scale, and a hypothetical plant needs about 90 kg of it per GWe-year ([01-overview](../he3/design/01-overview.md#14-how-much-helium-3-would-actually-be-needed)), so a plant has to make its own from D-D reactions, as Helion plans [4], [76]. One D-D reaction of each branch yields one helium-3 nucleus directly and one triton, which decays to helium-3. What happens to that triton sets the neutron share:

```
  14.1 / 17.6 = 0.80                  → D-T, share of fusion energy carried by neutrons
  4.03 + 3.27 = 7.30                  → MeV from two D-D reactions, one of each branch
  2 × 18.35 = 36.7                    → MeV from burning the two helium-3 nuclei they yield
  7.30 + 36.7 = 44.0                  → MeV per cycle with the triton stored until it decays
  2.45 / 44.0 = 0.056                 → neutron share, triton stored
  7.30 + 18.35 + 17.6 = 43.25         → MeV per cycle with the triton burnt at once
  2.45 + 14.1 = 16.55                 → MeV carried by neutrons in that cycle
  16.55 / 43.25 = 0.383               → neutron share, triton burnt
```

The low neutron share needs a tritium store. Holding the 60% conversion of all fusion power used in [01-overview](../he3/design/01-overview.md#14-how-much-helium-3-would-actually-be-needed), and the rule in the [He-3 summary](../he3/design/00-summary.md) that tritium held in kg is the helium-3 rate in kg/yr multiplied by 17.8:

```
  89.8 × 36.7 / 44.0 = 74.9           → kg/yr of helium-3 burnt per GWe when D-D supplies the rest
  74.9 / 2 = 37.45                    → kg/yr of that arriving by tritium decay
  37.45 × 17.8 = 667                  → kg of tritium held at equilibrium per GWe
  667 / 4 = 167                       → times ITER's prospective site maximum of 4 kg
```

The ITER safety FAQ [77] says the French safety authorities will set the maximum tritium inventory for the whole site at no more than 4 kg. The comparison uses that figure for scale. The FAQ does not establish a licence condition.

The store fills with a mean life of 17.8 years, so a plant reaches that balance only after decades and runs short of helium-3 until then unless it starts with a stock. A self-supplied D-³He plant therefore chooses between a tritium store of hundreds of kilograms and a neutron share near 38%, which is catalysed D-D. Helion states that it will run deuterium, tritium and helium-3 throughout a machine's life, and that recovered tritium can be recycled, stored or left to decay [76], which places it between the two cases. Polaris showed D-T fusion at about 150 million °C in February 2026. Helion says D-³He operation is still to come, in a regime of 200 to 600 million °C that it set with helium-3 production and D-D side reactions in mind, not reactivity alone [76].

**p-¹¹B burns abundant fuel, but only inside a narrow window.** Its three alpha particles carry the energy. In the sources read, neutrons come only from side reactions. One source puts ¹¹B(p,n)¹¹C at about 10⁻⁵ [71]. No source read here quantifies ¹¹B(α,n)¹⁴N, so the plant's neutron share is awaiting a source. The obstacle is radiation from the electrons:

- **Equal temperatures fail.** With electrons as hot as the ions, bremsstrahlung exceeds the charged fusion power at every temperature [69], [71]. On older reactivity data it does so whenever electrons are hotter than about a third of the ion temperature, and only modest gain is possible at triple products three orders of magnitude above D-T's [69].
- **Newer cross sections open a window.** TAE's own analysis finds about 30% more yield, roughly 20% from cross sections and 10% from kinetic effects. At ions near 300 keV and electrons near 150 keV it calls ignition "marginal" but high gain reachable [70]. A 2026 preprint finds fusion power above bremsstrahlung for ions between 170 and 380 keV once the electron temperature is solved self-consistently, peaking near 250 keV [71].
- **Both windows leave out other losses.** Each leaves out synchrotron radiation, and one also leaves out transport. TAE's analysis assumes the "almost perfect plasma confinement" of earlier studies [70]; the preprint compares power densities and computes no gain [71].
- **The measurement so far counts reactions, not gain.** The first p-¹¹B fusion in a magnetically confined plasma was reported from Japan's Large Helical Device in 2023, driven by proton beams [72].

TAE identifies p-¹¹B as its target fuel. World Nuclear News reported in 2025 that TAE used eight neutral beams to drive its plasma. TAE aims to demonstrate fusion at Da Vinci by 2031 [74]. The merger announcement on 18 December 2025 described plans to choose a site and begin building a 50 MWe plant in 2026, with later plants of 350 to 500 MWe [73]. Trump Media shareholders approved the merger with TAE on 14 December 2026. It closed on 16 December 2026 [75]. The releases read give no site, fuel choice or first-power date for the first plant.

**The forecast dates stay the same.** Each fuel trades one unsolved clock for another. D-T carries breeding and 14 MeV materials. Self-supplied D-³He keeps a tritium clock, as a store or as neutrons, behind an ignition condition 18 times harder. Neither p-¹¹B model [70], [71] includes synchrotron loss, and the experiment [72] reports no measured gain. This forecast therefore places low-neutron plants in a later generation built on D-T's operating record.

---

## 3. Thorium

Thorium has distinct milestones. The dates below are judgements from the cited evidence, and do not imply a validated commercial design.

Thorium has bred before. The Shippingport Light Water Breeder Reactor ran a thorium and uranium-233 core at power from 1977 to 1982 and ended with 1.39% more fissile fuel than it started with [28]. The open milestone is narrower: breeding in a molten salt reactor with online processing.

| Milestone | Evidence | Early | Central | Late | Commercial close, Central |
|---|---|---|---|---|---|
| New thorium and HALEU fuel (ANEEL) irradiated in a commercial power reactor | passed 60 GWd/MTU in test; Canadian Nuclear Laboratories is making full-scale demonstration bundles; no host reactor or date named [16], [55] | 2028 | 2030 | 2037 | 2038, as fuel reloads, bound by HALEU supply |
| Thorium molten salt reactor delivering electricity, about 10 MWe | China reported to have broken ground on a 10 MWe, 60 MW(th) demonstration for completion by 2030; one secondary source, no primary Chinese source found [32] | 2030 | 2032 | 2038 | not forecast, state-financed |
| Thorium molten salt demonstration, about 100 MW(th) | China targets 2035 [17] | 2034 | 2036 | 2046 | not forecast, state-financed |
| Conversion ratio of 1 or more in a molten salt reactor with online processing | TMSR-LF1 is 2 MW(th); its conversion ratio of about 0.1 is stated by World Nuclear News without attribution [17] | 2038 | 2047 | after 2076 | not forecast, state-financed |
| India: a reactor designed to run mainly on thorium and uranium-233 reaches criticality | PFBR critical 6 April 2026, designed for an eventual thorium blanket; the AHWR has been in R&D since site approval in 2016 [18], [60] | 2042 | 2055 | after 2076 | not forecast |

**The distance to breeding in salt is the unsolved part.** From general reactor physics, not a source checked here, the design problems are:

- protactinium-233, with a half-life of about 27 days, must be removed from the salt or tolerated by running at low flux with a large inventory
- uranium-232 decay products emit hard gamma rays, which forces remote handling
- lithium in the salt needs enrichment in lithium-7 to limit tritium and neutron loss
- salt-facing alloys must survive corrosion and fission-product tellurium
- separated protactinium decays to nearly pure uranium-233, a proliferation concern

**A breeding thorium reactor has no market driver.** Breeding pays only if uranium or enrichment is scarce or a state wants fuel independence, so its commercial date is not forecast. It is not a near-tie with commercial fusion.

**Project announcements are not operating evidence.** Copenhagen Atomics' critical experiment at the Paul Scherrer Institute is scheduled for 2028; it is a low-power uranium-salt experiment, not a thorium power demonstration [56]. The forecast does not infer company solvency or project viability from press reports.

---

## 4. Fission in the interval

Dates are first useful output for each entry. Official targets are in the evidence column.

| Technology | Evidence | Early | Central | Late | Commercial close, Central |
|---|---|---|---|---|---|
| Uprates and life extensions of operating plants under technology-company contracts | The Meta and Vistra agreement [58] does not establish the financing terms or incremental output of each project | under way | under way | under way | unverified |
| Restart of closed reactors | up to $4.4bn of federal loans across Palisades, Crane and Duane Arnold [29], [30]; Palisades in cold shutdown with fuel loaded on 30 November 2026 [31] | 2026 | 2027 | 2028 | market terms unverified |
| Light-water small modular, China (Linglong One) | in pre-commissioning tests in August 2026 [54] | 2027 | 2027 | 2029 | not forecast, state-financed |
| Microreactors | five DOE-authorised reactors critical by August 2026, all at zero power [21], [47]; Antares plans six months at full power in 2027 [49]; Aalo plans 10 MWe for an on-site data centre in 2027 [48] | 2027 | 2028 | 2032 | 2031 |
| Sodium fast breeder, India (PFBR) | first criticality 6 April 2026 [18] | 2027 | 2028 | 2032 | not forecast |
| Lead fast, on-site fuel cycle (BREST-OD-300) | launch moved from 2026 to 2029 [26] | 2029 | 2031 | 2036 | not forecast, state-financed |
| Light-water small modular (BWRX-300) | Darlington unit 1 will miss October 2030 and CAD 7.7bn on unfinished vendor engineering; reassessment due mid-2027 [22], [59] | 2031 | 2032 | 2037 | 2036 |
| High-temperature gas, commercial scale, China (Chilong One) | first concrete for a 660 MWe unit supplying industrial steam, reported 6 November 2026 [33] | 2031 | 2032 | 2035 | not forecast, state-financed |
| Fuel-in-salt molten salt, not breeding | China's 10 MWe unit reported for 2030 [32]; US experiments: the Molten Chloride Reactor Experiment could be critical in 2027 [57] | 2030 | 2032 | 2040 | 2044 |
| Sodium fast (Natrium) | construction completion expected February 2031 in the owner's filing; first core depends on new HALEU supply [50]; Meta agreement for up to eight units [58]; contractor offering price and completion guarantees [64] | 2031 | 2033 | 2037 | 2037 |
| Salt-cooled, TRISO fuel (Hermes 2) | broke ground April 2026 for 2030 [61]; its non-power precursor Hermes 1 has slipped to 2028 [39] | 2031 | 2033 | 2038 | 2041 |
| High-temperature gas, West (Xe-100, Long Mott) | the NRC issued the construction permit in November 2026 within 18 months of starting its review [52]. Dow had yet to decide whether to build [25] | 2032 | 2034 | 2040 | 2039 |
| Gas-cooled power or heat delivered to a customer from a reactor operating at 900 °C or more | none under construction found; a Japanese demonstration for heat above 900 °C is reported for the 2030s, search summary only | 2035 | 2041 | 2058 | 2050 |

HTTR reached 950 °C outlet coolant temperature at 30 MW(th) in April 2004, and operated continuously at that condition for 50 days in 2010 [68]. This was a test reactor and measured outlet heat, not commercial power generation. HTR-PM is the operating precedent for commercial gas-cooled power; Tsinghua confirmed it in commercial operation in 2024, as recorded in the [deployment survey](../docstech/reports/literature-frontier/deployment-power-hydrogen.md).

**Restarts and the market-terms test.** The federal lending announcements [29], [30] indicate support. The share of private funding, competitive price and availability of equivalent support to other technologies still need evidence. A power contract for an uprate also leaves financing open. Neither row establishes the first commercial close under section 1.

**Light-water small modular reactors.** Lazard's illustrative 214 $/MWh SMR case does not beat its 107 $/MWh firm low-carbon marker where geothermal is available. A 2036 close is a judgement for a market where the buyer's alternative and eligible technology-neutral support differ. The Darlington trigger in section 10 has two success conditions: unit 1 is no more than a year past October 2030 and CAD 2bn over CAD 7.7bn, and units 2 to 4 are at least 20% cheaper than unit 1. Failing either part moves small modular close to 2038, once even if both fail; a part the reassessment does not report stays open.

**Molten salt is two families.** Salt-cooled reactors with solid TRISO fuel arrive earlier in the West than reactors with fuel dissolved in the salt. China reverses that for first output. Passive safety is not particular to either: the gas-cooled and sodium lines above rely on it as well, so it is a direction for the whole field.

**Fuel is the shared constraint, and it binds commercial close more than first output.** DOE expects about 21 tonnes of HALEU available for demonstrations by the end of 2028 and 23 tonnes by the end of 2030, against demand estimates of 50 tonnes a year by 2035 [27]. The first new US commercial capacity, 12 tonnes a year at Centrus, is due in 2029 [51]. That covers first units, not fleets, so HALEU bounds the commercial dates of Natrium, Xe-100, Kairos, Oklo and ANEEL. Light-water small modular reactors and restarts use ordinary low-enriched uranium and are not exposed.

---

## 5. Order of arrival

### 5.1 By first useful output

| Order | Arrival | Central |
|---|---|---|
| 1 | Restart of a closed reactor; light-water small modular, China | 2027 |
| 2 | Microreactor delivering electricity; sodium fast breeder, India | 2028 |
| 3 | New thorium and HALEU fuel in a commercial reactor | 2030 |
| 4 | Lead fast reactor with on-site fuel cycle | 2031 |
| 5 | Light-water small modular, West; high-temperature gas, China; fuel-in-salt molten salt; thorium salt reactor electricity, China; any fusion electricity on a grid | 2032 |
| 6 | Sodium fast; salt-cooled TRISO | 2033 |
| 7 | High-temperature gas, West; net fusion electricity to a grid | 2034 |
| 8 | Thorium molten salt demonstration, 100 MW(th) | 2036 |
| 9 | Fusion pilot plant | 2038 |
| 10 | Customer delivery from gas-cooled plant at 900 °C or more | 2041 |
| 11 | Breeding in a molten salt reactor | 2047 |
| 12 | Supported gigawatt-scale fusion site | 2049 |
| 13 | India, thorium and uranium-233 reactor critical | 2055 |

### 5.2 By commercial financial close

| Order | Arrival | Central |
|---|---|---|
| - | Uprates and life extensions | unverified |
| - | Restarts with federal support | market terms unverified |
| 1 | Microreactors | 2031 |
| 2 | Light-water small modular | 2036 |
| 3 | Sodium fast | 2037 |
| 4 | Thorium and HALEU fuel reloads | 2038 |
| 5 | High-temperature gas, with process heat | 2039 |
| 6 | Salt-cooled, TRISO fuel | 2041 |
| 7 | Fuel-in-salt molten salt, not breeding | 2044 |
| 8 | Customer delivery from gas-cooled plant at 900 °C or more | 2050 |
| 9 | Fusion, about 1 GWe | 2059 |

Three readings matter. Fusion electricity is likely to appear on a grid before several advanced fission lines, so the first headline will say little about commercial readiness. China leads first output in three lines but appears nowhere in the commercial order, because state finance does not pass the test. And breeding thorium is no longer a near-tie with fusion: it has no market driver, so commercial fusion stands alone at the end of the order.

---

## 6. Where effort could count

A judgement, ranked by fit to this repository and lead time before the arrival it serves.

| Opportunity | Arrives | Why it fits |
|---|---|---|
| High-temperature gas reactor validation: open benchmarks and neutronics | now to 2041 | the VHTR line; a 660 MWe commercial unit and a US four-unit plant are being built or licensed now, and the outstanding OpenMC work is the cheapest next step |
| Hot helium turbomachinery and ceramics | timing is open | test rigs and qualification for high-temperature components |
| Tritium accountancy, storage and helium-3 recovery | 2032 onward | common to fusion, salt reactors and the He-3 programme; fleet growth is limited by tritium doubling time |
| Coherent laser combining and alignment control | 2038 onward | potential transfer from the He-3 programme to laser-driven fusion ([10-economics](../he3/design/10-economics.md)) |
| Salt chemistry, online monitoring and processing | timing is open | public demonstration milestones may provide validation data; the repository has no work in this area |

The lowest fit is plasma confinement: it is heavily funded, needs large machines, and is not what limits the commercial date in section 2.

---

## 7. What this means for the two programmes

- **VHTR window.** The 900 °C or hotter gas-cooled reactor row is a judgement, not a scheduled Japanese demonstration. Its role as a bridge depends on the actual commercial fusion date and cannot be inferred from the row alone.
- **VHTR cost.** At an 8% discount rate, the [VHTR economics chapter](../vhtr/design/12-economics.md#lcoe-breakdown) calculates levelised electricity costs of $87.59, $84.45, $58.63 and $49.76/MWh for the four cases. Output, procurement costs and availability remain assumptions, so the figures do not establish commercial competitiveness.

```
  6,100 / 300 = 20.3           → CAD m/MWe, Unit 1 allocation only
  (6,100 + 1,600) / 300 = 25.7 → CAD m/MWe, all shared systems charged to Unit 1
```

OPG reports a CAD 6.1bn budget for Darlington Unit 1 and CAD 1.6bn for shared systems [67]. The two calculations show distinct cost boundaries for a 300 MWe unit. Neither is a market quote, and the shared-system allocation is not evidence of a missing cost in another design.

- **He-3 from stored tritium.** The decay constant in [11-alternative-routes](../he3/design/11-alternative-routes.md) is 0.0563 /yr, so each kilogram of tritium held constant yields:

```
  0.0563 × 1000 = 56.3 g/yr    → helium-3 from 1 kg of tritium
```

  That equals the upper end of the 12 to 60 g/yr lithium-6 route for about 1 kg held, which is the same relation that section already uses. A fusion fleet would therefore be a helium-3 source in proportion to the tritium it stores. How much a plant would store is awaiting calculation.
- **He-3 as fusion fuel.** Helion plans to produce helium-3 through deuterium-deuterium reactions and tritium decay to reduce its reliance on external supplies [76]. This does not alter the verdict in [03-feasibility](../he3/design/03-feasibility.md). Section [2.6](#26-which-fuel) models full self-supply with about 667 kg of tritium held per GWe, or a neutron share near 38% if the tritium is burnt instead.

---

## 8. Gaps and unverified items

| Gap | Effect |
|---|---|
| Whether the federal loans behind the restarts come from a programme open to every firm low-carbon source was not checked | settles one unresolved part of the commercial test for restarts, equal access to the support; the private financing share and competitive delivered price also need evidence |
| China's 10 MWe thorium salt reactor rests on one secondary source with no named speaker | the fuel-in-salt and thorium electricity rows move by about three years; revert at the December 2027 re-score if unconfirmed |
| Type One Energy, Tokamak Energy, Pacific Fusion, Xcimer, Zap, Terrestrial Energy and Moltex were researched only from search summaries or not at all | a faster entrant could be missing; stellarator and pulsed-power routes are under-represented |
| TAE's 2031 target covers a fusion demonstration [74]. The releases read give no first-plant site, fuel choice or first-power date. The 2025 machine results were seen only in secondary or search summaries. | the TAE row in section 2.1 carries no first-power date |
| Only the abstract of the 2023 experiment [72] and pages 1 to 6 of TAE's analysis [70] were checked | the abstract confirms alpha particle detection in the Large Helical Device and gives no figure for energy gain. The model discussion in section 2.6 covers only the pages read. |
| The ¹¹B(α,n)¹⁴N neutron yield of a p-¹¹B plasma was not found in a source read | the p-¹¹B neutron share in section 2.6 is awaiting a source |
| Korean nuclear costs, Japanese and EU firm low-carbon costs, and China's nuclear tariff were seen only in search summaries | the market table in section 1.2 is firm for the US and the UK only |
| CPI-U is a consumer-price proxy for project costs | conversion is reproducible but does not adjust for energy-sector input prices |
| Chinese fusion programmes beyond BEST were not resolved | the forecast may omit projects or evidence that would move the fusion dates |
| IFMIF-DONES's operating date of about 2034 was seen only in search summaries | the materials clock is dated at search-summary quality |
| No published in-vessel replacement interval or tritium start-up inventory for ARC was found | the three-year record step is inferred from design concepts |
| Helion's full-power date and the published physics objections to its machine were seen only in search summaries | treated as unconfirmed |
| The NRC final fusion rule may have been issued after 14 September 2026 | not checked |
| Sources marked "read in digest" were opened through a tool that returns a digest of the page | short quotations should be re-checked against the page before reuse |

---

## 9. Sources

Read means the page or report was opened and the cited statement found. Read in digest means it was opened through a tool that returns a digest of the page, so the statement was not checked word for word. Secondary means a tracker, encyclopaedia or news report rather than the originator.

| Ref | Source | Status |
|---|---|---|
| 1 | [Lazard LCOE+ July 2026, version 19.0](https://www.lazard.com/media/kcfconhf/lazards-lcoeplus_vf.pdf), comparison, assumptions and component pages | read |
| 2 | [Nuclear News Network, SPARC tracker](https://www.nuclearnewsnetwork.com/industry-trackers/fusion-energy-companies/cfs-sparc), updated 19 October 2026 | read, secondary |
| 3 | [MIT News, 17 December 2024](https://news.mit.edu/2024/commonwealth-fusion-systems-unveils-worlds-first-fusion-power-plant-1217); [ARC tracker](https://www.nuclearnewsnetwork.com/industry-trackers/fusion-energy-companies/cfs-arc), updated 11 October 2026 | read, tracker secondary |
| 4 | [Helion, Orion](https://www.helionenergy.com/orion); [Wikipedia, Helion Energy](https://en.wikipedia.org/wiki/Helion_Energy) for the fuel cycle | read, Wikipedia secondary |
| 6 | [ITER baseline press conference summary, 3 July 2024](https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf) | read |
| 7 | [STEP Fusion FAQs](https://stepfusion.com/faqs/) | read |
| 8 | [Nature World News on the IAEA World Fusion Outlook, 18 November 2026](https://www.natureworldnews.com/articles/73920/20261118/iaea-fusion-outlook-finds-record-money-ai-plasma-tools-80-billion-gap-before-power-reaches-grid.htm) | read, secondary |
| 9 | [World Nuclear News, 14 July 2026](https://world-nuclear-news.org/articles/fusion-industry-raised-usd45-billion-over-past-year-report-says) | read, secondary |
| 10 | [Böhnlein et al., arXiv 2606.26536, June 2026](https://arxiv.org/abs/2606.26536) | read in part, preprint |
| 11 | [Tang et al., Nature Energy, 2026](https://doi.org/10.1038/s41560-026-02023-8) | read in part, accepted-version text |
| 12 | [ITER, Tritium breeding](https://www.iter.org/mach/TritiumBreeding) | read |
| 13 | [MIT PSFC, BABY blanket, 20 May 2025](https://www.psfc.mit.edu/resources/news/baby-fusion-fuel/) | read |
| 14 | [World Nuclear News, 25 November 2025](https://world-nuclear-news.org/articles/international-agreement-signed-for-fusion-materials-research-facility) | read, secondary |
| 15 | [Ruđer Bošković Institute, 24 April 2026](https://www.irb.hr/eng/News/Following-Meeting-in-Japan-Key-Steps-Confirmed-for-the-Further-Development-of-the-DONES-Programme) | read |
| 16 | [ANS, 11 May 2026](https://www.ans.org/news/article-8019/clean-cores-fuel-test-complete-at-inls-atr/) | read, secondary |
| 17 | [World Nuclear News, 4 November 2025](https://www.world-nuclear-news.org/articles/chinese-msr-achieves-conversion-of-thorium-uranium-fuel) | read, secondary |
| 18 | [Department of Atomic Energy, 7 April 2026](https://dae.gov.in/prototype-fast-breeder-reactor-at-kalpakkam-tamil-nadu-attains-first-criticality) | read |
| 21 | [ANS, 2 July 2026](https://www.ans.org/news/article-8178/the-deadline-arrives-checking-in-on-the-reactor-pilot-program/); [DOE Reactor Pilot Program](https://www.energy.gov/ne/us-department-energy-reactor-pilot-program) | read |
| 22 | [Nuclear Engineering International, 13 November 2026](https://www.neimagazine.com/news/delays-for-darlington-smr/) | read, secondary |
| 25 | [Dow, 9 November 2026](https://corporate.dow.com/en-us/news/press-releases/dows-long-mott-generating-station-receives-nrc-construction-permit.html) | read |
| 26 | [Nuclear Engineering International, 19 June 2026](https://www.neimagazine.com/news/first-concrete-for-brest/) | read, secondary |
| 27 | [GAO-26-107385, 20 August 2026](https://files.gao.gov/reports/GAO-26-107385/index.html) | read in part |
| 28 | [OSTI, Proof of breeding in the Light Water Breeder Reactor, WAPD-TM-1612, 1987](https://www.osti.gov/biblio/5561162) | read |
| 29 | [Michigan Public, 16 October 2026](https://www.michiganpublic.org/transportation-infrastructure/2026-10-16/united-states-nuclear-plants-palisades-michigan) | read, secondary |
| 30 | [Carnegie Endowment, hyperscaler nuclear commitments, June 2026](https://carnegieendowment.org/research/2026/06/beyond-the-hype-assessing-hyperscaler-nuclear-commitments-against-us-energy-realities) | read |
| 31 | [World Nuclear News, Palisades enters cold shutdown](https://www.world-nuclear-news.org/articles/palisades-enters-cold-shutdown-on-road-to-restart) | read, secondary |
| 32 | [Nuclear Engineering International, China refuels thorium reactor without shutdown](https://www.neimagazine.com/news/china-refuels-thorium-reactor-without-shutdown/) | read, secondary, unattributed |
| 33 | [World Nuclear News, construction of Chinese HTGR begins, 6 November 2026](https://world-nuclear-news.org/articles/construction-of-chinese-htgr-begins) | read, secondary |
| 35 | [Federal Register, NRC proposed rule on fusion machines, 26 February 2026](https://www.govinfo.gov/content/pkg/FR-2026-02-26/html/2026-03865.htm) | read in part |
| 37 | [Utility Dive, 12 June 2025, prices of existing-reactor contracts](https://www.utilitydive.com/news/meta-constellation-ppa-could-be-first-of-many-deals-for-existing-reactors/750567/) | read, secondary, analyst estimates |
| 38 | [Nuclear Engineering International, China commissions BEST fusion facility, 6 October 2026](https://www.neimagazine.com/news/china-commissions-best-fusion-facility/) | read, secondary |
| 39 | [World Nuclear News, Hermes 1 construction deadline extended](https://world-nuclear-news.org/articles/regulator-extends-hermes-1-reactor-construction-deadline) | read, secondary |
| 40 | [DOE Fusion Energy Sciences, advisory committee slides, 27 March 2026](https://science.osti.gov/-/media/About/pdf/scac/meetings/2026/FES-SCAC-03272026.pdf) | read in digest |
| 41 | [DOE, AI to reduce reactor licensing timelines, 26 March 2026](https://www.energy.gov/ne/articles/department-energy-unleashes-ai-reduce-reactor-licensing-timelines) | read in digest |
| 42 | [Delaporte-Mathurin et al., arXiv 2509.26174, BABY 1 litre campaign](https://arxiv.org/abs/2509.26174) | read in digest, abstract |
| 43 | [Insurance Times, Lloyd's fusion insurance facility](https://www.insurancetimes.co.uk/news/lloyds-markets-first-nuclear-fusion-insurance-facility-launches/1456764.article) | read in digest |
| 44 | [DESNZ, Electricity Generation Costs 2025](https://assets.publishing.service.gov.uk/media/69ba657326909a14239612e3/electricity-generation-costs-report-2025.pdf) | read in digest |
| 45 | [Epoch AI, AI data centre cost breakdown, 14 May 2026](https://epoch.ai/data-insights/ai-datacenter-cost-breakdown) | read in digest |
| 46 | [IEA, Energy and AI, key questions](https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary) | read in digest |
| 47 | [DOE Office of Nuclear Energy, fifth advanced reactor criticality, 6 August 2026](https://www.energy.gov/ne/articles/office-nuclear-energy-celebrates-fifth-advanced-reactor-criticality) | read in digest |
| 48 | [ANS, Aalo criticality, 6 July 2026](https://www.ans.org/news/2026-07-06/article-8182/aalo-atomics-achieves-criticality-on-july-4/) | read in digest, secondary |
| 49 | [ANS, Antares, Last Energy and Radiant authorisations, 2 November 2026](https://www.ans.org/news/article-8549/antares-last-energy-and-radiant-hit-doe-authorization-milestones/) | read in digest, secondary |
| 50 | [Power Magazine, Natrium timeline](https://www.powermag.com/terrapowers-kemmerer-1-enters-construction-timeline-of-the-natrium-projects-road-to-first-power/) | read in digest, secondary |
| 51 | [ANS, Centrus HALEU, 6 July 2026](https://www.ans.org/news/2026-07-06/article-8180/doe-contract-boosts-centruss-haleu-goals-as-urenco-continues-leu-expansion/) | read in digest, secondary |
| 52 | [ANS, Long Mott construction permit, 10 November 2026](https://www.ans.org/news/article-8573/nrc-issues-construction-permit-for-dowxenergy-long-mott-project/) | read in digest, secondary |
| 54 | [World Nuclear News, Chinese reactor start-up milestones, 3 August 2026](https://world-nuclear-news.org/articles/chinese-reactors-start-up-milestones) | read in digest, secondary |
| 55 | [Canadian Nuclear Laboratories, ANEEL demonstration fuel, 16 April 2026](https://www.cnl.ca/ccte-cnl-initiate-fabrication-of-thorium-based-aneel-fuel-for-commercial-reactor-demonstration/) | read in digest |
| 56 | [Paul Scherrer Institute, project Balder](https://www.psi.ch/en/ahl/project-balder) | read in digest |
| 57 | [ANS, Molten Chloride Reactor Experiment, 15 October 2026](https://www.ans.org/news/2026-10-15/article-8491/molten-saltfueled-reactor-experiment-approved-for-doe-costshared-funding/) | read in digest, secondary |
| 58 | [Latitude Media, Meta nuclear agreements, 9 January 2026](https://www.latitudemedia.com/news/meta-strikes-6-6-gw-nuclear-deal) | read in digest, secondary |
| 59 | [World Nuclear News, OPG to revise first SMR timeline and cost, 11 November 2026](https://www.world-nuclear-news.org/articles/opg-to-revise-timeline-and-cost-of-first-smr-unit) | read in digest, secondary |
| 60 | [Business Today, thorium reactors, 12 April 2026](https://www.businesstoday.in/latest/economy/story/bt-explainer-why-thorium-based-reactors-are-decades-away-from-deployment-525258-2026-04-12) | read in digest, secondary |
| 61 | [ANS, Hermes 2 groundbreaking, 21 April 2026](https://www.ans.org/news/2026-04-21/article-7964/kairos-power-breaks-ground-on-first-powerproducing-reactor-in-oak-ridge/) | read in digest, secondary |
| 62 | [Churchill et al., arXiv 2609.28730, turbulence surrogates for stellarator optimisation](https://arxiv.org/abs/2609.28730) | read in digest, abstract |
| 63 | [Institute for Progress, nuclear power plant construction costs](https://ifp.org/nuclear-power-plant-construction-costs/) | read in digest, secondary survey |
| 64 | [ANS, X-energy and TerraPower updates, 17 August 2026](https://www.ans.org/news/2026-08-17/article-8297/xenergy-terrapower-share-updates-on-advanced-reactor-projects/) | read in digest, secondary |
| 65 | [Google DeepMind, AI for fusion energy with Commonwealth Fusion Systems, 16 October 2025](https://deepmind.google/discover/blog/bringing-ai-to-the-next-generation-of-fusion-energy/) | read in digest |
| 66 | BLS CPI-U, US city average, all items, unadjusted. [2018 annual average](https://www.bls.gov/regions/mid-atlantic/data/consumerpriceindexannualandsemiannual_table.htm) 251.107 and [November 2026, table 1](https://www.bls.gov/news.release/archives/cpi_12102026.htm) 336.040 | read |
| 67 | [Ontario Power Generation, 2026 Q3 financial statements](https://www.opg.com/wp-content/uploads/2026/11/2026-Q3-OPG-PR-MDA-FS-FINAL.pdf#page=20) | cited in digest |
| 68 | [JAEA, Outline of HTTR](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html), 2004 and 2010 operating milestones | read |
| 69 | [Wurzel and Hsu, Progress toward fusion energy breakeven and gain as measured against the Lawson criterion, Physics of Plasmas 29, 062103, 2022; arXiv 2105.10954](https://arxiv.org/abs/2105.10954) | read, preprint text: the minimum-value tables and appendix D |
| 70 | [Putvinski, Ryutov and Yushmanov, Fusion reactivity of the pB11 plasma revisited, Nuclear Fusion 59, 076018, 2019](https://doi.org/10.1088/1741-4326/ab1a60); [TAE's copy](https://tae.com/wp-content/uploads/fliphtml5/139/files/basic-html/) | read in digest, pages 1 to 6 of 9; the authors are TAE staff |
| 71 | [Wang, Li, Wu and Cui, Revisiting p-11B fusion: updated cross-sections, reactivity, and energy balance, arXiv 2601.00241, January 2026](https://arxiv.org/abs/2601.00241) | read in digest, preprint |
| 72 | [Magee et al., First measurements of p11B fusion in a magnetically confined plasma, Nature Communications 14, 955, 2023](https://www.nature.com/articles/s41467-023-36655-1) | [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/36804939/) read on 18 December 2026 |
| 73 | [TAE Technologies, Trump Media and Technology Group to merge with TAE Technologies, 18 December 2025](https://tae.com/trump-media-and-technology-group-to-merge-with-tae-technologies/) | read |
| 74 | [World Nuclear News, Trump Media announces merger with fusion firm TAE Technologies, 19 December 2025](https://www.world-nuclear-news.org/articles/trump-media-announces-merger-with-fusion-firm-tae-technologies) and [TAE Technologies, Norm upgrade, 17 November 2026](https://tae.com/tae-technologies-upgrades-norm-fusion-reactor-to-underpin-commercial-development/) | both read. The first is a secondary source for the beam count. The second gives the target fuel and demonstration date. |
| 75 | [Trump Media, shareholder approval, 14 December 2026](https://www.globenewswire.com/news-release/2026/12/14/3421223/0/en/trump-media-technology-group-shareholders-approve-the-proposed-merger-with-tae-technologies.html) and [Trump Media and TAE Technologies, merger close, 16 December 2026](https://www.globenewswire.com/news-release/2026/12/16/3423128/0/en/Trump-Media-Technology-Group-and-TAE-Technologies-Close-Merger.html) | both read |
| 76 | [Helion, new fusion energy milestones, 13 February 2026](https://www.helionenergy.com/newsroom/helion-achieves-new-fusion-energy-milestones); [Helion FAQ, updated 18 May 2026](https://www.helionenergy.com/faq) | read in digest; FAQ read in part |
| 77 | [ITER safety FAQ, total amount of tritium stored on site](https://www.iter.org/faqs?thematic=75) | read, prospective site maximum |

---

## 10. Re-scoring

Re-score every December, or sooner when a trigger below fires. Unless a row says otherwise, the geography is the US and the test is the firm low-carbon scenario in section 1.1. Its trigger states the cut-off and support condition. Use the source in the corresponding evidence row in sections 2 to 4, then record the next observation that would count as a miss. For each row record happened, missed or open against its test, and replace the forecast if the evidence moved. A row whose late date passes without the event has failed. Git keeps the earlier forecasts.

| Trigger | If it happens | If it does not |
|---|---|---|
| SPARC first plasma by end 2027 and Q above 1 by end 2028 | pilot holds at 2038; record the interval without inferring an AI effect | pilot moves a year later for each year of slip |
| An integral breeding experiment of 100 litres or more within 10% of its neutronics prediction by 2030 | breeding design becomes a calculation; pilot and supported dates hold | supported site moves later |
| A pilot closes its tritium account with a net ratio above 1 over a year by 2038 | fuel clock stops binding on first plants | commercial close moves later |
| A second unit of a pilot design is ordered before the first has run for a year | supported site moves 3 to 5 years earlier | the three-year record step is too short |
| A pilot reports capital cost and delivered power on the basis in §2.2 | compare with $6,611/kW at the low-carbon marker and $1,925/kW at the gas benchmark under those assumptions | keep cost parity open until comparable evidence appears |
| NRC final fusion rule by end 2027, and a Part 30 licence for a plant above 100 MWe by 2030 | regulation is off the critical path | add the slip to the pilot |
| A fusion project closes non-recourse debt behind an insurer or vendor performance guarantee | commercial close moves earlier by the record years saved | no change |
| A fusion plant reaches financial close by 2046 under the stated firm low-carbon test | move the near-term judgement earlier and inspect financing and cost evidence | retain the broad range and record the miss |
| A disclosed price above 150 $/MWh in a firm carbon-free contract with a buyer that holds no equity in the seller, with no cheaper offer or current cost source for the same product, place and date | the benchmark for this test rises to that price and commercial dates move earlier | the 107 $/MWh marker stands; an expensive contract disclosed alongside a cheaper matching offer does not move it |
| Darlington reassessment, mid-2027: unit 1 is no more than a year past October 2030 and CAD 2bn over CAD 7.7bn, and units 2 to 4 are at least 20% cheaper than unit 1 | confirms the small modular rows and the early-fleet learning rate | failing either part moves small modular close to 2038, once even if both fail; early-fleet learning is withdrawn only if the 20% part fails; a part the reassessment does not report stays open |
| ANEEL loaded in a commercial power reactor by 2031 | thorium fuel on time | thorium reloads later |
| A primary Chinese source confirms the 10 MWe thorium salt reactor by end 2027 | the 2032 salt rows hold | revert both thorium salt reactor electricity and fuel-in-salt first output to 2035 |
| Any salt reactor reports a measured conversion ratio above 0.5 by 2040 | breeding in salt moves earlier | it moves later |
| Centrus 12 t/yr HALEU capacity operating by end 2029 | HALEU-bound commercial dates hold | they move later by the slip |
| A p-¹¹B experiment measures fusion power above its bremsstrahlung and synchrotron losses, with electrons measured cooler than ions, by 2035 | add a p-¹¹B line to section 5, dated from that result | p-¹¹B stays outside the forecast |
| Helion runs D-³He on helium-3 recovered from its own D-D reactions and states its tritium inventory, by 2030 | report it beside section 2.6, and replace the 667 kg per GWe equilibrium only if power, duty, operating history and fuel balance match its full self-supply at steady state | the self-supplied D-³He case stays a calculation |

---

## 11. How this forecast was challenged

On 4 December 2026 the fusion dates, the cost and finance framing, and the fission and thorium dates were challenged with evidence for earlier and later outcomes. The earlier analysis used an assumption of rapid AI progress, but that assumption is not treated as evidence or as a quantified date adjustment here. The main challenges and what came of them:

| Challenge | Outcome |
|---|---|
| The definition said "cheapest firm alternative", which in the US is gas, but the central path was timed to match new nuclear | accepted; the test now names a firm low-carbon benchmark and reports the gas date alongside |
| Lazard's 129 $/MWh is gas at a 30% capacity factor, not baseload | accepted; baseload gas is 51 to 69 $/MWh |
| The screen mixed 2018 and 2026 dollars and the target was inconsistent | accepted; the conversion now uses a dated BLS observation, and plant counts are sensitivity arithmetic |
| A multi-unit site of 400 MWe units needs no scale-up to a first gigawatt machine | accepted; the supported-site judgement allows several smaller units |
| The AI allowance was asserted as a quantified date shift | accepted; the forecast now describes possible mechanisms without attributing a specific year saving |
| Repeat builds of five to six years, and the Part 30 licensing route | accepted |
| AI-driven buyers make firm carbon-free power worth a premium | treated as a possible demand effect; no willingness-to-pay figure is inferred from annual cost |
| AI can simulate away neutron exposure testing | rejected; no validation data exist at fusion conditions |
| Insurance or guarantees can replace operating record for market-terms lenders | rejected for now; a market is forming but no product was found |
| Aneutronic or low-tritium fuels bypass the fuel clock | rejected. Both p-¹¹B models in section 2.6 omit synchrotron loss. Self-supplied D-³He trades the breeding clock for a tritium store or a neutron share. |
| Licensing is the brake AI will release | Rejected. The NRC decided on the Long Mott construction permit within 18 months [52]. This single review establishes neither a typical licensing time nor how much time AI could save. |
| Thorium breeding had never been shown | accepted as a framing error; Shippingport operated from 1977 to 1982, with its breeding result documented in 1987; the open milestone is breeding in salt |
| Whether a restart or uprate already meets the test | Loan and power announcements alone leave commercial status open |
| The fuel-in-salt row relied on company announcements | accepted; distinguish announced targets from operating evidence and use the Chinese report as unconfirmed |

The earlier challenge cases used different assumptions about AI, cost and market conditions, so they do not isolate an AI effect. Their dates are not probability estimates and are not used to derive the current judgement.

## Open questions

- **How fast will the firm low-carbon benchmark fall?** The 107 $/MWh marker is a 2026 figure. Its alternatives may learn faster than fusion, which Tang et al. place in the slowest class [11], but the relative rates are uncertain. A forecast for the 2050s needs a stated value for it then.
- **Do the restart loans count as neutral support?** Commercial status also requires evidence of the private financing share and delivered price.
- **How much tritium does a deuterium-tritium plant hold?** It fixes the helium-3 by-product in section 7 and the fleet growth limit in section 2.3, and is awaiting calculation.
- **Will lenders pool operating record across units of one design?** The central path assumes that evidence from a supported site can help a later project obtain financing.
- **How much of the VHTR budget could be obtained under actual supply contracts?** The model currently has no supplier-backed prices.
- **Does the p-¹¹B window survive synchrotron loss and transport?** Both models in section 2.6 omit synchrotron loss. One also omits transport.
- **What neutron share does a p-¹¹B plant produce once ¹¹B(α,n)¹⁴N is counted?** Only the ¹¹B(p,n)¹¹C channel, at about 10⁻⁵, was found in a source read here.
- **Where between the two D-D cases in section 2.6 would a self-supplied D-³He plant run?** Helion states it will burn deuterium, tritium and helium-3 throughout. The tritium it holds and the neutron share it accepts await its fuel balance.
