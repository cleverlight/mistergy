# Todo


### Give the VHTR a vented confinement building [](?received_from=session:ask-2f2c6e1a&tokens_estimated=18.0&status=code-review)

The building over the reactor now covers it but has no stated job in an accident, and the drawings let a leak bypass it: outside air is drawn past the reactor vessel and out of the roof, so escaping helium would go the same way. Once done, the design says how the building takes the first helium release, vents it and filters what follows, what pressure that puts on it, and which sealed ducts keep the cooling air apart. Every drawing shows the same arrangement.

#### Questions

+ decision 2026-12-26 (operator): the name stays "confinement building", described as a vented confinement; the published term "vented low-pressure containment" appears once in `07-safety.md` as the name others use
+ decision 2026-12-26 (operator): the first helium release is vented unfiltered, then the vent recloses and later releases pass through a filter
  + reversing it means filtering the full first flow, which needs a far larger filter
+ decision 2026-12-26 (operator): the precooler bypass below stays recorded as an open design problem and is not solved here

#### Tasks

+ [X] calculate the building pressure a helium release causes, in a new section of `07-safety.md`
  + unvented estimate at stated volumes, not an upper bound: ideal gases, no heat lost to structures, internal energy conserved: U = 1.5 P₁V₁ + 2.5 P₀V₂, then T = U / ΣnCv and P = ΣnRT / (V₁ + V₂)
  + inputs: P₁ 4 MPa throughout the circuit, mean helium temperature (580 + 950) / 2 = 765 °C, air at 20 °C and 101.325 kPa
  + V₂: 3,200 m³ gross (20 × 20 × 8), and 2,600 m³ as an assumed case for walls and equipment
  + the circuit's free volume V₁ is not in the design: show 50, 100 and 150 m³, labelled as an assumed bracket, and list the real volume as an open question
  + say what is left out and which way each omission pushes the answer: cavity free volume, heat lost to structures, the 1.6 MPa low side
  + expected gauge pressures: about 44, 89 and 135 kPa at 3,200 m³, and 54, 111 and 168 kPa at 2,600 m³; recompute them, do not copy them
+ [X] calculate the vent area that holds the building to a chosen pressure, in the same section
  + choked helium flow at 4 MPa and 950 °C is about 1,820 kg/s per m² of break, before any discharge coefficient
  + cover a small break of 0.01 m² and a large break of 0.5 m², both labelled as assumed sizes because no duct is sized
  + target 50 kPa gauge in the hall as a design target, not a validated rating
  + method: vent flow equals the initial break flow; 950 °C helium leaves through the vent; discharge coefficient 1 at the break and 0.6 at the vent, both assumed; the vent opens instantly
  + expected vent areas: about 0.5 m² for the small break and 24 m² for the large one; recompute them
  + say that matching the initial flow is conservative for the hall, that a real vent opens late, and that no vent is needed to stay under 50 kPa in the 50 m³ case at 3,200 m³
  + treat up to 10% of the 400 m² roof as the assumed limit for a vent; a break needing more stays open
+ [X] rewrite the confinement approach in `07-safety.md` as vented confinement
  + sequence: helium enters the reactor cavity or balance-of-plant bay, relief openings pass it to the hall (a break above grade goes straight to the hall), the vent opens, the vent recloses, later releases go through the filter
  + say that this relies on the fuel holding most of the activity, which is not shown for this design
  + keep leakage rate, filter duty, vent setpoints and licensing basis as open questions
  + keep the existing statement that there is no safety case, and update barrier 5 and the `11-siting.md` sentence that no functions are specified
+ [X] replace the open cooling air path with sealed ducts in `07-safety.md`, `11-siting.md` and `05-thermal-hydraulics.md`
  + air enters by the wall louvres, goes down closed ducts, rises in closed panels standing round the reactor vessel and leaves by a closed duct through the roof
  + the vessel heats the panels by radiation, and by convection of the cavity gas; outside air never touches the vessel or mixes with the cavity
  + the panels take the liner's place in the section 05 radiation example; keep its assumed 200 °C surface and its 2.96 MW, relabelled
  + state the cost: heat must cross the duct wall and the direct cooling of the vessel by moving air is lost, so cooling capacity stays uncalculated
  + state that the duct walls become part of the confinement boundary, so a duct leak reopens the bypass
  + keep the welded steel cavity liner as the civil lining, with the panels inside it
  + keep the RCCS name and the headings, so existing anchors still resolve
  + cover every other mention: `07-safety.md` Sizing Principles, the DLOFC heat path and the gap and coating question; `11-siting.md` construction step 6 and the liner question; the section 05 "RCCS air annulus" text
+ [X] record the bypasses that sealed cooling ducts do not close, as open design problems in `07-safety.md` and `08-power-conversion.md`
  + the precooler holds primary helium in tubes cooled by outside air, so a tube leak goes straight outdoors
  + the hot-climate add-on puts primary helium outside the building altogether (`11-siting.md`)
  + name isolation valves and an intermediate loop as options; choose neither
+ [X] record the other loads on the building as open questions in `07-safety.md`
  + hydrogen and carbon monoxide from water or air reaching hot graphite
  + pressure in the cavity or bay, which peaks above the hall pressure before the relief openings equalise it
  + that pressure acting from outside on the cooling ducts and panels, which are open to the atmosphere inside
  + the high-pressure helium cylinders stored in the building, a second release source
  + turbine fragments, since the turbine stands in the hall (`08-power-conversion.md`)
+ [X] carry the results into `00-summary.md`, `01-overview.md`, `12-economics.md` and `vhtr/README.md`
  + the cost lines stay, with a note that vent, filter and sealed ducts are not costed
+ [X] redraw the cooling air as closed ducts on every drawing that shows it
  + both cutaways, both boards, both cascades, both isometrics, `envelope-elevation.svg` and `defence-in-depth.svg`
  + show the reactor cavity as a separate space from the duct, with no air arrow in it
  + fix the captions that describe air rising between vessel and liner, the "RCCS annular gap" callouts and the "vessel-to-liner radiation" captions on both boards
+ [X] show the relief opening from the cavity, the building vent and the filter on both cutaways and `defence-in-depth.svg`
  + the vent and the cooling air exhaust are separate roof openings with separate labels
  + mark them as schematic; elsewhere a label is enough
+ [X] add the arrangement to `HOUSE-STYLE.md` section 8 and give the vent path one line style
+ [X] cite published practice in `vhtr/references.md`, after opening each source
  + the General Atomics reactor building study for NGNP, 911128 Rev. 0, on the vented low-pressure containment
  + an Argonne NSTF report on the ducted air-cooled cavity cooling system
  + cite only what the opened page supports, and do not carry their performance over to this design
  + leave a source out, and say so in the review line, if it cannot be opened
