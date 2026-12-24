# Figma, code and docs naming log

_24 Dec 2026. Figma: Primer Web (Community). Code: `@primer/react` 38.50.0. Station 4 (shared language). Code was the source of truth, so names were changed in Figma. No React component code changed._

Findings are in `2026-12-24-inspection.md`, open work in `../work-orders/2026-12-24-work-order.md`, and agreed words in `../WORD-LIST.md`.

## Result

| Component                       | Before                                  | After                                   |
| :------------------------------ | :-------------------------------------- | :-------------------------------------- |
| TextInput, Select               | Figma `invalid`, code `error`           | `error` in both                         |
| Button family                   | Figma `secondary`, code `default`       | Accepted difference, explained in Figma |
| TextInput, Select, Textarea     | Layer `Form.Validation`                 | `FormControl.Validation`                |
| Banner                          | Seven capitalised properties            | Named after the code                    |
| Dialog                          | Centered sizes one step wider than code | Each name means the same width          |
| ToggleSwitch, NavList, TreeView | State `active` had two meanings         | `pressed` or `current`                  |

## Steps in Figma

Each step has a restore point in Figma's version history. Restoring one also undoes every later step.

| Step                | What changed                                                                                                                                                                                    | Check                                                  | Restore point                                                   |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------- | :-------------------------------------------------------------- |
| 1. Problem words    | `invalid` to `error` on 12 TextInput and 6 Select variants; 7 captions                                                                                                                          | Images identical; 60 placed copies linked              | Before renaming invalid to error on TextInput and Select        |
| 2. Button wording   | One line added to the descriptions of Button, LoadingButton, IconButton and ButtonGroup                                                                                                         | Descriptions read back                                 | Before adding the secondary/default note to button descriptions |
| 3. Validation layer | 40 layers renamed, plus 96 in Select's sample copies that had the old name pinned                                                                                                               | Images identical, taken before the 96; links intact    | Before renaming Form.Validation to FormControl.Validation       |
| 4. Banner           | `Variant`, `Title?`, `PrimaryAction?`, `SecondaryAction?` and `Dismissible?` to lowercase first letters; `Icon` to `leadingVisual`; `Small` to `narrow?`; 15 captions                           | Images identical; 36 placed copies kept their settings | Before renaming Banner properties                               |
| 5. Banner caption   | The `critical` row said "dismissible?: false" but shows a close button; now "true"                                                                                                              | Matched to its row                                     | Same as step 4                                                  |
| 6. Dialog           | Centered `small`, `medium`, `large`, `xlarge` to `medium`, `large`, `xlarge`, `960px`; portrait sizes up one step; position `full` to `fullscreen`; 7 captions; widths added to the description | Images identical; 20 placed copies unchanged           | Before renaming Dialog sizes and fullscreen                     |
| 7. Active           | State `active` to `pressed` on ToggleSwitch (8 variants) and NavList sub-item (1), and to `current` on TreeView parts (3); 2 captions                                                           | Images identical; 79 placed copies unchanged           | Before renaming active to pressed and current                   |

## Code changes

Only Code Connect files (`*.figma.tsx`) in `packages/react/src`:

| File                              | What changed                                                                  |
| :-------------------------------- | :---------------------------------------------------------------------------- |
| ProgressBar                       | Three misspelled colors ("emphasis"); uses the public name `ProgressBar.Item` |
| Dialog                            | `bottom` and `fullscreen` apply to narrow screens; passes `width`             |
| Banner                            | New property names; `leadingVisual` instead of the deprecated `icon`          |
| Select                            | New layer name; stray comma removed from the example                          |
| TextInput, Textarea, Autocomplete | New layer name                                                                |
| IconButton, FormControl           | Link only                                                                     |
| TreeViewItem                      | Looks up `current` instead of `active`                                        |

All ten now link to the Primer Web (Community) file instead of GitHub's. `Button.figma.tsx` belongs to the 23 December work.

## Decisions

- **Keep `secondary` in Figma.** It shows importance next to "primary", and Code Connect translates it to `default`.
- **Keep `danger`, `critical` and `error`.** They do different jobs.
- **Rename Dialog's sizes instead of translating them.** The same word was valid in both places but meant a different width, so nothing would warn anyone.
- **Keep `dismissible?` in Figma and `onDismiss` in code.** One is a switch, the other an action.

- **Keep `warning` and `attention`.** Messages say `warning`, colors say `attention`. Nothing renamed.
- **Keep `pressed` in Figma and `active` in tokens and CSS.** They mean the same moment. Figma's three uses of `active` as a state were renamed.

## Corrections along the way

- The first report said nothing explains when to use each problem word. The docs do define `critical`; the report was corrected.
- The report said NavList's `active` meant the current item. Its color shows it means pressed; the report was corrected.
- The first Dialog `bottom` fix passed the linter and parser but would have generated broken code. Found by reading the output, and replaced.

## Checks

- `scripts/check-figma-names.mts` compares Code Connect values with the code. It found four bad values and now passes. It is not in CI, and does not read Figma or check layer names.
- Linting and Code Connect's parser pass on the changed files. The type check has one error outside them: `@primer/doc-gen` is not built on this machine.
- Generated code was tested with sample values, not in Figma.

## Still open

- Seven labels in the Dialog page's guide show the old names. They use SF Mono, which the Figma connection doesn't have, so they need changing by hand.
- Dialog's overview has two sizes in its first row, labelled "medium (right: small)", for the same reason.
- SelectPanel's messages use `type` in Figma and `variant` in code.
- Capitalised properties on other components.
- Docs corrections, which only Primer's team can publish.
- Code Connect and the Figma library are not published. Most other Code Connect files still link to GitHub's file.
