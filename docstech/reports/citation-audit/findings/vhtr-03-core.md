# VHTR 03 · Core Design

Baseline `c505211374eb`. [Design section](../../../../vhtr/design/03-core.md) and [canonical summary](../../../../vhtr/design/00-summary.md).

## Findings

- The summary geometry closes: fuel annulus area π(1.8²−0.8²) ≈ 8.17 m², and at 4 MW(th)/m³ the resulting active heights are ~3.06 m and ~4.59 m for 100 and 150 MW(th). Those are envelope calculations based on the assumed power density.
- The load case, transport basis, coolant cell shape and structural graphitisation need separate qualification. A heritage hexagonal-block size by itself does not qualify the additive block.
- The passive-safety statement attached to annular thickness is conditional pending §07's DLOFC analysis. The pressure-thickness and equipment dimensions are sizing estimates, with civil integration open.
- Air/helium Prandtl-number closeness only addresses one fluid-similarity parameter. Conjugate and compressible effects, roughness, boundary conditions and matched Reynolds number still matter.

## Citation evidence

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 13 | GT-MHR fuel block heritage | verified | The contractor's selected GT-MHR prismatic design has comparable metric block dimensions. The study is design heritage; operational qualification applies to the predecessor geometry only. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 30 | Wendelstein 7-X | verified | Developer account confirms magnetic-configuration optimisation. It does not establish an adjoint method for the precise example or validate its transfer to conjugate core CFD. [Max Planck Institute concept planning](https://www.ipp.mpg.de/2815232/konzeptentwicklung) |
| 48 | TPMS surface area density 30-50% | unverifiable | No comparator geometry or area basis. Existing heat-exchanger studies are configuration-specific. [Original gyroid thermohydraulic study](https://www.sciencedirect.com/science/article/pii/S135943112400070X) |
| 64 | Schunk and Toyo Tanso graphite additive development | unverifiable | Toyo Tanso confirms nuclear grade graphite products. The specific named binder-jet programme and its qualification for these blocks were not verified. [Toyo Tanso nuclear products](https://www.toyotanso.com/in/jp/Products/application/atomic-nuclear.html) |
| 93 | HTGR air-loop practice and Prandtl similarity | unverifiable | The section gives property values and an analogy without a matching HTGR protocol, flow basis or benchmark demonstrating direct transfer to a conjugate graphite/helium domain. |
| 132 | HTTR reserve shutdown heritage | verified | The design report describes a gravity-fed reserve shutdown system using neutron-absorber pellets. The present reactor's allocation and geometry are distinct design choices. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf) |

## Numeric occurrence ledger

One row per line with one or more numeric candidates. S denotes a line in the canonical summary, and § denotes a numbered VHTR design section. The source column records a checked subject-level trace, a derivation, an unresolved provenance gap, or an external source listed in the citation table. A repeated nominal input has the same evidentiary status as its source.

| Design line | Quantity context | Source, derivation or gap |
|---|---|---|
| 13 | Each fuel block is a hexagonal graphite prism, approximately 793 mm tall and 360 mm across flats - dimensions close to the GT-MHR standard, which have good operational heritage. | S95-96 and GT-MHR comparator |
| 26 | The objective: minimise peak fuel temperature (and therefore maximise margin to the 1600 °C TRISO limit) for a given thermal power and pumping power budget. This is a conjugate heat transfer optimisation - the solid graphite temperature field and the helium flow field are coupled and must be optimised together. | S36; objective |
| 30 | Stellarator fusion devices face a structurally identical problem: find a 3D geometry such that the resulting physics field (magnetic, in their case) achieves desired confinement properties. The relationship between coil shape and field behaviour is too complex for intuition - the answer is computational optimisation using adjoint methods and iterative shape search. Wendelstein 7-X found coil geometries no human designer would have produced, and they outperform intuitive designs significantly. | External heritage; performance qualifier lacks selected baseline |
| 47 | The gyroid is the leading candidate TPMS geometry. It has no self-intersections, excellent flow connectivity, and has been demonstrated in metal additive manufacturing for compact heat exchangers with performance exceeding conventional designs by 30-50% in surface area density. | External heritage; performance qualifier lacks selected baseline |
| 93 | Before committing a geometry to helium service, it is validated experimentally using air. This is standard HTGR practice and is physically justified: helium and air have similar Prandtl numbers (~0.66 vs ~0.71), so heat transfer correlations from air experiments scale directly to helium service via the Reynolds and Nusselt number similarity. Air is cheap, safe to handle at scale, and allows high-iteration physical testing at a fraction of the cost of helium testing. | Optimisation steps and candidate nondimensional inputs; S98-101 and 05:9-17,131-145 |
| 97 | At 4 MPa, this optimisation matters more | Local numerical context or label. Canonical or external derivation not established. |
| 99 | The decision to run at 4 MPa rather than 7 MPa reduces helium density by ~43%. For the same thermal power, the channels must work harder per unit of driving pressure. An optimised channel geometry compensates for the lower density by improving the heat transfer coefficient - achieving equivalent or better thermal performance with a physically simpler (lower pressure) primary circuit. The optimisation is not just desirable; it is part of how the 4 MPa design closes. | Local numerical context or label. Canonical or external derivation not established. |
| 138 | With LEU (< 5% ²³⁵U), a single enrichment level across the core is the simplest starting point. Enrichment zoning - higher enrichment at the top and bottom of the fuel columns where flux is lower - can extend cycle length and flatten the axial power profile, but adds fuel fabrication complexity. | S76,87,107-109,131 and §§02/04 |
| 142 | ## Core Dimensions and the 20 m Envelope | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 146 | Passive safety sets the fuel annulus thickness at ~1 m, independent of power. This ensures decay heat can conduct to the outer vessel wall and radiate to the RCCS without active cooling. | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 147 | The 20 m × 20 m × 20 m physical envelope sets the maximum reactor vessel size, which in turn caps thermal power. | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 152 | Inner reflector radius: 0.8 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 153 | Fuel annulus: 1.0 m → outer fuel radius: 1.8 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 154 | Outer reflector: 0.5 m → outer core radius: 2.3 m → core diameter: 4.6 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 155 | Reactor vessel outer diameter: ~5.5 m (vessel wall + insulation) | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 156 | Vessel total height: active height + ~8 m (top/bottom reflectors, plenums, control rod drives above) | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 159 | π × (1.8² − 0.8²) = π × 2.6 ≈ 8.2 m² | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 161 | At a conservative power density of 4 MW(th)/m³: | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 165 | 100 MW(th)  /  3.0 m  /  ~11 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 166 | 125 MW(th)  /  3.8 m  /  ~12 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 167 | 150 MW(th)  /  4.6 m  /  ~13 m | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 169 | All three fit within the 20 m height envelope, with room for the cross-vessel connection to the turbomachine at the top. The turbomachine vessel (vertical, ~2.5 m dia, ~6 m tall) sits alongside within the 20 m footprint. | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 171 | Working assumption: 100-150 MW(th), to be fixed once a full sizing study is done. At ~43-47% cycle efficiency (depending on turbine inlet temperature; see §08 phased strategy) this delivers ~43-70 MW(e) net to the grid. | S19,119-132,188,191 and annulus sizing calculation; detailed vessel and integration assumptions remain local |
| 175 | Thermal power: 100 MW(th) vs 150 MW(th) - detailed envelope study needed | Design questions and bounds; S98-101,136-148 and §§04/05 or untraced |

## Figure trace

### core-cross-section

[core-cross-section.svg](../../../../vhtr/diagrams/core-cross-section.svg)

The 0.8, 1.8 and 2.3 m radii and ~5.5 m vessel OD trace to S120-125 and §03:149-169. The 2.75 m vessel radius is half its OD. The drawing gives conceptual dimensions.

<details>
<summary>Numeric label text</summary>

- 0.8 m
- 1.8 m
- 2.3 m
- RPV radius ~2.75 m (OD ~5.5 m)

</details>
