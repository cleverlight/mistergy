# He-3 Programme - 15 Kilogram-Scale Closure

[Section 03](03-feasibility.md) closed the laser photodisintegration route for production. [Section 11](11-alternative-routes.md) identifies lithium-6 breeding as a candidate for further assessment, subject to unverified capture and facility assumptions. [Section 13](13-neutron-free-routes.md) examines two reactions that emit no neutron directly. Neutron-free operation remains unproven for both. This section asks whether any route can reach kilograms per year.

This section tests a 3 to 30 kg/yr mission against four production pathways. **The calculations rule out or constrain several proposed routes under their stated assumptions, but the natural-helium case remains unresolved because the global isotope abundance and recoverable fraction are not established.** The evidence here does not demonstrate that any route can deliver the mission.

This is a scenario calculation, not a licensing or market assessment. The inventory arithmetic follows from tritium decay; whether a particular inventory can be licensed depends on jurisdiction, facility design and controls, and is not established here.

---

## 1. The mission this section tests

[01-overview](01-overview.md) §1.4 derives the canonical demand figure: **about 90 kg of helium-3 per gigawatt-electric per year** for a D-³He plant. That sets the scale for everything below.

A useful stopgap supply for a fusion developer is therefore of order:

```
  3 kg/yr  / 90 kg per GW(e)-yr  =  0.033 GW(e)  =  33 MW(e)
  30 kg/yr / 90 kg per GW(e)-yr  =  0.333 GW(e)  =  333 MW(e)
```

**So the mission band is 3 to 30 kg/yr**, which fuels 33 to 333 MW(e) of D-³He plant. The originating concept note's 50-100 g/day target, which §1.4 records as 18 to 37 kg/yr, overlaps this band. The band starts six times lower and stops short of that target's upper end, so a shortfall quoted against one is not a shortfall against the other.

Against it, the conditional lithium-6 example models **12 g/yr** at its 1% capture case ([00-summary](00-summary.md) §8). The gap at the mission floor is a factor of 250.

---

## 2. A helium-3 nucleus has four possible origins

The classification is by origin, which is what makes it complete. A helium-3 nucleus either exists already or is produced. A produced one comes from tritium decay or directly from a reaction, and the direct reactions divide into neutron removal from helium-4 and all others.

| # | Origin | Representative routes | Examined in |
|---|---|---|---|
| A | Tritium decay | Li-6 breeding, fission, hybrids, spallation, ⁷Li(γ,t) | §3, the decay constant |
| B | Direct, by removing a neutron from ⁴He | ⁴He(γ,n)³He, spallation on helium | §4, threshold and the competing proton channel |
| C | Direct, in another nuclear reaction | D-D fusion's helium-3 branch, ⁶Li(p,α)³He | §5, fusion gain and §6, thick-target yield |
| D | Helium-3 that already exists | natural helium, lunar regolith | §7, the size of the resource |

A route with two branches counts under both: D-D fusion is in C for its helium-3 branch and in A for its tritium branch.

---

## 3. Origin A: the tritium routes, and why the inventory cannot be reduced

Family A covers the fission and breeding routes. One relation fixes what each of them has to hold.

### 3.1 The inventory relation

Tritium decays at its own rate and nothing in a reactor changes it. At steady production rate P, the inventory held reaches the equilibrium where production balances decay, so N = P/λ. With the tritium decay constant from [11-alternative-routes](11-alternative-routes.md) §2.3:

```
  lambda = ln2 / 12.32 yr = 0.0563 /yr
  mean holding time = 1 / 0.0563 = 17.8 yr
```

Tritium and helium-3 have the same molar mass to four figures, 3.016 g/mol, so the relation collapses to a form with no unit conversion in it at all:

> **Tritium held, in kg, is the helium-3 production rate in kg/yr multiplied by 17.8.**

### 3.2 What the mission therefore costs

