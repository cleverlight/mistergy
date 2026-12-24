# 03 · Core Design

## Geometry: Annular Prismatic

The core is an **annular arrangement of hexagonal graphite fuel block columns**, with a solid inner reflector at the centre and a solid outer reflector at the periphery. The fuel lives in the annular region between them.

![Annular prismatic core cross-section](../diagrams/core-cross-section.svg)

The annular geometry is proposed to provide a radial heat-transfer path through the outer reflector toward a reactor cavity cooling system (RCCS). No transient analysis shows that it limits fuel temperature, and this comparison does not establish that a solid-core alternative cannot meet the same objective.

## Fuel Block Design

The layout assumes a **hexagonal graphite prism** approximately 793 mm tall and 360 mm across flats. These are provisional design dimensions.

Each block contains two types of axial channels drilled through it:

- **Fuel channels:** larger-diameter holes containing cylindrical TRISO fuel compacts stacked end-to-end
- **Coolant channels:** smaller-diameter holes through which helium flows from top to bottom

The ratio of fuel channels to coolant channels per block, and their diameters, sets the local power density, peak fuel temperature, and coolant outlet temperature. This geometry is fixed at manufacture.

### Channel Geometry Optimisation

Traditional prismatic blocks use circular drilled holes — a manufacturing constraint, not a physics requirement. The coolant channel profile is a pure drilling artifact. This design treats channel geometry as a free variable to be optimised, then asks what manufacturing process can realise the optimum.

**The objective** is to minimise peak fuel temperature for a given thermal power and pumping power budget. The graphite temperature field and helium flow field are coupled. Fuel performance would have to be evaluated for the resulting temperature history.

**The precedent: stellarator coil optimisation**

Stellarator fusion devices face a structurally identical problem: find a 3D geometry such that the resulting physics field (magnetic, in their case) achieves desired confinement properties. The relationship between coil shape and field behaviour is too complex for intuition — the answer is computational optimisation using adjoint methods and iterative shape search. Wendelstein 7-X found coil geometries no human designer would have produced, and they outperform intuitive designs significantly.

The same mathematical machinery applies here. The relationship between channel cross-section, axial profile, and local heat transfer coefficient distribution is non-intuitive. Adjoint-based CFD shape optimisation can search this space systematically, finding geometries that are better than anything derivable by hand.

**Selected direction: TPMS-informed channel geometry**

**Triply Periodic Minimal Surfaces (TPMS)** are the target geometry class for the coolant channels. TPMS are mathematically defined surfaces — zero mean curvature everywhere, repeating periodically in all three spatial directions — that partition space into two interpenetrating, continuously connected domains. In a fuel block context, one domain carries the helium coolant and the other is the graphite/fuel solid.

Key properties that make TPMS compelling here:

| Property | Significance |
|---|---|
| Maximum surface area per unit volume | Highest possible heat transfer area in a given block volume |
| Smooth, continuous surfaces | No sharp corners, no flow separation, low pressure drop for a given heat transfer rate |
| Mathematically defined | Exactly reproducible; parameterisable for computational optimisation |
| Additive-manufacture-native | Cannot be drilled or conventionally machined; requires additive fabrication — which we already need for this design |

The **gyroid** is a candidate TPMS geometry. Its mathematical connectivity does not establish manufacturability in nuclear graphite or performance in this fuel block. Published heat-exchanger results are geometry-specific; the proposed 30-50% surface-area comparison is not verified for this design and is withdrawn.

```
  Conventional prismatic block:     TPMS gyroid block:

  ○ ○ ○ ○ ○ ○ ○                    ╔═══════════════╗
  ○ ● ○ ● ○ ● ○                    ║  ∿∿∿∿∿∿∿∿∿∿∿ ║
  ○ ○ ○ ○ ○ ○ ○   →                ║ ∿∿∿∿∿∿∿∿∿∿∿∿ ║
  ○ ● ○ ● ○ ● ○                    ║  ∿∿∿∿∿∿∿∿∿∿∿ ║
  ○ ○ ○ ○ ○ ○ ○                    ╚═══════════════╝
  (● fuel, ○ coolant/graphite)      (interpenetrating domains)
```

The TPMS geometry is not a single fixed shape — it has tunable parameters (unit cell size, surface offset, wall thickness) that can be adjusted to vary the solid-to-void fraction and the characteristic length scale. This is the handle for computational optimisation: the TPMS parameters are varied, the conjugate heat transfer performance is evaluated, and the optimum is found for the specific conditions at each axial position in the core.

**Axially graded TPMS** — varying the unit cell parameters along the fuel block height — allows the geometry to follow the axial neutron flux profile. Where flux is high (core mid-plane), denser surface structure; where flux is low (top and bottom), coarser structure. Every element of the geometry earns its place.

**Manufacturing proposal.** The block concept assumes additive fabrication of nuclear graphite. There is no verified supplier process or qualification evidence for this geometry.

**What conventional optimisation still covers:**

- **Axially varying cross-section** as a candidate for early prototypes, subject to manufacturing trials
- **Integrated fuel compact seating** — co-manufactured tight-tolerance seats that locate fuel compacts precisely, improving thermal contact regardless of the surrounding channel geometry

**The optimisation loop:**

```
  1. Parametric or topology-based geometry definition
           │
           ▼
  2. Conjugate CFD simulation (helium flow + graphite heat conduction)
           │
           ▼
  3. Neutronics coupling (channel geometry affects local moderation ratio)
           │
           ▼
  4. Objective evaluation (peak fuel T, pressure drop, power peaking factor)
           │
           ▼
  5. Shape update (adjoint gradient or gradient-free: genetic algorithm, Bayesian)
           │
           └──── iterate until convergence ────┘
```

