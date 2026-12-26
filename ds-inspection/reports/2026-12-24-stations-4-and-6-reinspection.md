# Re-inspection Report: Primer, Stations 4 and 6

_Inspected: 2026-12-24 · Technician: Claude Code (Opus 5.6) · Previous: Station 4 in `2026-12-24-reinspection.md`, Station 6 in `2026-12-24-station-6-inspection.md`_

## The short version

**Station 4 stays at 7/10. Station 6 moves from 6/10 to 7/10.** Both are yellow.

Figma and code are much closer: every token matches, the Button and Label families have the right look, and Figma shows real React code. Two things hold both stations back. The checks that protect this work aren't on `main`, and a few names and form fields still disagree. Merge pull request 1 first, and make its check required.

The same technician made the fixes and scored them, so components not traced before were added to the sample.

## Inspection sheet

|   # | Station                      | Quality      | Light | Before |  Now |
| --: | :--------------------------- | :----------- | :---: | -----: | ---: |
|   1 | Coverage & gaps (2026-12-23) | Complete     |  🟡   |   7/10 |    – |
|   4 | Shared language              | Sound        |  🟡   |   7/10 | 7/10 |
|   6 | Orchestration                | Synchronized |  🟡   |   6/10 | 7/10 |

The other seven stations have not been inspected, so there is no overall score.

## Evidence basis

| Asset  | Access | What was read                                                                                                                 |
| :----- | :----- | :---------------------------------------------------------------------------------------------------------------------------- |
| Figma  | live   | 288 component entries, 560 properties on the 251 current ones, 1,166 variables in nine themes, every instance, published code |
| Code   | live   | Code Connect files, component types and CSS, and the four checks in `scripts/`                                                |
| Docs   | live   | 18 pages on primer.style                                                                                                      |
| GitHub | live   | Pull request 1, its checks, and the rules on `main`                                                                           |

All findings are `[verified]`. The lists the checks read were compared with the live file: tokens and sizes are identical.

## Fresh trace

| Component    | Names agree? | Detail                                                                                                     |
| :----------- | :----------- | :--------------------------------------------------------------------------------------------------------- |
| CounterLabel | Yes          | `variant` primary, secondary                                                                               |
| Spinner      | Yes          | `size`, and the same 16, 32 and 64px                                                                       |
| Pagination   | Yes          | `showPages`, `pageCount`, `currentPage`                                                                    |
| ToggleSwitch | Partly       | `size`, `checked` and heights match. Figma's `label position` is `statusLabelPosition` in code             |
| Textarea     | Partly       | `contrast` and the validation values match, but the published code is wrong (see Station 6)                |
| Token        | Partly       | Sizes and heights match. Figma's `selected?` is `isSelected` in code, and a property is named `❌ remove?` |

## Station records

### Station 4 — Shared language: YELLOW (7/10)

- **Better:** Figma has no `invalid` or `active` options left. No value in Code Connect is missing from the code. 14 of 96 components break the prop naming guide, all known, none new
- **Still open from last time:** SegmentedControl's button says `leadingIcon?`, StateLabel says `normal`, and StateLabel's `status` isn't on the word list
- **Not enforced:** the naming checks pass on pull request 1, but aren't on `main`, and `main` has no required checks
- **In Figma:** 49 properties on current components start with a capital, mostly internal or unmapped. The resting state has four names (`rest`, `rest (default)`, `default`, `Default`). `IncativeMultiSelect` and `[Depreacted] Toast` are still misspelled
- **In the docs:** the mistakes in `docs-corrections.md` are still live on the six pages. They haven't been sent
- **First move:** rename the two Figma properties and finish the word list (item 7)

### Station 6 — Orchestration: YELLOW (7/10)

- **Token diff:** all 1,108 tokens in the installed package match in nine themes. Before: 24 different, 303 missing
- **Look:** 241 of 242 sizes and text settings match on seven components. The one difference is known
- **Code Connect:** published. The five newly traced components it covers show React code. Token has no mapping
- **Definition of done:** the pull request template and review list ask about Figma, on pull request 1
- **New, Textarea's code:** eight variants show no label, because they use a deleted `FormControl.Label`. Placeholder text appears as `value`
- **Instances of deleted components:** 356. Postponed by the file's owner, and logged as item 7
- **Checks read saved lists:** a change made only in Figma goes unnoticed until someone saves the lists again
- **Tokens behind:** this repo uses `@primer/primitives` 11.5.1. The latest is 11.10.1
- **First move:** merge pull request 1

## To reach green (8/10)

1. Merge pull request 1, and make its Figma check required. This helps both stations.
2. Station 4: finish item 7 in its work order.
3. Station 6: relink the 92 labels in TextInput, Select and Textarea, and fix Textarea's placeholder.

- **Not inspected:** TextInput's and Select's published code, Rails, iOS and Android, Octicons, and how Primer's own team works.
- **Deviations noted:** the accepted differences and code-only options in `WORD-LIST.md`.

## Next service

- Work orders: `work-orders/2026-12-24-work-order.md` (Station 4) and `work-orders/2026-12-24-station-6-work-order.md`
- Re-inspect by: 2027-03-24
