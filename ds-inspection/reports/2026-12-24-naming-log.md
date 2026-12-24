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

| Step                               | What changed                                                                                                                                                                                                                                                                                                                                                  | Check                                                                                                                                   | Restore point                                                   |
| :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| 1. Problem words                   | `invalid` to `error` on 12 TextInput and 6 Select variants; 7 captions                                                                                                                                                                                                                                                                                        | Images identical; 60 placed copies linked                                                                                               | Before renaming invalid to error on TextInput and Select        |
| 2. Button wording                  | One line added to the descriptions of Button, LoadingButton, IconButton and ButtonGroup                                                                                                                                                                                                                                                                       | Descriptions read back                                                                                                                  | Before adding the secondary/default note to button descriptions |
| 3. Validation layer                | 40 layers renamed, plus 96 in Select's sample copies that had the old name pinned                                                                                                                                                                                                                                                                             | Images identical, taken before the 96; links intact                                                                                     | Before renaming Form.Validation to FormControl.Validation       |
| 4. Banner                          | `Variant`, `Title?`, `PrimaryAction?`, `SecondaryAction?` and `Dismissible?` to lowercase first letters; `Icon` to `leadingVisual`; `Small` to `narrow?`; 15 captions                                                                                                                                                                                         | Images identical; 36 placed copies kept their settings                                                                                  | Before renaming Banner properties                               |
| 5. Banner caption                  | The `critical` row said "dismissible?: false" but shows a close button; now "true"                                                                                                                                                                                                                                                                            | Matched to its row                                                                                                                      | Same as step 4                                                  |
| 6. Dialog                          | Centered `small`, `medium`, `large`, `xlarge` to `medium`, `large`, `xlarge`, `960px`; portrait sizes up one step; position `full` to `fullscreen`; 7 captions; widths added to the description                                                                                                                                                               | Images identical; 20 placed copies unchanged                                                                                            | Before renaming Dialog sizes and fullscreen                     |
| 7. Active                          | State `active` to `pressed` on ToggleSwitch (8 variants) and NavList sub-item (1), and to `current` on TreeView parts (3); 2 captions                                                                                                                                                                                                                         | Images identical; 79 placed copies unchanged                                                                                            | Before renaming active to pressed and current                   |
| 8. Capitalised names               | 14 properties read by Code Connect: RadioGroup and CheckboxGroup (`label?`, `caption?`, `validation?`), Blankslate (`primaryAction?`, `secondaryAction?`), Pagination (`currentPage`, `pageCount`), PageHeader (`titleSize`), Tooltip (`text`), TreeView.Item (`type`), FormControl.Validation (`validationMessage`). SelectPanel message `type` to `variant` | Images identical; 53 placed copies unchanged                                                                                            | Before renaming capitalised properties read by Code Connect     |
| 9. RadioGroup's validation message | Swapped from a deleted component to the current FormControl.Validation (`error`)                                                                                                                                                                                                                                                                              | Images of RadioGroup and its placed copy identical; the `validation?` switch works on a test copy; the message is 131px wide, was 126px | Before swapping RadioGroup's validation message                 |
| 10. Dialog guide labels            | Seven stickers show the new size names and `fullscreen`, in Roboto Mono                                                                                                                                                                                                                                                                                       | Read back and checked by eye against the widths beside them                                                                             | Before updating the Dialog guide's size labels                  |

## Code changes

Only Code Connect files (`*.figma.tsx`) in `packages/react/src`:

| File                                                                   | What changed                                                                                                                                                |
| :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ProgressBar                                                            | Three misspelled colors ("emphasis"); uses the public name `ProgressBar.Item`                                                                               |
| Dialog                                                                 | `bottom` and `fullscreen` apply to narrow screens; passes `width`                                                                                           |
| Banner                                                                 | New property names; `leadingVisual` instead of the deprecated `icon`                                                                                        |
| Select                                                                 | New layer name; stray comma removed from the example                                                                                                        |
| TextInput, Textarea, Autocomplete                                      | New layer name                                                                                                                                              |
| IconButton, FormControl                                                | Link only                                                                                                                                                   |
| TreeViewItem                                                           | Looks up `current` instead of `active`, and `type` instead of `Type`                                                                                        |
| RadioGroup, CheckboxGroup, Blankslate, Pagination, PageHeader, Tooltip | New property names                                                                                                                                          |
| RadioGroup                                                             | Reads the message and its error or success state from the current validation component                                                                      |
| Blankslate                                                             | Finds the visual for each size, so it's no longer left out                                                                                                  |
| Pagination, ProgressBar                                                | Removed `pageCount` 1, and `size` medium is now `default`, as in Figma                                                                                      |
| 24 more files                                                          | Linked to this Figma file, with no other change                                                                                                             |
| ActionList, Description                                                | Use the public name `ActionList`; two item types look up `leadingVisual/avatar`                                                                             |
| NavList, Radio                                                         | Sub-item text and the required setting are read from the right layers                                                                                       |
| SelectPanel, UnderlinePanels, CounterLabel                             | Link to the right component; CounterLabel's address had a typo                                                                                              |
| SegmentedControl, StateLabel                                           | Both button layer names are found; `normal` instead of `medium`, and `archived` removed                                                                     |
| 32 files, and `figma.config.json`                                      | Import components by name from the public entry points, so the suggested import works. Experimental and deprecated paths are matched before the general one |

50 of the 51 files now link to the Primer Web (Community) file instead of GitHub's. `Button.figma.tsx` belongs to the 23 December work.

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
- Renaming FormControl.Validation's property would have broken RadioGroup's lookup, because it uses an older component. The new name check found it before the commit.

- The import problem was first counted as 27 components. Checking against the package's exports found more: six experimental ones with the wrong path, and a malformed `ActionList.Description` import. TabNav, one of the 27, is only in `@primer/react/deprecated`.

## Checks

- `scripts/check-figma-names.mts` compares Code Connect values with the code. It found four bad values and now passes. It also checks 539 property and layer names against `evidence/figma-names.json`, a list saved from Figma. It found four older problems there, now fixed, and passes. It also checks that every import line Code Connect suggests works. The workflow `check_figma_names.yml` runs it on pull requests, with `check-prop-names.mts`, which fails on a new prop that breaks the naming guide. The list has to be exported again after Figma changes.
- Linting and Code Connect's parser pass on the changed files. The type check has one error outside them: `@primer/doc-gen` is not built on this machine.
- Every option used by the 50 Code Connect files linked to this Figma file was compared with the `*.docs.json` files. All are documented except `value` and `readOnly` on the text inputs and `style` on Heading, which are standard HTML attributes.
- Generated code was tested with sample values or read through, not seen in Figma.

## Still open

- Dialog's overview has two sizes in its first row, labelled "medium (right: small)", because the frames contain SF Mono text, which can't be moved without the font.
- The Dialog guide has a picture of an old size menu. It was out of date before this work.
- 29 capitalised properties on 13 components that Code Connect doesn't read. Optional. 20 on internal parts and 1 on a deprecated one are left alone.
- Corrections for primer.style are written in `docs-corrections.md`, not sent.
- Code Connect and the Figma library are not published.
- `Octicon.figma.tsx` still links to a separate icon file. A script generates it, so it was left alone and is not checked.
- In Figma, the inactive and loading single select items in ActionList keep their avatar hidden even when `leadingVisual?` is on.
