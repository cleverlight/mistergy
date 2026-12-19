# VHTR coolant, materials and heat integration

This sweep compares 2024 to 2026 reactor tests, separate-effects experiments, regulatory guidance, simulations and supplier announcements with the [VHTR design baseline](../../../vhtr/design/00-summary.md). Evidence from other designs is used to identify qualification work and to test the scope of existing assumptions. Measurements, projections and report inferences are identified separately.

## What transfers to the helium flow and passive cooling case?

### Takeaway

The recent literature supplies useful model-validation cases for gyroids, intact-pressure loss of forced cooling and air-cooled cavity natural circulation. The VHTR's air-cooled, depressurised transient and its core pressure drop remain design-specific calculations.

### Cited findings

| Evidence | Consequence for the design |
|---|---|
| Renon and Jeanningros modelled heat transfer and friction in gyroid and diamond channels. A separate 2026 experiment compared six metal TPMS exchangers with a printed circuit heat exchanger in air at Reynolds numbers of about 525 to 3,743. The geometry giving the highest heat transfer also had the highest pressure drop in the latter study. [Gyroid and diamond correlations, 2025](https://doi.org/10.1016/j.ijheatmasstransfer.2024.126599), [six-geometry air experiment, 2026](https://doi.org/10.1016/j.applthermaleng.2026.130141) | Strengthens the case for paired Nusselt and friction validation in the [air-loop programme](../../../vhtr/design/05-thermal-hydraulics.md#air-loop-test-programme). The [summary's 20 to 40% Nusselt gain](../../../vhtr/design/00-summary.md#design-decisions-summary) remains a geometry-specific assumption, and the [core pressure-drop target](../../../vhtr/design/05-thermal-hydraulics.md#open-questions) remains open. |
| Two HTR-PM modules were tested from 200 MW(th) each as reported by the project team in 2024. JAEA's 2025 report describes the 2024 HTTR test from 30 MW(th), with forced helium circulation stopped, shutdown by control rods withheld and a water-cooled vessel cooling system available. [HTR-PM operating tests, 2024](https://doi.org/10.1016/j.joule.2024.06.014), [JAEA-Research 2025-005](https://jopss.jaea.go.jp/pdfdata/JAEA-Research-2025-005.pdf) | Use these integral observations to check modelling of heat transport and feedback for the relevant test conditions. Extend the [DLOFC analysis](../../../vhtr/design/05-thermal-hydraulics.md#depressurised-loss-of-forced-cooling-dlofc) to the actual pressure history, graphite and air heat sink to assess the need for [operator action and support systems](../../../vhtr/design/07-safety.md#accident-analysis-objectives). |
| Okyay and colleagues validated a CFD model against the University of Wisconsin-Madison air-cooled cavity experiments at two uniform heating levels. They found significant wall-temperature sensitivity to near-wall treatment and underprediction with their Boussinesq model. [Okyay et al., 2026](https://doi.org/10.1080/00295450.2026.2626192) | Directly informs the [RCCS sizing model](../../../vhtr/design/07-safety.md#sizing-principles) and the [annular gap and liner question](../../../vhtr/design/07-safety.md#open-questions). It supports benchmark verification before selecting a reduced-order buoyancy and wall heat-transfer treatment for the proposed cavity. |
| OECD NEA's HTTF benchmark specification defines separate lower-plenum mixing, pressurised and depressurised cooldown cases. The depressurised case uses the older PG-29 experiment in the electrically heated scaled facility. [NEA/WKP(2024)3, issued 2025](https://oecd-nea.org/upload/docs/application/pdf/2025-04/nea_wkp_2024_3.pdf) | A public, deliberately specified benchmark complements the two operating-reactor tests for the [DLOFC calculation](../../../vhtr/design/05-thermal-hydraulics.md#open-questions). Use the benchmark limits and the plant limits separately. |

### Inferences

- Match the geometry, Reynolds range and friction definition in the air-loop comparison. Treat the thermal extrapolation separately, since helium properties, solid conductivity, surface roughness and heating arrangement affect the conjugate result. These comparisons could change the preferred channel geometry if the available pressure-drop budget is consumed by the gain in heat transfer.
- Validate the air cavity model against controlled data first and propagate uncertainty in surface emissivity, chimney losses and the external pressure boundary. Couple the resulting heat-removal envelope to the depressurised transient before quoting a peak fuel temperature.

### Gaps

- Conjugate CFD, the physical graphite-block air-loop experiment, and the pressure-drop and peak-temperature budgets in [§05](../../../vhtr/design/05-thermal-hydraulics.md#open-questions) remain open. The cited gyroid tests use different bodies, flow ranges and heating boundaries.
- The annular gap and liner, chimney geometry versus civil cost, filtered vent leakage and seismic basis in [§07](../../../vhtr/design/07-safety.md#open-questions) remain project-specific. The cited cavity tests address heat removal. Air ingress and graphite strength are considered below.

## What do recent evidence and guidance change for materials qualification?

### Takeaway

Alloy 617 has a conditional US code route. The coupon and component evidence needs to be matched to the recuperator's duty and construction, and to the turbine's primary-helium exposure and service life.

### Cited findings

| Evidence | Consequence for the design |
|---|---|
| NRC Regulatory Guide 1.87 Rev. 3 endorses the 2023 edition of ASME Section III, Division 5 with limitations. Its Table 5 conditionally endorses elevated-temperature Alloy 617 Code Case N-898-1 and excludes two named analysis paragraphs. The guidance also requires representative production-billet graphite oxidation and irradiation data within the design qualification envelope. [NRC RG 1.87 Rev. 3, August 2025, §§ C.1 and C.2](https://adamswebsearch2.nrc.gov/webSearch2/main.jsp?AccessionNumber=ML25176A084) | Recast [the materials stub](../../../vhtr/design/06-materials.md#other-materials-stub) as a pressure-boundary and materials qualification question. Code applicability depends on safety classification and jurisdiction. The code route supports screening Alloy 617 for the target recuperator. |
| A 2025 US DOE small-business award described Alloy 617 diffusion-bond process development and prototype fabrication as Phase I work. A 2026 helium-reactor PCHE study examined diffusion-bonded coupons and identified property reduction factors and component failure modes. [DOE Phase I award, 2025](https://www.sbir.gov/awards/219007), [PCHE failure-mode study, 2026](https://doi.org/10.1016/j.applthermaleng.2026.132490) | The [FOAK 316H and target Alloy 617 choices](../../../vhtr/design/08-power-conversion.md#foak-metallic-turbine-at-850-c) should remain candidate materials until the bonded joint, headers and inspection route are supported for the applicable pressure boundary and duty. |
| A November 2024 IAEA training package lists HTTR upper limits at 4 MPa and outlet temperatures from 800 °C to 950 °C. Its O₂ limit is 0.04 ppm, versus the VHTR's <0.1 ppm (2.5 times the HTTR number). The HTTR H₂O limit is 0.2 ppm, versus <0.1 ppm in the VHTR. The HTTR specification also gives separate limits for H₂ and CO, species which the VHTR table leaves unspecified. [IAEA training material, helium purification section](https://gnssn.iaea.org/main/ansn/Activity%20Documents%20%20Public/Training%20Course%20on%20Safety%20Aspect%20of%20Small%20Modular%20Reactors%20and%20Other%20Innovative%20Reactor%20Technologies/Gas-cooled%20Reactor/04_MHTGRs_main_plant_systems.pdf) | Different directions of conservatism in the [helium specification](../../../vhtr/design/06-materials.md#helium-specification) argue for a species-by-species operating chemistry and monitoring basis, including representative metal, graphite and composite exposure. Supply-grade purity and equilibrium in the operating circuit are separate evidence claims. |
| Contescu et al. combined models with oxidation data for several graphite grades, including IG-110, to estimate density and strength profiles through the oxidised surface. The results distinguish bulk weight loss from depth-dependent strength. [Contescu et al., 2024](https://www.ornl.gov/publications/a-new-perspective-on-density-and-strength-loss-profiles-at-the-surface-of-thermally-oxidized-nuclear-graphite-2/) | In the [air ingress case](../../../vhtr/design/07-safety.md#air-ingress), carry graphite damage into the structural assessment with depth-dependent properties. A bulk mass-loss allowance by itself does not establish the remaining strength margin. |

### Inferences

- The Alloy 617 code path and ongoing diffusion-bond research improve confidence in investigating a compact recuperator. Before comparing 316H and Alloy 617 on cost or treating the turbine as the only hardware change between temperature variants, establish the requirements for each recuperator's differential pressure, metal temperatures, thermal cycles, creep-fatigue assessment, leakage and in-service inspection. The design already assigns different recuperator materials to the two variants in [§08](../../../vhtr/design/08-power-conversion.md#foak-metallic-turbine-at-850-c).
- Characterise actual normal and transient primary-helium chemistry before claiming long-term service without environmental protection for the [selected CMC](../../../vhtr/design/08-power-conversion.md#candidate-material-sicsic-ceramic-matrix-composite-cmc) or adopting any numerical impurity change. The HTTR comparison is an operating-envelope comparator, not a universal acceptance limit.

### Gaps

- The [vessel and shutdown component selections](../../../vhtr/design/06-materials.md#other-materials-stub) lack a site and component-specific classification, exposure history and material lifetime basis. The general US guidance is relevant background for identifying the qualification questions.
- Local ingress chemistry and flow histories, oxidation after irradiation, representative billet data and residual load capacity remain open. The cited graphite work mainly supports the damage model and the choice of measurable properties.

## Is the power conversion train available for either duty point?

### Takeaway

The 850 °C metal-admission point is a lower-temperature design path. Neither conventional gas-turbine material availability nor the new helium precedents establish availability of the integrated nuclear direct-cycle train. The 950 °C ceramic blisk remains a distinct rotating-assembly qualification programme.

### Cited findings

| Evidence | Consequence for the design |
|---|---|
| The HTR-PM team's 2025 paper reports plant power-ramp, turbine-trip and scram tests. The two modules feed a common **steam** turbine. Tsinghua separately describes an operating precedent for an active magnetic bearing in the main helium **circulator**. [HTR-PM plant tests, 2025](https://www.nature.com/articles/s41467-025-58194-7), [Tsinghua helium turbine and circulator laboratory](https://www.inet.tsinghua.edu.cn/jgsz/yjs2/htpyhfjyjs_106s_.htm) | These support the feasibility of helium machinery and provide transient comparisons. The [850 °C FOAK turbine](../../../vhtr/design/08-power-conversion.md#foak-metallic-turbine-at-850-c) still needs demonstrated helium turbine, compressor, bearings and seals performance as a train. The [bearing redundancy question](../../../vhtr/design/08-power-conversion.md#open-questions) remains open. |
| Shanghai Electric and CNNC Huaxing reported a hot generation test of a megawatt-class helium turbine bench in July 2026. Both sources are republished supplier statements describing a hardware milestone. [Shanghai Electric statement, 26 July 2026](https://info.datadowell.com/hycy/0-1785108912869.html), [CNNC Huaxing statement, 28 July 2026](https://power.in-en.com/html/power-2476622.shtml) | It materially improves the precedent for the [direct-cycle concept](../../../vhtr/design/08-power-conversion.md#architecture-direct-brayton-cycle). The report found no published test duty, machine performance map, service history or nuclear primary-circuit qualification associated with the announcement. |
| NASA published high-cycle fatigue results for GE SiC/SiC coupons at 816 °C and 1,316 °C. A 2026 SiC/SiC shroud paper reports component fabrication and thermal shock tests on a stationary part. [NASA/TM-20230015441, 2024](https://ntrs.nasa.gov/citations/20230015441), [shroud experiment, 2026](https://fhclxb.buaa.edu.cn/en/article/id/850f1fb1-e54b-4655-aaa9-8a367da1e3ad) | Relevant comparators for material testing and fabrication. The [rotor architecture](../../../vhtr/design/08-power-conversion.md#rotor-architecture-full-ceramic-blisk) and [additive manufacturing path](../../../vhtr/design/08-power-conversion.md#manufacturing-trajectory-additive-ceramics) still require evidence on the integrated load path, fibre architecture, hub, balancing, creep-fatigue and duty cycles. |
| NETL reported approximately 4 MW(e) at 500 °C and 27,000 rpm from the STEP simple recuperated sCO₂ pilot. The 715 °C and 10 MW(e) recompression figures were programme targets. [NETL first-phase status, 2024](https://netl.doe.gov/node/14437), [STEP project presentation, 2026](https://sco2symposium.com/proceedings2026/sCO2-030-Henry-Saari-2026-Presentation.pdf) | Gives [helium direct Brayton](../../../vhtr/design/08-power-conversion.md#architecture-direct-brayton-cycle) a credible independent power conversion comparator. A secondary sCO₂ cycle would add a primary-to-secondary heat-transfer interface. The primary [coolant selection](../../../vhtr/design/00-summary.md#design-decisions-summary) still rests on helium properties and core materials compatibility. The experiment supplies no exposure data for direct CO₂ service in the graphite core. |

### Inferences

- Change the confidence label of the 850 °C path from off-the-shelf to conventional alloy candidates in a direct-helium train that requires qualification. Before describing the 950 °C route as a turbine swap, resolve the existing recuperator material change and review operation at the higher service envelope against the applicable licence basis.
- Keep the [partial-load choices](../../../vhtr/design/08-power-conversion.md#open-questions) as alternatives pending a plant transient model and demonstration. A 2026 simulation of direct helium Brayton load following provides a controller-comparison reference and its own plant assumptions. [Load-following simulation, 2026](https://doi.org/10.1016/j.energy.2026.140118)

### Gaps

- Final pressure ratio, stage count, design-speed operating maps, bearing redundancy, parasitic loads, part-load protection and performance acceptance criteria require the design's own duty and engineering demonstration.
- The [air-cooled precooler](../../../vhtr/design/08-power-conversion.md#precooler) and hot-climate option still need location-dependent net-output and heat-rejection curves. No evidence examined here fixes their size or operating limits.

## What changes for hydrogen mode and optional heat recovery?

### Takeaway

SOEC module and industrial demonstrations strengthen the electrical-secondary route. The load-bearing uncertainty is the plant boundary for steam production, AC conversion and balance-of-plant, especially with an air-cooled precooler.

### Cited findings

| Evidence | Consequence for the design |
|---|---|
| Casteel et al. measured as little as 36.7 kWh DC/kg of H₂ with a 100 kW Bloom system and reported comparable DC consumption during 20% to 100% ramp tests. Their separate large-plant estimate is about 40 kWh AC/kg equivalent with Rankine integration, accounting for electrical losses and the opportunity cost of heat. [Casteel et al., 2025, test results and integration estimate](https://doi.org/10.1016/j.ijhydene.2025.150283) | In the [output estimate](../../../vhtr/design/09-hydrogen.md#hydrogen-output-estimate), distinguish measured DC consumption from total plant AC draw or equivalent energy. The projected 40 kWh/kg is a sensitivity with a different heat source from the VHTR. |
| MultiPLHY project partner CEA reported startup of a 2.6 MW SOEC system in an industrial refinery, with 12 modules and production above 60 kg/h. The quoted 84% LHV/AC figure was measured on an earlier system. [CEA project statement, 6 October 2025](https://liten.cea.fr/cea-tech/liten/english/Pages/Medias/News/2025/World-Largest-SOEC-Electrolyzer-started-up-at-Neste-Rotterdam-Refinery.aspx) | Advances the [technology-readiness evidence](../../../vhtr/design/09-hydrogen.md#technology-readiness) to a multi-megawatt industrial deployment. Plant-scale availability and efficiency for the VHTR duty still require an integration basis. |
| JAEA filed a reactor installation change application in March 2025 for HTTR process-heat hydrogen. It is a planned steam-reforming demonstration. JAEA's integration study models a heat-removal fluctuation mitigation system for an interruption to hydrogen production. [JAEA filing, 2025](https://www.jaea.go.jp/english/news/press/2025/032701/), [JAEA heat-use study](https://rdreview.jaea.go.jp/navi_en/rd_e2025_1-2.html) | The project advances the case for investigating reactor heat use. The evidence concerns a different process and a coupled heat-flow boundary from the [VHTR electrical-secondary choice](../../../vhtr/design/09-hydrogen.md#architecture-decision-hte-as-electrical-secondary). It supplies no basis to reverse the design's sulphur-iodine decision. |

### Inferences

- For the 55 and 60 MW(e) headline cases, equivalent plant consumption of 40 kWh/kg would imply 33,000 and 36,000 kg/day at continuous full output (55,000 and 60,000 kW times 24 h, divided by 40 kWh/kg). This is 5% lower than the unrounded 38 kWh/kg calculation at equal power. Treat it as a sensitivity and retain the [canonical rates](../../../vhtr/design/00-summary.md) until the steam, electrical and delivery boundary is resolved and any change can be propagated together.
- The stated optional precooler integration assumes a water-side loop, while the [selected precooler](../../../vhtr/design/08-power-conversion.md#precooler) rejects heat to air. The [waste heat option](../../../vhtr/design/09-hydrogen.md#waste-heat-recovery-optional-enhancement) needs an explicit heat exchanger and thermal boundary. Feedwater preheating, steam generation and high-temperature supply require separate duties in the plant balance.

### Gaps

- [SOEC capacity, hydrogen storage or pipeline connection, and whether to include heat recovery](../../../vhtr/design/09-hydrogen.md#open-questions) remain site and duty decisions. Required inputs include load duration, contracted demand, delivery pressure, available heat, steam and water supply, stack availability, compression and auxiliary draw.
