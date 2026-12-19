# Todo


### Move the Mistergy board to cleverlight [](?received_from=coordinator:fleet-shared&status=code-review)

The public board and links to it should use the project account name throughout the checkout.

#### Tasks

+ [X] Move the board folder to `docstech/users/cleverlight/` with `git mv`.
+ [X] Update every reference in the reports, instructions, standards and fixtures.
+ [X] Verify that the old folder name is absent from the working tree and all board links resolve.
  + The working tree search found no old paths. All nine links from the evidence briefs and all 16 references within the board resolve.
+ [X] Review the fusion fuel comparison in `landscape/timeline.md` for inclusion in the same local batch.
  + Checked the helium-3 assumptions against the design documents, corrected the merger dates and distinguished TAE's demonstration target from first power.

#### Background

+ decision 2026-12-18 (operator): Include `landscape/timeline.md` with the board move and commit locally only.
+ source: 20261218T150657Z-486161
+ source: coordinator:fleet-shared story keep-the-operator-s-name-out-of-the-public-repos
+ sender task id convoy-keep-the-operator-s-name-out-of-the-public-repos-11


### Make merge-main refuse arguments it does not know [](?status=code-review)

An unknown argument to the merge script must never start a real merge. Help and dry runs should explain the operation without changing either branch.

#### Tasks

+ [X] read every argument before the merge starts: `--help` or `-h` prints usage and exits 0; `--dry-run` prints what would be merged and pushed and changes nothing; anything else exits non-zero with `merge-main: unknown argument: <arg>`
  + Dry run describes the current local staging to local main fast-forward and origin push without invoking Git.
+ [X] add a test to this repo's suite showing `--help` and an unknown argument both exit before any git command runs (a stub `git` first on `PATH` that records its calls)
  + The stub also verifies `-h`, dry run and unknown arguments following valid options.
+ [X] Verify bare invocation preserves the three Git operations in order using a stub.
+ [X] Use camelCase for the test harness variables and verify the four command paths.
+ [X] Resolve Bash and dirname on the test host while keeping the merge script's PATH confined to the stub directory.
  + With a relative PATH containing spaces, all four tests passed. Wrappers recorded seven Bash calls, one dirname call and zero calls to the host Git wrapper.
+ [X] Document the accepted options and early rejection of unknown arguments in the script header and the repository's Git workflow.
  + Both match the parser. All four Git stub tests passed, including exit 1 for an unknown argument after `--help` or `--dry-run`.

#### Review

+ review 2026-12-18: applied 1, disproved 0, rejected 0. The script header and Git workflow explain the options and when validation stops the script.
+ review 2026-12-18: applied 1, disproved 0, rejected 0. The harness resolves both tools before restricting PATH to the directory holding the Git stub.
+ review 2026-12-14: Renamed the TypeScript variables without changing the expected Git operations.
+ review 2026-11-30: applied 1, disproved 0, deferred 0. The bare-invocation test checks all three commands and their exact arguments in order, with Git resolved only from the stub directory.

#### Background

+ decision 2026-11-26: validate merge arguments before calling Git
+ measured 2026-11-26: `sh/git/merge-main.sh` has no match for `$1`, `$@`, `getopts`, `--help` or `merge-main-core`
+ note: validate the whole argument list before taking any action.


--- build target --- [](?nt_divider=build-target)


### Sweep recent VHTR and He-3 literature [](?status=code-review)

Recent VHTR and He-3 literature (2024 to 2026 papers, preprints and vendor announcements) is searched for evidence that changes a number, feasibility judgement or design choice, addressing the design set's open questions and load-bearing technologies. Once done, cited findings per topic and a ranked summary exist, and the design documents are unchanged.

#### Tasks

+ [X] Write the method and one cited findings file per topic under `docstech/reports/literature-frontier/`.
  + Cover fuel, graphite, coolant, materials, neutronics validation, gamma-source routes, thin-disk lasers, coherent combining and AI alignment control.
  + Map findings and evidence gaps to the affected design sections.
+ [X] Rank findings by design consequence in `summary.md` and check the He-3 verdict against the canonical realistic case.

#### Background

+ decision 2026-11-25 (operator): publish a dated survey of the evidence with separate findings for each topic.
+ progress 2026-11-25: Completed nine topic notes, mapped the open questions, ranked 12 findings and verified 231 relative links.


### Independently rederive design figures [](?status=code-review)

Recompute load-bearing design figures that the mechanical checks cannot independently validate. Use first principles and published sources, and record the result in `docstech/reports/rederivation-audit/`. Design document edits are outside this request.

#### Tasks

+ [X] Write the method and one findings file per He-3 and VHTR design section.
  + The report records independently sourced inputs, derivations, comparisons and coverage limits.
+ [X] Rank disagreements by consequence and check the He-3 feasibility verdict in `audit.md`.

#### Review

+ review 2026-11-25: the independent recomputation uses the model output as an input. The manuscript corrections are tracked in [Audit design citations and figure traceability](?nt_ref=audit-design-citations-and-figure-traceability).

