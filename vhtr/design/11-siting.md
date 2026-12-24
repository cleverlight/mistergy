# 11 · Siting and Civil Layout

## Below-Grade Installation

Below-grade installation is a layout concept, not a selected or validated configuration. Geotechnical, flooding, seismic, shielding, construction and access analyses are outstanding.

### The 20 m Envelope Interpreted

The 20 m × 20 m × 20 m envelope spans **total installed height**, split between below and above grade:

| Zone | Approximate depth | Contents |
|---|---|---|
| Above grade | 0 to +8 m | Turbine (upper turbomachine), RCCS exhaust stack, building vent and filter, confinement building |
| Below grade | 0 to −12 m | Reactor vessel including control rod drives, coaxial cross-vessel, lower turbomachine, recuperator, precooler |

The cavity floor sits ~12 m below grade. The tallest above-grade element (RCCS exhaust stack or maintenance crane structure) reaches ~8 m. Total vertical span: 20 m.

On the drawings, the 100 MW(th) reactor vessel, ~11 m tall including its control rod drives, stands wholly below grade. The ~12 m (125 MW(th)) and ~13 m (150 MW(th)) vessels of [§03](03-core.md#sizing-estimate) do not fit a 12 m deep cavity once their supports and a roof slab are added. Nothing here solves that.

### What the Below-Grade Layout Still Needs to Demonstrate

**RCCS geometry.** The nominal 20 m vertical span could contribute to natural draught. It is not a calculated effective stack height, and no analysis shows sufficient airflow or acceptable fuel temperature at the proposed decay-heat load.

**Seismic response.** Soil-structure interaction may affect ground motion and structural loads. No site model or seismic analysis establishes isolation or reduced demand.

**Shielding.** Soil and concrete may contribute shielding, but thickness, streaming paths and dose rates require source-term and shielding calculations.

**Security.** Access control and physical protection require a threat-informed site and facility design. A below-grade layout does not establish a security benefit.

**Flood protection.** A below-grade cavity can be exposed to groundwater, surface flooding and drainage failure. Site-specific flood and water-ingress analyses are required.

### Cavity Construction: Modular Pre-Cast Segments

The below-grade cavity is constructed from **factory-produced pre-cast concrete ring segments**, borrowed from the tunnelling industry. The cavity geometry is identical for every unit — exactly the condition where pre-cast excels.

**Construction sequence:**

1. Excavation to ~12 m depth, ~20 × 20 m footprint
2. Pour base slab with embedded services and drainage
3. Lower pre-cast ring segments by crane; bolt and grout together
4. Weld steel cavity liner in situ (inner surface of pre-cast rings)
5. Backfill and compact around the external cavity wall
6. Install the closed RCCS panels and ducts inside the liner, round the vessel

Each ring segment is assumed to be factory-cast with embedded rebar, lifting points and alignment keys. Assembly time and any comparison with cast-in-place construction have no project-specific basis and are withdrawn pending civil design and supplier quotations.

No cost saving has been established for the pre-cast cavity. Geotechnical work, groundwater control, liner, fire protection, seismic design and construction sequence are not costed.

## Above-Grade Surface Expression

The preliminary above-grade building covers the same footprint as the reactor cavity, at least 20 m × 20 m in plan, and is ~8 m tall. It is called the confinement building here and on the drawings. It is a vented confinement: relief openings from the reactor cavity and balance-of-plant bay, a building vent that recloses and a filter for later releases ([§07](07-safety.md#confinement-approach)). Their sizes, the leakage rate and the filter duty are not specified. The layout and equipment clearances are not validated.

As a layout assumption, the RCCS air inlets and the precooler louvres sit in the building walls at grade, and the step-up transformer stands outside the building on the plot. Louvre sizes, separation of the two air circuits and transformer clearances have not been analysed.

Proposed functions include:

- Maintenance access hatch and crane over the reactor vessel and turbomachine
- RCCS exhaust stack, the outlet of the sealed cooling duct through the roof (perforated or louvred to allow hot air discharge)
- Building vent and filter, with a roof opening separate from the cooling exhaust
- Electrical switchgear and grid connection equipment
- Control room or control cabinet, subject to operating and licensing requirements
- Helium inventory storage (high-pressure gas cylinders)
- Spent fuel interim storage bay (see below)

The building appearance and exhaust arrangement are concept illustrations. The proposed air-cooled plant does not imply that all operating conditions or other plant services have no visible emissions.

## RCCS Air Circuit

```
  AMBIENT AIR
       │
       ▼  [louvred inlets in the building walls at grade, around the cavity perimeter]
  CLOSED DOWNCOMER DUCTS
       │
       ▼
  CLOSED PANELS standing round the reactor vessel
       │  (air rises inside, heated through the panel wall)
       ▼
  CLOSED RISER DUCT through the building
       │
       ▼  [louvred exhaust at roof level, or dedicated exhaust stack]
  ATMOSPHERE
```

The air stays inside ducts from inlet to outlet: it never touches the vessel or mixes with the cavity. The duct walls are part of the confinement boundary ([§07](07-safety.md#operating-principle)).

The diagram is schematic. Inlet and outlet area, screens, duct losses, wind effects, blockage protection and required airflow have not been sized or analysed.

The intended air path is passive, but component placement, dampers, isolation requirements and failure modes remain undefined. Blockage or environmental effects have not been assessed.

## Spent Fuel Interim Storage

Each annual refuelling visit discharges approximately one batch of spent fuel blocks. These are:

1. Removed from the core by the refuelling machine (below grade)
2. Transferred to a shielded transfer container
3. Stored in the above-grade spent fuel bay pending collection

The proposed above-grade spent-fuel bay has no capacity, shielding, heat-removal or licensing design. A two-year inventory and dry air cooling have not been shown to meet safety and regulatory requirements.

The transport package, receiving facility, storage route and annual removal schedule are unresolved.

## Refuelling Access

The reactor vessel top head is accessed from above via the maintenance hatch and crane. Refuelling sequence:

1. Shut down reactor; allow short decay heat cool-down
2. Depressurise primary helium circuit; store helium in inventory cylinders
3. Open top head
4. Refuelling machine removes discharged fuel blocks from designated zones; transfers to shielded storage
5. Fresh fuel blocks inserted into vacated positions; intermediate blocks shuffled
6. Top head closed; system leak-checked
7. Helium re-pressurised from inventory
8. Reactor restart

Annual refuelling and an integrated fuel-handling machine are design assumptions. The sequence, dose rates, equipment, outage duration and spent-fuel logistics require engineering and licensing review.

## Hot-Climate Bolt-On

For sites with sustained high ambient temperatures, an extended air-cooled precooler module attaches to the side of the above-grade building. It is a conventional finned-tube air heat exchanger with increased face area. The helium piping connection is at the above-grade level — no excavation required for the bolt-on.

The bolt-on is a concept only. Site heat-rejection capacity, output, footprint, auxiliaries and effects on the reactor and licence require analysis.

## Multi-Unit Sites

Multi-unit sites are an unanalysed option. Potentially shared items could include:

- Grid connection infrastructure
- Site perimeter security
- Control room (one control room can monitor multiple units)
- Annual service team visit (all units refuelled in sequence)

Unit separation, shared services, common-cause hazards, safety-system dependencies and accident interactions have not been assessed.

## Minimum Site Requirements

| Requirement | Value | Notes |
|---|---|---|
| Plot area (per unit) | ~30 m × 30 m | Layout assumption only. A 20 m building leaves about 5 m on each side if centred; clearances are not checked. Exclusion zone undetermined. |
| Excavation depth | ~12–14 m | Rock or firm soil preferred |
| Grid connection | HV cable or overhead line | Standard industrial connection |
| Water supply | Site dependent | Air cooling is proposed for power conversion; hydrogen feedwater, fire protection and site services are not included |
| Road access | Standard heavy industrial | For component delivery and fuel logistics |
| Exclusion zone | TBD | Requires source-term and consequence analysis plus regulatory review |

## Open Questions

- [ ] How do the proposed depths below grade (10 m vs 12 m vs 14 m) compare in nominal vertical span and excavation cost? The effective stack height still needs to be calculated for each option.
- [ ] Cavity liner material, and cooling panel material and emissivity specification
- [ ] Spent fuel bay shielding thickness and container standard
- [ ] Refuelling machine design: integral to vessel head or removable tool?
- [ ] Exclusion zone radius: requires source-term calculation from safety analysis (§07)
- [ ] Seismic qualification basis: site-independent envelope or site-specific?
- [ ] Fit of the 125 and 150 MW(th) reactor vessels: a ~12-13 m vessel, its supports and a roof slab exceed the 12 m cavity depth

---

*Previous: [10 · Fuel Cycle](10-fuel-cycle.md) · Next: [12 · Economics](12-economics.md)*