**Physical testing with air:**

An air test rig can measure flow and heat-transfer behaviour for a tested geometry and condition. Similar Prandtl numbers alone do not establish dynamic or thermal similarity to pressurised helium. Scaling results to the core requires a justified similarity analysis, validated model and supporting data.

The proposed sequence is to optimise computationally, prototype channel geometry, measure heat transfer and pressure drop in a test rig, then refine the model. No such test or validated optimisation has yet been completed.

**At 4 MPa, this optimisation matters more**

At the same temperature, reducing helium pressure from 7 MPa to 4 MPa would reduce ideal-gas density by about 43%. The resulting heat-transfer, pressure-loss, vessel and cycle trade-offs require an integrated calculation. No optimised channel geometry has shown that the 4 MPa design closes.

The working hypothesis is that channel geometry and manufacturing may offset some disadvantages of lower pressure. This has not been demonstrated.

## Reflector Design

### Inner Reflector

Solid graphite column at the core centre. Houses **control rod channels** — the inner reflector is the primary control rod location. This keeps control rods out of the fuel annulus, avoiding local flux depression in the fuel region and simplifying fuel block geometry.

### Outer Reflector

Solid graphite annulus surrounding the fuel. Functions as:

- Neutron reflector (reflects fast neutrons back into the fuel region, improving neutron economy)
- Thermal flywheel for decay heat conduction
- Structural support for fuel columns
- Mounting location for **reserve shutdown channels** (see below)

### Top and Bottom Reflectors

Graphite blocks above and below the active fuel region. The top reflector assembly includes penetrations for control rod drives and helium inlet. The bottom reflector is the helium outlet plenum.

## Control and Shutdown

### Control Rods

Located in the inner reflector. Boron carbide (B₄C) absorber sections on graphite or SiC composite spine assemblies. Inserted from the top by motor drives; gravity-assisted insertion on scram.

Having control rods entirely in the inner reflector (not in the fuel annulus) is operationally cleaner — no fuel blocks need to be designed around control rod channels.

### Reserve Shutdown System

A proposed backup to control rods uses boron carbide absorber balls stored above the core and released into channels in the outer reflector. HTTR has a reserve shutdown concept, but that precedent does not validate this design's geometry, actuation, worth, reliability or performance.

The independence, shutdown worth, failure modes and actuation requirements of these proposed systems have not been assessed.

## Fuel Loading and Enrichment

With LEU (< 5% ²³⁵U), a single enrichment level across the core is the simplest starting point. Enrichment zoning — higher enrichment at the top and bottom of the fuel columns where flux is lower — can extend cycle length and flatten the axial power profile, but adds fuel fabrication complexity.

**Starting assumption:** uniform enrichment, accept the axial peaking factor, optimise later if the cycle length target demands it.

## Core Dimensions and the 20 m Envelope

Core dimensions are driven by two constraints working together:

1. **Thermal-hydraulic objective** uses a provisional ~1 m fuel annulus. No calculation establishes that this thickness ensures adequate decay-heat transfer.
2. **The 20 m × 20 m × 20 m physical envelope** sets the maximum reactor vessel size, which in turn caps thermal power.

### Sizing Estimate

Assumed geometry:
- Inner reflector radius: 0.8 m
- Fuel annulus: 1.0 m → outer fuel radius: 1.8 m
- Outer reflector: 0.5 m → outer core radius: 2.3 m → core diameter: 4.6 m
- Reactor vessel outer diameter: ~5.5 m (vessel wall + insulation)
- Vessel total height: active height + ~8 m (top/bottom reflectors, plenums, control rod drives above)

Fuel annulus cross-sectional area: π × (1.8² − 0.8²) = π × 2.6 ≈ **8.2 m²**

At a conservative power density of 4 MW(th)/m³:

| Thermal power | Active height | Total vessel height |
|---|---|---|
| 100 MW(th) | 3.0 m | ~11 m |
| 125 MW(th) | 3.8 m | ~12 m |
| 150 MW(th) | 4.6 m | ~13 m |

The 100 MW(th) vessel is the case the drawings show. It fits the ~12 m depth below grade on height alone; the ~12 m and ~13 m vessels of the 125 and 150 MW(th) cases do not once supports and a roof slab are added, which is an [open design problem](11-siting.md#open-questions). These cylindrical sizing estimates are each shorter than the nominal 20 m envelope, but do not include a detailed layout, shielding, penetrations, construction tolerances or maintainability review. Fit of the integrated plant has not been demonstrated.

**Working assumption: 100-150 MW(th).** Applying the [summary](00-summary.md) assumptions of 43-47% net cycle efficiency gives a preliminary net electrical output of ~43-70 MW(e) across the two scenarios. Validating this range requires a balance-of-plant calculation that accounts for auxiliary loads.

## Open Questions

- [ ] Thermal power: 100 MW(th) vs 150 MW(th) — detailed envelope study needed
- [ ] Fuel block channel geometry: circular baseline vs. optimised profiles — manufacturing readiness decision
- [ ] Control rod count and worth distribution in inner reflector
- [ ] Enrichment zoning: uniform first, revisit if cycle length target requires it
- [ ] Number of fuel columns in the annulus (set by final core diameter)

---

*Previous: [02 · Fuel](02-fuel.md) | Next: [04 · Neutronics](04-neutronics.md)*