#### Background

+ progress 2026-11-25: Wrote 30 section files and verified 132 relative links. The ranked report compares 11 material findings.
+ note: The realistic shortfall agrees conditional on the aggregate model output. Sensitive operational calculations are outside the report's scope.


### Audit design citations and figure traceability [](?status=code-review)

The design set's citations are verified against published sources, and its figures and quoted numbers are traced to their sources. Once done, each citation has a recorded status and evidence, and each figure a traced origin, in a method, a citation register and a figure trace matrix.

#### Tasks

+ [X] Verify the design citations against published sources and record the evidence and status of each.
+ [X] Write one findings file per design section and trace figures and quoted numbers to their sources, including diagram comparisons.
+ [X] Deliver the method, citation register and figure trace matrix in `docstech/reports/citation-audit/`.
+ [X] Apply the publication review to the VHTR chapters, references, assumptions and costs.
  + The VHTR summary and section 12 now use the same four cost cases. Sections 02, 05 and 07 distinguish test conditions from safety limits.
+ [X] Reconcile the He-3 feasibility, optics, measurement claims and cost cases across the programme.
  + Sections 00, 03 and 04 distinguish the assumed production rates and optical comparisons. Sections 09 and 10 agree on both facility totals. Sections 10 and 11 use the dated allocation price in GAO table 3.
+ [X] Revise both programme galleries and check the captions and plotted scale.
  + Rendered all 17 drawings and inspected the crowded labels in enlarged views. Both VHTR boards use the four cost scenarios. The He-3 energy chart separates the conditional shortfall from the optimistic case and tests its logarithmic scale.
+ [X] Tie the historical evidence to reproducible snapshots and record how the manuscript addresses each disputed attribution.
  + Compared both programme directory objects against all three original pins. The two source snapshots passed 45 tests each. The disposition ledger covers the 22 wrong and 73 unverifiable register entries.
+ [X] Reconcile the revised forecast with its source evidence and use consistent commercial tests.
  + The forecast separates the firm low-carbon and gas tests, identifies dated CPI data and states the assumptions behind the central dates. The arithmetic parser checked 32 expressions at `6cc6692` and 51 with the fuel comparison.
+ [X] Link the evidence from the introduction, clarify research limitations and check numerical claims and links in an isolated export.
  + The introduction links the three audits. In an isolated export all 62 tests passed, and the suite caught all 11 deliberate changes to figures, links, an anchor and chart geometry.
+ [X] Align the conditional rate labels, remove unused test imports and reconcile forecast references.
  + Compared the revised He-3 wording with the saved manuscript. All numerical values are unchanged. Removed four uncited sources while preserving the other reference numbers.
+ [X] Correct the illustrative vessel-to-liner radiation calculation and distinguish it from RCCS capacity in the summary and both systems boards.
  + The §05 inputs give 14.8 kW/m² and 2.96 MW across the gap. Both systems boards keep this example separate from the decay curve and omit the unsupported capacity line and shading.
+ [X] Distinguish the nominal vertical span from effective stack height in the VHTR text and drawings.
  + Checked sections 01, 05, 07 and 11 against the summary, index and all eight rendered master drawings. The nominal 20 m span describes the layout. Effective stack height and airflow still need analysis.
+ [X] Describe cumulative helium-3 recovery consistently with the section 11 table.
  + The rounded masses in section 11 give 28.2 g / 120 g and 95.8 g / 240 g. The summary and section 15 label the resulting 23.5% and 39.9% as cumulative fractions.
+ [X] Distinguish TAE's target fuel from compatible fuels and check the evidence for staging and first-plant plans.
  + TAE's FAQ identifies proton-boron-11 as the target and lists deuterium-helium-3 as compatible. It specifies no intermediate stage. The forecast's sources leave the first plant's fuel open.
+ [X] Restore the original concept note's four footer lines.
  + Compared the entire note below the provenance notice with ed841d4. It matches byte for byte, including all four footer lines.
+ [X] Apply the house font stack to the 19 revised labels on portrait sheet 4 and check the rendered drawing.
  + Inspected all 19 labels in Inkscape at twice the sheet width. The smaller temperature caption fits its box. Callout 19 again reads “No pool, no tower, no river.”
+ [X] Fit the temperature caption inside its box on landscape sheet 4 and check the rendered drawing.
  + At twice the original size in Inkscape, “NORMAL PEAK / AGR-2 TEST CONDITION” clears both borders on the landscape and portrait sheets. The temperatures and units above it are unchanged.
+ [X] Replace the obsolete quotations in He-3 section 11 with the current materials assumptions and reconcile the comparison.
  + Section 11 and both introductions distinguish the proposed graphite limit from the unknown total tritium source. The comparison separates inventory from annual consumption.
+ [X] Match the cutaway temperature caption to the house string and verify its fit.
  + At 3,840 px wide in Inkscape the full caption fits the landscape cutaway without scaling. Its position, colours and values are unchanged.
