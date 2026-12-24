# 02 · Fuel Design

## The TRISO Particle

TRISO (TRi-structural ISOtropic) is a coated fuel particle: a uranium oxide kernel surrounded by four concentric coating layers, each with a distinct function. The complete particle is ~0.93 mm in diameter — smaller than a grain of rice.

![TRISO coated fuel particle cross-section](../diagrams/triso-particle.svg)

### Recommended Dimensions

| Layer | Material | Thickness | Cumulative OD |
|---|---|---|---|
| Kernel | UO₂ | 500 μm diameter | 500 μm |
| Buffer | Porous PyC | 100 μm | 700 μm |
| IPyC | Dense PyC | 40 μm | 780 μm |
| SiC | β-SiC (CVD) | 35 μm | 850 μm |
| OPyC | Dense PyC | 40 μm | 930 μm |

**Kernel diameter assumption, 500 μm.** The proposed kernel and coating combination needs its own irradiation and performance evidence.

**Enrichment assumption, 4.8% ²³⁵U.** The project selected a ceiling below 5%. This design choice alone establishes neither fuel availability nor a safeguards assessment.

**Buffer layer: 100 μm.** Slightly thicker than some heritage designs to accommodate the increased fission gas production from the larger kernel over the target burnup of 80–100 GWd/tHM. The buffer absorbs fission gases (Kr, Xe) released from the kernel and accommodates kernel swelling without stressing the SiC layer.

**SiC layer: 35 μm of β-SiC deposited by CVD.** This is the same material as the turbine blisk — SiC is a consistent material choice across the design, from fuel particle pressure vessel to power conversion rotor. The material knowledge base built for one application directly informs the other.

### Why TRISO Works at These Conditions

At the proposed 80-100 GWd/tHM discharge burnup and proposed normal-operation temperatures, performance would depend on the selected kernel, coating process, irradiation history and exposure conditions. These outcomes have not been demonstrated for the proposed fuel specification:
- SiC layer integrity and fission-product release require qualification tests
- Buffer gas pressure and kernel swelling require fuel-performance analysis
- PyC layer integrity requires manufacturing and irradiation evidence

