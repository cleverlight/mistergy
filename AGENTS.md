# AI Agent Guidelines

Instructions for AI assistants working on this repository.

**Workspace-wide rules** live in the active_development workspace `AGENTS.md` - story state machine, story tracking format, commit policy, git workflow, edit verification, the em dash and en dash ban. Read both: the workspace file defines the cross-project rules, this file documents what is different about this repository. Document conventions are in [`CODING_STANDARDS.md`](CODING_STANDARDS.md).

## What this repository is, and what it is not

Mistergy holds two theoretical engineering design programmes, written as markdown and SVG. See [`README.md`](README.md) for the index. [`landscape/`](landscape/timeline.md) holds the technology forecast that sets their context; it is neither a third programme nor a design.

It is the checks-only package described in the active_development workspace `AGENTS.md`; this file is authoritative on how far the checks reach, and the documents themselves cover everything they do not.

**`/prod-ready` has a real gate here**: it runs `lint` and `test-jest` and reports Playwright as skipped. `/push-prod` records the story done, commits, pushes to `staging` and runs `merge-main.sh`, but its deployment table gives mistergy `n/a` for both healthchecks and both Playwright suites, so a green `/push-prod` here means the tree shipped, never that anything was verified live, because nothing is live. Do not add an application, a dev server or a deploy target; do extend the checks.

`/fleet-check-updates` also has nothing to upgrade here, because there is no `check-updates` script, as the active_development workspace `AGENTS.md` says of dependency waves, `/dev-status` and `/open-dev`.

**The checks run with no dependencies, deliberately**, on Node's built-in `node:test` and `node:assert`, under the `test-jest` script name the workspace skills look up, and Node strips the TypeScript types without checking them. There is no lockfile and nothing to upgrade, so do not add a package to make a check easier; write it against the standard library. Type stripping sets the authoring rules: a relative import names its `.ts` extension, a type-only import uses `import type`, and there is no `enum`, `namespace` or parameter property. Nothing type-checks the suite, so a type mistake surfaces only when the check runs.

**Know exactly how far the checks reach**, because the gap between what they cover and what they appear to cover is where a false assurance would live:

| Checked mechanically | Still maintained only by reading |
|---|---|
| written arithmetic and targeted LCOE, facility-cost, optics, production-shortfall and chart-scale cases; named VHTR drawing cases, including shared vessel and building geometry, temperature ramp stops, cycle point numbers and selected labels | whether a figure traces to its summary page |
| relative links and heading anchors in design docs and reports, contained within this checkout | whether a number is the *right* number |
| British spelling, on a curated word list | whether a citation is real |
| a change in any file's em dash and en dash count | whether a diagram agrees with the prose |
| section numbering, indexing and structure | `vhtr/diagrams/HOUSE-STYLE.md` beyond the named drawing cases, and layout |

The right-hand column contains every rule that matters most. A green suite means the mechanical floor holds, not that a document is correct; the number discipline in `CODING_STANDARDS.md` is the rule this repository is built on.

`__tests__/maths.test.ts` reports checked arithmetic per design section, summary and the timeline, including zero-match sections. It applies one global minimum and requires at least one checked expression in each section it names as carrying arithmetic. It does not measure the proportion of quantitative claims covered. `__tests__/publication.test.ts` adds the named scenario and diagram checks; it does not validate a whole engineering model or establish that an input is correct.

## Git workflow

Before any push, check the Release lines on the [story board](docstech/users/cleverlight/todo.md) for an operator-only publication hold. While one stands, no agent pushes, whether by `git push`, `merge-main.sh` or `/push-prod`.

With no arguments, `sh/git/merge-main.sh` fetches all remotes, fast-forwards local `main` to local `staging` and pushes `main` to `origin`. Mistergy has no deployed app or database, so the script needs neither a staging healthcheck nor a production migration.

If the branches diverge, stop, preserve any commits unique to either branch and wait for the operator to realign `main` with `staging` before retrying.

Use `--help` or `-h` for usage and `--dry-run` to preview the operations. Both exit 0 without calling Git. The script checks the entire argument list first. Any unknown argument, even after a valid option, makes it exit 1 before calling Git.

## The two programmes

| Programme | Directory | Character |
|---|---|---|
| VHTR | [`vhtr/`](vhtr/README.md) | A preliminary reactor design with open fuel, transient and cost questions. |
| He-3 | [`he3/`](he3/README.md) | A negative production assessment and a proposed photonuclear instrument. |

**The two programmes are peers.** The He-3 production mission is closed. The [lithium-6 breeding comparison](he3/design/11-alternative-routes.md) considers separate targets outside the present VHTR design and retains the [proposed lithium limit for graphite](vhtr/design/06-materials.md#specification-low-lithium-nuclear-grade). The comparison is conditional. If you change either the comparison or the graphite proposal, check both programmes.

## Do not quietly make the He-3 programme sound better than it is

The feasibility assessment in [`he3/design/03-feasibility.md`](he3/design/03-feasibility.md) states its verdict in its opening headline: the production target is unreachable at the canonical conditional rate, even granting a working single-photon mechanism. Quote the verdict figure from there. The smaller shortfall it gives beside it is the optimistic case and is only ever quoted labelled as one. The "eight to nine orders of magnitude" found elsewhere in the set is a different comparison, the lithium-6 route against the laser route's canonical conditional rate, and is never the verdict. At a fixed array power the bound is energy conservation rather than engineering, and the conclusion was reached by working the arithmetic, not by taste.

An agent asked to "improve", "polish" or "expand" these documents will feel pressure to soften it, because the surrounding material is enthusiastic and the conclusion is not. Do not. If you think the assessment is wrong, say so with a number and a derivation, in the document, changing the verdict explicitly. Quietly warming the language is how a repository stops being trustworthy.

The same applies in reverse: the laser array, the coherent combining and the AI alignment control are genuinely good work with a real lineage, and the negative verdict on the nuclear endpoint is not a verdict on them. Do not let the assessment bleed into a general pessimism the evidence does not support.

## Diagrams

Read [`CODING_STANDARDS.md`](CODING_STANDARDS.md) > Diagrams, and the VHTR house style it names, before touching any drawing.

## Verification

Run `pnpm run lint` and `pnpm run test-jest`, then read. The suite catches a narrow band of mistakes and reading catches the rest, so neither substitutes for the other. Before handing back a change:

- Re-read the section you edited, in full, not just the diff.
- If you changed a number, grep the whole repository for that number and for the figures derived from it. The suite checks arithmetic a document writes out; it cannot tell you a figure is the wrong one.
- If you changed a heading or a filename, run the suite: `__tests__/links.test.ts` resolves every relative link and anchor.
- The suite compares each markdown and SVG file's count of em dashes, en dashes and their HTML entities with a baseline. An added glyph can hide behind a removed one in the same file, so read changed labels. The check covers only files outside the directories `__tests__/helpers.ts` excludes from discovery. `docstech/` is one of them, so a glyph written into the story board passes silently; the ban still applies there. Use a hyphen. Do not regenerate the baseline to silence the check: it records what predates the rule, and `sh/dash-baseline.sh` is for edits that legitimately move a count, not for new text.
- If you rendered a diagram to check it, delete the PNG afterwards per the workspace browser-snapshot rule.