+ [X] Use the house font throughout the three affected portrait sheets and inspect the labels at twice the sheet width.
  + All 884 text elements across the three portraits use the house stack. Inspected the 19 labels on sheet 4 and checked that both cutaway shutdown headings fit after scaling.
+ [X] Standardise the fit of the sheet 4 captions and check the board evidence against both drawings.
  + Both orientations use the same 0.76 horizontal scale. All four narrow captions fit at twice the sheet width. The existing board entry already quoted the full string.
+ [X] Align the VHTR safety headings and drawing terminology with the limits of the evidence.
  + The summary and section 07 describe objectives. Removed the unsupported house term and updated both literature reports that linked to the old heading.
+ [X] Distinguish the planned He-3 alignment software and unfinished bill of materials from the reference bench.
  + Both introductions and sections 00, 03 and 07 to 10 describe planned work. Section 09 states the criteria for passing stage 0.
+ [X] Use the nominal vertical span in both VHTR questions about excavation depth and cost.
  + Sections 07 and 11 leave effective stack height open. Section 11 retains all three depth options.
+ [X] Link the forecast's four VHTR cost cases to the calculation in the VHTR economics chapter.
+ [X] Reconcile the XE-Prime and Orion sources in the He-3 references and propulsion chapter.
+ [X] Identify the basis for the ITER inventory comparison in the summary, section 15 and forecast.
+ [X] Distinguish the simulator and training estimate from the full stage 0 schedule.
+ [X] Report malformed heading escapes as broken links and test the diagnostic.
+ [X] Show how the forecast rounds the 20% learning case for both cost targets.
+ [X] Use plain hyphens on the VHTR lines rewritten in the publication review and lower the corresponding fixture counts.
+ [X] Capitalise the header comment for the He-3 price check.

#### Review

+ review 2026-12-19: applied 3, disproved 0, rejected 1. Explained fractional plant counts and whole fleets, corrected 26 punctuation marks in rewritten text and capitalised the price test header.
  + Rejected including the separate history request in this batch. The hold keeps its tasks and question outside the publication review.
+ review 2026-12-19: applied 4, disproved 0, rejected 0. Linked the XE-Prime and Orion studies, qualified the ITER comparison and clarified the stage 0 estimate. Both link checks report malformed fragments with their locations and continue to the next heading.
+ review 2026-12-18: applied 1, disproved 0, rejected 0. Forecast section 7 links directly to the VHTR cost breakdown. All four totals and the discount rate match the chapter.
+ review 2026-12-18: applied 2, disproved 0, rejected 0. Clarified the status of the alignment study and the two questions about excavation depth.
+ review 2026-12-18: applied 5, disproved 0, rejected 0. Reconciled the tritium comparison, drawing captions, portrait fonts, caption fit and safety terminology.
+ review 2026-12-18: applied 1, disproved 0, rejected 0. The 19 revised portrait labels use the house font stack.
+ review 2026-12-18: applied 5, disproved 0, rejected 1. Corrected the radiation example, stack description, cumulative fractions and fuel claims, and restored the four footer lines.
  + Rejected the separate request to expand the dash check and rewrite historical entities. All 74 flagged lines predate this batch. The workspace rule preserves historical text and the current check.
+ review 2026-12-18: applied 2, disproved 0, rejected 0. Recorded the evidence for all five corrections and checked the restored footer against the original note.
+ review 2026-12-14: The production comparison labels the conditional rate. The forecast at `6cc6692` cited all 61 source entries, including the range in section 2.
+ review 2026-11-25: verified the diagram caption at the audit's pinned revision `c505211374eb`. The current caption changed after that snapshot.
+ decision 2026-12-14 (operator): Apply the publication review to the manuscript and include the revised forecast in the local history rewrite.

#### Background

+ progress 2026-11-25: Integrated 214 citation dispositions and 4,465 numeric candidate lines. Verified the 36 requested files and 327 relative links across both report sets. The method records the limits of source verification and automated occurrence detection.


### Prepare evidence briefs for open design decisions [](?status=code-review)

The open design decision and measurement stories on the board each get an evidence brief with sources, figures, disagreements and a recommendation, so the operator can decide from one page per story. Once done, the briefs are indexed and link to the current board stories.

#### Tasks

+ [X] Read the board for open decision and measurement stories and skip settled decisions.
+ [X] Write one brief per eligible story with sources, figures, disagreements and a recommendation for the operator.
+ [X] Index the briefs in `docstech/reports/evidence-briefs/`.
+ [X] Update the evidence briefs to link to the current board stories.

#### Review

+ review 2026-11-30: linked the evidence briefs to the two VHTR validation stories and [Measure the He-4 photodisintegration cross-section spread](?nt_ref=measure-the-he-4-photodisintegration-cross-section-spread).

#### Background