| He-3 produced | Tritium held at all times | Comparison |
|---|---|---|
| 12 g/yr (lithium-6 example, 1% capture) | 0.21 kg | illustrative steady-state inventory |
| 60 g/yr (the same example, 5% capture) | 1.1 kg | illustrative steady-state inventory |
| **3 kg/yr (mission floor)** | **53.4 kg** | For scale, ITER gives a prospective site maximum of 4 kg |
| 30 kg/yr (mission ceiling) | 534 kg | illustrative steady-state inventory; licensing status is jurisdiction- and design-specific |

The arithmetic for the floor:

```
  53.4 kg = 3 kg/yr × 17.8 yr
```

The [ITER safety FAQ](https://www.iter.org/faqs?thematic=75) says the French safety authorities will set the maximum tritium inventory for the whole site at no more than 4 kg. The FAQ gives a prospective ceiling and does not establish a licence condition.

**The inventory is a material design constraint on family A.** A design that doubles its helium-3 output doubles the steady-state tritium inventory. This calculation does not establish a regulatory limit or determine whether any specific facility could be licensed.

Two consequences follow that are easy to miss:

- **Ageing the tritium elsewhere moves the inventory without reducing it.** At the mission floor the ageing facility still holds 53.4 kg at equilibrium. Its licensing requirements would depend on the site and design.
- **Decay delays recovery.** At 1% capture, the [section 11](11-alternative-routes.md) §2.3 table compares the helium-3 accumulated since start-up with the amount available if tritium decayed immediately. Its rounded masses give 28.2 g / 120 g = 23.5% after 10 yr and 95.8 g / 240 g ≈ 39.9% after 20 yr. These fractions describe cumulative yield. The production rate at each date is a separate quantity.

### 3.3 No machine architecture escapes it, hybrids included

The natural response is to burn the tritium as it is bred, in a fission-fusion hybrid or a coupled plasma, keeping the helium-3 and destroying the inventory. **No fusion reaction converts tritium into helium-3.** The candidates, with their products:

| Reaction | Products | Helium-3 yield |
|---|---|---|
| D + T | ⁴He + n | none; the tritium is consumed |
| T + T | ⁴He + 2n | none; two tritons are consumed |
| D + ³He | ⁴He + p | negative; it consumes helium-3 |
| T -> ³He + e⁻ + ν̄ | beta decay, 12.32 yr | **the only route, and it is not a fusion reaction** |

Beta decay is the sole mechanism. So burning a triton does not preserve a helium-3 atom, it destroys the only thing that was ever going to become one, and the output falls by exactly as much as the inventory does. N = P/λ holds throughout, with a smaller P.

A hybrid does multiply neutrons, which raises P. It raises the inventory by the same factor.

### 3.4 The decay constant cannot be altered

The remaining escape is to speed up the decay, which would fix the ramp and the inventory together because both are proportional to 1/λ. It is the correct lever and it is not available.

**The beta particle does not exist before the decay.** It is created at the instant the weak interaction converts a neutron into a proton, so an external field has nothing to act on. The rate is set by the weak coupling constant, the nuclear matrix element and the available phase space, and tritium is slow because its beta endpoint is only 18.6 keV, one of the smallest known, with phase space scaling as roughly the fifth power of it.

Granting a mechanism for the sake of argument, the field needed to double the rate by shifting the endpoint is:

```
  fractional shift to double a Q⁵ rate = 2^0.2 - 1 = 0.149
  0.149 × 18.6 keV = 2.77 keV
  2,770 V / 2.0 × 10⁻¹⁵ m = 1.39 × 10¹⁸ V/m
```

The Schwinger limit, above which the vacuum itself breaks down into electron-positron pairs, is 1.32 × 10¹⁸ V/m. The required field is 1.05 times it, so it is not a field that can exist, and any approach to it would strip the atom and accelerate the triton away first.

One genuine effect is **bound-state beta decay**: a fully stripped nucleus can emit its beta electron into an empty bound orbital of the daughter, changing the available phase space. For bare ¹⁸⁷Re the cited measurement reports a half-life near 33 years, compared with about 43 billion years for neutral atoms. That result is specific to rhenium and does not establish a tritium decay-rate change. No tritium-specific calculation or measurement is cited here, so this section makes no quantitative claim about the effect of ionisation on tritium decay.

The size of any tritium environmental effect is not quantified here. A general precision bound would require a tritium-specific source and calculation.

---

## 4. Origin B: removing a neutron from helium-4

This is the route the programme was built on, and it is closed twice over.

[13-neutron-free-routes](13-neutron-free-routes.md) §1 records the structural problem: the ⁴He(γ,p)³H separation energy is 19.814 MeV, which is 0.764 MeV **below** the 20.578 MeV ⁴He(γ,n)³He separation energy. Recoil raises the stationary-target photon thresholds to about 19.867 and 20.635 MeV respectively, so the proton channel is open whenever the helium-3 channel is. A helium-4 target has no tritium-free photon window, which means family B also produces tritium.

The rate verdict belongs to [03-feasibility](03-feasibility.md) and is unchanged here: short of the originating 50 g/day target by 2.7 × 10¹¹ in the canonical conditional case. Against the mission band of this section, using the same annual output of 6.78 × 10⁻⁸ g/yr at both ends:

```
  3,000 g/yr / 6.78 × 10⁻⁸ g/yr = 4.4 × 10¹⁰     → canonical conditional shortfall at the mission floor
  30,000 g/yr / 6.78 × 10⁻⁸ g/yr = 4.4 × 10¹¹    → canonical conditional shortfall at the mission ceiling
```

---

## 5. Origin C by fusion: the D-D route, and why it is circular

D-D fusion has a branch that produces helium-3 **directly**, as ⁶Li(p,α)³He in §6 also does. Its other branch produces a triton, which becomes helium-3 only by decay:

```
  D + D  ->  ³He + n   (3.27 MeV)   about half of reactions
  D + D  ->  T   + p   (4.03 MeV)   about half of reactions
```

The direct branch needs no 17.8 yr holding time and no tritium inventory. The other branch carries both unless its triton is burnt, and a burnt triton yields no helium-3. The figures here count the direct branch only; [section 11](11-alternative-routes.md) §3.3 credits both. The fusion power needed is startlingly small. Taking the helium-3 branch as half of all D-D reactions, and 3.65 MeV as the mean energy released per reaction:

```
  3,000 g/yr / 3.016 g/mol = 995 mol/yr
  995 mol/yr × 6.022 × 10²³ /mol = 5.99 × 10²⁶ atoms/yr
  D-D reactions = 2 × 5.99 × 10²⁶ = 1.20 × 10²⁷ /yr
  per second = 1.20 × 10²⁷ / 3.156 × 10⁷ = 3.80 × 10¹⁹ /s
  3.80 × 10¹⁹ × 3.65 MeV × 1.602 × 10⁻¹³ J/MeV = 2.22 × 10⁷ W
```

**22.2 MW of D-D fusion power would supply the mission floor.** The obstacle is the gain at which that power has to be produced, because the input scales as the fusion power divided by the machine gain:

| Machine gain Q(D-D) | Input power for 3 kg/yr |
|---|---|
| 0.001 | 22,200 MW |
| 0.01 | 2,220 MW |
| 0.1 | 222 MW |
| 1.0 | 22 MW |

And D-D is far harder than D-T at the same conditions in this illustrative model. The following 50 keV Maxwellian reactivities are unpinned inputs, and the ratio is a sensitivity calculation rather than a verified performance prediction. A reproducible comparison requires a named evaluated reactivity dataset, branch convention and temperature definition; the Bosch-Hale parameterisation is a starting reference, not confirmation of these exact inputs:

```
  8.7 × 10⁻²² / 1.2 × 10⁻²³ = 72.5          reactivity ratio
  17.6 / 3.65 = 4.82                        energy per reaction ratio
  72.5 × 4.82 / 2 = 175                     D-T power density advantage
```

Under those inputs, **Q(D-D) = 0.1 corresponds to roughly the power-density ratio associated with Q(D-T) = 17.5**. This is not a general equivalence in confinement quality, and it is not a comparison to an ITER design point. The numerical comparison remains provisional until the reactivities and machine assumptions are pinned.

---

## 6. Origin C by accelerator: ⁶Li(p,α)³He and the thick-target ceiling

[13-neutron-free-routes](13-neutron-free-routes.md) §4 identifies this reaction. On paper it offers direct helium-3, no tritium, no free neutron, exothermic at Q = +4.02 MeV, and MeV protons rather than a GeV accelerator.

This example estimates the competition between energy loss and reactions in a thick target. It assumes a mass stopping power of 100 MeV cm²/g and a cross-section of 100 mb for a 2 MeV proton in 95% enriched lithium metal. Both are unverified round inputs. The model also treats them as constants throughout the path.

```
  0.534 g/cm³ / 6.05 g/mol × 6.022 × 10²³ /mol × 0.95 = 5.05 × 10²² /cm³
  range = 2 MeV / (100 MeV cm²/g × 0.534 g/cm³) = 0.0375 cm
  yield = 0.0375 cm × 5.05 × 10²² /cm³ × 1.0 × 10⁻²⁵ cm² = 1.89 × 10⁻⁴
  beam energy per atom = 2 MeV / 1.89 × 10⁻⁴ = 10,580 MeV
```

**About 10.6 GeV of beam per helium-3 atom, to liberate a reaction energy of 4.02 MeV**, an energy return of order 10⁻⁴. The nominal exothermicity is irrelevant because the beam pays for stopping, not for the reaction. Scaled to the mission:

| Assumed cross-section | Beam energy per atom | Input power for 3 kg/yr |
|---|---|---|
| 10 mb | 106 GeV | 322 GW |
| 100 mb | 10.6 GeV | 32 GW |
| 1,000 mb, generous | 1.1 GeV | 3.2 GW |

This agrees with the rate in [13-neutron-free-routes](13-neutron-free-routes.md) §5 to within an order of magnitude. Both rest on unverified cross-section and stopping inputs, so the agreement checks the arithmetic and does not validate either. **Under the 100 mb case, a 1 MW beam would make about 0.09 g of helium-3 a year** (3,000 g × 1 MW / 32,000 MW). In this thick-target model the loss is to atomic electrons, which a more efficient accelerator does not change.

---

## 7. Origin D: extraction, a resource scenario with unresolved inputs

[11-alternative-routes](11-alternative-routes.md) §3.4 closes lunar regolith on thermal grounds alone, at 16 to 39 MWh per gram merely to heat the regolith enough to release the implanted helium, before excavation or transport. Nothing here revisits it.

Natural helium is different. [11-alternative-routes](11-alternative-routes.md) §3.5 models world helium production as 7.1 × 10⁹ mol/yr and calculates contained helium-3 of 2.2 kg/yr at an assumed abundance of 10⁻⁷ and 21.5 kg/yr at 10⁻⁶. The fraction of that modelled stream corresponding to the mission floor is:

```
  at 10⁻⁶: 995 mol/yr / (7.1 × 10⁹ mol/yr × 1.0 × 10⁻⁶) = 0.140
  at 10⁻⁷: 995 mol/yr / (7.1 × 10⁹ mol/yr × 1.0 × 10⁻⁷) = 1.40
```

**Under the two abundance assumptions above, 3 kg/yr corresponds to processing about 14% of the modelled annual helium stream at the higher abundance, and more than the whole modelled stream at the lower abundance.** These are scenarios, not measured global helium-3 abundance bounds; the worldwide isotope abundance and recoverable fraction are not established by the cited commodity total.

This route avoids a tritium production and decay chain, but its practical yield, isotope separation factor, recoverable global feed and economics are not established here. The boiling-point difference alone does not quantify enrichment performance or demonstrate that existing plants recover helium-3 at a useful rate. Treat natural-helium extraction as a resource scenario requiring field-specific isotope data and process measurements.

The calculation is bounded by the commodity-flow assumption rather than by demand. It does not show that the global stream has either isotope abundance, that the contained isotope is recoverable, or that processing capacity exists. Extraction is therefore a candidate route for further measurement, not a demonstrated mission supply.

---

## 8. Verdict

**No route assessed here is demonstrated to deliver 3 kg/yr of helium-3.** The conclusion for natural-helium extraction is conditional on isotope abundance, recoverable feed and process performance that are not established by the cited commodity data.

| Origin | Best case against the mission | Limit |
|---|---|---|
| A, tritium decay | 53.4 kg illustrative steady-state tritium inventory at 3 kg/yr output; licensing is not assessed | the decay constant, a weak-interaction property |
| B, ⁴He(γ,n) | canonical conditional shortfall of 4.4 × 10¹⁰ at the floor and 4.4 × 10¹¹ at the ceiling; co-produces tritium by construction | threshold physics and the lower proton channel |
| C, D-D fusion | 22.2 MW under the stated branch and energy assumptions; comparative reactivity inputs remain provisional | requires a fusion system; the performance comparison is not verified |
| C, ⁶Li(p,α) | 32 GW of beam power for 3 kg/yr | thick-target yield near 10⁻⁴ |
| D, extraction | 14% of modelled world helium flow at an assumed 10⁻⁶ abundance; global abundance and recovery are unverified | missing isotope and process data |

Three implications follow, and they are the reason this section is worth its length:

1. **Fission reaches helium-3 only through tritium, so kilogram output carries a very large tritium inventory.** Its access in this assessment is family A, where a constant of nature fixes 17.8 kg held for every kg/yr, or 53.4 kg at the mission floor. That is a severe constraint and not a proof that no facility could hold it, since licensing is not assessed. This section does not establish why breeder reactors supply no helium-3 at that scale.
2. **A fusion developer's helium-3 strategy may require offtake and its own D-D breeding.** The present assessment does not establish a reliable external source at kilogram scale; extraction remains conditional on isotope and process measurements.
3. **This does not touch the VHTR, the laser array, the coherent combining or the gamma source.** The verdict is on one mission, reached by arithmetic. [14-surviving-mission](14-surviving-mission.md) is unaffected, and so is the reason the array is worth building.

The lithium-6 route remains what [11-alternative-routes](11-alternative-routes.md) §4 says it is: a candidate for further assessment at instrumentation-scale quantities, subject to its stated capture and facility assumptions. This section does not establish that scaling it can serve a kilogram-scale market.

---

## Open questions

- [ ] **The ⁶Li(p,α)³He cross-section used in §6 is assumed at 100 mb, not read.** The same gap is recorded in [13-neutron-free-routes](13-neutron-free-routes.md). The conclusion survives three orders of magnitude of error in it, so this is a precision question rather than a verdict question, but the table should carry measured values.
- [ ] **The proton mass stopping power in §6 is a round 100 MeV cm²/g rather than a tabulated value.** A stopping-power table for lithium at 0.5 to 3 MeV would replace both it and the single-energy treatment, which ignores the cross-section's variation over the slowing-down range.
- [ ] **The helium-3 abundance in natural helium is the number that decides whether §7 has a route at all**, and it is quoted across the order of magnitude that decides it. Abundances are measured per field and vary with the radiogenic helium-4 fraction, so a single world figure may not be the right form for the question.
- [ ] **The D-T to D-D power density ratio in §5 is evaluated at a single temperature.** A real comparison optimises each reaction over its own temperature profile and confinement, and 175 is an estimate of the penalty rather than a calculated one.
- [ ] **Nothing here establishes what cryogenic helium isotope separation actually costs** at the scale §7 needs. That number and the abundance above bear on whether the extraction scenario can work. The other routes in §8 remain conditional on their own open inputs. Costing separation is outside this repository's competence as currently written.
