# Citation audit register

Audit of Mistergy revision `c505211374eb` with source checks through 25 November 2026 UTC. A row can cover repeated occurrences of a claim, more than one cited item used together, or a claim that leaves its source unnamed. The evidence states the extent of each verification.

| Disposition | Meaning |
|---|---|
| verified | A primary source or repository record was identified and supports the claim, data point or attribution to the extent specified in the evidence. |
| unverifiable | The available record does not substantiate the attribution or assertion as written. The evidence records missing identifiers, access, scope or data where known. |
| wrong | Evidence contradicts the attribution, reported value or claimed support, or establishes that the reference is misidentified. |

| Group | Verified | Unverifiable | Wrong | Register entries |
|---|---:|---:|---:|---:|
| VHTR design and companion bibliography | 43 | 47 | 18 | 108 |
| He-3 sections 00 to 08 | 41 | 4 | 3 | 48 |
| He-3 sections 09 to 16 | 35 | 22 | 1 | 58 |
| **Total** | 119 | 73 | 22 | 214 |

The VHTR count includes 60 design attribution checks and 48 companion bibliography entries. The He-3 counts include named research, EXFOR records, vendors, facilities and internal or implicit sources. Counts are register entries and can include repeated sources. [Audit method](README.md), [figure trace matrix and section findings](figure-trace-matrix.md)

## VHTR

Baseline `c505211374eb`. Design occurrences come first. The bibliography register audits the companion [VHTR references](../../../vhtr/references.md), including sources that are unlinked from the design prose. A verified source identity is distinct from validation of this design.

### Design Summary

