# Primer design system inspection

_Status on 26 December 2026. This page is the starting point: read it first when coming back to this work._

This folder holds an inspection of Primer, GitHub's public design system. It checks how well three things agree: the Primer Web (Community) file in Figma, the `@primer/react` code, and the docs on primer.style. It is a course exercise on a personal fork, not work by Primer's own team.

## Where things stand

**Five of ten stations are inspected. Each scores 7/10, yellow.** There is no overall score, because the other five haven't been run.

|   # | Station                         | Status            | Score | Latest report                                                      |
| --: | :------------------------------ | :---------------- | ----: | :----------------------------------------------------------------- |
|   1 | Coverage & gaps                 | Inspected         |  7/10 | [23 December](reports/2026-12-23-inspection.md)                    |
|   2 | Best practices                  | Not started       |     – | –                                                                  |
|   3 | Accessibility                   | Not started       |     – | –                                                                  |
|   4 | Shared language                 | Inspected 3 times |  7/10 | [24 December](reports/2026-12-24-stations-4-and-6-reinspection.md) |
|   5 | Testing & validation            | Not started       |     – | –                                                                  |
|   6 | Orchestration                   | Inspected twice   |  7/10 | [24 December](reports/2026-12-24-stations-4-and-6-reinspection.md) |
|   7 | Governance & version control    | Skipped for now   |     – | –                                                                  |
|   8 | Feedback & adoption             | Skipped for now   |     – | –                                                                  |
|   9 | Machine-readable docs & context | Inspected         |  7/10 | [25 December](reports/2026-12-25-station-9-inspection.md)          |
|  10 | Agent access                    | Inspected         |  7/10 | [25 December](reports/2026-12-25-station-10-inspection.md)         |

A station turns green at 8/10. Station 6 started at 6/10 and moved up after fixes.

## What each station found

- **Station 1, Coverage & gaps:** the token structure is strong, but the Figma file was missing 305 color and shadow variables. Those gaps were closed by 24 December, and all 1,108 tokens in the installed package now match in nine themes. The station hasn't been scored again since.
- **Station 4, Shared language:** most names match. Several mismatches were fixed in Figma, and the accepted ones are in the [word list](WORD-LIST.md). A few remain, such as `leadingIcon?` on SegmentedControl and `normal` on StateLabel.
- **Station 6, Orchestration:** code and docs are well connected, and Figma was the weak link. Label, StateLabel and Button now match the code's sizes and text weights, apart from one known 1px difference, and Code Connect is published.
- **Station 9, Machine-readable docs:** AI tools can learn what a component is, but often not when to use it. A quarter of the prop descriptions on the public AI pages are cut off.
- **Station 10, Agent access:** AI tools can reach Primer through its server, but 26 of the 87 component names it lists return an empty error.

## What to do next

1. Make the Figma check required. The checks reach `main` with pull request 1, so this is what remains. Stations 4 and 6 both need it to turn green.
2. Rename the last mismatched Figma properties: item 7 in the [Station 4 work order](work-orders/2026-12-24-work-order.md).
3. Fix the form field labels and Textarea's placeholder: items 7 and 8 in the [Station 6 work order](work-orders/2026-12-24-station-6-work-order.md). Relinking old components was postponed, not dropped.
4. Repeat the build test with a fresh AI tool: item 5 in the [Station 10 work order](work-orders/2026-12-25-station-10-work-order.md).
5. Inspect Stations 2, 3 and 5. Station 3 would follow up the contrast problems that Station 1 found in the dark themes.

The reports suggest inspecting these stations again in late March 2027.

## What's in this folder

| File or folder                             | What it holds                                                          |
| :----------------------------------------- | :--------------------------------------------------------------------- |
| [GARAGE.md](GARAGE.md)                     | The setup: what is inspected, links to the Figma files, and versions   |
| [reports](reports)                         | One report per inspection, plus logs of the fixes                      |
| [work-orders](work-orders)                 | Open and finished tasks from each inspection                           |
| [WORD-LIST.md](WORD-LIST.md)               | Which words Figma, code and docs use, and the accepted differences     |
| [docs-corrections.md](docs-corrections.md) | Mistakes found on primer.style, not sent to Primer's team yet          |
| [component-docs](component-docs/README.md) | One page for each of 96 components, combining Figma, code and guidance |
| [scripts](scripts/README.md)               | Checks that compare Figma with the code, and how to run them           |
| [evidence](evidence)                       | Data saved from Figma, which the checks read                           |

The [knowledge-mcp](../knowledge-mcp/README.md) folder, next to this one, lets AI tools search and quote these documents.

## Keeping this page current

After each inspection, update the date, the table and the next steps here. Add new scores without changing the dated reports, because they record one moment in time.
