# Re-inspection Report: Primer, Station 4 (Shared language)

_Inspected: 2026-12-24, after the naming fixes · Technician: Claude Code (Opus 5.6) · Previous inspection: `2026-12-24-inspection.md`, 7/10_

## The short version

**Station 4: 7/10, still yellow, now one step from green.** The five components traced first now agree, apart from differences recorded in the word list. A fresh trace of six others found two more mismatches. The new checks work, but they aren't on `main` yet, and the live docs still have the same mistakes.

The same person made the fixes and scored them, so the fresh trace matters more than the first five.

## Evidence basis

| Asset | Access | What was swept                                                                                    |
| :---- | :----- | :------------------------------------------------------------------------------------------------ |
| Figma | live   | 285 component entries, 680 properties, 857 variable names                                         |
| Code  | live   | 1,725 documented props from 96 docs files, 51 Code Connect files, the CSS in `@primer/primitives` |
| Docs  | live   | 17 pages on primer.style, fetched again                                                           |

All findings are `[verified]`.

## What moved

| Checked                                      | First inspection | Now                                                            |
| :------------------------------------------- | :--------------- | :------------------------------------------------------------- |
| First five components that agree             | 1 of 5           | 5 of 5, with accepted differences on Button, Banner and Dialog |
| `invalid` as a validation value in Figma     | 18 variants      | 0                                                              |
| Figma properties starting with a capital     | 71               | 50                                                             |
| Code Connect files linked to this Figma file | Not counted      | 50 of 51                                                       |
| Code Connect values missing from the code    | 4                | 0 of 136                                                       |
| Files with props that break the naming guide | 14               | 14, now listed so new ones fail                                |
| Check on Figma names before merge            | None             | Works on pull request 1, not on `main` yet                     |
| Known mistakes on primer.style               | Present          | Still present                                                  |

## Fresh trace

| Component        | Agree? | Detail                                                                                                                                         |
| :--------------- | :----- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| Checkbox         | Yes    | `checked`, `indeterminate`, `disabled`                                                                                                         |
| Avatar           | Yes    | `size`, `square`                                                                                                                               |
| InlineMessage    | Yes    | Same four variants and two sizes                                                                                                               |
| Link             | Partly | `inline` and `muted` match. Figma's `bold` and `size` have no prop in code                                                                     |
| SegmentedControl | No     | Figma's button says `leadingIcon?`. Code says `leadingVisual` and has deprecated `leadingIcon`                                                 |
| StateLabel       | No     | Figma says `size=normal`, code says `medium`. Figma's `status=open` is `issueOpened` or `pullOpened` in code, which also has a separate `open` |

Code Connect translates SegmentedControl and StateLabel correctly, so copied code is right. The names people read still differ.

## Tokens

- 696 of 857 Figma variables match a CSS variable exactly. None differs only in spelling or word breaks.
- Of the other 161, 135 are parts of shadows, which CSS stores as one value.
- The last 26 include 11 old `diffBlob` names and 6 `space` names with no CSS variable of the same name.

## Still open

1. Merge pull request 1, and make the check required.
2. Rename `leadingIcon?` on SegmentedControl's button, and `normal` on StateLabel, in Figma. Add StateLabel's `status` to the word list.
3. Primer's team: the live docs, in `docs-corrections.md`, and the props that break the guide.
4. Optional: the other capitalised names, four words for the resting state, and two misspelled names (`IncativeMultiSelect`, `[Depreacted] Toast`).

**To reach green (8/10):** items 1 and 2. They put the check in force and clear the known mismatches.

- **Not inspected:** docs pages beyond the 17, Rails components and Octicons. Code Connect isn't published, so its output wasn't seen in Figma.
- **Deviations noted:** the accepted differences in `WORD-LIST.md`.
