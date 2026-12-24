# Inspection Report: Primer, Station 6 (Orchestration)

_Inspected: 2026-12-24 · Technician: Claude Code (Opus 5.6) · Previous inspection of this station: none_
_Vehicle profile: `ds-inspection/GARAGE.md`_

## The short version

Code and docs are well connected. Figma is the loose leg. Tokens start in one package that makes both the CSS and a set of Figma files, and the docs site shows current props. But nothing carries a component change into Figma, and nothing notices when it's missed. The first thing to do is put Figma into the written definition of done.

**Station 6: 6/10, yellow.** Three of ten stations have been run, so there is no overall score.

## Inspection sheet

|   # | Station                         | Quality      | Light | Score |
| --: | :------------------------------ | :----------- | :---: | ----: |
|   1 | Coverage & gaps (2026-12-23)    | Complete     |  🟡   |  7/10 |
|   2 | Best practices                  | Sound        |  N/I  |   N/I |
|   3 | Accessibility                   | Sound        |  N/I  |   N/I |
|   4 | Shared language (2026-12-24)    | Sound        |  🟡   |  7/10 |
|   5 | Testing & validation            | Sound        |  N/I  |   N/I |
|   6 | Orchestration                   | Synchronized |  🟡   |  6/10 |
|   7 | Governance & version control    | Extensible   |  N/I  |   N/I |
|   8 | Feedback & adoption             | Extensible   |  N/I  |   N/I |
|   9 | Machine-readable docs & context | AI-Ready     |  N/I  |   N/I |
|  10 | Agent access                    | AI-Ready     |  N/I  |   N/I |

**Lights:** 0 green · 3 yellow · 0 red · 7 not inspected

## Evidence basis

| Asset | Access | What was read                                                                         |
| :---- | :----- | :------------------------------------------------------------------------------------ |
| Figma | live   | Every variable in nine themes, 9,305 placed instances, layers of five components      |
| Code  | live   | `@primer/react` 38.50.0, `@primer/primitives` 11.5.1, workflows, 12 months of commits |
| Docs  | live   | 10 component pages on primer.style, and the live Storybook measured in a browser      |

All findings are `[verified]`. No one on Primer's team was interviewed. The Figma file is a community copy, changed during this course, so GitHub's internal library may be better connected than this.

## Station record

### Station 6 — Orchestration: YELLOW (6/10)

- **Diffed:** Button, Label, StateLabel and Banner (Figma, code), ten components (docs, code), all tokens
- **Evidence level:** live for all three

### Token diff

|                                | In code | Same value | Different | Missing in Figma |
| :----------------------------- | ------: | ---------: | --------: | ---------------: |
| Color and shadow (nine themes) |     969 |        653 |        24 |              292 |
| Size and space                 |     106 |         95 |         0 |               11 |

- **Names:** no shared name differs only in spelling or word breaks. Figma uses `/` where CSS uses `-`.
- **Used here:** no React stylesheet uses the 24 different ones. 36 of the missing ones are used: 35 Button keyboard hint colors and one draft border.
- **Missing in Figma:** mostly `display` (190), `buttonKeybindingHint` (35) and `label` (19).
- **Only in Figma:** 35 color and shadow variables, such as older `diffBlob` names.
- The color counts match those after the 23 December work, so nothing has drifted since. Before that work, 73 were different.
- 36 type variables exist twice in Figma. One copy belongs to a collection that is no longer listed.

### What is healthy

- **One source for tokens.** `@primer/primitives` builds the CSS and ready-made Figma files from the same data.
- **Docs match the code.** All 141 documented props on ten components are on their live pages. CI fails if docs data and TypeScript disagree.
- **Consumers get current code.** The published package is 38.50.0, the same as the repo. 16 changes are waiting for the next release.
- **Guidance is linked, not copied.** Primer's MCP server reads it from primer.style.

### Same component, different look

|                                        | Figma      | Live Storybook |
| :------------------------------------- | :--------- | :------------- |
| Label height, small and large          | 22, 26     | 20, 24         |
| Label text weight                      | 600        | 500            |
| StateLabel small, height and text      | 28, 14px   | 24, 12px       |
| StateLabel medium, height              | 32         | 32             |
| Button height, small, medium and large | 28, 32, 40 | 28, 32, 40     |
| Button text weight                     | 600        | 500            |

### How changes travel

- **Code to Figma has no path.** In 12 months, 242 commits touched component code. 101 also touched stories, 67 the docs data, and 1 a Code Connect file. Not every change needs a Figma update, but nothing asks.
- **A change that got lost:** StateLabel gained `archived` on 2026-03-30 (#7686). Code, docs, tests and Code Connect were updated. Figma has no `archived`, so the mapping pointed at nothing.
- **A recent one:** Label gained a button form with hover and pressed styles on 2026-12-14 (#9090). Figma's Label has no such states.
- **The written workflow leaves Figma out.** Neither the pull request template nor the contributor guide mentions it. The guide also tells people to add docs pages in a `docs/` folder that no longer exists.

### What notices drift

- Docs against code: yes, on every pull request.
- Names in Code Connect against Figma: only on pull request 1 of this fork, and from a saved list.
- Token values, sizes and missing variants against Figma: nothing.
- Code Connect covers 51 of 82 current component folders. It is not published for this Figma file.

### Smaller findings

- At least 217 of 9,305 instances in Figma point to deleted components, such as `FormControl.Label` (107). They no longer get updates.
- This repo locks tokens at 11.5.1. The latest is 11.10.1. Between them, one shared value changed in the main light and dark themes.

---

- **Not inspected:** iOS and Android tokens, GitHub's internal Figma library, how Primer's designers and engineers work together, the other components' looks, and SegmentedControl's (its example did not load).
- **Deviations noted:** the accepted naming differences in `WORD-LIST.md`. Whether Button's heavier label in Figma is deliberate is still undecided from 23 December.
- **First move:** add Figma to the definition of done (work order item 1).

## Related course lessons

- [Station 6: Orchestration](https://learn.bradfrost.com/lessons/76552067) (AI and Design Systems, paid course): where drift between Figma, code and docs comes from.
- [Figma Console MCP Code To Design - Fixing Drift](https://learn.bradfrost.com/lessons/73074967) (same course): code is right and Figma has drifted, as with Label here.

## Next service

- Work order: `ds-inspection/work-orders/2026-12-24-station-6-work-order.md`
- Re-inspect by: 2027-03-24