AGR-1 irradiation results are relevant fuel-performance evidence, but do not establish an NRC-qualified status or a transferable 170 GWd/tHM limit for this specification. The proposed burnup remains a target pending a defined fuel design and qualification basis. See the [AGR-1 irradiation paper](https://inl.elsevierpure.com/en/publications/irradiation-performance-of-agr-1-high-temperature-reactor-fuel/) and the [EPRI fuel qualification report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) for programme-specific scope.

## Fuel Compact

TRISO particles are embedded in a **cylindrical graphite matrix compact**. The compact is the unit that sits within the fuel block.

### Recommended Compact Dimensions

| Parameter | Value | Notes |
|---|---|---|
| Diameter | 12.5 mm | Scenario dimension, handling compatibility unverified |
| Length | 49 mm | Scenario dimension, ~3.9:1 aspect ratio |
| TRISO packing fraction | 35% by volume | Assumed, fabrication limits unverified |
| Matrix material | Nuclear-grade graphite | IG-110 equivalent; same low-Li spec as moderator |

At 35% packing fraction with 500 μm kernels at 4.8% enrichment:
- ~5,000 TRISO particles per compact
- U-235 per compact: ~0.14 g
- U (total) per compact: ~3.0 g

### Fissile Loading Estimate

These numbers feed into the neutronics calculation (§04) which will confirm whether the loading achieves criticality and the target cycle length. They represent a starting point consistent with heritage designs scaled for our specific enrichment and kernel size.

## Fuel Block: Two-Generation Design

The fuel compact sits within the graphite fuel block. This is where the TPMS design philosophy applies — and where a clear two-generation development path is defined.

### Generation 1: TPMS Coolant Channels, Conventional Compact Seats

The **Gen 1 block** retains discrete cylindrical fuel compact seats machined or formed into the graphite, but the coolant path between and around the compact columns uses **gyroid TPMS geometry** rather than circular drilled holes.

```
  Top view, Gen 1 block (schematic):

  ┌──────────────────────────────────┐
  │  ●   ●   ●   ●   ●   ●   ●      │
  │    ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿    │
  │  ●   ●   ●   ●   ●   ●   ●      │
  │    ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿    │
  │  ●   ●   ●   ●   ●   ●   ●      │
  └──────────────────────────────────┘
  ● = fuel compact (cylindrical, conventional)
  ∿ = gyroid TPMS coolant channels (optimised geometry)
```

The compact positions provide geometric regularity for neutronics (uniform moderation ratio across the block). The TPMS coolant geometry is intended to improve heat transfer between compact surfaces and the helium. The proposal is to optimise the two geometries separately and then co-locate them.

**Manufacturing route:** Additive graphite block (binder jetting of IG-110 grade powder, sintered) with the TPMS coolant void and compact seat geometry defined in the print. Compact insertion at fuel fabrication.

Manufacturability, graphite properties after printing and compatibility with fuel compact insertion remain to be demonstrated. No heat-transfer benefit for this block has yet been measured.

### Generation 2: Distributed TRISO in TPMS Solid Domain

The **Gen 2 block** removes the distinction between "fuel compact" and "moderator graphite" entirely. TRISO particles are distributed uniformly throughout the solid domain of the TPMS structure. The solid domain is the fuel-bearing material; the void domain is the helium coolant path.

```
  Gen 2 concept:

  Solid domain (TPMS):  graphite matrix with TRISO particles
                        distributed uniformly throughout
                        at 35% packing fraction

  Void domain (TPMS):   helium coolant — continuously connected,
                        maximally in contact with fuel-bearing solid
```

Every surface of the TPMS structure is simultaneously:
- A heat transfer surface (fuel to coolant)
- A moderating surface (thermalising neutrons from the fuel)
- A structural surface (carrying the block loads)

The hypothesis behind Gen 2 is that its peak fuel temperature would be lower than that of Gen 1 for the same thermal power. In Gen 2 the TPMS unit cell size (target ~10-15 mm, against a Gen 1 baseline of 15-20 mm) sets the maximum distance from a fuel particle to coolant, rather than the compact diameter (12.5 mm) plus the graphite land between compact and coolant channel. No thermal calculation for either block tests this, and fuel loading and conductivity would also affect the result.

**Manufacturing route:** Requires infiltration of a pre-formed TPMS graphite skeleton with TRISO-bearing graphite matrix slurry, followed by sintering. An alternative is to print the TPMS structure using a TRISO-doped graphite feedstock — a significant additive manufacturing challenge but physically feasible. This route awaits qualification of the fabrication process.

**Gen 2 is the design target.** Gen 1 is the route to it.

## Fission Product Retention

The current thermal model estimates peak fuel temperatures of ~1,140-1,240 °C, but its inputs and coupled core analysis remain preliminary. AGR-2 tests show that retention at 1,600 °C varies by fuel kernel and isotope: two UO₂ compacts exhibited caesium release from particles with failed SiC during the test, while the tested UCO compacts did not show failed SiC. This evidence does not establish a universal failure threshold or retention fraction for the proposed fuel. See the [AGR-2 safety-test results](https://doi.org/10.1016/j.nucengdes.2017.08.006).

Subtracting the preliminary normal-operation estimate from 1,600 °C gives a nominal temperature difference of 360 °C at 950 °C outlet and 460 °C at 850 °C outlet. The 1,600 °C value is a test condition, not a general failure threshold. These arithmetic differences do not demonstrate accident margin; the design-specific transient and release analyses are outstanding (§07).

## Fabrication

TRISO particles are produced by fluidised-bed chemical vapour deposition (FBCVD):
1. UO₂ kernels formed by sol-gel or freeze-drying
2. Successive PyC and SiC layer deposition in a fluidised bed reactor
3. Quality control: X-ray, optical inspection of coating uniformity; pressure testing of statistical sample

Gen 1 compacts: TRISO particles overcoated with graphite matrix powder, pressed into cylindrical compacts, carbonised.

Gen 2 blocks: development ongoing — slurry infiltration or doped-feedstock printing routes under investigation.

No supplier qualification for this fuel specification has been established. A manufacturer's experience with other coated particles cannot establish that qualification.

## Open Questions

- [ ] Confirm fissile loading per block and total core inventory → neutronics (§04)
- [ ] Confirm peak fuel temperature at 4 MPa with TPMS coolant geometry → thermal-hydraulics (§05)
- [ ] Optimal TPMS unit cell size: minimum wall thickness must accommodate ≥ 3 particle diameters (~3 mm) while maximising surface area density
- [ ] Gen 2 fabrication route: slurry infiltration vs. doped-feedstock printing — development programme needed

---

*Previous: [01 · Overview](01-overview.md) | Next: [03 · Core Design](03-core.md)*