+ [X] add checks for the pressure table, the flow figure and the sealed duct wording on the drawings
+ [X] render every changed drawing, compare them side by side, then run `pnpm run lint` and `pnpm run test-jest`
+ [X] move the three stranded comments in `envelope-elevation.svg` above the cross-vessel, hot riser and cold riser they describe
+ [X] clear the labels that lines, outlines or arrows cross on both scale cascades, changing no figure, wording or plant geometry
+ [X] replace the stale quotes and line references in [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ [X] Clear every crossed or overrunning label on all 13 sheets
+ [X] End every leader on the part it names
+ [X] Replace the line-number references in the two OpenMC stories with section and test names

#### Review

+ acceptance: no drawing or sentence lets outside air touch the reactor vessel or mix with the reactor cavity
+ acceptance: a reader can repeat the pressure and vent figures from the inputs beside them
+ acceptance: every assumed input is labelled as assumed, and nothing claims the building or cooling is shown to work
+ manual: look at both cutaways and confirm the vent, filter and sealed ducts are the arrangement you intend
+ measured 2026-12-24: 150 m³ in 2,600 m³ comes to ~167 kPa, not the 168 in the task; the other pressures and both vent areas agree
+ review 2026-12-24: GA 911128 (from the Internet Archive copy) and Argonne ANL-ART-47 were both opened and cited
+ review 2026-12-24: overseer, applied 1, disproved 1: the stranded comments are moved, as their elements had been redrawn further down; the snake_case test locals stay, as `NAMING.md` in the workspace standards requires snake_case for local variables
+ review 2026-12-24: the vent areas are now called a first estimate not shown to hold 50 kPa, because the hall starts full of cool air and the method vents hot helium; a transient vent calculation is an open question in `07-safety.md`
+ choice 2026-12-24: one duct header runs 1 m below grade with one riser, dashed where it passes behind the section; the cascades' small views dash it without a label, and the elevation's right-hand pair runs to the cavity floor

#### Background

+ decision 2026-12-24 (operator): vented confinement, not a full pressure-retaining containment
+ decision 2026-12-24 (operator): both follow-ups, the crossed cascade labels and the stale OpenMC story references, are approved and folded into this story's unpushed commit
+ decision 2026-12-26 (operator): labels may be moved, resized or re-broken and leaders and flow arrows re-routed, with no figure or meaning changed
+ cleared 2026-12-26: on the landscape cascade "COMPRESSOR" was as wide as its box and touched the outline at both ends; a smaller font cleared it, 9 instead of 10
+ builds on: [Make the VHTR drawings show one reactor](?nt_ref=make-the-vhtr-drawings-show-one-reactor), whose arrangement and 20 m building stay as they are
+ PATTERNS.md: none
+ evidence: the open air path is described in `07-safety.md` (Operating Principle) and `11-siting.md` (RCCS Air Circuit)
+ evidence: no design section gives the helium free volume; `06-materials.md` says the inventory is not established
+ note: `__tests__/drawings.test.ts` pins `air-inlet`, `building` and `precooler-louvre-N` ids at the walls, and bans the former building size in design text and drawings
+ review 2026-12-24: readiness check by a fresh agent, applied 10, disproved 0, rejected 0
+ measured 2026-12-24: the same calculation gives about 202 kPa at 100 m³ for the former 15 x 12 x 8 m building, against 89 kPa now


### Make the VHTR drawings show one reactor [](?received_from=session:ask-2f2c6e1a&tokens_estimated=30.0&status=code-review)

The 13 drawings in `vhtr/diagrams/` agree on most headline numbers but not on the plant they depict: where the turbomachine sits, how the hot and return helium travel, how tall the vessel is and how the cycle points are numbered. Once done, every drawing shows the same arrangement, each figure on a drawing traces to the design documents, and no drawing claims more than the text supports.

#### Questions

+ decision 2026-12-24 (operator): the turbine sits above grade and the lower turbomachine below it, as in the cutaway and `11-siting.md`; the envelope elevation, both cascades and the board are redrawn to match
+ decision 2026-12-24 (operator): the recuperator and precooler stand beside the 2.5 m turbomachine vessel, not inside it
+ decision 2026-12-24 (operator): the 580 °C helium returns through the outer passage of a coaxial cross-vessel, with the 950 °C helium inside; `05-thermal-hydraulics.md` says so, and the isometric and board lose their separate pipe
+ decision 2026-12-24 (operator): the drawings show the 100 MW case, labelled as such, with an ~11 m vessel and a 3.0 m active core
  + the ~11 m counts the control rod drives above the vessel (`03-core.md`, vessel sizing)
  + the ~12 m (125 MW) and ~13 m (150 MW) vessels do not fit a cavity 12 m deep once supports and roof slab are added; record that in `11-siting.md` as an open design problem and qualify the 20 m sentence in `03-core.md`, but do not solve it here
+ decision 2026-12-24 (operator): "102 columns" becomes "column count awaiting calculation"
  + the 8.2 m² annulus has the area of about 73 columns, and `03-core.md` leaves the count open
+ decision 2026-12-24 (operator): the drawings show Gen 1 fuel, compacts with gyroid coolant channels, with Gen 2 only where labelled
+ decision 2026-12-24 (operator): the above-grade building covers the same footprint as the reactor cavity, at least 20 m x 20 m in plan, replacing the 15 m x 12 m allowance; the 8 m height is unchanged
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: the air inlets and precooler louvres sit in the building walls at grade and the step-up transformer stays outside on the plot, recorded in `11-siting.md` as a layout assumption
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: headline strips keep the 100-150 MW(th) concept range, while drawn geometry is labelled as the 100 MW case
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: the reload and burnup mismatch is recorded as open, not resolved
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: the above-grade building is the "confinement building" everywhere, and 4 MPa and 1.6 MPa are shown as nominal sides before the circuit loss
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: every scaled view draws the turbomachine vessel 2.5 m wide and 6 m tall, from 3.3 m above grade to 2.7 m below, as a drawing convention and not a validated height
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: the cutaways draw the cavity cooling louvres just under the roof, so the discharge stays at 8 m above grade
+ proceeded on the recommendation 2026-12-24, for the operator to confirm: the 580 °C return is drawn rising between the core and the vessel wall, recorded in `05-thermal-hydraulics.md` as a layout assumption; control rod symbols stay, marked as count open

#### Tasks

+ [X] Draw the solid in the fuel block close-up as plain graphite on both cascades, and check it.
+ [X] Record the 20 m x 20 m confinement building in `11-siting.md` and `00-summary.md`.
+ [X] Redraw the building at 20 m wide on every drawing that shows or states it, with its comments and checks.
+ [X] Move the air inlets and precooler louvres into the building walls and check the air path and plot still read correctly.
+ [X] Say in `12-economics.md` that the confinement building cost has not been re-estimated for the larger building.
+ [X] Move the labels that lines cross on both cutaways clear of them.
+ [X] Use hyphens in every drawing label this story rewrote and lower the glyph baseline to match.
+ [X] Separate the two recuperator paths on the portrait cascade.
+ [X] Mark the cycle temperature changes as scenario inputs and 47% as a target on both boards.
+ [X] Keep the 580 to 950 °C ramp on the whole core and use neutral voids on the block and close-up.
+ [X] Fit both exploded-view colour scales to the projected ends of the 3.0 m core.
+ [X] Join each coaxial passage to its own riser on both boards and the envelope elevation.
+ [X] Mark the control rod symbols as count open on every drawing that shows them.
+ [X] End the 195 °C leader in its own passage and mark burnup and cycle length as targets on the cutaways.
+ [X] Draw and check the turbomachine at 2.5 m by 6 m to its outside edge on both exploded views.
+ [X] Match the building height, roof and width dimensions to `11-siting.md` on the four master sheets that show them.
+ [X] Place the 600 °C stop on the systems board gradients by the linear temperature key.
+ [X] Name the case behind the hydrogen bound on both cutaway strips.
+ [X] Draw the turbomachine vessel at one height and grade datum on every scaled view and check it in metres.
+ [X] Match the portrait fuel temperature ramp and 580 °C inlet arrows to the house style.
+ [X] Keep the loss-of-cooling response open throughout the neutronics and safety chapters.
+ [X] Use the confinement building name and leave the control arrangement open on every drawing.
+ [X] Mark the wall, stored energy, pressure drop and rod count on the drawings as estimates, targets or open.
+ [X] Correct the additive manufacture caption and the six whitespace errors in the cutaways.
+ [X] record the decisions above in `vhtr/design/` and `00-summary.md` before changing a drawing
+ [X] align the plant arrangement on every drawing that shows it
  + turbomachine height, recuperator and precooler position, and 580 °C return route, as decided
  + shaft order turbine, generator, compressor from the top; the portrait cascade has it upside down
  + cross-vessel at the bottom hot plenum; the envelope elevation, landscape cascade and defence-in-depth join it at mid-core
  + reactor vessel wholly below grade; defence-in-depth and the portrait cascade show its top above
  + portrait isometric: its separate 580 °C pipe ends in space; the coaxial return replaces it
+ [X] draw the vessels, cavity and building to the sizes on their labels
  + cutaway: shorten the active core from the 4.6 m of the 150 MW case to 3.0 m; keep the overall height, since shell and rod drives together already measure about 11 m
  + cutaway: the rod drives reach about 0.3 m above grade; bring them level with or below it
  + isometric "true elevation" inset: labelled ~13 m, drawn 9.2 m tall and 7.2 m wide, on unequal axes
  + envelope elevation: reactor drawn ~6.4 m wide for 5.5 m, turbomachine ~4.4 m for 2.5 m
  + landscape cascade: turbomachine drawn 5.7 m wide for 2.5 m
  + building: 15 m wide in `11-siting.md`, drawn 20 m in the envelope elevation, portrait cascade and board
  + cavity floor at -12 m with the slab beneath it, as in `11-siting.md`; the cutaway has the floor at -11 m and the slab base at -12 m
  + use one name for the above-grade building
+ [X] correct the cavity cooling air on every drawing
  + envelope elevation and defence-in-depth: the arrows run opposite to their own source comments
  + show the same extent throughout; the envelope elevation cools both vessels, the others only the reactor
+ [X] correct the core and fuel panels
  + replace "102 columns" on both cascades, as decided
  + cascade: 580 to 950 °C is shown across one 793 mm block, but it is the rise over the whole core
  + core cross-section: its rings are to scale and its hexagons are not, so fix "not to scale" and fill the annulus
+ [X] use one numbering for the cycle points, with 1 as the core outlet as in `05-thermal-hydraulics.md`
  + both cascades start at the compressor inlet, so every number differs
+ [X] correct the cycle drawing and the pressures
  + `brayton-cycle.svg`: 600 °C is plotted below 580 °C, and compression and expansion are drawn as ideal
  + board: 4.00 MPa and 1.60 MPa all round the loop leave no room for the ~0.30 MPa loss it states
+ [X] make every figure on a drawing traceable
  + the portrait board says all its values come from `00-summary.md`; rotor speed, stage count and reload mass do not
  + six control rods has no source; the rod count is open in `03-core.md`
  + headline strips: keep 100-150 MW(th) and 43-70 MW(e), labelled as the concept range, and mark 47% and 950 °C as the target case; the portrait board already separates them
  + change the strip table in `HOUSE-STYLE.md` section 6 to match
  + reload of 0.41 t/year gives ~82 GWd/tHM at 100 MW(th) but ~106 at the ~130 MW(th) cost case, above the 80-100 target; record the mismatch as open in `12-economics.md` and on the board, and change neither the reload nor any cost figure
+ [X] reduce claims that go further than the text
  + cutaway and cascade: gyroid heat-transfer and pressure gains, which section 05 lists as not established
  + board: "no emergency diesel generators"; `12-economics.md` leaves emergency power open
  + TRISO, cascade and defence-in-depth: fission-product retention stated as settled
  + cutaway: natural draught for the precooler, which no design section proposes
+ [X] bring the portrait sheets onto the colours in `HOUSE-STYLE.md`
  + the portrait cutaway, board and isometric use none of the listed temperature colours
  + the TRISO kernel is green on the portrait cutaway and isometric, and red in the style
  + the 580 °C plenum is blue on the portrait board and amber on the landscape one
  + portrait cutaway: add the missing envelope cell to the headline strip
+ [X] fix overlapping labels in the defence-in-depth, core cross-section and Brayton cycle drawings
+ [X] replace the "no contradictions" statement in `HOUSE-STYLE.md` section 8 with what the finished audit found
+ [X] add checks for what a test can read: cycle-point numbering, "102 columns" and the vessel height label
+ [X] render all 13 drawings, compare them side by side, then run `pnpm run lint` and `pnpm run test-jest`

#### Review

+ review 2026-12-24: applied 3, disproved 0, rejected 0. Labels this story rewrote use hyphens, the two recuperator inputs on the portrait cascade run 14 units apart, and both boards call the 385 K change a scenario input and 47% a target. Labels crossed by lines on both cutaways were moved or backed, checked in Inkscape at twice sheet width.
+ review 2026-12-24: applied 5, disproved 0, rejected 0. The core temperature ramp appears only on the whole core and fits its 3.0 m height, both coaxial passages read as unbroken on the boards and elevation, rod symbols say the count is open, and burnup and cycle length are marked as targets. Rendered the changed drawings and moved one caption clear of an arrow.
+ review 2026-12-24: applied 4, disproved 0, rejected 0. The exploded views drew the turbomachine 2.28 m wide at its outer rim and now draw 2.5 m by 6 m, checked at the rim against the 3.0 m active core. The cutaway roofs moved from 7.28 m to 8 m, every temperature ramp follows the linear key, and the hydrogen bound names its 60 MW(e) case.
+ review 2026-12-24: applied 6, disproved 0, rejected 0. The turbomachine vessel is 2.5 m by 6 m at one grade datum on all nine scaled views, checked in metres. Rendered every changed drawing and corrected a clipped heading, a crowded temperature key and a missing cooling air line.
+ review 2026-12-24: operator review of the finished batch, applied 2, disproved 0, rejected 0. The block close-up solid is plain graphite on both cascades, and the confinement building is 20 m wide on the cavity footprint in the design text and on every drawing that shows it, with the air inlets and precooler louvres in its walls, at the foot of the shell walls on both isometrics.
  + New checks for the close-up label, the superseded size, the inlet position and the envelope caption fail on the committed drawings, and the isometric check also fails with the slab louvres restored. Changed drawings were rendered in Inkscape and viewed.
+ review 2026-12-24: closing review applied 4, disproved 0, rejected 0. The air-inlet callout on both cutaways lost a doubled word, the two rewritten section labels use hyphens with the baseline lowered, the elevation's air arrow clears its label and the isometric check also requires precooler louvres in the walls.
+ acceptance: a reader moving between any two drawings finds the same components, in the same places, with the same numbers
+ acceptance: no engineering figure changes without its design section and `00-summary.md` changing with it
+ manual: look through the four master sheets and confirm the arrangement is the reactor you intend

#### Background

+ source: 20261224T111026Z-409983
+ source: 20261224T182918Z-f9106e, operator review changes folded into the same unpushed commit
+ PATTERNS.md: none
+ measured 2026-12-24: all 13 VHTR drawings were rendered and viewed, and sizes were taken from the SVG coordinates and each drawing's own scale
+ measured 2026-12-24: both cascades draw 102 hexagons at the right size, but that counts every one touching the annulus, including those cut by its edge; 102 whole columns need about 11.4 m²
+ measured 2026-12-24: these already agree: TRISO layers, compact size, core radii, temperature at each named location, mass flow and the peak-fuel temperature chain
+ note: the three He-3 drawings do not depict this reactor and are outside this story


### Remove personal details from Mistergy history [](?received_from=coordinator:fleet-shared&tokens_estimated=8.0&status=code-review)

Prepare a local copy of every branch and tag with the cleverlight board path and without the operator's name or email. Preserve uncommitted work and unpushed commits when switching checkouts at release.

#### Tasks

+ [X] Point the release instructions at the operator-only publication hold.
+ [X] Compare the source refs with origin and account for the local board move and all unpushed commits.
+ [X] Keep a verified private mirror backup outside the checkout until the operator explicitly requests deletion.
+ [X] Rewrite every branch and tag with `git filter-repo` in a separate fresh mirror only.
  + Resolve the old path and personal identifiers privately from the source story and pre-rename history.
  + Use `docstech/users/cleverlight/` and the project's existing cleverlight identity for paths, content, messages and metadata.
  + Retain the commit map privately for the checkout and coordinator updates.
+ [X] Verify zero matches in `git log --all -p`, all reachable trees, commit identities, messages and annotated tags.
  + Compare refs and tip trees with the backup, allowing only the intended substitutions.
+ [X] Write and check the commands for capturing and realigning all three checkouts.
  + Cover staged, unstaged and untracked work, unpushed commits, coordinator records and recovery checks.
+ [X] Include the audit and board revision references in the checkout realignment instructions.

#### Review

+ review 2026-12-24: applied 1, disproved 0, rejected 0. `AGENTS.md` tells agents to check this board for an operator-only publication hold before any push. The local rewrite covers `2fa0279`, so later commits need the fresh verified rewrite described under Release.
+ acceptance: The local mirror passes the identifier scan and tree comparisons. The source checkout keeps its history.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. Publication remains with the operator. The source history still contains the old board path.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. The local commit message covers both the checkout realignment instructions and the He-3 manuscript changes.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. The release instructions cover the historical pins and the check against the private commit map.
+ measured 2026-12-20: At source tip `2fa0279`, both mirrors passed `git fsck --full --strict`. The map retained all 52 commits. All 2,360 file entries matched after substitution and the staging tree ID stayed identical.
+ measured 2026-12-20: The patch log, ref metadata and all 765 rewritten objects had zero identifier matches. The private ref lists distinguish the rewritten remote tips from local commits awaiting release.
+ measured 2026-12-20: Disposable main and staging checkouts kept four unpushed commits, partial staging, working edits and untracked files. The private recovery commands mapped both ready batches, rejected changes after capture and passed a rollback trial.

#### Release

+ ship: Operator only. Never use a plain push. Stop the Mistergy coordinators and capture all three checkouts before publication.
+ ship: Recheck the remote refs against the backup and include any later commits in a fresh verified rewrite before publishing branches and tags to origin. Verify the published refs.
+ ship: Realign each checkout, compare restored work with the capture, map recorded commit IDs and restart only previously running coordinators. Verify boards and ready markers.
+ ship: During operator-only realignment at publication, explain in `docstech/reports/citation-audit/README.md` and on this story that the old Mistergy audit and board hashes identify pre-rewrite commits. Resolve earlier audit pins via the baseline table in `dispositions.md`, then use the retained private commit map to verify that each mapped audit and board revision is reachable in the new history.

#### Background

+ depends on [Move the Mistergy board to cleverlight](?nt_ref=move-the-mistergy-board-to-cleverlight)
+ measured 2026-12-20: `git ls-remote --refs --heads --tags origin` returned main, staging and no tags. Local main matched origin. Both remote tips still used the old board folder.
+ measured 2026-12-20: `git rev-list origin/staging..staging` listed four unpushed commits. The last moved both board files to `docstech/users/cleverlight/`. The private backup records the original commit IDs.
+ decision 2026-12-15 (operator): Rewrite Mistergy history. Existing clones may break. Preserve uncommitted work and unpushed commits.
+ decision 2026-12-18 (operator): Delegate the rewrite and checkout recovery to Mistergy. Publication remains an operator step.
+ decision 2026-12-20 (operator): Prepare and verify the rewritten history locally. Write the realignment commands and leave publication to the operator.
+ source: 20261220T154723Z-96267a
+ new pattern: Rewrite a fresh mirror with a separate retained backup. PATTERNS.md has no history rewrite entry.
+ source: 20261218T213241Z-68e56d
+ source: coordinator:fleet-shared story keep-the-operator-s-name-out-of-the-public-repos
+ sender task id convoy-keep-the-operator-s-name-out-of-the-public-repos-18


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
+ [X] Explain how to handle a diverged main in the script header and Git workflow, keeping realignment with the operator.

#### Review

+ review 2026-12-21: rejected the request to capitalise the validation comment. The workspace requires lowercase for standalone comments.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. Both instructions preserve commits unique to either branch. All four Git stub tests passed with no change to the executable lines.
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

+ [X] State the status of the cited VEGA figure in the He-3 references in place of the note to an author.
+ [X] Reject any per-litre price in the current He-3 documents other than the dated $1,000 allocation price.
+ [X] Make the arithmetic coverage test fail when a section that carries checked arithmetic loses it.
+ [X] Remove the unsupported sulfur-iodine temperature and maturity claims from section 09 and both boards.
+ [X] Name the ten-source allowance and the split-seed estimate apart wherever the bench budget appears.
+ [X] Leave the beryllium rounding open where the evidence is only a bound, and test the boundary.
+ [X] Treat federal loan eligibility as one part of the commercial test in the forecast.
+ [X] Describe in `AGENTS.md` which drawing rules the tests check and what the glyph count misses.
+ [X] Keep Gen 2 fuel temperature and spent-fuel composition open in the VHTR fuel chapters.
+ [X] Label detector limits and background fractions as conditional and name the 1 kW comparator.
+ [X] Separate the fixed-power bound from the conditional power needed in the feasibility and economics chapters.
+ [X] Name the operating point and energy convention behind each gamma-source claim.
+ [X] Report the laser catalogue range with its endpoint and keep cost rankings conditional.
+ [X] Make the lithium and D-D assumptions agree across the He-3 chapters.
+ [X] Remove neutron and activation assurances that nothing has assessed.
+ [X] Keep the extraction scenario open in the kilogram-scale conclusion.
+ [X] Compare the Helion tritium trigger only on a matching basis.
+ [X] Correct the rounding claim for carbon in section 06.
+ [X] Name the 20 mW heat-load case the same way in sections 02 and 06.
+ [X] Withdraw the unverified cost and footprint rankings of the accelerator system.
+ [X] Show the arm assignment before combining on the system architecture drawing.
+ [X] Limit the direct-route and best-candidate statements in sections 13 and 15 to the cases compared.
+ [X] State the same Darlington and salt triggers in the forecast prose and table.
+ [X] Align the lithium and tritium statements with the open fuel-cycle arrangements.
+ [X] Qualify the VHTR connection, pressure-loss and fuel-temperature statements.
+ [X] Describe the laser array as proposed and the feasibility comparisons within their evidence.
+ [X] State the basis of the gamma source factor-of-ten comparisons.
+ [X] Distinguish the ⁴He photon threshold from the separation energy in section 06.
+ [X] Scope the fibre and thin-disk electrical assumptions to their own examples.
+ [X] Use one bench topology and actuation plan throughout the reference roadmap.
+ [X] Recompute the controller stability example and qualify the bottleneck claim.
+ [X] Align the gamma source description with the split two-arm design.
+ [X] Qualify the detector conclusions and name the heat load scenario in section 06.
+ [X] Correct the arithmetic generalisations in sections 02, 06 and 12.
+ [X] Apply the lithium scenario caveats to the operating, licensing and schedule claims.
+ [X] Keep the neutron and activation qualifications throughout section 13.
+ [X] Correct the kilogram mission comparison and reconcile the two route tables.
+ [X] Date the intensity benchmark and qualify the demand, novelty and Orion statements.
+ [X] Make the forecast triggers consistent with its commercial test.
+ [X] Align the proposed accelerator allowance and energy convention in the He-3 index, section 02 and architecture drawing.
+ [X] Restore the five-column reaction table and reconcile photon thresholds and neutron energy rounding.
+ [X] Name both comparators for the optimistic conversion case.
+ [X] Align the contributor guidance with the conditional lithium comparison and closed production mission.
+ [X] Date the cost evidence and qualify the forecast licensing example.
+ [X] Check the chart against unique tick labels and the vertical position of each labelled bar.
+ [X] Qualify the shared nuclear island assumption and check both cutaway captions.
+ [X] Separate ring facilities from the linac fallback and distinguish accelerator length from footprint.
+ [X] Check both isotropic shortfalls against the annual target before rounding.
+ [X] Align forecast claims and source statuses with the evidence cutoff.
+ [X] Check local link containment through symbolic links with disposable fixtures.
+ [X] Use British spelling for electrolyser in the VHTR overview and hydrogen chapter.
+ [X] Explain how the coefficient inside the square root affects the Wilks temperature comparison.
+ [X] Tabulate the 500-channel catalogue case and reconcile precision with the He-3 summary.
+ [X] Align the He-3 references with the closed production mission and the recoil correction.
+ [X] Check the 26 MeV sensitivity calculation against its stated input.
+ [X] Trace the catalogue channel temperature estimates to the He-3 summary.
+ [X] Distinguish the historical allocation illustration from a current valuation in the He-3 summary.
+ [X] Separate the isotropic collection factor from the resulting conditional rate in the overview.
+ [X] Qualify the proposed instrument's performance and demand in the mission decision.
+ [X] Align the proposed gamma source and preliminary accelerator allowance across the decision tables.
+ [X] Distinguish future bench measurements from the software study in the laser array chapter.
+ [X] Label the hydrogen input on both systems boards and check the rendered fit.
+ [X] Carry the kilogram-scale model caveats and conclusion into the He-3 summary.
+ [X] Qualify the isotope comparison and assumed capture rates in feasibility.
+ [X] State the electrical connection assumption in the VHTR hydrogen decision.
+ [X] Match the overview ceiling precision to the He-3 summary.
+ [X] Document the portrait sheet markers, identify the VHTR cost scenario in He-3 and clarify the single excluded linac allowance.
+ [X] Identify the power assumptions behind the hydrogen and feedwater scenarios in the VHTR summary.
+ [X] Document the He-3 scenario pairing and obsolete shortfall range checks.
+ [X] Show oil avoidance as a design aim on both systems boards.
+ [X] Qualify the control room choice on the cutaways and scale cascades.
+ [X] Use the same optical path tolerance throughout the laser chapter.
+ [X] Align the roadmap camera and budget allowance with the sensor assessment.
+ [X] Align the ceramic blisk coating claim with section 08.
+ [X] Distinguish electrical hydrogen production from optional heat recovery in both chapters and boards.
+ [X] Replace the buffering duration on the landscape board with the heat capacity estimate.
+ [X] Qualify the licensing schedule and lithium option in the He-3 roadmap and costs.
+ [X] Align the neutron threshold and lithium conclusions with their stated limitations.
+ [X] Show both output cases for every VHTR operating cost.
+ [X] Qualify the portrait cooling water claim and both cutaway confinement labels, document the portrait strip and align the temperature comment and pre-cast spelling.
+ [X] Qualify the proposed air circuits and active safety requirements on both pairs of VHTR plates, remove the unsupported efficiency comparison and standardise natural draught in the chapters.
+ [X] Align the portrait confinement labels, He-3 sensor and flux questions and VHTR net output assumption with their source sections.
+ [X] Check the remaining portrait blisk and vessel labels and separate the landscape panel 09 lines in Inkscape.
+ [X] Align both VHTR systems boards with the hydrogen and burnup evidence in sections 09 and 10.
+ [X] Raise six portrait systems board subscripts to 8.5 and check both rendered boards.
+ [X] Reconcile the retired reaction choice, threshold comparisons and alternative route link across the He-3 documents.
+ [X] Align VHTR vessel, graphite and blisk labels with the house terminology and check rendered fit.
+ [X] Align the He-3 conversion and flux labels with the conditional case in the summary.
+ [X] Document the two VHTR portrait headline strip layouts.
+ [X] Raise the four undersized cutaway labels and verify their fit in Inkscape.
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
+ [X] Label the canonical conditional and optimistic production shortfalls separately in He-3 sections 03, 12 and 14.
+ [X] Distinguish the working cross-section from the measured spread in the origin note's warning and preserve the original text.
+ [X] Test the shortfall labels in He-3 sections 03, 12 and 14 and reject the old range in He-3 Markdown.
+ [X] Qualify below-grade claims in the siting heading and both systems boards.
+ [X] Align the lithium window, source limits, branching measurement and laser cost basis across the He-3 chapters.
+ [X] Explain where the He-3 reading map gives full citations and retain all sources.
+ [X] Align both orientations of the VHTR master drawings with the evidence on site appearance, assembly time, spent-fuel storage and turbine costs.
  + Checked all eight rendered sheets at twice their width. Callout 19 now leaves site water demand open. Both cost panels show the difference between the assumed first-unit totals.
  + Expanded RCCS on five sheets. Checked the SVG text and rendered labels at twice the sheet width. Each of the eight sheets spells out Reactor Cavity Cooling System once.
+ [X] Remove unsupported spent-fuel classifications from both systems boards in line with section 10.
  + Both panels state that the study leaves composition and proliferation risk unassessed. The text fits in both rendered orientations.
+ [X] Match the house disclaimer to the full footer used on the VHTR master sheets.
+ [X] Qualify the molybdenum-93m evidence in the He-3 reading map.
+ [X] Place the three energy loss labels beside their connectors and check the rendered chart.
+ [X] Separate the pressure drop estimate from its explanation in VHTR section 05.
+ [X] Cite Helion directly for the proposed helium-3 supply in the forecast.
+ [X] Align the portrait temperature caption and the He-3 conversion assumption with their respective sources.
+ [X] Align the He-3 branching estimate at 26 MeV, qualify the barrier description and distinguish effective emissivity from coating emissivity.
+ [X] Add the house disclaimer to the three remaining portrait sheets and check the rendered footers.
+ [X] Reconcile forecast source 53 with the schedule paragraph and check every citation including expanded ranges.
+ [X] Align the three He-3 system sheet footers with the evidence and house style.
+ [X] Separate the dropped route (b) quotation from the section 12 checklist.
+ [X] Explain the two Lorentz factors and distinguish the absolute ceiling from the optimistic stress test.
+ [X] Align the EXFOR reference with section 02 and clarify the cost of adding the Stage 3 fallback.
+ [X] Match the AGR-2 caveat across both cutaways and check the landscape caption in Inkscape.
+ [X] Restore the portrait temperature unit, qualify natural draught and magnetic bearings, use S-I on the revised systems line and check all six sheets in Inkscape.

#### Review

+ review 2026-12-24: applied 3, disproved 0, rejected 0. The He-3 references call 19.5 MeV a design specification. The price test rejects any per-litre figure other than $1,000 outside the origin note, with no exceptions today. The coverage test names the 17 sections that carry checked arithmetic and fails when one loses it. All 151 tests pass.
+ review 2026-12-24: applied 5, disproved 0, rejected 0. Section 09 and both boards compare sulfur-iodine by process interface alone. The $16,700 bench figure is named as the ten-source allowance beside about $16,900 for the split seed, with margins of $3,300 and about $3,100. The beryllium rounding is unresolved, and loan eligibility settles only one part of the commercial test. No forecast date moved and the 50 g/day verdict stands.
+ review 2026-12-24: applied 9, disproved 0, rejected 0. The 5 kW energy bound (7.6 × 10⁴ short) is stated apart from the conditional power needed (381 MW or 1.35 PW), and the power row no longer says 1-5 GW. Fuel temperature, detector limits, laser costs, lithium pins, activation and extraction stay conditional. No forecast date moved and the 50 g/day verdict stands.
+ review 2026-12-24: applied 10, disproved 0, rejected 0. Sibling passages now agree on the window thresholds, heat-load case, arm order, compared routes, forecast triggers and open fuel-cycle arrangements. No forecast date moved and the 50 g/day verdict stands.
+ review 2026-12-24: applied 12, disproved 0, rejected 0. The manual alignment limit is about 15 channels and the distillation estimate 7.0 stages. The kilogram shortfall is 4.4 × 10¹⁰ at 3 kg/yr and 4.4 × 10¹¹ at 30 kg/yr. No forecast date moved and the 50 g/day verdict stands.
+ review 2026-12-22: applied 6, disproved 0, rejected 0. Checked the ideal electron energies and preliminary allowance against the rendered architecture drawing. Verified five columns in the reaction table and recalculated the neutron energy shares. The conversion comparison names both assumptions. The lithium comparison remains conditional. The forecast dates the cost evidence and cites one permit. The chart test rejects swapped bars and duplicate ticks independently.
+ review 2026-12-22: applied 5, disproved 0, rejected 0. Both cutaways fit at twice sheet width in Inkscape. The comparison assumes a shared nuclear island. The roadmap and source chapter agree on the linac fallback. Both isotropic ratios use the annual target. The forecast records its evidence limits. Link tests cover internal, external and dangling symbolic links.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. Both VHTR chapters use electrolyser. The 500-channel catalogue row gives 42.72 MeV and 60.63 MeV. The Wilks estimate is about 42% higher in both catalogue cases.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. The references record mission closure and distinguish the photon threshold from the separation energy. The sensitivity uses 67.8 ng/yr. The summary separates the two 500-channel cases and gives the Wilks comparison for 100 channels.
+ review 2026-12-21: applied 1, disproved 0, rejected 0. Section 04 reserves physical measurements for a possible future bench and keeps the reference specification separate from the software study.
+ review 2026-12-21: applied 5, disproved 0, rejected 0. Both systems boards separate the hydrogen input from the core bar. Checked landscape at twice size and portrait at three times size in Inkscape. Qualified the electrical connection, kilogram-scale estimates, medical isotope comparison and assumed capture rates. Matched the overview precision to the summary.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. Section 5 of the VHTR drawing guide records all four portrait layouts. He-3 names the single excluded linac allowance and links the first-of-a-kind electricity cost to its scenario.
+ review 2026-12-21: applied 2, disproved 0, rejected 0. The VHTR summary links both rows to the power assumptions in sections 09 and 12. The standards describe both He-3 shortfall checks.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. Checked the oil avoidance and control room labels on six sheets at 192 dpi in Inkscape. The array chapter uses 51.5 nm throughout and the roadmap names the candidate sensor with its unverified allowance.
+ review 2026-12-21: applied 6, disproved 0, rejected 0. Both systems boards distinguish electrical load switching from heat recovery. Checked panel 05 and both hydrogen panels in Inkscape at twice size. Aligned coating, licensing, lithium and threshold qualifications and recalculated the operating cost rows for both outputs.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. Both cutaways label the 950 °C model target and leave valve and damper needs open. Both isometric sheets leave active safety and isolation requirements open. Sections 05, 07 and 11 use natural draught.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. The portrait strip gives °C. Both cutaways describe proposed natural draught and pending airflow calculations. All six sheets qualify bearing selection and both systems boards use S-I in the revised sentence. Checked the labels in Inkscape at twice sheet width.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. The EXFOR entry distinguishes measurements from the working value. Stage 3 shows the additive cost case. Both cutaways carry the same test limitation and read clearly in Inkscape.
+ review 2026-12-21: applied 2, disproved 0, rejected 0. Section 05 explains why the separation energy and stationary-target threshold give different Lorentz factors. Section 03 calls the absolute ceiling an unreachable upper bound.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. Checked all three portrait blisk labels and the full graphite description in Inkscape. Panel 09 has at least 1.89 px clear above and below the preheating line. The batch summary covers both boards and the six raised subscripts.
+ review 2026-12-21: applied 2, disproved 0, rejected 0. Both systems boards distinguish DOE electrical and total energy inputs and mark the burnup target as unverified. Checked both boards and the six enlarged portrait subscripts in Inkscape at 220 dpi.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. Recorded the retired channel choice, distinguished the two photon energies and linked the alternative routes chapter. Checked the vessel, graphite and blisk labels on four portrait sheets in Inkscape.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. The He-3 sheets label conversion and flux as conditional. The VHTR guide specifies both portrait strip layouts. All four cutaway labels fit at 8.5 in the Inkscape render.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. Section 2.5 cites DOE [41] for document preparation and names each project source separately. Expanding ranges gives 119 citations to 69 sources with no gaps. The three He-3 footers distinguish data from assumptions and estimates. Section 12 records the dropped quotation in §3.1.
+ review 2026-12-21: applied 2, disproved 0, rejected 0. All eight masters carry the disclaimer. Checked the three new footers in Inkscape at twice the sheet width. The initial citation check counted only explicit references and missed source 53 inside a range.
+ review 2026-12-21: applied 5, disproved 0, rejected 1. The siting heading and both systems boards leave site benefits open. Checked both panels at 192 dpi. Panel 05 retains equivalent labels sized for each layout. He-3 distinguishes target screening from facility design, leaves the lithium window unverified, calls for measuring the branching ratio and prices optical output.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. Checked both confinement building labels in Inkscape at 192 dpi. Sensor exposure depends on the selected detector. The two conversion models remain unreconciled. The core section uses the summary's assumed net output pending validation of auxiliary loads.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. The nine-card strip limits zero water to Brayton cooling. Both cutaways identify the proposed building and leave the licensing basis open. Checked the three labels in Inkscape at 192 dpi and aligned the temperature comment and pre-cast spelling.
+ review 2026-12-21: applied 6, disproved 0, rejected 0. The house disclaimer matches the five sheets that use the full text. Checked the portrait caption and all three energy loss labels in Inkscape at twice their size.
+ review 2026-12-21: applied 4, disproved 0, rejected 0. The He-3 summary labels the historical price illustration and qualifies the source and accelerator assumptions. The overview separates collection from reaction rate and leaves performance and demand unverified.
+ review 2026-12-21: applied 3, disproved 0, rejected 0. G-2 uses the section 02 model estimate at 26 MeV. The safety diagram description calls the barriers proposed. The summary and section 05 distinguish the assumed emissivity of the pair from the coating specification.
  + Separated the pressure estimate from its explanation, qualified the molybdenum evidence, cited Helion's fuel plan and matched the conversion wording to the summary. The production verdict is unchanged.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. Both orientations leave assembly time and spent-fuel capacity open. The cost panels omit the plant comparisons and state that both turbines require qualification.
+ review 2026-12-20: applied 1, disproved 0, rejected 0. The batch message identifies the earlier paragraph reflow in AGENTS.md, CLAUDE.md and CODING_STANDARDS.md alongside the manuscript changes.
+ review 2026-12-20: applied 1, disproved 1, rejected 0. The reading map explains the mix of general pointers and specific citations. The board move, merge script, forecast and drawings already have their own commit messages in the local history.
+ review 2026-12-20: applied 2, disproved 0, rejected 0. The commit message covers both stories. The publication tests check each figure against its scenario in four passages and reject the old range across He-3 Markdown.
+ review 2026-12-20: applied 2, disproved 0, rejected 0. Four passages now separate the canonical and optimistic shortfalls. The warning identifies 1.3 mb as a working assumption. The original note below it matches the source byte for byte.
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

+ [X] Mark the 0.222 rad notes on this story as conditional on the two-edge idealisation.
+ [X] State which faults closure residuals cannot see and separate temporal overlap from spectral readout.
+ [X] Separate the sensing tiers from the graph depth in sections 01 and 04.
+ [X] Correct the thirty-times comparison against the displayed phase figures.
+ [X] Match the phase error budget to the measured graph, or condition it on a two-edge idealisation.
+ [X] compute the photon budget per spectral element for the dispersed pick-off read in §9.7
+ [X] establish whether fringe visibility survives the dispersion and the pick-off amplitude imbalance
+ [X] establish whether a sensor exists with the rows, well depth and frame rate for the edges the chosen topology instruments, which §9.5 bounds above at ~1,500
+ [X] compute the nearest-neighbour edge count at the aperture boundary, which the ~3N interior figure overstates; it bounds §9.5's all-neighbour ceiling, not the recommended 27-cluster topology
+ [X] fold each answer back into §9 and update `00-summary.md` §10 if a bar moves
  + the phase and delay bars did not move; §10's ceiling line was corrected to 1,422 edges so it does not disagree with §9

#### Review

+ review 2026-12-24: applied 1, disproved 0, rejected 0. The notes on this story say 0.222 rad holds only for the two-edge idealisation and is not established for the built graph.
+ review 2026-12-24: applied 1, disproved 0, rejected 0. All 1,095 edges inside clusters lie on a loop and none of the 26 routed edges does, so closure residuals cannot see a fault on a routed edge. Section 07 lists four such blind spots and names no check for them yet.
+ review 2026-12-24: applied 2, disproved 0, rejected 0. Sections 01 and 04 carry the sensing limits of section 07, and a chain needs about 22 times finer measurement than the combining budget, not thirty.
+ review 2026-12-24: applied 1, disproved 0, rejected 0. In the most favourable tree 299 of the 500 sites are three hops from the reference, so 0.222 rad and the results derived from it are conditional on a two-edge idealisation. No phase estimator has been chosen.
+ review 2026-11-13: added the candidate sensor format, frame rate and minimum full well to summary section 10.1 with the pinned brochure and unverified-layout caveats.
+ review 2026-11-25: corrected the synchronisation diagram to show illustrative sensing bounds and unverified bench performance.

#### Background

+ decision 2026-11-13 (operator): retain the verified sensing calculations and detask both physical measurements because no bench measurements are possible; close the story without a bench story.
+ measure the residual non-common-path drift of a routed pick-off bench against the 51.5 nm budget
  + detasked by the operator; no bench in this repository can measure a routed pick-off drift; section 07 retains 51.5 nm as an unverified requirement
+ measure the per-edge phase error a real bench achieves, against the 0.222 rad of §9.4, which holds only for the two-edge idealisation
  + detasked by the operator; no bench phase-error measurement exists here; 0.222 rad is not established for the built graph, which is at least three edges deep, and section 07 only moves the shot-noise floor
+ note: review pinned the sensor brochure to v6 and retained shot noise and quantum efficiency in the count model
  + §9.7 and summary §10 now give an illustrative 213.1 detected electrons and a detector-input fraction of 5.611 x 10^-13
  + 51.5 nm remains the requirement; 0.222 rad and the counts derived from it are conditional on the two-edge idealisation; no bench performance is claimed
+ note: the source of record is the Open questions list in `07-ai-control.md`; keep the figures there and tick here
+ note: this is full-scale sensing only, distinct from the camera-only proof of concept in [Prepare the software-only alignment proof of concept](?nt_ref=prepare-the-software-only-alignment-proof-of-concept)
+ note: the non-common-path item is a measurement rather than a calculation, and it decides whether routed pick-offs are usable at all


### Decide whether the bremsstrahlung route replaces inverse Compton [](?status=code-review)

`he3/design/12-intensity-limits.md` §6 costs direct laser-driven bremsstrahlung for the first time and finds it, before collection, roughly 260x more efficient than the inverse Compton route the set designs around, because it skips the wakefield stage entirely. For an illustrative isotropic source the advantage falls to 2.04x once collection is counted, and the actual collection has not been calculated. It also produces a continuum rather than a quasi-monochromatic beam, which disqualifies it for the cross-section measurement that is the programme's best surviving justification.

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
  + exact isotropic point-source reference: 7.83 x 10⁻³. Conditional rate 8.77 x 10⁸ /s, shortfall 1.31 x 10¹¹
  + the previous tick did not establish the converter's angular distribution; a broad source is not necessarily isotropic
  + limitation: converter material, thickness, position, electron phase space and window geometry are unspecified
  + the isotropic reference remains illustrative; it does not establish actual collection
+ note: production is short by 1e9 on the better of the two routes even if every photon is collected, so this decides the instrument, not the verdict
+ note: the 1e9 figure is the collection-equals-1 step. The isotropic cell reference is 1.31 x 10¹¹ short. Actual collection has not been calculated.
+ review 2026-12-24: the introduction gives the 260x ratio before collection and the 2.04x isotropic illustration beside it. The source decision stands.
+ review 2026-12-22: corrected the illustrative ratio using the annual target and the yield before rounding. The source decision stands.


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

+ [X] Check that each gallery shows every drawing exactly once.
+ [X] Check each gallery thumbnail source separately from its link.
+ [X] add a thumbnail of every `vhtr/diagrams/` SVG to `vhtr/README.md`
  + link each thumbnail to the full drawing
  + order them so a newcomer can follow the set
+ [X] add a thumbnail of every `he3/diagrams/` SVG to `he3/README.md`
  + follow the A, B, C order in `he3/diagrams/README.md`
  + link each thumbnail to the full drawing
+ [X] add a short pointer on `README.md` to each section gallery
+ [X] keep `pnpm run lint` and `pnpm run test-jest` green
  + add no package

#### Review

+ review 2026-12-24: applied 1, disproved 0, rejected 0. The link tests compare each gallery with the drawings on disk and reject a missing or repeated one. The galleries show all 13 VHTR and four He-3 drawings.
+ review 2026-12-24: applied 1, disproved 0, rejected 0. The link tests compare each thumbnail source with its linked drawing and reject a broken source behind a valid link.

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
+ [ ] compute the helium void response between 4 MPa and vacuum density, and record it against the "close to zero" void-only estimate
+ [ ] record every result in `vhtr/design/04-neutronics.md` beside the existing estimate rather than over it, with the inputs, the assumptions, the versions, the library hash and the derivation
+ [ ] add each new headline figure to `vhtr/design/00-summary.md` in the same change, and reword any estimate the result contradicts as a stated discrepancy
+ [ ] run `pnpm run lint` and `pnpm run test-jest`, then re-read each edited section in full
+ note: results use evaluated nuclear data but the model is an approximation; label them calculated, not measured, per CODING_STANDARDS "Distinguish nuclear data from estimates"

#### Background

+ PATTERNS.md: none
+ builds on: the calculation table in `vhtr/design/04-neutronics.md` > Calculation Requirements (row "Lattice k-infinity"), which names OpenMC and ENDF/B-VIII.0 or JEFF-3.3
+ evidence (measured): the claims under test are the C/U estimates in `04-neutronics.md` > LEU Implication (compact ~15-20, block ~100-150, core-average ~180-250, the last also in `00-summary.md` > Core), the Doppler range -2 to -5 x 10^-5 dk/k per C (`04-neutronics.md` > Doppler Coefficient) and a void-only helium estimate of ≈ 0 (`04-neutronics.md` > Helium Void Coefficient)
+ evidence (measured): the unit-cell inputs in `vhtr/design/02-fuel.md` are the 500 um kernel, 930 um particle, 4.8% enrichment, 12.5 mm by 49 mm compacts at 35% packing and about 3.0 g U per compact; it states no material density
+ evidence (measured): `03-core.md` open questions list channel geometry and the number of fuel columns, so block channel counts and diameters are not specified, and the Gen 1 coolant is gyroid-shaped (`02-fuel.md`), which a drilled-hole model does not reproduce
+ evidence (measured): the ~180-250 row is "core-average, reflector-augmented" (`04-neutronics.md` > LEU Implication), which a unit cell without inter-block graphite or reflector cannot reach
+ evidence (inferred by arithmetic, re-checked 2026-11-23): the "within fuel compact alone ~15-20" row (`04-neutronics.md` > LEU Implication) looks low, since the 3.0 g U per compact gives about 44 C per U from the matrix alone and about 55-60 with the particle coatings, so expect a discrepancy there too
+ correction: `04-neutronics.md` > Helium Void Coefficient calls its ≈ 0 a void-only screening estimate, not the response to a loss of cooling, and > Contrast with Historic Graphite-Moderated Reactors says "The feedbacks and safety case remain to be calculated", so this check tests the void-only estimate alone
+ evidence (inferred, from the code's public licence, not measured here): OpenMC is open source with freely distributed evaluated data, so the earlier "needs a licensed code" premise probably does not hold; `openmc` is not installed on this host (`which openmc` empty)
+ decision 2026-11-23 (agent's call, within the 3.0 g U per compact in `02-fuel.md`): two material densities are stated assumptions because the set gives none: UO2 kernel 10.4 g/cc and graphite matrix 1.7 g/cc
  + 10.4 g/cc is consistent with the set: 5,000 kernels of 500 um are 0.327 cc, which at 10.4 g/cc and 88.2% uranium by mass gives 3.0 g U per compact
  + record both in the results as assumptions, and run the graphite at 1.7 and 1.77 g/cc as a sensitivity on C/U
+ decision 2026-11-23 (agent's call, within the repository): model one compact and its share of graphite and coolant as a hexagonal unit cell; the gyroid is represented by an equivalent coolant volume fraction, labelled an approximation; helium has "low neutron absorption compared with many coolant materials" (`04-neutronics.md` > Contrast with Historic Graphite-Moderated Reactors), which does not make its effect in this core zero
+ decision 2026-11-23 (agent's call, within `03-core.md` and `02-fuel.md`): no document fixes the coolant fraction, so the base case is a stated assumption of 10% of the cell volume, with 5% and 20% as labelled sensitivities and no source claimed
  + helium absorbs little, so the coolant fraction acts through the graphite share of the cell and the void response; the sensitivity shows how much it moves k-infinity and C/U
+ decision 2026-11-23 (agent's call, within the numbers in `02-fuel.md`): the swept variable is the cell pitch, which sets the graphite share of the cell, while the 35% compact packing and the 10% coolant fraction stay fixed; the C/U rows then follow from the pitch
  + a second sweep of packing at 25, 35 and 45% at the pitch that matches the block row shows the sensitivity, because the compact C/U depends on packing and not on pitch
  + the block row is a range (C/U 100-150), so the pitch is not unique: find the pitch for C/U 100, 125 and 150 and record the compact volume fraction at each as its own result, the figures [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) uses
  + 125 is the midpoint and is the one reported as the headline hand-off, with 100 and 150 always given beside it
+ decision 2026-11-23 (agent's call, within `04-neutronics.md` > LEU Implication): the unit cell result is compared only with the compact-alone and fuel-block rows, and the ~180-250 row is left as untested until [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) supplies inter-block graphite and reflector
+ decision 2026-11-23 (agent's call, within `02-fuel.md` > Fission Product Retention): the Doppler sweep runs over fuel temperatures of 600 to 1300 C, which brackets the 1,140-1,240 C peak fuel temperature that `02-fuel.md` gives, and the coefficient is quoted between 900 and 1,240 C
  + the set gives no average fuel temperature, so 900 C is the sweep's own stated lower reference, an assumption and not a document figure
+ decision 2026-11-23 (agent's call, within the repository): keep the OpenMC input scripts under a new `vhtr/calc/` directory with no package added and no markdown file in it; the checks read only markdown and SVG (`__tests__/helpers.ts`)
  + every script there, `install.sh` included, stays non-executable and is run as `bash vhtr/calc/install.sh`, because the test `keeps the merge script the only executable it ships` in `__tests__/structure.test.ts` fails test-jest if any file other than `sh/dash-baseline.sh`, `sh/lint.sh` and `sh/git/merge-main.sh` has an executable bit
+ decision 2026-11-23 (agent's call, within the host's disk): install route is a Python venv under the scratchpad with `pip install openmc` first, then conda or micromamba, then a source build; the ENDF/B-VIII.0 HDF5 library comes from the OpenMC data downloads; disk budget 5 GB; stop after two failed routes
  + the working install commands are kept as `vhtr/calc/install.sh`, so [Check the VHTR full-core k-effective and burnup with OpenMC](?nt_ref=check-the-vhtr-full-core-k-effective-and-burnup-with-openmc) can reinstall if the scratchpad is wiped


### Check the VHTR full-core k-effective and burnup with OpenMC [](?tokens_estimated=26.0)

The VHTR sets its beginning-of-life k-effective target at 1.05 or more (`vhtr/design/04-neutronics.md` > k-effective and Criticality) and a 12-month cycle, and neither is calculated. This story models the annular core and the cycle once the lattice result exists.

#### Tasks

+ [ ] read the compact volume fractions at C/U 100, 125 and 150 from the [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc) results, and confirm the heavy-metal inventory arithmetic above (about 12.2 tHM x f_c)
+ [ ] model the annulus, inner and outer reflectors and the B4C rods in the inner reflector at the stated dimensions
+ [ ] compute beginning-of-life k-effective and compare it with the 1.05 target, at each of the three base f_c values and the three sensitivity values
+ [ ] compute shutdown margin with all rods in and the worst rod stuck out, and cold shutdown margin, against the 1% and 8-10% criteria
+ [ ] compute xenon equilibrium worth and compare it with ~3-5% dk/k (`00-summary.md` > Neutronics)
+ [ ] compute the heavy-metal inventory and the specific power it implies at 100 MW(th), and record it against the 20 MW(th)/tHM assumption
+ [ ] compute the burnup reactivity swing and discharge burnup over the cycle under the multi-batch decision above, and compare them with ~3-6% dk/k, the 80-100 GWd/tHM target and the 12-month claim
+ [ ] record results beside the estimates in `04-neutronics.md` and `00-summary.md`, with inputs and derivation
+ [ ] run `pnpm run lint` and `pnpm run test-jest`, then re-read each edited section in full

#### Background

+ PATTERNS.md: none
+ builds on: the unit-cell model and results of [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ depends on: [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ evidence (measured): core dimensions are in `vhtr/design/00-summary.md` > Core: inner reflector radius 0.8 m, fuel annulus 1.0 m, outer reflector 0.5 m, active height ~3.0 m at 100 MW(th)
+ evidence (measured): the control rod count and the number of fuel columns are open questions in `03-core.md`, so the model needs a stated choice
+ evidence (measured): `04-neutronics.md` > Confirming the 12-Month Cycle argues that 3-batch management gives ~22 GWd/tHM at 20 MW(th)/tHM and that 80-100 GWd/tHM likely needs 6-10 batches, 10 reaching 73 GWd/tHM at that specific power and 80 or more at a slightly higher one, so a single-batch depletion cannot test the claim
+ evidence (measured): the pass criteria are in `04-neutronics.md` > Control Rod System: shutdown margin of at least 1% with the worst rod stuck out, and cold shutdown of about 8-10%
+ evidence (inferred by arithmetic from the set): the fuel annulus volume is pi x (1.8^2 - 0.8^2) x 3.0, about 24.5 m3, and `00-summary.md` > Core gives ~4 MW(th)/m3 over it, which matches 100 MW(th); a compact holds 3.0 g U in 6.0 cc (`02-fuel.md`), so the heavy-metal inventory is about 12.2 tHM times the compact volume fraction f_c of the annulus
  + the specific power is then about 8.2 / f_c MW(th)/tHM, and the 20 MW(th)/tHM of `04-neutronics.md` > Confirming the 12-Month Cycle needs f_c of about 0.41
  + no document fixes f_c (`03-core.md` leaves channel counts and diameters open), so it is the input that decides specific power, discharge burnup and whether the 6-batch base case holds
+ decision 2026-11-23 (agent's call, within the inputs above): f_c is derived from the documents and not assumed; the base values are the compact volume fractions that [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc) records at C/U 100, 125 and 150, the block row of 100-150 being a range and not a point
  + all three base cases are run and reported side by side, so specific power (8.2 / f_c MW(th)/tHM), discharge burnup and the 12-month verdict each carry a range; the headline uses the C/U 125 case, the midpoint, and states whether the verdict differs at 100 and 150
  + sensitivity cases at f_c = 0.15, 0.24 and 0.30 are labelled assumptions, none sourced from the set; the 0.24 point is an unverified recollection of heritage prismatic-block hole counts, and is dropped if the first task cannot support it
  + each case reports specific power, discharge burnup and the 12-month claim, so the dependence on f_c is shown and not hidden
+ decision 2026-11-23 (agent's call, within `00-summary.md` > Core): model the core as concentric cylindrical rings with the fuel annulus homogenised from the lattice result at the 35% packing and each base f_c, and choose a reference rod count in the inner reflector, labelled an assumption and reported with its worth per rod
+ decision 2026-11-23 (agent's call, within `04-neutronics.md` > Confirming the 12-Month Cycle): burnup is an equilibrium multi-batch depletion with 6 batches as the base case and 10 as a sensitivity, using the ENDF/B-VIII.0 depletion chain that matches the cross-section library recorded by [Check the VHTR unit-cell neutronics with OpenMC](?nt_ref=check-the-vhtr-unit-cell-neutronics-with-openmc)
+ decision 2026-11-23 (agent's call, within `00-summary.md` > Drawn Case and Arrangement): the core power of 100 MW(th) is fixed, so the specific power is the output of the homogenised heavy-metal inventory and not an input
  + run the depletion at that computed specific power, and report the 20 MW(th)/tHM of `04-neutronics.md` > Confirming the 12-Month Cycle as a labelled sensitivity beside it
  + state the discharge burnup and the 12-month cycle claim at the computed figure first, since a mismatch with 20 changes both