+ progress 2026-11-25: Identified the VHTR neutronics validation and He-4 measurement review for briefs. The cross-section tasks are complete on the board and the measurements still disagree. The remaining candidate decisions are recorded as settled or closed.
+ progress 2026-11-25: Wrote the He-4 measurement brief. Its primary tables confirm 0.80 mb and 2.26 mb at an effective 26.5 MeV. The VHTR brief and index are in progress.
+ progress 2026-11-25: Wrote both briefs and the index. The VHTR brief recommends an OpenMC benchmark before using any result to revise the design. The He-4 brief recommends keeping the measured spread visible alongside the working value.


### Apply the operator's 25 Nov board decisions [](?status=code-review)

The channel-count reference case provides an illustrative roadmap budget. The alignment study covers software and a bill of materials. The summary, programme README and economics use the same scope.

#### Questions

+ proceeded on the recommendation 2026-11-25, for the operator to confirm: retain the physical bench specification and criteria as a reference. Removing the reference would require pruning the hardware material and its cross-references.

#### Tasks

+ [X] Keep the small array as an illustrative budget basis and drop the dependent restaging work.
+ [X] prepare-the-software-only-alignment-proof-of-concept: keep the software half only (simulator, synthetic training set, trained network, bill of materials); remove the physical bench tasks
+ [X] align the summary, programme README and economics with the current proof-of-concept scope and the retained reference hardware estimate
+ [X] Reconcile the budget description with the publication review and trace the five earlier board entries to decisions or continuing work.

#### Review

+ review 2026-12-14: The publication review retains the reference array for budgeting. No lower bound on the cost of the proposed architecture has been established.
+ review 2026-11-25: the proof of concept covers the simulator, synthetic training data, trained network and bill of materials. The bench, its measurements and its lead times remain reference material. The small array provides a cost comparison. Volume pricing for the larger array is unknown.

#### Background

+ decision 2026-09-11 (operator): Closing the production mission retired the reaction choice (`neutron-free-reaction-channel`) and the lithium proposal (`lithium-tension`). Neither a new channel nor an irradiation target was adopted.
+ decision 2026-11-24 (operator): Drop the commercial thin-disk quotation (`commercial-array-quotation`). The programme has no supplier price for the array.
+ decision 2026-11-25 (operator): The physical bench proposal (`alignment-poc-bench`) was narrowed to [Prepare the software-only alignment proof of concept](?nt_ref=prepare-the-software-only-alignment-proof-of-concept). The software work remains open.
+ note: The former neutronics reconciliation (`vhtr-neutronics-validation`) is split between [the unit-cell study](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc) and [the full-core study](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc). Both remain open.


### Settle the pairwise sensing figures in section 07 [](?status=code-review)

`he3/design/07-ai-control.md` §9 replaces the far-field camera with pairwise pick-off sensing for the full-scale array, on the grounds that a global metric carries only a 1/N share of the information about any one channel. The architecture argument closes; four of its open questions do not, and they are recorded in that section rather than guessed. Those four questions carry six figures between them, three of them under the §9.7 question alone. This story retains five verified calculation and fold-back tasks; the operator detasked the two physical measurements because no bench is available.

#### Tasks

+ [X] compute the photon budget per spectral element for the dispersed pick-off read in §9.7
+ [X] establish whether fringe visibility survives the dispersion and the pick-off amplitude imbalance
+ [X] establish whether a sensor exists with the rows, well depth and frame rate for the edges the chosen topology instruments, which §9.5 bounds above at ~1,500
+ [X] compute the nearest-neighbour edge count at the aperture boundary, which the ~3N interior figure overstates; it bounds §9.5's all-neighbour ceiling, not the recommended 27-cluster topology
+ [X] fold each answer back into §9 and update `00-summary.md` §10 if a bar moves
  + the phase and delay bars did not move; §10's ceiling line was corrected to 1,422 edges so it does not disagree with §9

#### Review

+ review 2026-11-13: added the candidate sensor format, frame rate and minimum full well to summary section 10.1 with the pinned brochure and unverified-layout caveats.
+ review 2026-11-25: corrected the synchronisation diagram to show illustrative sensing bounds and unverified bench performance.

#### Background

+ decision 2026-11-13 (operator): retain the verified sensing calculations and detask both physical measurements because no bench measurements are possible; close the story without a bench story.
+ measure the residual non-common-path drift of a routed pick-off bench against the 51.5 nm budget
  + detasked by the operator; no bench in this repository can measure a routed pick-off drift; section 07 retains 51.5 nm as an unverified requirement
+ measure the per-edge phase error a real bench achieves, against the 0.222 rad requirement of §9.4
  + detasked by the operator; no bench phase-error measurement exists here; 0.222 rad stays a requirement, and section 07 only moves the shot-noise floor
+ note: review pinned the sensor brochure to v6 and retained shot noise and quantum efficiency in the count model
  + §9.7 and summary §10 now give an illustrative 213.1 detected electrons and a detector-input fraction of 5.611 x 10^-13
  + 0.222 rad and 51.5 nm remain requirements; no bench performance is claimed
