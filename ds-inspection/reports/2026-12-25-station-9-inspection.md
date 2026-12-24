# Inspection Report: Primer, Station 9

_Inspected: 2026-12-25 · Technician: Claude Code (Opus 5.6) · First inspection of this station_

## The short version

**Station 9 scores 7/10, yellow.** Primer has a real layer for AI tools: a page of plain text per component, a server that AI tools can ask, and docs shipped inside the package. AI tools can learn **what** a component is. They often can't learn **when** to use it, because a quarter of the published prop descriptions are cut off and the usage rules aren't on those pages.

Stations 7 and 8 were skipped at the owner's request, to come back to later.

## Inspection sheet

|   # | Station                                      | Quality      | Light | Score |
| --: | :------------------------------------------- | :----------- | :---: | ----: |
|   1 | Coverage & gaps (2026-12-23)                 | Complete     |  🟡   |  7/10 |
|   4 | Shared language (2026-12-24)                 | Sound        |  🟡   |  7/10 |
|   6 | Orchestration (2026-12-24)                   | Synchronized |  🟡   |  7/10 |
|   7 | Governance & version control                 | –            |   –   |   N/I |
|   8 | Feedback & adoption                          | –            |   –   |   N/I |
|   9 | Machine-readable docs & context (2026-12-25) | AI-Ready     |  🟡   |  7/10 |

Stations 2, 3, 5 and 10 have not been inspected either, so there is no overall score.

## Evidence basis

| Asset     | Access | What was read                                                                                                 |
| :-------- | :----- | :------------------------------------------------------------------------------------------------------------ |
| Code      | live   | 96 component description files, the data built from them, the build scripts and the AI server's source        |
| Docs      | live   | The AI page and guidelines address of all 94 component names on primer.style, and five overview pages in full |
| AI server | live   | `primer` tools: 11 components, two usage lookups, one accessibility lookup, one token search                  |
| Figma     | live   | Descriptions on 155 current public components, and on all variables                                           |

All findings are `[verified]`.

## Station record

### Station 9 — Machine-readable docs & context: YELLOW (7/10)

#### What works

- **Made from source:** all 96 description files build into one data file with 1,725 props. 156 (9%) have no description, mostly `ref`, `children` and `as`
- **Kept in check:** `npm run lint:docs` runs on pull requests. It lists 275 known findings and 0 new
- **AI pages:** 61 of 94 component names have an `llms.txt` page with props and examples. Many of the other 33 are old, experimental or internal
- **Shipped with the package:** `docs/AGENTS.md` tells AI tools where to find props and examples for the installed version
- **Tokens:** published as CSS variables and JSON

#### What doesn't

- **Descriptions are cut off:** 285 of 1,121 on the public AI pages (25%) stop mid-sentence with "...". Button's `disabled` ends at "Avoid disabling buttons because it will make them inaccessible to users who rely on keyboard navigati...". The packaged docs script doesn't shorten them
- **Usage rules are missing from the AI pages:** none of the 61 links to its guidelines. The description format has no field for when to use a component, or when not to
- **29 of the 61 have no separate guidelines page:** FormControl, Checkbox, Label and StateLabel are among them
- **The AI server can give a wrong answer:** for a component without that page it says there are no usage guidelines. Checkbox and Radio do have best practices, on their overview pages
- **No index:** `primer.style/llms.txt` doesn't exist, so an AI tool without the server has no list to start from
- **Figma:** 69 of 155 current public components have no description, including Banner and ActionList. Only 2 variables have one

#### The build test

- A settings form was written from the AI server's answers: 10 components, one error state and four tokens
- **Result:** no type errors, no invented props, and all four tokens exist. A deliberate mistake was caught, so the check works
- **Where the docs left a guess:** Select's option group has no props listed ("No props documented."), so its `label` came from an example. The order of the form's buttons came from Button's guidelines, not its AI page
- **Limit:** the technician already knew this code, and the form was type-checked but not opened in a browser. The test needs repeating by an AI tool starting fresh

- **Not inspected:** the docs website's own code, Rails, iOS and Android docs, the accuracy of each description, and the packaged docs after a full build
- **First move:** repeat the build test with a fresh AI tool

## Next service

- Work order: `work-orders/2026-12-25-station-9-work-order.md`
- Skipped for now: Station 7 (governance and version control) and Station 8 (feedback and adoption)
- Re-inspect by: 2027-03-25
