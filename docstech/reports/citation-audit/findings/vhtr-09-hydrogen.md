# VHTR 09 · Hydrogen Production

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/09-hydrogen.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The ~130 MW(th) figure and stated efficiencies give approximately 55.9/61.1 MW(e). The displayed 55/60 MW(e) electrical inputs are explicitly rounded. The target expression 60,000 × 24 / 38 gives ~37,895 kg/day; 55,000 × 24 / 38 gives ~34,737 kg/day. Those reproduce the summary.
- At 100 MW(th), the target variant's nominal gross electricity proxy is 47 MW(e), implying ~29,700 kg/day at 38 kWh/kg. The master systems board's hydrogen plot changes basis to ~130 MW(th) without separating it sufficiently from the adjacent 100 MW(th) power bar.
- A 35-40 kWh/kg vs 50 kWh/kg comparison is 20-30% lower electrical input. It is not automatically a ~25-30% improvement in overall or thermodynamic efficiency. DOE distinguishes electrical and total-energy boundaries.
- The detailed electrolysis temperature, steam/thermal supply, auxiliary draw and deionised-water values are not in the summary. The 210-215 °C helium-side inlet supports only a bounded feedwater preheat. The proposed precooler coolant loop has no liquid stream in baseline §08, and steam at stack temperature still needs a separate heat source or heat upgrade.
- The S-I, vendor maturity and deployment-size claims need dated sources. The appendix provides verified vendor demonstrations where public, along with the unresolved scope of the precise claims.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 7, 69-73 | Sulfur-iodine heat and maturity benchmarks | unverifiable | The JAEA team documents the process and an intermediate-loop research path. Design-specific 850 °C heat and the precise 2025 TRL values are unpinned. [JAEA IS-process overview](https://www.jaea.go.jp/04/o-arai/nhc/en/research/hydrogen_heat/is/index.html) |
| 14-17, 43, 55-60 | SOEC operating temperature and electrical input | verified | DOE compares system electricity and combined-energy targets. INL/Bloom reported a controlled demonstration in the stated broad electricity band. Transfer to this system's 38 kWh/kg and thermal boundary requires heat and parasitic accounting. [DOE target table](https://www.energy.gov/cmei/fuels/technical-targets-high-temperature-electrolysis), [Bloom/INL announcement](https://www.bloomenergy.com/news/idaho-national-lab-and-bloom-energy-produce-hydrogen-at-record-setting-efficiencies/) |
| 66-74 | 2025 SOEC and S-I TRL ratings | unverifiable | DOE targets and named demonstrations are time-stamped. No source assigns these whole-technology bands at the specified plant size and feed conditions. [DOE targets](https://www.energy.gov/cmei/fuels/technical-targets-high-temperature-electrolysis) |
| 78 | NFPA 2 and unnamed ISO standards | verified | NFPA 2 is the Hydrogen Technologies Code; ISO document number and applicable local editions are unspecified. [NFPA 2 code identity](https://www.nfpa.org/product/nfpa-2-code/p0002code?l=72) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 7 | Why not sulfur-iodine (S-I) thermochemical cycle: S-I requires delivering ~850 °C heat to a corrosive acid process plant via an intermediate heat exchanger. We eliminated the IHX precisely because it adds a high-temperature, high-complexity component. Adding it back in for hydrogen contradicts the design philosophy. S-I also operates at much lower technology readiness than SOEC. It is not pursued further here. | External S-I/SOEC sources in citation table; S212 architecture only |
| 14 | H₂O → H₂ + ½O₂ (at 700-900 °C, electrically driven) | External S-I/SOEC sources in citation table; S212 architecture only |
| 17 | At high temperature, some of the dissociation energy is supplied as heat rather than electricity, improving electrical efficiency relative to room-temperature electrolysis. A conventional alkaline or PEM electrolyzer requires ~50 kWh/kg H₂. SOEC at operating temperature targets ~35-40 kWh/kg H₂ - a ~25-30% improvement in electrical efficiency. | External S-I/SOEC sources in citation table; S212 architecture only |
| 35 | The Brayton cycle precooler rejects heat to the environment - helium enters the precooler at ~210-215 °C (see §05 temperature chain). In electricity-only mode this heat is wasted. In hydrogen mode, this heat can preheat the electrolyzer feedwater - reducing the electrical energy needed to raise steam to SOEC operating temperature. | S33 and 05:42-50; local heat integration lacks detailed heat balance |
| 40 | PRECOOLER ──(He, ~210°C)──► [water-side HX] ──► preheated feedwater to SOEC | S33 and 05:42-50; local heat integration lacks detailed heat balance |
| 43 | Estimated benefit: preheating feedwater from ambient to ~150-180 °C recovers heat that would otherwise be rejected, modestly improving overall hydrogen production efficiency. The gain is incremental but costs essentially nothing in design complexity. | S33 and 05:42-50; local heat integration lacks detailed heat balance |
| 49 | Full electricity  /  100%  /  Off  /  100% | S20-22,212 and assumed generator diversion fractions |
| 50 | Full hydrogen  /  100%  /  100% of generation  /  0% (or grid-import for parasitic loads) | S20-22,212 and assumed generator diversion fractions |
| 57 | At ~55-60 MW(e) net generation (depending on variant; see §08) and ~38 kWh/kg H₂ (SOEC with preheated feedwater): | S22, with local division by electrical input and LHV convention |
| 59 | Full hydrogen mode (FOAK 850 °C, ~55 MWe): ~35,000 kg H₂/day (~48 MW(th) equivalent chemical energy, LHV) | S22, with local division by electrical input and LHV convention |
| 60 | Full hydrogen mode (target 950 °C, ~60 MWe): ~38,000 kg H₂/day (~53 MW(th) equivalent chemical energy, LHV) | S22, with local division by electrical input and LHV convention |
| 69 | TRL (2025)  /  5-7 (pilot to pre-commercial)  /  3-4 (laboratory) | External maturity and temperature basis not tied to selected study |
| 70 | Minimum heat temp needed  /  None (electricity only)  /  ~850 °C (IHX required) | External maturity and temperature basis not tied to selected study |
| 78 | Hydrogen inventory management follows industrial gas plant codes (NFPA 2, ISO standards) | External NFPA and unnamed ISO standards; no applicable edition specified |

## Figure trace

This section has no linked SVG. Inline sketches or show-your-work blocks begin at lines 13, 23, 39. Their quantitative labels are included in the line ledger.