+ note: the source of record is the Open questions list in `07-ai-control.md`; keep the figures there and tick here
+ note: this is full-scale sensing only, distinct from the camera-only proof of concept in [Prepare the software-only alignment proof of concept](?nt_ref=prepare-the-software-only-alignment-proof-of-concept)
+ note: the non-common-path item is a measurement rather than a calculation, and it decides whether routed pick-offs are usable at all


### Decide whether the bremsstrahlung route replaces inverse Compton [](?status=code-review)

`he3/design/12-intensity-limits.md` §6 costs direct laser-driven bremsstrahlung for the first time and finds it roughly 260x more efficient than the inverse Compton route the set designs around, because it skips the wakefield stage entirely. It also produces a continuum rather than a quasi-monochromatic beam, which disqualifies it for the cross-section measurement that is the programme's best surviving justification.

#### Tasks

+ [X] estimate the tritium-to-helium-3 branching under a bremsstrahlung continuum rather than a 26 MeV line
  + 1.15 in the equal-normalisation, shared-envelope p-wave model, against about 1.2 on the 26 MeV line; measured branching remains unknown
+ [X] decide whether the set carries both routes or picks one, and record it in the key-decisions table
  + picks inverse Compton. Bremsstrahlung is not carried. Recorded in `00-summary.md` §11, `he3/README.md` and `01-overview.md`
+ [X] if both are carried, say in `05-gamma-source.md` which mission each serves
  + not both. `05-gamma-source.md` states that it carries inverse Compton only and assigns bremsstrahlung no mission

#### Background

+ decision 2026-11-13 (operator): retain the conditional route comparison and the recorded inverse Compton choice.
+ decision 2026-11-13 (operator): detask the actual converter transport calculation and close the story without a new transport story.
  + "Detask it and close the story."
+ compute the geometric collection factor properly, for a converter target and a 1 m cryogenic helium column
  + detasked by the operator; no actual converter transport calculation is claimed
  + exact isotropic point-source reference: 7.83 x 10⁻³. Conditional rate 8.77 x 10⁸ /s, shortfall 1.28 x 10¹¹
  + the previous tick did not establish the converter's angular distribution; a broad source is not necessarily isotropic
  + limitation: converter material, thickness, position, electron phase space and window geometry are unspecified
  + the isotropic reference remains illustrative; it does not establish actual collection
+ note: production is short by 1e9 on the better of the two routes, so this decides the instrument, not the verdict
+ note: the 1e9 figure is the collection-equals-1 step. The isotropic cell reference is 1.28 x 10¹¹ short; actual collection has not been calculated


### Measure the He-4 photodisintegration cross-section spread [](?status=code-review)

The He-3 feasibility assessment leans on a peak (γ,n) cross-section of ~1.3 mb near 26-28 MeV, but the experimental record disagrees by roughly a factor of two and has done for decades. Every rate figure in the He-3 set inherits that uncertainty.

#### Tasks

+ [X] pull the He-4 photonuclear entries from IAEA EXFOR and plot the measurement spread
  + read 2026-11-11 from IAEA-NDS/exfor_master 2efecedd. Live nds.iaea.org retrieval returned HTTP 403.
  + plot: `he3/diagrams/he4-photoneutron-spread.svg` and the table in `he3/design/02-nuclear-physics.md` §4.3
+ [X] establish which measurements are independent and which share a normalisation
  + M0626003 superseded by M0680003. Nilsson 2005 and 2007 treated as one campaign, labelled as an inference. Irish M0327018 normalised to L0228. Malcom M0485002 on the Partovi scale.
  + external normalisation does not establish correlation with another plotted campaign; section 02 states the limits of the independence evidence
  + the 26-28 MeV central values on their own scales run from 0.8 mb (M0680003) to 2.26 mb (K2755002), ratio 2.26 / 0.8 = 2.825
+ [X] record the honest range in `he3/design/00-summary.md`, replacing the single 1.3 mb figure
  + measured range 0.8 mb to 2.26 mb. The 1.3 mb figure stays as the labelled working value the rate tables multiply by.
+ [X] state in `he3/design/03-feasibility.md` whether the upper end of the range changes the verdict
  + it does not. At 2.26 mb the canonical shortfall is 2.7e11 x 1.3 / 2.26 = 1.55e11, and the labelled optimistic row is 1.55e9. The headline stays 2.7 x 10^11.

#### Background

+ decision 2026-11-13 (operator): retain and review the inherited cross-section survey and its plot.
+ note: the measured discrepancy updates the evidence; the factor-of-two flux and spectrum precision requirement stays unchanged
+ note: the shortfall at the working value is 2.7 x 10^11, and 2.7 x 10^9 only on the labelled optimistic row. The measured factor is 2.825, shown in §4.3 rather than assumed.


### Show each section's drawings as thumbnails [](?status=code-review)

