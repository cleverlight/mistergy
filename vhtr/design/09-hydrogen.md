# 09 · Hydrogen Production

## Architecture Decision: HTE as Electrical Secondary

Hydrogen production is a **secondary capability**. The reactor and Brayton cycle are designed for electricity. The baseline diverts generator output to electrolysis when hydrogen demand exists and sends the full output to the grid otherwise. Precooler heat recovery is a separate option.

**Why not the sulfur-iodine (S-I) thermochemical cycle:** S-I needs high-temperature process heat delivered to a corrosive acid process plant through an intermediate heat exchanger. We eliminated the IHX precisely because it adds a high-temperature, high-complexity component. Adding it back in for hydrogen contradicts the design philosophy. The alternatives have their own interfaces: electrolysis takes generator output, and any heat recovery needs a heat exchanger and process loop that are not yet designed. S-I is not pursued further here.

## High-Temperature Electrolysis (HTE)

Solid oxide electrolyser cells (SOECs) split steam into hydrogen and oxygen electrochemically at elevated temperature:

```
H₂O  →  H₂  +  ½O₂        (at 700–900 °C, electrically driven)
```

DOE's 2022 status values for high-temperature electrolyser systems are 38 kWh/kg H₂ electrical input and 47 kWh/kg H₂ total energy input, including heat. The 2026 targets are 36 kWh/kg electrical and 44 kWh/kg total. These are technology status and targets, not guaranteed plant performance. This concept has no selected electrolyser or heat integration design. See [DOE technical targets](https://www.energy.gov/cmei/fuels/technical-targets-high-temperature-electrolysis).

## Integration with the Brayton Cycle

The design assumes that switching the electrical load alone leaves the nuclear island unchanged. The diagram excludes optional heat recovery.

```
  GENERATOR output
        │
        ├──── [electricity mode] ──── GRID
        │
        └──── [hydrogen mode] ──────  ELECTROLYSER MODULES
                                            │
                                     Steam in, H₂ + O₂ out
```

### Waste Heat Recovery (Optional Enhancement)

The Brayton cycle precooler is modelled with helium entering at ~210-215 °C (see §05). The amount and temperature of recoverable heat are unverified. A heat exchanger could be assessed for feedwater preheating, subject to a heat balance and materials design.

The heat exchanger and process loop remain undesigned. Integration could affect the power conversion system and requires analysis of the plant interfaces and the effect on cycle output.

```
  PRECOOLER  ──(He, ~210°C)──►  [water-side HX]  ──►  preheated feedwater to SOEC
```

No efficiency benefit or cost has been estimated. Heat supply, feedwater conditions, parasitic power and the electrolyser's thermal duty remain open.

## Operating Modes

| Mode | Generator output | Electrolyser | Grid output |
|---|---|---|---|
| Full electricity | 100% | Off | 100% |
| Full hydrogen | 100% | 100% of generation | 0% (or grid-import for parasitic loads) |
| Split | Variable | Partial load | Remainder to grid |

SOEC stacks are inherently modular — electrolyser capacity is sized independently of the reactor and can be expanded by adding modules. The reactor operates at constant full power in all modes; the electrolyser is the variable element.

## Hydrogen Output Estimate

For arithmetic only, applying DOE's 2022 system status of 38 kWh/kg H₂ electrical input to the preliminary 55 and 60 MW(e) net-output assumptions gives:

- 55 MW(e): 55,000 kW × 24 h ÷ 38 kWh/kg = 34,737 kg/day, rounded to **~35,000 kg/day**
- 60 MW(e): 60,000 kW × 24 h ÷ 38 kWh/kg = 37,895 kg/day, rounded to **~38,000 kg/day**
- At the rounded rates, ideal stoichiometric feedwater is about 9 kg/kg H₂, or **315 t/day** and **342 t/day** respectively. Actual treated feedwater demand would be higher.

These are upper-bound arithmetic scenarios using all net generation for electrolysis. They exclude availability, balance-of-plant loads, degradation, compression, water treatment and any change in reactor output. DOE's 47 kWh/kg system status includes thermal energy as well as electricity; the thermal input and source temperature for this concept have not been modelled. No comparison with a steam methane reformer is made.

## Technology Readiness

Neither option's readiness for this plant has been assessed. Key comparison:

| Topic | SOEC concept | S-I concept |
|---|---|---|
| Evidence basis | DOE system status and targets; no vendor or plant selected | No process design or heat-integration study |
| Energy input | Electricity and heat; temperature and split require a selected system | High-temperature process heat and electricity; integration unspecified |
| Nuclear island interface | Generator output and possible heat recovery require design | High-temperature heat exchanger and process interface would require design |
| Readiness for this plant | Not assessed | Not assessed |

## Safety Considerations

- Hydrogen is proposed outside the nuclear island; separation distances, interfaces and safety boundary require design
- Hydrogen inventory management and applicable codes require a site-specific process design
- Oxygen co-product is a secondary hazard — separation and venting in open air or utilisation as a product
- No hydrogen is intended in the helium circuit; leakage paths and monitoring require design

## Open Questions

- [ ] Electrolyser capacity: size to absorb full generator output, or a fixed fraction?
- [ ] Hydrogen storage: gaseous, liquefied, or direct pipeline connection to industrial user?
- [ ] Precooler waste heat recovery: include in baseline or leave as a future option?

---

*Previous: [08 · Power Conversion](08-power-conversion.md) | Next: [10 · Fuel Cycle](10-fuel-cycle.md)*