[Section findings](findings/vhtr-00-summary.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 178 | Unspecified nuclear vessel code | unverifiable | A plausible code family is [ASME BPVC III.5](https://www.asme.org/codes-standards/find-codes-standards/bpvc-section-iii-rules-for-construction-of-nuclear-facility-components-division-5-high-temperature-reactors); the manuscript does not state an edition, jurisdiction or chosen vessel code case. |

### 01 · Design Overview

[Section findings](findings/vhtr-01-overview.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 39 | Stellarator optimisation analogy | verified | The developer documents physics-driven concept optimisation. The stronger universal performance claim is an inference. [Max Planck Institute concept planning](https://www.ipp.mpg.de/2815232/konzeptentwicklung) |
| 77-78 | JAEA HTTR | verified | The operator reports 950 °C at 30 MW on 19 April 2004, graphite and coated-particle fuel. The same source is a heritage comparison only. [JAEA plant outline](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html) |
| 80-81 | General Atomics GT-MHR | verified | The design contractor reports a 600 MW(th) annular prismatic, direct Brayton concept with distinct reactor and power-conversion vessels. It is engineering-design heritage. [General Atomics reactor comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 83-84 | X-energy Xe-100 and NRC licensing | verified | The regulator identifies the pebble/TRISO design and application; DOE records a November 2026 construction permit for Long Mott. An operating license remains distinct. [NRC docket](https://www.nrc.gov/facilities-safety/new-reactors/advanced-reactors/who-were-working-with/advanced-reactor-application-projects/long-mott-energy-llc), [DOE permit notice](https://www.energy.gov/ne/articles/dow-x-energy-receive-construction-permit-advanced-nuclear-project-texas) |
| 86-87 | DOE NGNP | verified | INL's archived report confirms programme scope; AGR-1 is a direct irradiation publication. A multi-batch application to the present design is not pinned. [2011 report](https://digital.library.unt.edu/ark%3A/67531/metadc835535/), [AGR-1 publication](https://www.sciencedirect.com/science/article/pii/S0029549315004136) |

### 02 · Fuel Design

[Section findings](findings/vhtr-02-fuel.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 19 | 425 µm HALEU kernel heritage | unverifiable | A source covering the claimed fuel families is missing. The AGR tests document candidate fuel systems, not one universal HALEU geometry. [EPRI qualification topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 34 | NRC-qualified US TRISO (BWXT), ~170 GWd/tHM | unverifiable | AGR-1 reports a measured high-burnup irradiation range for its UCO compacts. The text does not identify the BWXT fuel specification, limit definition or regulatory approval that supports the exact wording and transfer. [AGR-1 paper](https://www.sciencedirect.com/science/article/pii/S0029549315004136), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 44-45 | GT-MHR heritage dimensions | unverifiable | The General Atomics comparison verifies fuel compacts in hexagonal blocks. The precise 12.5 × 49 mm attribution requires the design fuel table or drawing. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 29-34, 114-116 | TRISO temperature/retention test heritage | unverifiable | Original safety tests at selected temperatures report species- and time-dependent release. They do not support unconditional retention for this fuel or demonstrate the DLOFC peak. [AGR-1 post-irradiation heating tests](https://www.sciencedirect.com/science/article/abs/pii/S0029549316300590) |
| 129 | BWXT, INET/Tsinghua and NFI qualified manufacturers | unverifiable | HTR-10 and AGR are real programmes. No common qualification basis or supplier certificates are provided for the three names and this design. [Tsinghua institute](https://www.inet.tsinghua.edu.cn/ineten/ResearchNew/kpj/HTR_10.htm), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |

### 03 · Core Design

[Section findings](findings/vhtr-03-core.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 13 | GT-MHR fuel block heritage | verified | The contractor's selected GT-MHR prismatic design has comparable metric block dimensions. The study is design heritage; operational qualification applies to the predecessor geometry only. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 30 | Wendelstein 7-X | verified | Developer account confirms magnetic-configuration optimisation. It does not establish an adjoint method for the precise example or validate its transfer to conjugate core CFD. [Max Planck Institute concept planning](https://www.ipp.mpg.de/2815232/konzeptentwicklung) |
| 48 | TPMS surface area density 30-50% | unverifiable | No comparator geometry or area basis. Existing heat-exchanger studies are configuration-specific. [Original gyroid thermohydraulic study](https://www.sciencedirect.com/science/article/pii/S135943112400070X) |
| 64 | Schunk and Toyo Tanso graphite additive development | unverifiable | Toyo Tanso confirms nuclear grade graphite products. The specific named binder-jet programme and its qualification for these blocks were not verified. [Toyo Tanso nuclear products](https://www.toyotanso.com/in/jp/Products/application/atomic-nuclear.html) |
| 93 | HTGR air-loop practice and Prandtl similarity | unverifiable | The section gives property values and an analogy without a matching HTGR protocol, flow basis or benchmark demonstrating direct transfer to a conjugate graphite/helium domain. |
| 132 | HTTR reserve shutdown heritage | verified | The design report describes a gravity-fed reserve shutdown system using neutron-absorber pellets. The present reactor's allocation and geometry are distinct design choices. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf) |

### 04 · Neutronics

[Section findings](findings/vhtr-04-neutronics.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 44, 136 | HTTR enrichment and precedent | verified | The operator's published description confirms critical low-enriched coated fuel and its design report identifies enrichment zoning. The heritage range and spectrum are approximations, and the comparison does not demonstrate this design's criticality. [JAEA outline](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html), [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf) |
| 81-111 | RBMK and 1986 Chernobyl comparison | verified | INSAG-7 reports graphite moderation, water coolant and accident-specific positive void reactivity. The report does not predict this core's feedback. [IAEA INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf) |
| 115-119 | Xe-135, I-135 and Sm-149 values | unverifiable | The handbook supports approximate half-lives, absorptive role and equilibrium order of magnitude. Its post-shutdown example gives 10-11 hours to peak, leaving 6-8 hours unsubstantiated as a selected design value. [DOE Reactor Theory handbook, Xenon chapter](https://www.energy.gov/documents/doe-hdbk-1019-93vol2) |
| 128, 224-225 | OpenMC and Serpent 2 | verified | These refer to Monte Carlo codes. No repository input model, code version, transport settings or output is supplied by this section. [OpenMC evaluated library documentation](https://openmc.org/data/) |
| 231 | ENDF/B-VIII.0 / JEFF-3.3 | verified | Both releases have authoritative library records. A library name does not define processed temperatures, graphite thermal-scattering inputs or benchmark conditions. [NNDC ENDF](https://www.nndc.bnl.gov/endf/), [OECD NEA JEFF-3.3](https://www.oecd-nea.org/dbdata/jeff/jeff33/) |

### 05 · Thermal-Hydraulics

[Section findings](findings/vhtr-05-thermal-hydraulics.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 9-17 | Helium properties and Prandtl comparison | unverifiable | The manuscript supplies an ideal-gas formula. The property values lack evaluated state points, property model and uncertainty. NIST provides a route to a marked calculation. [NIST helium property calculator](https://webbook.nist.gov/cgi/fluid.cgi?ID=C7440597&Action=Page) |
| 81 | HTTR / GT-MHR top-down active-core path | verified | The heritage design reports show cooling through active channels from upper to lower core after inlet routing. Downflow does not make all plenums and internals equivalent. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf), [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 122-129 | Published gyroid TPMS performance ranges | unverifiable | The named bibliography includes a lattice-frame study and several mismatched or unpinned entries. A recent original gyroid study exists, but no cited matched set establishes both stated performance bands over the full Reynolds window in nuclear graphite/helium. [Original study](https://www.sciencedirect.com/science/article/pii/S135943112400070X), [Lattice-frame study](https://www.sciencedirect.com/science/article/pii/S0017931016342429) |
| 140, 166 | Dittus-Boelter and unspecified TPMS correlation | unverifiable | The name identifies a developed turbulent tube correlation. The report does not give the particular version, coefficient/hydraulic-diameter convention or a justified gyroid correction. |
| 229 | HTTR DLOFC no-TRISO-failure demonstration | wrong | JAEA's published LOFC description is for a retained-pressure test with user-specific cooling-system boundary conditions. This does not confirm the claimed depressurised experiment. [JAEA experimental summary](https://www.jaea.go.jp/04/o-arai/nhc/en/research/httr/httr_research02.html), [JAEA 100% power result](https://jopss.jaea.go.jp/search/servlet/search?5084656=&language=1) |
| 229 | RELAP5 / THERMIX tools | verified | RELAP5-3D is a documented thermal-hydraulics family. No exact code version or transient file was reported, and the named alternative has no selected version. [INL RELAP5-3D](https://inl.gov/relap53d/relap5-3d-faq/) |

### 06 · Materials

[Section findings](findings/vhtr-06-materials.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 7 | Helium-4 thermal neutron capture | wrong | In the NIST table, 0.00747 b applies to natural helium at 2,200 m/s. The He-4 isotope row gives zero. [NIST neutron scattering/capture table](https://www.ncnr.nist.gov/resources/n-lengths/list.html) |
| 11-29 | Activation products and half-lives | unverifiable | No evaluated library release, parent abundance or spectrum is pin-pointed in the text. The draft gives rounded radionuclide values without a reproducible source-term calculation. [NNDC library registry](https://www.nndc.bnl.gov/endf/) |
| 35-37 | Graphite chemistry onset approximations | unverifiable | ORNL found material-dependent oxidation kinetics. The manuscript does not state gas partial pressures, graphite grade in the measurements or a threshold convention. [ORNL graphite oxidation study](https://www.osti.gov/servlets/purl/1843702) |
| 91 | Commercial He/Ar impurity specification | unverifiable | The generic supplier claim cites no grade, provider, datasheet revision or certificate of analysis. |
| 152-156 | Toyo Tanso IG-110/IG-430 and SGL NBG-18 | unverifiable | Toyo Tanso documents product grades and physical properties; no cited lot chemistry substantiates the grade-specific lithium table. A design acceptance limit does not establish supplier conformance. [Toyo Tanso property table](https://www.toyotanso.com/Products/Special_graphite/data.html) |
| 156, 176 | HTTR/HTR-10 graphite use and irradiation heritage | verified | The operators document nuclear graphite use; the design document does not compare fluence, irradiation temperature, grade, purity and lot limits. [JAERI design report](https://jopss.jaea.go.jp/pdfdata/JAERI-1332.pdf), [Tsinghua design paper](https://www.gen-4.org/gif/upload/docs/application/pdf/2022-11/the-design-features-of-the-htr-10_2002_nuclear-engineering-and-design.pdf) |

### 07 · Safety

[Section findings](findings/vhtr-07-safety.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 17, SVG | SECY-18-0096 and >99.99% retention | wrong | The NRC entry identifies performance-based functional containment. An expected release fraction for a particular fuel and accident sequence must be demonstrated. The general quantitative guarantee and single-barrier consequence claim are absent from that policy basis. [NRC resolved policy issue](https://www.nrc.gov/facilities-safety/new-reactors/advanced-reactors/modernizing-how-we-regulate/policy-development/resolved-policy-issues) |
| 23 | Demonstrated TRISO 1,600 °C limit | unverifiable | A 1,600 °C heating condition appears in experimental work, with release varying by nuclide and history. A universal no-release threshold is not established. [AGR-1 heating tests](https://www.sciencedirect.com/science/article/abs/pii/S0029549316300590) |
| 84 | PBMR air-cooled RCCS modelling | unverifiable | The PBMR designs and cooling safety case exist. The section provides no identified study matching its air-side and cavity geometry. [IAEA design compendium containing PBMR provenance](https://aris.iaea.org/publications/smr_book_2020.pdf) |
| 106-126 | Graphite oxidation/reaction thresholds | unverifiable | The study establishes dependence on graphite grade and oxidation conditions. The 400/700/900 °C thresholds as applied here have no selected source conditions. [ORNL study](https://www.osti.gov/servlets/purl/1843702) |

### 08 · Power Conversion

[Section findings](findings/vhtr-08-power-conversion.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 65 | GT-MHR single vertical shaft | verified | The design contractor describes the combined helium power-conversion train. The reference is a design study. [General Atomics comparison](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 89-119 | IN-738 / CM-247 / CMSX-4 and SiC/SiC table | unverifiable | Material names and the family-level durability issues are identifiable, but allowable service temperature and properties depend on form, atmosphere, grade, stress, time and basis. No datasheet or component test is pinned. [UC Santa Barbara CMC article record](https://labs.materials.ucsb.edu/zok/frank/publications/1153) |
| 153 | Lithoz CeraFab sub-100 µm / materials | verified | The S65 supplier sheet gives 40 µm lateral pixel pitch. That is a printer specification, distinct from minimum finished feature, part accuracy and SiC performance. [Lithoz S65 specification](https://lithoz.com/wp-content/uploads/2024/10/Lithoz_CeraFab_S65_WEB-1.pdf) |
| 192 | ISO ambient 15 °C | verified | ISO 3977-2 supplies gas-turbine standard reference conditions. The manuscript does not show whether the rating standard's inlet conventions apply to the 15 °C outdoor air / 35 °C helium design pair. [ISO catalogue entry](https://www.iso.org/cms/%20render/live/es/sites/isoorg/contents/data/standard/08/00/80055.html) |

### 09 · Hydrogen Production

[Section findings](findings/vhtr-09-hydrogen.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 7, 69-73 | Sulfur-iodine heat and maturity benchmarks | unverifiable | The JAEA team documents the process and an intermediate-loop research path. Design-specific 850 °C heat and the precise 2025 TRL values are unpinned. [JAEA IS-process overview](https://www.jaea.go.jp/04/o-arai/nhc/en/research/hydrogen_heat/is/index.html) |
| 14-17, 43, 55-60 | SOEC operating temperature and electrical input | verified | DOE compares system electricity and combined-energy targets. INL/Bloom reported a controlled demonstration in the stated broad electricity band. Transfer to this system's 38 kWh/kg and thermal boundary requires heat and parasitic accounting. [DOE target table](https://www.energy.gov/cmei/fuels/technical-targets-high-temperature-electrolysis), [Bloom/INL announcement](https://www.bloomenergy.com/news/idaho-national-lab-and-bloom-energy-produce-hydrogen-at-record-setting-efficiencies/) |
| 66-74 | 2025 SOEC and S-I TRL ratings | unverifiable | DOE targets and named demonstrations are time-stamped. No source assigns these whole-technology bands at the specified plant size and feed conditions. [DOE targets](https://www.energy.gov/cmei/fuels/technical-targets-high-temperature-electrolysis) |
| 78 | NFPA 2 and unnamed ISO standards | verified | NFPA 2 is the Hydrogen Technologies Code; ISO document number and applicable local editions are unspecified. [NFPA 2 code identity](https://www.nfpa.org/product/nfpa-2-code/p0002code?l=72) |

### 10 · Fuel Cycle

[Section findings](findings/vhtr-10-fuel-cycle.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 3-25, 153 | LEU <5% terminology | wrong | The 5% cutoff is this project's conventional-feed specification. DOE describes HALEU within low-enriched fuel above conventional commercial enrichment. This is a project choice, not general LEU nomenclature. [DOE HALEU explanation](https://www.energy.gov/ne/articles/what-high-assay-low-enriched-uranium-haleu) |
| 41-42 | AVR/THTR and HTR-10 burnup heritage | unverifiable | The operator's design paper documents HTR-10's design basis; the equivalence of nominal/design and achieved campaign-average burnup is unsupported. No named AVR/THTR irradiation dataset accompanies their shared range. [Tsinghua design paper](https://www.gen-4.org/gif/upload/docs/application/pdf/2022-11/the-design-features-of-the-htr-10_2002_nuclear-engineering-and-design.pdf) |
| 43 | NRC/BWXT ~170 GWd/tHM | unverifiable | AGR-1 verifies high-burnup UCO irradiation under its own conditions. Licensing scope and the claimed precise supplier provenance are not given. [AGR-1 publication](https://www.sciencedirect.com/science/article/pii/S0029549315004136), [EPRI topical report](https://restservice.epri.com/publicdownload/000000003002015750/0/Product) |
| 99, 113 | IAEA safeguards classification | wrong | The safeguards glossary defines direct-use material by use without transmutation or further enrichment and treats ordinary plutonium compositions accordingly. It does not adopt the draft's dismissal of reactor-grade material. [IAEA Safeguards Glossary, direct-use material](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB2003_web.pdf) |
| 115 | IAEA formal recognition of TRISO intrinsic resistance | unverifiable | Physical handling is distinct from the formal safeguards category. No identified IAEA finding supports the precise claim. [IAEA Safeguards Glossary](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB2003_web.pdf) |
| 163 | Unspecified spent-fuel transport standards | unverifiable | This is an open question. SSR-6 design approval requirements are relevant, with national implementation and applicable packaging still to determine. [IAEA SSR-6 Rev. 2 approval requirements](https://nucleus.iaea.org/sites/nss-oui/Published%20Chunks/m_b03c4897-38e3-41f4-a2d4-f3670bd8b300/c_0f85e17d-9cad-40ab-86cf-0cd3ee837dff__1_0.Html) |

### 11 · Siting and Civil Layout

[Section findings](findings/vhtr-11-siting.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 87, 127-141 | Generic dry-storage, package and exclusion assumptions | unverifiable | The section names no specific standard or licensing basis. The IAEA storage guidance gives a safety-evaluation framework but does not establish the proposed buffer or exclusion boundary. [IAEA SSG-15 storage guidance](https://nucleus.iaea.org/sites/nss-oui/Published%20Collections/m_f7375b40-3d77-4ea5-a2e3-77090916bc67/m_f7375b40-3d77-4ea5-a2e3-77090916bc67__12_0.Html) |

### 12 · Economics

[Section findings](findings/vhtr-12-economics.md#citation-evidence)

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 85 | Vogtle AP1000 ~$13,000/kW(e) | unverifiable | Operator filings document project costs in stated ownership and accounting boundaries. The draft quotes a single number without vintage, scope or denominator. [Georgia Power regulatory filing](https://services.psc.ga.gov/api/v1/External/Public/Get/Document/DownloadFile/205572/86912) |
| 86, 228 | Hinkley Point C ~$12,000/kW(e), 4-5% financing | unverifiable | EDF's update uses its own sterling and reference-price boundaries. A $/kW conversion must state date, price basis and scope. The cited project update does not establish a 4-5% WACC. [EDF project update](https://www.edf.fr/en/edf/update-on-hinkley-point-c-project) |
| 87 | NuScale SMR cancellation and capital estimate | verified | UAMPS and NuScale confirmed termination of their CFPP. The cancellation is project-specific; their release does not validate the $5,000-9,000/kW range or withdrawal of the design generally. [Joint project termination release](https://www.uamps.com/documents/cfpp/learn-more-press-release-november-8-2023.pdf) |
| 88 | Barakah/APR1400 ~$4,500/kW(e), on schedule | unverifiable | Draft does not name an owner cost release, contract scope, original milestones or currency basis. |
| 110, 128 | Conventional fleet fuel cost and staffing | unverifiable | Industry data establish the existence of a large fleet comparison. The draft omits year, unit/site denominator and staffing basis. [NEI costs report](https://www.nei.org/getContentAsset/47fa8caa-9b0d-4029-932c-07f902e82f4f/8d8ff8d6-b2ae-401b-a63c-f6b108e809d2/2024-Costs-in-Context-final.pdf?disposition=inline&language=en-US), [NEI staffing fact sheet](https://www.nei.org/resources/fact-sheets/nuclear-industry-jobs) |
| 172-177 | Power-generation LCOE comparison | unverifiable | Lazard publishes documented cases. The figures asserted here have no specified vintage, market, incentives, cost boundary or storage-support case. [Lazard LCOE publication](https://www.lazard.com/research-insights/financial-advisory/levelized-cost-of-energyplus-lcoeplus/) |
| 213 | GE Aviation / CFM LEAP CMC production | verified | GE reports LEAP CMC use. That precedent does not establish a quantified learning rate, cost reductions or a serial-production path for a continuous-fibre SiC/SiC blisk. [GE production account](https://www.ge.com/news/reports/rocket-science-new-ceramic-jet-engine-has-space) |

### VHTR bibliography cross-check

| Repository location | Named source or borrowing | Status | Evidence |
|---|---|---|---|
| 7 | HTTR outlet milestone | wrong | JAEA confirms 950 °C at full power in 2004 and calls it the first such event. The word “only” exceeds the source and conflicts with the AVR entry. [Source](https://www.jaea.go.jp/04/o-arai/nhc/en/faq/httr.html) |
| 8 | HTR-10 and 2003 DLOFC | unverifiable | Tsinghua confirms the plant and its safety programme. The citation fails to distinguish loss of forced cooling from a depressurised event or identify the test. [Source](https://www.inet.tsinghua.edu.cn/ineten/ResearchNew/kpj/HTR_10.htm) |
| 9 | AVR | verified | The decommissioning owner confirms the reactor and lifetime. The exact 950 °C milestone and averaging basis need an original operating log. [Source](https://www.jen-juelich.de/projekte/avr-hochtemperaturreaktor) |
| 10 | THTR-300 | verified | German government and Jülich sources establish the project. First criticality, synchronisation and commercial service are different milestones. [Source](https://www.bundesumweltministerium.de/fileadmin/Daten_BMU/Download_PDF/Nukleare_Sicherheit/jc_8_bericht_deutschland_atomenergie_en_bf.pdf) |
| 11 | Peach Bottom Unit 1 | verified | NRC identifies the helium-cooled first unit and operating period, distinct from later units at the site. [Source](https://www.nrc.gov/facilities-safety/facility-finder/decommissioning/power-reactor/peach-bottom-atomic-power-station-unit) |
| 12 | Fort St. Vrain | verified | The General Atomics comparison confirms the historical reactor and thermal magnitude. Specify whether the start date means commercial service. [Source](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 16 | LaBar et al., GA-A24235 | unverifiable | The concept, contractor and thermal power are confirmed in another GA report. The quoted report number and title did not resolve together. [Source](https://art.inl.gov/NGNP/Subcontractors%20Documents/General%20Atomics/NGNP%20Reactor%20Type%20Comparison%20Study.pdf) |
| 17 | PBMR-400 | verified | The PBMR design submission documents the 400 MW(th) direct Brayton configuration. The dates describe the design phase. [Source](https://aris.iaea.org/publications/smr_book_2020.pdf) |
| 18 | NGNP Project 2011 Status and Path Forward | verified | The archived INL report matches the title and report identifier. [Source](https://digital.library.unt.edu/ark%3A/67531/metadc835535/) |
| 19 | Xe-100 licensing under 10 CFR Part 50 | verified | The relevant type, per-unit rating and Part 50 construction pathway resolve. DOE announced the Long Mott construction permit in November 2026. [Source](https://www.energy.gov/ne/articles/dow-x-energy-receive-construction-permit-advanced-nuclear-project-texas) |
| 23 | IAEA-TECDOC-1198 | wrong | The original report has a different title on the current status and future development of modular HTGR technology. [Source](https://www-pub.iaea.org/MTCD/Publications/PDF/te_1198_prn.pdf) |
| 24 | IAEA Safety Reports Series No. 54 | wrong | The issuer title concerns accident analysis for nuclear power plants with modular HTGRs. The stated passive-guidelines title does not match. [Source](https://www-pub.iaea.org/MTCD/Publications/PDF/pub1318_web.pdf) |
| 25 | IAEA-TECDOC-CD-1674 | verified | The original IAEA fuel-technology publication matches, with CD as part of the series designation. [Source](https://www-pub.iaea.org/MTCD/Publications/PDF/TE_1674_CD_web.pdf) |
| 26 | NRC NUREG-1338 | verified | The NRC identifies the 1989 draft PSER and its original archive accession. [Source](https://adamswebsearch2.nrc.gov/webSearch2/main.jsp?AccessionNumber=ML052780497) |
| 27 | ASME BPVC Section III Division 5 | verified | Publisher catalogue confirms identity. The project has no selected edition or applicability record. [Source](https://www.asme.org/codes-standards/find-codes-standards/bpvc-section-iii-rules-for-construction-of-nuclear-facility-components-division-5-high-temperature-reactors) |
| 28 | ASTM C781 | wrong | The number exists. Issuer records show different title wording and no edition is specified in the citation. [Source](https://store.astm.org/c0781-20.html) |
| 32 | Petti et al., NUREG/CR-6844 and ORNL/TM-2003/223 | verified | The primary report series resolves. An identified volume and page are still needed for the asserted temperature limit. [Source](https://art.inl.gov/NGNP/Water%20Ingress%20Assessment%20Review%20Material/NRC%20Published%20Material/TRISO-Coated%20Particle%20Fuel%20Phenomenon%20Id%20and%20Ranking%20for%20Fission%20Product%20Transport%20Due%20to%20Manufac%20Ops%20and%20Accidents%20Vol%202.pdf) |
| 33 | Demkowicz et al., AGR-1 irradiation performance | wrong | Underlying paper found. Publisher lists Nuclear Engineering and Design 306 (2016), pp. 2-13, with 2015 online history. [Source](https://www.sciencedirect.com/science/article/pii/S0029549315004136) |
| 34 | Petti et al., US/German TRISO comparison | verified | Author, volume and pp. 281-297 agree. The publisher title specifies high-temperature accident testing. [Source](https://doi.org/10.1016/S0029-5493(03)00033-5) |
| 35 | Kim et al., alleged 2009 239:814-822 | unverifiable | Title, author and locator did not resolve together. A distinct Korean irradiation publication is available. [Source](https://doi.org/10.1016/j.nucengdes.2018.01.037) |
| 39 | Burchell, alleged 1996 carbon-materials chapter | unverifiable | An exact-title search identifies a different publication by Burchell. The quoted title, year and book could not be confirmed together. [Source](https://doi.org/10.1016/B978-0-08-056033-5.00091-4) |
| 40 | Nightingale, Nuclear Graphite | verified | Publisher catalogue confirms the book and 1962 date. [Source](https://shop.elsevier.com/books/nuclear-graphite/nightingale/978-1-4832-2854-9) |
| 41 | Marsden et al., graphite handbook chapter | wrong | The probable author match has a different title and appears in Structural Materials for Generation IV Nuclear Reactors. [Source](https://doi.org/10.1016/B978-0-08-100906-2.00014-8) |
| 42 | Shibata et al., alleged JNST 45(5):509-514 | unverifiable | No exact title and locator match. A distinct IG-110/IG-430 evaluation cannot verify these cited pages. [Source](https://www.sciencedirect.com/science/article/abs/pii/S0022311508004157) |
| 46 | Al-Ketan and Abu Al-Rub, mechanical metamaterials | verified | Publisher metadata match. Mechanical lattice performance does not validate a helium j/f treatment. [Source](https://doi.org/10.1002/adem.201900524) |
| 47 | Catchpole-Smith et al., lattice thermal conductivity | verified | Publisher metadata match. Thermal conductivity of the fabricated lattice does not validate the helium Nusselt/friction correlation. [Source](https://doi.org/10.1016/j.addma.2019.100846) |
| 48 | Son et al., multifunctional lattice-frame materials | verified | Original paper matches the title and locator. Its geometry-specific comparison is distinct from this fuel block. [Source](https://www.sciencedirect.com/science/article/pii/S0017931016342429) |
| 49 | Kaur and Singh, additive heat exchanger review | verified | Authors and article metadata match. The review does not validate the claimed channel duty. [Source](https://doi.org/10.1016/j.ijheatmasstransfer.2021.121600) |
| 50 | Peng et al., alleged article 119296 | wrong | The exact volume and article number are assigned to González Álvarez et al. on working-fluid recirculation in semi-closed CO₂-capturing cycles. [Source](https://doi.org/10.1016/j.applthermaleng.2022.119296) |
| 54 | Naslain, non-oxide CMC overview | verified | Publisher DOI resolves the original review and its materials scope. No blisk lifetime or rotor stress margin follows. [Source](https://doi.org/10.1016/S0266-3538(03)00230-6) |
| 55 | Zok, ceramic-matrix composites | verified | Author's institutional record resolves the article. Aircraft components have different gas composition and qualification conditions. [Source](https://labs.materials.ucsb.edu/zok/frank/publications/1153) |
| 56 | Grujicic et al., alleged CVD cracking paper | unverifiable | The author/title/pages did not resolve together. A separate CVD fracture study concerns SiC-coated graphite. [Source](https://doi.org/10.1111/j.1151-2916.1994.tb05355.x) |
| 57 | GE/CFM LEAP CMC programme | verified | The manufacturer confirms production CMC shrouds. Complete rotating-blisk manufacture has a different substantiation burden. [Source](https://www.ge.com/news/reports/rocket-science-new-ceramic-jet-engine-has-space) |
| 61 | Takeda et al., HTTR safety tests | wrong | Original article resolves. The programme covers pressurised loss of forced flow, not demonstration of the draft's depressurised case. The exact page range requires correction. [Source](https://www.sciencedirect.com/science/article/abs/pii/S0029549304002602) |
| 62 | Sato et al., alleged 240:2492-2503 | unverifiable | No exact title and locator match. An original HTTR safety evaluation has a different bibliographic record. [Source](https://doi.org/10.1016/j.nucengdes.2004.08.028) |
| 63 | Morita and Fukuda, alleged 157:347-358 | unverifiable | No exact match. A differently attributed original treatment discusses HTTR vessel cooling, with distinct system assumptions. [Source](https://doi.org/10.1016/0029-5493(96)01268-X) |
| 67 | Wright et al., alleged SAND2010-9901C | unverifiable | Exact report identifier and title did not resolve to an issuer copy. The identical He/CO₂ scaling claim is unpinned. |
| 68 | McDonald, Gas Turbine Recuperator Technology Advancements | wrong | Publisher resolves the title to a 1972 paper, 72-GT-32. The 1995 identifier does not match. [Source](https://doi.org/10.1115/72-GT-32) |
| 69 | Van Ravenswaay, alleged 2008 PBMR simulation | unverifiable | No exact title/year match. The named author appears on a different original Flownex validation study. [Source](https://www.sciencedirect.com/science/article/abs/pii/S0029549306000380) |
| 73 | Rohde et al., alleged HTR-PM physics design | unverifiable | The claimed journal, title, author and pages did not resolve together. The design team's original overview has different metadata. [Source](https://www.sciencedirect.com/science/article/pii/S0029549309001332) |
| 74 | Brown et al., alleged article 109861 | wrong | Exact volume and article number resolve to Guo et al. on OpenMC/Trivac for fast-reactor neutronics, not an LEU/HALEU HTGR comparison. [Source](https://doi.org/10.1016/j.anucene.2023.109861) |
| 75 | Stainsby et al., gas-cooled fast reactor study | wrong | The source identity agrees. Its scope does not substantiate the claimed epithermal prismatic HTGR Doppler comparison. [Source](https://doi.org/10.1016/j.nucengdes.2011.08.005) |
| 79 | Moormann, HTR fission-product transport | wrong | The similar title resolves to a 2008 AVR paper, article 597491. The identifiers in the bibliography do not match. [Source](https://doi.org/10.1155/2008/597491) |
| 80 | Petrovic et al., alleged helium impurity paper | unverifiable | Exact title, author, volume and pages did not resolve to an original record. |
| 81 | Tanaka et al., alleged HTTR tritium release paper | unverifiable | The title and issue did not resolve. An original HTTR tritium assessment is differently attributed and dated. [Source](https://doi.org/10.1016/j.anucene.2015.10.028) |
| 85 | Cochran and Paine, NRDC report | verified | The original publisher lists the work. It does not establish the separately asserted IAEA classification. [Source](https://www.nrdc.org/sites/default/files/taking-stock-report-1998.pdf) |
| 86 | IAEA Nuclear Security Series 7 | wrong | The title exists but was issued in 2008 and concerns organisational security culture. Material safeguards classifications are in a separate glossary. [Source](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1347_web.pdf) |
| 87 | Venneri et al., alleged 1998 Deep Burn study | unverifiable | The precise citation did not resolve. A differently attributed and dated original paper covers a distinct Deep-Burn fuel cycle. [Source](https://doi.org/10.1016/S0029-5493(03)00034-7) |

## He-3 sections 00 to 08

The design locators in this table are line numbers in the audited source. Dataset identity, data agreement and support for the surrounding claim were assessed separately. Named programme and facility references are included even where the design gives no bibliography entry.

| Design location | Citation or attribution | Status | Evidence |
|---|---|---|---|
| 00:45, 173, 01:373, 02:320-335, 03:342-345 | Shima, Murata and the reported range | verified | Both papers exist. Their DOI publisher records and the EXFOR reference fields agree; the pinned data give 0.80 and 2.26 mb at 26.5 MeV. Murata reports disagreement with Shima. The 2.76 mb sensitivity point is the design's arithmetic, an upper envelope formed by adding two reported uncertainties, rather than an experimental datum. [Shima](https://doi.org/10.1103/PhysRevC.72.044004), [Murata](https://doi.org/10.1103/PhysRevC.107.064317), [dataset checks](findings/he3-02-nuclear-physics.md#exfor-and-plot) |
| 00:251, 01:221, 03:17, 398, 460, 04:122, 154-155, 05:351-358, 07:122, 08:73 | ICAN and XCAN coherent fibre heritage | verified | The proponents describe a large-array accelerator-driver rationale. XCAN's first design aimed at 61 phased amplifiers; the later experiment demonstrated 61 in a tiled aperture. These substantiate lineage and technique at the reported scale. The sources do not establish the proposed programme's scaling, price, operational stability or control architecture at 10,000-50,000 channels. [ICAN proponents](https://www.nature.com/articles/nphoton.2013.75), [XCAN proposal](https://researchportal.ip-paris.fr/en/publications/xcan-a-coherent-amplification-network-of-femtosecond-fiber-chirpe/), [XCAN demonstration](https://pubmed.ncbi.nlm.nih.gov/32680081/) |
| 00:339, 07:1209-1225 | Princeton Infrared Technologies 1280SCICAM v6 | verified | The document, model, 30 January 2020 date, 1,280 × 1,024 format, full-well estimates, 14-bit readout, read-noise spec and full-frame rate match. Feature band is 0.4-1.7 µm and the parameter table specifies 0.4-1.68 µm at 20 °C. The feature list claims above 75% QE across 1.0-1.6 µm and the table gives 0.75 at 1.5 µm. The performance claimed beyond this list is an internal calculation. [Manufacturer brochure pp. 1-2](https://s3.amazonaws.com/jo.www.bucket/princetonirtech/ckeditor_assets/data/76/3110-0006_1280scicam_v6.pdf) |
| 00:394 | CoReLS 2021 focus benchmark | verified | Yoon et al. report (1.1 ± 0.2) × 10²³ W/cm² with the 1.1 µm FWHM focal spot. The named source supports the historical result. Calling it a current world record requires a separate check. [CoReLS paper, pp. 630-633](https://scholar.gist.ac.kr/bitstream/local/11521/2/38565.pdf) |
| 00:398, 04:484 | TRUMPF Dira 1000-1 energy and frequency | verified | The manufacturer's dated product matrix gives 500 mJ straight catalogue operation at 1 kHz and 500 W, as well as an optional 1 J configuration in a different operating regime. The specification gives the single-unit reference point. The 100-unit optical, electrical and procurement assumptions need their own evidence. [TRUMPF Dira series flyer](https://www.trumpf-scientific-lasers.com/filestorage/TRUMPF_Master/Products/Lasers/Scientifical_lasers/TRUMPF-Scientific-Lasers-flyer-Dira.pdf) |
| 00:540-542 | HIgS flux, range and operating hours | verified | TUNL gives ~3 × 10¹⁰ photons/s as maximum total intensity **near 10 MeV** and an operating range in older general facility material of approximately 1-100 MeV. Its 2026 call gives ~2-110 MeV and **planned** nuclear-physics operations of ~1,500 hours/year. The achieved hours were not established. [Facility](https://tunl.duke.edu/research/our-facilities), [2026 user call](https://tunl.duke.edu/higs-pac-2026) |
| 00:541-543, 01:204, 02:300, 03:466, 05:115 | ELI-NP VEGA design performance and Compton principle | verified | The approved VEGA design specifies 1-19.5 MeV, bandwidth better than 0.5%, linear polarisation above 95% and spectral density above 5 × 10³ photons/eV/s. The operator presentation describes these as system specifications while under implementation. The 20-30 MeV class analogy in 02:300 is about architecture and does not make VEGA a 26 MeV facility. [Design approval](https://www.eli-np.ro/20-article.html), [Operator presentation](https://indico.jlab.org/event/722/contributions/13769/) |
| 05:209, 218, 589 | HIgS / ELI-NP accelerator type | wrong | HIgS is a free-electron-laser storage-ring facility, as 05:589 correctly implies. Current VEGA also uses a storage ring. The linac documented as the predecessor EuroGammaS GBS is a different system generation. [HIgS facility](https://tunl.duke.edu/research/our-facilities), [VEGA operator](https://indico.jlab.org/event/722/contributions/13769/), [EuroGammaS technical design](https://arxiv.org/abs/1407.3669) |
| 01:28-29 | Helion direct electrical conversion and TAE's p-¹¹B goal | verified | The operators state those goals. Their evidence does not verify the specific 60-80% versus 35-45% comparison as an achieved or guaranteed performance figure. [Helion FAQ](https://www.helionenergy.com/faq), [TAE experiments](https://tae.com/first-measurements-of-hydrogen-boron-fusion-in-a-magnetically-confined-fusion-plasma/) |
| 00:273-286, 01:101-148 | Helium-3 supply and working catalogue price | unverifiable | GAO establishes the history of US extraction from tritium and shortage. A DOE Savannah River report gives a different historical valuation, $2,000-$2,500 per litre. Neither establishes today's global volume or the document's working $1,000-$2,000/litre range for an identifiable date, volume, purity or delivery basis. [GAO investigation](https://www.gao.gov/assets/a318380.html), [DOE valuation](https://www.energy.gov/srs/articles/savannah-river-tritium-enterprise) |
| 00:41-43, 02:17-96 | Binding energies and breakup thresholds, via the reading map | wrong | AME2020 is the applicable mass evaluation. Subtraction produces separation energies. The stationary-target photon threshold also includes recoil, about 0.05-0.08 MeV across the three channels. At an exact 19.8 MeV the proton channel is closed, contradicting 02:95-96. The ordering of the channels is unaffected. [AME2020 reaction energies and mass files](https://nds3.westeurope.cloudapp.azure.com/amdc/) |
| 02:155-161 | Tritium half-life, via the reading map | verified | The listed half-life agrees with the evaluated decay dataset to the precision shown. The 5.6% first-year conversion uses the linearised decay constant. Exact exponential conversion is about 5.47%. [ENSDF tritium beta decay](https://www.nndc.bnl.gov/nudat3/getdecaydataset.jsp?dsid=3h+bM+decay&nucleus=3HE) |
| 02:175-190 | ⁴He lowest excited-state position and width | verified | The evaluated TUNL levels table gives 20.21 MeV, 0⁺ and a width of 0.50 MeV for the first excited state. The universal largest-gap claim is beyond that table's evidence. [TUNL A=4 evaluation, table 4.3](https://nucldata.tunl.duke.edu/nucldata/ourpubs/04_1992.pdf) |
| 02:219-265 | Thomas-Reiche-Kuhn sum rule | verified | The basal integrated factor is 60 NZ/A MeV mb. The paper does not impose a strictly universal peak bound without a line-shape, width and enhancement model. [IAEA systematics](https://www-nds.iaea.org/publications/indc/indc-mgl-0001.pdf) |
| 02:306-337, 03:534 | EXFOR pinned master | verified | GitHub API exposed the tree and each cited entry downloaded from its three-character path at commit 2efecedd. All ten plotted series and 82 marker centres match the snapshot within the SVG's coordinate precision. The listed omissions and subgroup exclusions are cross-referenced in the section findings. [Pinned data master](https://github.com/IAEA-NDS/exfor_master/tree/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall), [dataset checks](findings/he3-02-nuclear-physics.md#exfor-and-plot) |
| 03:96 | ⁴He radius 1.68 fm | verified | The measured RMS nuclear charge radius is 1.67824(83) fm. Its use as an interaction length in the estimate is the document's model. [Krauth et al.](https://www.nature.com/articles/s41586-021-03183-1) |
| 03:241, 05:518-524, 573-600 | Thomson cross section | verified | CODATA gives 6.6524587051 × 10⁻²⁹ m², agreeing with the design's 6.65 × 10⁻²⁵ cm². The beam geometry and the validity of the limit are separate assumptions. [NIST CODATA](https://physics.nist.gov/cgi-bin/cuu/Value?sigmae%7Csearch_for=atomnuc) |
| 05:209, 328-338 | BELLA and Apollon context | verified | The BELLA experiment demonstrated peaks up to 7.8 GeV in its own laser-heated capillary apparatus. The Apollon facility describes a multipetawatt beam and user experiments. Neither verifies repeat operation at the design's average power or repetition rate. [BELLA experiment](https://doi.org/10.1103/PhysRevLett.122.084801), [Apollon operator](https://apollonlaserfacility.cnrs.fr/en/laser-beams/) |
| 06:35-62, 109-180 | Liquid-helium bulk thermophysical inputs | verified | NBS/NIST's thermophysical report backs the relevant phase temperatures and approximate saturated liquid density. The project's actual cryocooler, cryogenic load, throughput and practical wall-power range are modelling assumptions without a procurement or test reference. [NBS technical report](https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1334.pdf), [Jefferson Lab liquid helium table](https://www.jlab.org/Hall-D/solenoid/modifications_2015_sep/thermosyphon_flow.html) |
| 07:541-561, 08:115-156, 08:292-332 | Generic camera performance and bench budget | unverifiable | The quoted mirrorless latency, conversion cost and equipment-price ranges lack an identified camera, capture mode, receipt, dated vendor list or measurement. The separately cited 1280SCICAM document concerns the section 07 full-array candidate, not these retained bench figures. |
| 08:216-291 | RP2040, Teensy, ATmega, and AccelStepper implementation references | unverifiable | The passages name platform families and a library but give no exact Teensy or ATmega model, firmware version, build, timing trace or head-to-head test. Platform identity and library existence establish context only. [RP2040 product page](https://www.raspberrypi.com/products/rp2040/), [Teensy vendor](https://www.pjrc.com/teensy/), [AccelStepper upstream](https://www.airspayce.com/mikem/arduino/AccelStepper/) |

### EXFOR citation checks

| Design location | Citation or attribution | Status | Evidence |
|---|---|---|---|
| 02:320-322 | M0680003 | verified | TABLE and reference match, including 0.80 mb, 0.06 mb statistical and 0.02 mb systematic at 26.5 MeV, and 1.35 mb at 29.8 MeV. [M0680003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0680.x4) |
| 02:323 | L0051002 | verified | Reaction code sums the two neutron-producing channels. DATA gives 1.00 mb at 26.301 MeV and 1.09 mb at 24.302 MeV. The entry records the 26.1 MeV second-channel threshold and about 15% possible systematic error. [L0051002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L00/L0051.x4) |
| 02:324 | L0118003 | verified | REFERENCE matches Balestra; data are digitised from Fig. 2. DATA gives 1.43 mb near 27.4 MeV, with ERR-ANALYS unavailable. [L0118003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L01/L0118.x4) |
| 02:325 | M0489002 | verified | REFERENCE and Fig. 1 provenance match. Values at 26.5 and 24.5 MeV are 1.73 and 1.96 mb. BIB notes the roughly 6% beam-intensity systematic. [M0489002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0489.x4) |
| 02:326 | G4076003 | verified | Digitised Fig. 1 DATA gives 1.6253 mb at 26.8133 MeV and 1.8391 mb at 28.8085 MeV. [G4076003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/G40/G4076.x4) |
| 02:327 | M0708016 | verified | DATA gives 1.610 mb, 0.064 mb statistical and 0.287 mb systematic at 26.7 MeV. See also [journal abstract](https://doi.org/10.1103/PhysRevC.75.014007). [M0708016 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M07/M0708.x4) |
| 02:328 | L0175002 | verified | DATA gives 1.58 mb at 27.0 MeV and 1.77 mb at 27.5 MeV, with the tabulated upper and lower errors. See also [journal abstract](https://doi.org/10.1103/PhysRevC.85.061001). [L0175002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L01/L0175.x4) |
| 02:329 | K2755002 | verified | TABLE II DATA and COMMON match. At 26.5 MeV the central value is 2.26 mb, the statistical contribution is 0.25 mb, and the systematic contributions are +0.25 and -0.24 mb. [K2755002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/K27/K2755.x4) |
| 02:330 | M0485002 | verified | DATA gives 2.07 mb at 26 MeV. Entry-level MONITOR/MONIT-REF supplies the deuteron lineage, citing Shin et al. and Partovi. Their original papers were not separately consulted. [M0485002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0485.x4) |
| 02:331 | M0327018 | verified | DATA gives 1.84 mb at 27.3 MeV. Entry-level MONIT-REF and subentry dependencies agree with the normalisation note. [M0327018 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M03/M0327.x4) |
| 02:331 | L0228 | verified | REFERENCE agrees with Irish et al., Phys. Rev. C 8, 1211 (1973). The dependent absolute-scale inference comes from M0327. [L0228 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/L02/L0228.x4) |
| 02:333 | M0626003 | verified | STATUS gives PRELM plus SPSDD with replacement M0680003. [M0626003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0626.x4) |
| 02:333 | M0669003 | verified | DATA gives 1.613 mb at 27 MeV and supports numerical agreement; the decision to treat the two sets as one campaign remains an inference. [M0669003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0669.x4) |
| 02:333 | M0998002 | verified | EXFOR primary and translation bibliographic data and 1.705 mb in the 25.0-27.5 MeV bin match. A common scale is neither specified nor assumed. [M0998002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M09/M0998.x4) |
| 02:333 | M0047002 | verified | The electric-dipole selection and POLAR = 1 agree; 1.56 mb is listed at 26 MeV. [M0047002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0047.x4) |
| 02:337 | M0404003 | verified | REACTION is the proton-to-neutron cross-section ratio. [M0404003 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0404.x4) |
| 02:337 | M0483002 | verified | REACTION is a partial differential cross section. [M0483002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0483.x4) |
| 02:337 | M0010002 | verified | Bremsstrahlung total begins at 40 MeV in DATA. [M0010002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0010.x4) |
| 02:337 | M0034004 | verified | REACTION has the electric-multipole selection. [M0034004 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M00/M0034.x4) |
| 02:337 | G4074 | verified | REACTION codes give polarised angular distributions and asymmetries. [G4074 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/G40/G4074.x4) |
| 02:337 | M0523002 | verified | REACTION is a ratio; the subentry is marked derived. [M0523002 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0523.x4) |
| 02:337 | M0579 | verified | Angular-distribution data and relative observables are excluded as described. [M0579 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0579.x4) |
| 02:337 | M0591 | verified | REACTION codes give angular distributions. The helium-4 neutron channels are differential. [M0591 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M05/M0591.x4) |
| 02:337 | M0667 | verified | Entry reaction codes describe differential and asymmetry observables. [M0667 raw entry](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M06/M0667.x4) |
| 02:330 | Partovi, Annals of Physics 27, 79 (1964) | verified | The DOI registry record matches the cited theory paper and EXFOR's monitor metadata identifies it as a calculation. Reproducing the historical cross-normalisation lies beyond the exchange data. [Paper DOI](https://doi.org/10.1016/0003-4916%2864%2990084-3), [EXFOR monitor metadata](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0485.x4) |
| 02:330 | Shin et al., Nuclear Physics A 154, 482 (1970) | unverifiable | The pinned EXFOR MONIT-REF and later reference lists agree on author, journal, volume, page and year. The original text and its normalisation calculation were not independently retrieved. [EXFOR monitor metadata](https://raw.githubusercontent.com/IAEA-NDS/exfor_master/2efecedd83bd22133350a3e1b15bf74839a1c0c7/exforall/M04/M0485.x4) |
| 05:669 | HIgS and ELI-NP as the only two facilities | wrong | NewSUBARU operates laser-Compton beamline BL01 and coauthors reported the gamma-induced ⁴He measurements already cited in section 02. [NewSUBARU beamline](https://www.lasti.u-hyogo.ac.jp/NS/facility/bl01/), [Murata et al.](https://doi.org/10.1103/PhysRevC.107.064317) |

## He-3 sections 09 to 16

### He-3 09 Roadmap

[Section findings](findings/he3-09-roadmap.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| §§1, 3, 7 | Originating concept note, prior bounds and withdrawn budgets | verified | The repository [origin note](../../../he3/origin-note.md) is the historical source. It records superseded estimates and supplies no procurement validation. |
| §4, §10.1 | Standard coherent combining and fibre/diode cost and stability claims | unverifiable | Generic design attribution without a named part, vendor quotation or stability test. §04 and §07 supply design rationale only. |
| §7 | Accelerator and facility capital allowances | unverifiable | Internal allowances with no facility quote or cost basis per line. §10 repeats the estimates. |

### He-3 10 Economics

[Section findings](findings/he3-10-economics.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| §§1-2 | Concept note stage budgets and targets | verified | Internal history in the [origin note](../../../he3/origin-note.md). The design superseded the targets. |
| 82-101 | $1,000-$2,000/L historical helium-3 prices | unverifiable | GAO-11-472 Table 1 shows historical 2011 $600/L federal and $1,000/L commercial pricing. It is evidence for the lower quoted price in one historical segment, not a present quote or proof of the full quoted band. [GAO report](https://www.gao.gov/assets/gao-11-472.pdf) |
| 192, 302-313, 500-506 | Single-kg/yr current supply and present commodity demand | unverifiable | GAO documents historic DOE allocation and other possible supply sources. It supplies no present world market total. [GAO supply and demand investigation](https://www.gao.gov/assets/gao-11-472.pdf) |
| 286-309 | World thermal generation about 10 TW | unverifiable | No year, calculation or definition for thermal generation is pinned. Primary electric energy and reactor thermal nameplate capacity are different denominators. |
| 500-502 | Tritium sale price ~$30,000/g | unverifiable | Local scenario, with no named seller, quote, price date or transaction type. |

### He-3 11 Alternative routes

[Section findings](findings/he3-11-alternative-routes.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 38-46 | ENSDF tritium half-life | verified | The adopted data document the 12.32 yr value. [NNDC adopted levels](https://www.nndc.bnl.gov/ensnds/3/H/adopted.pdf) |
| 38-46 | ENDF/B lithium-6 thermal capture | unverifiable | The [evaluated-library portal](https://www.nndc.bnl.gov/endf/) is real. The repository does not pin a library release, evaluation record or point energy for its rounded figure. |
| 128-147, 196-215, 238-292, 309-322 | VHTR neutronics, materials, fuel cycle and economics | verified | The internal [neutronics](../../../vhtr/design/04-neutronics.md), [materials](../../../vhtr/design/06-materials.md), [fuel cycle](../../../vhtr/design/10-fuel-cycle.md) and [economics](../../../vhtr/design/12-economics.md) provide design assumptions. They do not supply a model of the proposed modification. |
| 324-351 | Watts Bar precedent and historical US supply | verified | DOE/NNSA identifies Watts Bar as a production programme and documents isotope recovery elsewhere in the programme. This does not prove all present world supply is from the US stockpile. [DOE/NNSA stewardship plan](https://www.energy.gov/documents/fy2022ssmppdf) |
| 24, 355-380 | SNS operating-scale beam | verified | ORNL specifies a design beam of 1.4 MW at 1 GeV. The blanket fraction, inferred yield and site electrical draw are separate §11 scenario assumptions. [ORNL accelerator design](https://impact.ornl.gov/en/publications/the-spallation-neutron-source-accelerator-system-design/) |
| 414-434 | Mare concentration and lunar extraction energy | unverifiable | The internal cross-reference is §01.2.1. The original Wisconsin paper establishes the lunar concept and models a substantially different energy budget. It cannot be used to verify §11's selected concentrations, heating and recovery assumptions together. [Wittenberg et al.](https://wx1.ans.org/pubs/journals/fst/a_24972) |
| 439-460 | World helium output and 10⁻⁷ to 10⁻⁶ isotope fraction | unverifiable | The output scenario is compatible with historic commodity scale, but the source year is unspecified. Isotope ratios vary by geology and the assumed endpoints are not a measured global average. [USGS commodity data](https://catalog.data.gov/dataset/mineral-commodity-summaries-2025-helium-data-release), [USGS isotope tracers](https://wwwrcamnl.wr.usgs.gov/isoig/period/he_iig.html) |

### He-3 12 Intensity limits

[Section findings](findings/he3-12-intensity-limits.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 110-125 | Yoon et al. 2021 CoReLS intensity | verified | Author copy reports approximately 1.1 × 10²³ W/cm² and the focus and apparatus parameters. This establishes the reported result, not indefinite record status. [Optica paper](https://doi.org/10.1364/OPTICA.420520) |
| 129-145 | Schwinger critical electric field and intensity | verified | The quoted field and cycle-averaged single plane-wave intensity follow from the stated expression and SI constants. [NIST CODATA](https://www.nist.gov/programs-projects/codata-values-fundamental-physical-constants) |
| 157 | Amplitude Satsuma X | verified | Manufacturer publishes the 50 W and 500 µJ model. Wavelength and rate are configuration maxima and the table needs a dated revision. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2023/01/A4-SATSUMA-X_ref-1603-E-1.pdf) |
| 158 | Amplitude Tangor 100 | verified | Published Tangor sheet supplies the 100 W and pulse/rate family. It describes configuration-dependent outputs. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2018/11/Tangor.pdf) |
| 159 | Amplitude Tangor 300 | verified | Manufacturer's 300 W, 1 mJ family supports the model identity and separate maxima. [Vendor sheet](https://amplitude-laser.com/wp-content/uploads/2021/12/Tangor300-12-2022-Ref1589-B-v2.pdf) |
| 160 | Light Conversion CARBIDE-CB3 | verified | Manufacturer identifies 2 mJ, 120 W, 250 fs-10 ps and up to 10 MHz. [CARBIDE](https://lightcon.com/products/carbide-femtosecond-lasers/) |
| 161 | Light Conversion PHAROS PH2-5mJ | verified | Manufacturer model and 5 mJ option confirmed. The operating curve is the relevant source for simultaneously achievable power, energy and rate. [PHAROS model](https://lightcon.com/products/pharos-femtosecond-lasers/performance/pharos-ph2-5mj/) |
| 162-164 | TRUMPF Dira 200-100, 500-10, 200-1 | verified | Published columns match the quoted catalogue fields. [Dira technical data](https://www.trumpf-scientific-lasers.com/products/dira-series/) |
| 165 | TRUMPF Dira 1000-1 nominal and optional configurations | verified | The nominal 500 mJ, 500 W at 1 kHz matches. The current web table also gives optional 1,000 mJ and 1,000 W. [Dira technical data](https://www.trumpf-scientific-lasers.com/products/dira-series/) |
| 269 | Wilks et al. 1992 ponderomotive temperature | verified | Publisher confirms the study and the simulated characteristic temperature scale. The paper's accessible abstract does not display the precise equation or polarisation convention. [Wilks et al.](https://doi.org/10.1103/PhysRevLett.69.1383) |
| 424-433 | PDG §34.3 multiple scattering | verified | Eq. 34.16 supports the projected scale under the stated single-material approximation. Its small-angle qualification and the difference between electron angle and photon angular distribution remain material. [PDG §34.3](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-passage-particles-matter.pdf) |
| 435-437 | Geant4 bremsstrahlung angular model | verified | The manuals describe generators that retain photon energy and electron trajectory at emission. The citation does not demonstrate any particular converter result. [Geant4 manual](https://geant4.web.cern.ch/documentation/pipelines/master/prm_html/PhysicsReferenceManual/electromagnetic/electron_incident/bremsstrahlung/livermore_bremsstrahlung.html) |
| 582-585 | 107-beam coherent combining result | verified | The paper reports phase control with 107 channels and fringe contrast above 96%. It does not verify the thin-disk configuration or a continuing record. [Primary article](https://www.researching.cn/ArticlePdf/m00072/2020/8/12/12001943.pdf) |

### He-3 13 Neutron-free routes

[Section findings](findings/he3-13-neutron-free-routes.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 41-53, 91-100, 180-193 | AME atomic masses | verified | Evaluated masses exist at AME2020; a tabulated resonance mass or a two-body threshold must be distinguished from the first multi-product kinematically accessible channel. [AME2020 mass tables](https://doi.org/10.1088/1674-1137/abddaf) |
| 139-150 | 3.52 ± 0.08 MeV·b from unspecified R-matrix and polynomial fits | unverifiable | The published NACRE II evaluation reports 3.1 ± 0.4 MeV·b. Its scope does not establish the document's exact value or support treating a zero-energy fit as a measured MeV cross-section. [NACRE II ⁶Li(p,α)³He evaluation](https://www.astro.ulb.ac.be/nacreii/html/6lipa3he.html) |
| 152-160 | Lithium proton stopping ranges | unverifiable | The repository gives neither stopping data identifier nor integration method for the table. NIST is a lookup starting point, not evidence that these exact rows were taken from it. [NIST PSTAR](https://physics.nist.gov/PhysRefData/Star/Text/PSTAR-t.html) |
| 164-178, 241-254, 373-384 | 1-15% TNSA conversion in the record | unverifiable | The experimental literature exists, but the cited band, energy integration cutoff, geometry and shot-regime sources are unspecified. The 5% scenario is an engineering assumption. [Fuchs et al. measured scaling](https://www.nature.com/articles/nphys199) |
| 305-308 | 100 mA class continuous-wave RFQs | unverifiable | The text identifies no accelerator and gives no source for transmitted current, duty factor and beam energy in the same run. |

### He-3 14 The surviving mission

[Section findings](findings/he3-14-surviving-mission.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 82-116, 166-169, 246-247 | HIgS at TUNL / Duke | verified | TUNL's facility table gives energy-dependent flux by operating mode. The 3 × 10¹⁰/s headline needs the corresponding beam settings and bandwidth, and the 1,500 h/year assertion has no date or run log in the design. [TUNL beam parameters](https://tunl.duke.edu/sites/tunl.duke.edu/files/documents/HIGSBeamParameters.pdf), [2026 PAC call](https://tunl.duke.edu/higs-pac-2026) |
| 82-116, 166-169, 248-249 | ELI-NP Gamma Beam System and VEGA | verified | Operator specifies the energy range, bandwidth, polarisation and spectral density, and lists 2026 linac conditioning and electron-source milestones. These are device specifications and programme status rather than achieved user-beam data. [ELI-NP system and milestones](https://www.eli-np.ro/gsd_second.php) |
| 117-119, 286-287 | No wakefield-driven Compton user facility anywhere | unverifiable | ELI's system description and call for user-assisted commissioning make a claim about novelty dependent on energy, bandwidth and publication status. No delivered equivalent user performance was confirmed. [ELI Beamlines description](https://www.eli-beams.eu/cs/infrastruktura/experimentalni-haly/e2-zdroje-rentgenoveho-zareni/betatron-compton-beamline/), [Gammatron commissioning call](https://www.eli-beams.eu/calls/eli-beamlines-call-user-assisted-commissioning-of-the-eli-gammatron-beamline/) |
| 129-151, 242-245 | IAEA/PD-2019 evaluation and Coordinated Research Project | verified | The evaluators document isotope coverage and discrepancies, including the Saclay/Livermore comparison, and identify shielding, medical and reactor applications. The official data directory contains 219 original nuclide files. [Evaluation](https://arxiv.org/abs/1908.00471), [official dataset](https://github.com/IAEA-NDS/IAEA-PD2019) |
| 141-145 | Shima and Murata laser-Compton cross-sections | verified | The exact table identifiers and common energy are documented in §02.4.3, with the published datasets in the IAEA archive. Verification is of two reported central values rather than a settled true cross-section. [IAEA EXFOR master](https://github.com/IAEA-NDS/exfor_master) |
| 155-169, 250-251 | Gamma-process and Hauser-Feshbach body of work | verified | The identifiable work uses statistical reaction rates and discusses experimental verification. The design supplies no source for a counted fraction of measured reactions or a precise twenty-year inflection. [Rauscher, photoreactions](https://www.sciencedirect.com/science/article/pii/S0375947403007218) |
| 171-193 | NRF and photofission instrumentation | verified | The ELI-NP photofission technical design relies on tunable narrowband photons for fission studies. The section gives illustrative bands and no portal-throughput measurement. [Photofission design](https://www.eli-np.ro/documents/tdrs/Photofission_experiments_at_ELI-NP.pdf) |
| 195-205 | Mo-99 production and Tc-99m clinical demand | unverifiable | DOE identifies clinical reliance on Tc-99m and describes alternative Mo-99 supply. The design does not identify the study, calendar year or throughput denominator for 3,700-fold and 40,000 scans/day. [DOE/NNSA Mo-99 programme](https://www.energy.gov/nnsa/nnsas-molybdenum-99-program-establishing-reliable-domestic-supply-mo-99-without-use-highly) |

### He-3 15 Kilogram-scale closure

[Section findings](findings/he3-15-kilogram-scale-closure.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 69-108, 134-152 | Evaluated tritium decay data and Schwinger scale | verified | NNDC adopted data show the half-life. The field scale follows from the expression used in §12 and CODATA constants. Tritium decay phase-space and external-field claims require their own modelling. [ENSDF](https://www.nndc.bnl.gov/ensnds/3/H/adopted.pdf), [NIST CODATA](https://www.nist.gov/programs-projects/codata-values-fundamental-physical-constants) |
| 89, 224, 347-349 | ITER design and about 4 kg maximum site inventory | verified | ITER's operator FAQ gives a prospective ceiling of 4 kg. The audit could not confirm an enacted permit condition from the Légifrance text. [ITER inventory FAQ](https://www.iter.org/faqs?thematic=75) |
| 154-165 | Bosch et al. fully ionised ¹⁸⁷Re bound-state beta decay | verified | Primary abstract reports 32.9 ± 2.0 yr for the bare ion and compares 42 Gyr for the atom. About 43 Gyr is consistent with the order-of-magnitude use. [Bosch et al.](https://doi.org/10.1103/PhysRevLett.77.5190) |
| 154-166 | 1% tritium ionisation effect and environment independence to parts in 10⁴ | unverifiable | No tritium-specific calculation or study is named. The cited rhenium measurement cannot establish the generalisation. |
| 217-225 | D-T/D-D Maxwellian reactivities near 50 keV | unverifiable | The numbers lack a pinned dataset, branch sum and temperature convention. The Bosch-Hale model is a relevant comparison source, but the repository provides no basis for attributing its exact two inputs to that fit. [Bosch and Hale record](https://inis.iaea.org/records/4crxt-2ed10) |
| 231-262, 333-339 | Assumed lithium stopping power and numerical cross-section | unverifiable | The section explicitly uses round assumptions. It does not trace them to measured data. [NACRE II experimental-data catalogue](https://www.astro.ulb.ac.be/nacreii/html/6lipa3he.html), [NIST stopping database](https://physics.nist.gov/PhysRefData/Star/Text/PSTAR-t.html) |
| 267-288 | Natural helium isotope abundance and commodity output | unverifiable | §11.3.5 gives the internal model inputs. USGS measures total commodity output with year and unit definitions but no global isotope composition. [USGS commodity data](https://catalog.data.gov/dataset/mineral-commodity-summaries-2025-helium-data-release) |

### He-3 16 Hafnium isomer propulsion

[Section findings](findings/he3-16-hafnium-isomer-propulsion.md#citation-checks). The cited item and the support it provides are recorded together.

| Design location | Citation or attribution | Status | Evidence and scope |
|---|---|---|---|
| 41-50 | ENSDF A = 178, Achterberg, Capurro and Marti | verified | NNDC's evaluated decay file names NDS 110, 1473 (2009) and lists 2445.69(11) keV, 16⁺, and 31(1) yr with a cascade. [ENSDF 31-year IT decay](https://www.nndc.bnl.gov/nudat3/getdecaydataset.jsp?dsid=178hf+it+decay+%2831+y%29&nucleus=178HF) |
| 108 | Collins et al., Physical Review Letters 82, 695 (1999) | verified | Publisher abstract reports a sample of 6.3 × 10¹⁴ nuclei and an approximately 4% increase in selected transitions. The authors' reported claim is verified as such. The <3σ wording requires further full-text evidence. [APS paper](https://doi.org/10.1103/PhysRevLett.82.695) |
| 109, 111 | JASON and Institute for Defense Analyses assessments | unverifiable | The reading map attributes the accounts to Schwarzschild. The underlying reports and exact quotations were not verified from originals. [Publication record](https://physicstoday.aip.org/news/conflicting-results-on-a-long-lived-nuclear-isomer-of-hafnium-have-wider-implications) |
| 110 | Ahmad et al. 2001 and 2003 APS null experiments | verified | Both papers exist and report null results. The 2001 main interval supports the stated more-than-five-orders comparison. The low-energy 2003 interval gives a differently qualified bound. [2001 APS paper](https://doi.org/10.1103/PhysRevLett.87.072503), [2003 APS paper](https://doi.org/10.1103/PhysRevC.67.041305) |
| 112 | House Armed Services Committee Report 108-491 | verified | The primary House report directs termination and recommends no allocation for the DARPA line item. This is a committee finding. [House Report, pp. 248-249](https://www.govinfo.gov/content/pkg/CRPT-108hrpt491/html/CRPT-108hrpt491.htm) |
| 115-118 | Chiara et al. 2018 and Guo et al. 2022 Mo-93m experiments | verified | The papers are the reported observation and subsequent non-observation. Guo explicitly gives the 2 × 10⁻⁵ upper limit. The earlier experiment's precise probability is not shown in the accessible Nature abstract. [2018 Nature paper](https://www.nature.com/articles/nature25483), [2022 APS paper](https://doi.org/10.1103/PhysRevLett.128.242502) |
| 124-147 | Baldwin et al. 1981 and Baldwin and Solem 1997 | verified | APS lists the two articles on gamma-ray lasers. The quantitative line-width calculation in §16 is from its stated lifetime model rather than an experimentally established solid-state width. [1981 APS review](https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.53.687), [1997 APS issue](https://journals.aps.org/rmp/issues/69/4/deliverables/miscellaneous/print/1B) |
| 201 | NERVA XE-Prime at about 840 s | wrong | The NASA test-programme history specifies 710 s overall at rated conditions on PDF page 123. No matching XE-Prime basis for 840 s is named. [NASA test history](https://ntrs.nasa.gov/api/citations/19920005899/downloads/19920005899.pdf) |
| 202, 214-226 | Project Orion comparison and 2,000-6,000 s range | unverifiable | The programme and historical government-industry study exist. The reported range is not an exhaustive bound over that study's concepts. The relevant configuration and basis for the endpoints are unspecified. [General Dynamics study](https://ntrs.nasa.gov/citations/19760065935) |
| 240-254 | Plutonium-238 heat output and hydrogen-oxygen comparison | unverifiable | The comparisons are illustrative and no common heat-output convention, engine model or rated condition is named. NASA supplies radioisotope power context. [NASA RPS FAQ](https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/faq/) |