Each section's front page shows a thumbnail of every image in that section, so someone looking at either programme gets a high-level view of it. Once done, `vhtr/README.md` and `he3/README.md` each carry a gallery, and the repo README points to both.

#### Tasks

+ [X] add a thumbnail of every `vhtr/diagrams/` SVG to `vhtr/README.md`
  + link each thumbnail to the full drawing
  + order them so a newcomer can follow the set
+ [X] add a thumbnail of every `he3/diagrams/` SVG to `he3/README.md`
  + follow the A, B, C order in `he3/diagrams/README.md`
  + link each thumbnail to the full drawing
+ [X] add a short pointer on `README.md` to each section gallery
+ [X] keep `pnpm run lint` and `pnpm run test-jest` green
  + add no package

#### Background

+ request: each section front page shows a thumbnail of every image in that section
  + each thumbnail links to the full drawing
  + order them so a newcomer can follow
  + add a short pointer from the repo README to each gallery
+ measured 2026-11-06: the images are SVG only
  + `vhtr/diagrams/` holds 13 drawings
  + `he3/diagrams/` holds `system-architecture.svg`, `two-arm-synchronisation.svg`, `energy-flow.svg`
  + the section fronts are `vhtr/README.md` and `he3/README.md`
  + `he3/diagrams/README.md` already orders the three drawings A, B, C
+ note: do not edit drawing content
+ note: do not change the He-3 feasibility verdict


### Prepare the software-only alignment proof of concept

The one strand of the He-3 programme that survives the feasibility assessment untouched, and the cheapest way to learn whether the central control hypothesis holds. Scoped in `he3/design/08-proof-of-concept.md`.

#### Tasks

+ [ ] build the multi-beam interference simulator and verify it sums fields rather than intensities
+ [ ] generate the synthetic training set and train the phase-prediction network on it
+ [ ] finalise the bill of materials, including the piezo stage the original concept note omitted

#### Background

+ decision 2026-11-25 (operator): retain the simulator, synthetic training set, trained network and bill of materials. Drop procurement, physical assembly, the manual alignment baseline and closed-loop bench measurements.
+ note: the simulator will model camera feedback, per `07-ai-control.md` §9.8. Pairwise pick-off sensing is reserved for the full-scale design.


### Check the VHTR unit-cell neutronics with OpenMC [](?tokens_estimated=20.0)

Every VHTR neutronics number is an estimate awaiting calculation. The C/U ratio, the Doppler coefficient and the helium void coefficient in `vhtr/design/04-neutronics.md` would move the most if wrong. This story checks them at the lattice level, where the inputs are fully specified; the full-core and burnup checks are [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc).

#### Tasks

+ [ ] install OpenMC and an ENDF/B-VIII.0 library under the scratchpad, outside the repository, by the route above, and record the versions and the cross-section library hash
  + if two routes fail, record the commands and errors under this task, add `+ open question (operator-fact)` asking whether this host can build OpenMC, and leave the task unticked
+ [ ] write the working install commands to `vhtr/calc/install.sh`, with the versions and the library hash as its header comment, and leave it non-executable (`chmod -x` if the editor set the bit)
+ [ ] model the unit cell with the stated densities and 10% coolant fraction, and sweep pitch to find where C/U lands, then compare it with the compact-alone and fuel-block rows
+ [ ] compute k-infinity across that sweep at 4.8% enrichment, 35% packing and 4 MPa helium, across the packing sensitivity, and across the coolant fraction and graphite density sensitivities
+ [ ] record the cell pitch and the compact volume fraction of the cell at C/U 100, 125 and 150, as the hand-off figures for [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc), with 125 as the headline
+ [ ] compute the fuel temperature coefficient by a fuel temperature sweep over 600 to 1300 C and compare it with -2 to -5 x 10^-5 dk/k per C
+ [ ] compute the helium void response between 4 MPa and vacuum density, and record it against the "about zero" claim
+ [ ] record every result in `vhtr/design/04-neutronics.md` beside the existing estimate rather than over it, with the inputs, the assumptions, the versions, the library hash and the derivation
+ [ ] add each new headline figure to `vhtr/design/00-summary.md` in the same change, and reword any estimate the result contradicts as a stated discrepancy
+ [ ] run `pnpm run lint` and `pnpm run test-jest`, then re-read each edited section in full
+ note: results use evaluated nuclear data but the model is an approximation; label them calculated, not measured, per CODING_STANDARDS "Distinguish nuclear data from estimates"

#### Background

+ PATTERNS.md: none
+ builds on: the calculation table at `vhtr/design/04-neutronics.md:224` (row "Lattice k-infinity"), which names OpenMC and ENDF/B-VIII.0 or JEFF-3.3
+ evidence (measured): the claims under test are the C/U estimates at `04-neutronics.md:38-44` (compact ~15-20, block ~100-150, core-average ~180-250, also `00-summary.md:131`), the Doppler range -2 to -5 x 10^-5 dk/k per C (`:58`) and a helium void coefficient of about zero (`:75`)
+ evidence (measured): the unit-cell inputs in `vhtr/design/02-fuel.md` are the 500 um kernel, 930 um particle, 4.8% enrichment, 12.5 mm by 49 mm compacts at 35% packing and about 3.0 g U per compact; it states no material density
+ evidence (measured): `03-core.md` open questions list channel geometry and the number of fuel columns, so block channel counts and diameters are not specified, and the Gen 1 coolant is gyroid-shaped (`02-fuel.md`), which a drilled-hole model does not reproduce
+ evidence (measured): the ~180-250 row is "core-average, reflector-augmented" (`04-neutronics.md:42-44`), which a unit cell without inter-block graphite or reflector cannot reach
+ evidence (inferred by arithmetic, re-checked 2026-11-23): the "within fuel compact alone ~15-20" row (`:40`) looks low, since the 3.0 g U per compact gives about 44 C per U from the matrix alone and about 55-60 with the particle coatings, so expect a discrepancy there too
+ correction: the earlier story text called the void coefficient "a safety argument"; `04-neutronics.md:75` says the safety case does not depend on it, so the check confirms a stated property and is not load-bearing
+ evidence (inferred, from the code's public licence, not measured here): OpenMC is open source with freely distributed evaluated data, so the earlier "needs a licensed code" premise probably does not hold; `openmc` is not installed on this host (`which openmc` empty)
+ decision 2026-11-23 (agent's call, within the 3.0 g U per compact in `02-fuel.md`): two material densities are stated assumptions because the set gives none: UO2 kernel 10.4 g/cc and graphite matrix 1.7 g/cc
  + 10.4 g/cc is consistent with the set: 5,000 kernels of 500 um are 0.327 cc, which at 10.4 g/cc and 88.2% uranium by mass gives 3.0 g U per compact
  + record both in the results as assumptions, and run the graphite at 1.7 and 1.77 g/cc as a sensitivity on C/U
+ decision 2026-11-23 (agent's call, within the repository): model one compact and its share of graphite and coolant as a hexagonal unit cell; the gyroid is represented by an equivalent coolant volume fraction, labelled an approximation, since helium is neutronically inert (`04-neutronics.md:111`)
+ decision 2026-11-23 (agent's call, within `03-core.md` and `02-fuel.md`): no document fixes the coolant fraction, so the base case is a stated assumption of 10% of the cell volume, with 5% and 20% as labelled sensitivities and no source claimed
  + helium is inert, so the coolant fraction acts through the graphite share of the cell and the void response; the sensitivity shows how much it moves k-infinity and C/U
+ decision 2026-11-23 (agent's call, within the numbers in `02-fuel.md`): the swept variable is the cell pitch, which sets the graphite share of the cell, while the 35% compact packing and the 10% coolant fraction stay fixed; the C/U rows then follow from the pitch
  + a second sweep of packing at 25, 35 and 45% at the pitch that matches the block row shows the sensitivity, because the compact C/U depends on packing and not on pitch
  + the block row is a range (C/U 100-150), so the pitch is not unique: find the pitch for C/U 100, 125 and 150 and record the compact volume fraction at each as its own result, the figures [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) uses
  + 125 is the midpoint and is the one reported as the headline hand-off, with 100 and 150 always given beside it
+ decision 2026-11-23 (agent's call, within `04-neutronics.md:36-44`): the unit cell result is compared only with the compact-alone and fuel-block rows, and the ~180-250 row is left as untested until [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) supplies inter-block graphite and reflector
+ decision 2026-11-23 (agent's call, within `02-fuel.md:114-116`): the Doppler sweep runs over fuel temperatures of 600 to 1300 C, which brackets the 1,140-1,240 C peak fuel temperature that `02-fuel.md` gives, and the coefficient is quoted between 900 and 1,240 C
  + the set gives no average fuel temperature, so 900 C is the sweep's own stated lower reference, an assumption and not a document figure
+ decision 2026-11-23 (agent's call, within the repository): keep the OpenMC input scripts under a new `vhtr/calc/` directory with no package added and no markdown file in it; the checks read only markdown and SVG (`__tests__/helpers.ts`)
  + every script there, `install.sh` included, stays non-executable and is run as `bash vhtr/calc/install.sh`, because `__tests__/structure.test.ts:64-77` fails test-jest if any file other than `sh/dash-baseline.sh`, `sh/lint.sh` and `sh/git/merge-main.sh` has an executable bit
+ decision 2026-11-23 (agent's call, within the host's disk): install route is a Python venv under the scratchpad with `pip install openmc` first, then conda or micromamba, then a source build; the ENDF/B-VIII.0 HDF5 library comes from the OpenMC data downloads; disk budget 5 GB; stop after two failed routes
  + the working install commands are kept as `vhtr/calc/install.sh`, so [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) can reinstall if the scratchpad is wiped


### Check the VHTR full-core k-effective and burnup with OpenMC [](?tokens_estimated=26.0)

The VHTR sets its beginning-of-life k-effective target at 1.05 or more (`vhtr/design/04-neutronics.md:123`) and a 12-month cycle, and neither is calculated. This story models the annular core and the cycle once the lattice result exists.

#### Tasks

+ [ ] read the compact volume fractions at C/U 100, 125 and 150 from the [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc) results, and confirm the heavy-metal inventory arithmetic above (about 12.2 tHM x f_c)
+ [ ] model the annulus, inner and outer reflectors and the B4C rods in the inner reflector at the stated dimensions
+ [ ] compute beginning-of-life k-effective and compare it with the 1.05 target, at each of the three base f_c values and the three sensitivity values
+ [ ] compute shutdown margin with all rods in and the worst rod stuck out, and cold shutdown margin, against the 1% and 8-10% criteria
+ [ ] compute xenon equilibrium worth and compare it with ~3-5% dk/k (`00-summary.md:145`)
+ [ ] compute the heavy-metal inventory and the specific power it implies at 100 MW(th), and record it against the 20 MW(th)/tHM assumption
+ [ ] compute the burnup reactivity swing and discharge burnup over the cycle under the multi-batch decision above, and compare them with ~3-6% dk/k, the 80-100 GWd/tHM target and the 12-month claim
+ [ ] record results beside the estimates in `04-neutronics.md` and `00-summary.md`, with inputs and derivation
+ [ ] run `pnpm run lint` and `pnpm run test-jest`, then re-read each edited section in full

#### Background

+ PATTERNS.md: none
+ builds on: the unit-cell model and results of [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ depends on: [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ evidence (measured): core dimensions are in `vhtr/design/00-summary.md:120-128`: inner reflector radius 0.8 m, fuel annulus 1.0 m, outer reflector 0.5 m, active height ~3.0 m at 100 MW(th)
+ evidence (measured): the control rod count and the number of fuel columns are open questions in `03-core.md`, so the model needs a stated choice
+ evidence (measured): `04-neutronics.md:156-175` argues that 3-batch management gives ~22 GWd/tHM and that 80-100 GWd/tHM needs 6-10 batches at ~20 MW(th)/tHM, so a single-batch depletion cannot test the claim
+ evidence (measured): the pass criteria are in the control rod section at `04-neutronics.md:211-212`: shutdown margin of at least 1% with the worst rod stuck out, and cold shutdown of about 8-10%
+ evidence (inferred by arithmetic from the set): the fuel annulus volume is pi x (1.8^2 - 0.8^2) x 3.0, about 24.5 m3, and `00-summary.md:130` gives ~4 MW(th)/m3 over it, which matches 100 MW(th); a compact holds 3.0 g U in 6.0 cc (`02-fuel.md`), so the heavy-metal inventory is about 12.2 tHM times the compact volume fraction f_c of the annulus
  + the specific power is then about 8.2 / f_c MW(th)/tHM, and the 20 MW(th)/tHM of `04-neutronics.md:169` needs f_c of about 0.41
  + no document fixes f_c (`03-core.md` leaves channel counts and diameters open), so it is the input that decides specific power, discharge burnup and whether the 6-batch base case holds
+ decision 2026-11-23 (agent's call, within the inputs above): f_c is derived from the documents and not assumed; the base values are the compact volume fractions that [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc) records at C/U 100, 125 and 150, the block row of 100-150 being a range and not a point
  + all three base cases are run and reported side by side, so specific power (8.2 / f_c MW(th)/tHM), discharge burnup and the 12-month verdict each carry a range; the headline uses the C/U 125 case, the midpoint, and states whether the verdict differs at 100 and 150
  + sensitivity cases at f_c = 0.15, 0.24 and 0.30 are labelled assumptions, none sourced from the set; the 0.24 point is an unverified recollection of heritage prismatic-block hole counts, and is dropped if the first task cannot support it
  + each case reports specific power, discharge burnup and the 12-month claim, so the dependence on f_c is shown and not hidden
+ decision 2026-11-23 (agent's call, within `00-summary.md:120-128`): model the core as concentric cylindrical rings with the fuel annulus homogenised from the lattice result at the 35% packing and each base f_c, and choose a reference rod count in the inner reflector, labelled an assumption and reported with its worth per rod
+ decision 2026-11-23 (agent's call, within `04-neutronics.md:156-175`): burnup is an equilibrium multi-batch depletion with 6 batches as the base case and 10 as a sensitivity, using the ENDF/B-VIII.0 depletion chain that matches the cross-section library recorded by [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ decision 2026-11-23 (agent's call, within `00-summary.md:127`): the core power of 100 MW(th) is fixed, so the specific power is the output of the homogenised heavy-metal inventory and not an input
  + run the depletion at that computed specific power, and report the 20 MW(th)/tHM of `04-neutronics.md:169` as a labelled sensitivity beside it
  + state the discharge burnup and the 12-month cycle claim at the computed figure first, since a mismatch with 20 changes both
