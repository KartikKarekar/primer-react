# Inspection Report: Primer, Station 4 (Shared language)

_Inspected: 2026-12-24 · Technician: Claude Code (Opus 5.6) · Previous inspection: 2026-12-23 (Station 1)_
_Vehicle profile: `ds-inspection/GARAGE.md`_

## The short version

Primer mostly speaks one language. It has written naming rules for tokens and for props, and most names match across Figma, code and docs. The drift is in a few well-used words: Figma and the Button guidelines say "secondary" where code says `default`, and two form fields in Figma say "invalid" where code says `error`. Some rules also disagree with the system they describe. The first thing to do is agree on a short shared word list, starting with those two.

**Station 4: 7/10, yellow.** Two of ten stations have been run, so there is no overall score.

## Inspection sheet

|   # | Station                         | Quality      | Light | Score |
| --: | :------------------------------ | :----------- | :---: | ----: |
|   1 | Coverage & gaps (2026-12-23)    | Complete     |  🟡   |  7/10 |
|   2 | Best practices                  | Sound        |  N/I  |   N/I |
|   3 | Accessibility                   | Sound        |  N/I  |   N/I |
|   4 | Shared language                 | Sound        |  🟡   |  7/10 |
|   5 | Testing & validation            | Sound        |  N/I  |   N/I |
|   6 | Orchestration                   | Synchronized |  N/I  |   N/I |
|   7 | Governance & version control    | Extensible   |  N/I  |   N/I |
|   8 | Feedback & adoption             | Extensible   |  N/I  |   N/I |
|   9 | Machine-readable docs & context | AI-Ready     |  N/I  |   N/I |
|  10 | Agent access                    | AI-Ready     |  N/I  |   N/I |

**Lights:** 0 green · 2 yellow · 0 red · 8 not inspected

## Evidence basis

| Asset | Access | What was swept                                                                                                                     |
| :---- | :----- | :--------------------------------------------------------------------------------------------------------------------------------- |
| Figma | live   | 285 component entries, their properties and values, and all local variable names                                                   |
| Code  | live   | 1,725 documented props (414 names) from 96 docs files, with types read from TypeScript; 51 Code Connect files; 1,118 CSS variables |
| Docs  | live   | 21 component pages for 12 components, plus 5 general pages, on primer.style                                                        |

All findings are `[verified]`. The Figma file is a community copy, so GitHub's internal library may differ.

## Five components traced through all three

| Component | Figma                                                  | Code                                       | Docs                                                      | Agree?                                                              |
| :-------- | :----------------------------------------------------- | :----------------------------------------- | :-------------------------------------------------------- | :------------------------------------------------------------------ |
| Label     | `variant` (10 values), `size` small, large             | Same names and values                      | Same                                                      | Yes                                                                 |
| Button    | `variant=secondary`                                    | `variant="default"`                        | Overview says default; guidelines say secondary           | No                                                                  |
| Banner    | `Variant`, `Dismissible?`, `Small`                     | `variant`, `onDismiss`, no `small` prop    | "Dismissible" and "Dismissable" on the same page          | Partly                                                              |
| TextInput | `validation=invalid` (now `error`, fixed the same day) | `validationStatus="error"`                 | `error`                                                   | No when inspected                                                   |
| Dialog    | `size`, `position=full`                                | `width`, `height`, `position="fullscreen"` | Same as code, but calls width and height a "size variant" | No (fixed 2026-12-24; one `size` for `width` and `height` accepted) |

## Station records

### Station 4 — Shared language: YELLOW (7/10)

- **Swept:** all documented props, all Figma component properties, all token names, five components end to end
- **Evidence level:** live for all three

### What is healthy

- Token names have one documented scheme, and Figma and code follow it. Figma uses `/` where CSS uses `-`, which the docs allow. No shared name differs only by spelling or word breaks.
- Prop names have a written guide, `.agents/skills/style-guide/docs/component-prop-naming.md`.
- Primer has its own check for that guide. I ran it on 84 components: 68 pass, 14 break a rule and 2 need a reviewer.
- `loading`, `disabled`, `inactive`, `block` and `loadingAnnouncement` mean the same thing wherever they appear.
- Code Connect maps 138 Figma properties to a code prop of the same name, and 39 to a different one.

### Across the three assets

- **Secondary or default.** Figma's Button, IconButton and ButtonGroup say `secondary`. Code says `default`. The Button guidelines say "we use the secondary variant", while the overview page shows `variant="default"`. A developer who follows the guidelines and types `variant="secondary"` is using a value that doesn't exist. **Accepted 2026-12-24:** Figma keeps `secondary`; see `WORD-LIST.md`.
- **Four words for "something is wrong", but only one is a mismatch.** _Corrected after a closer look the same day; the first version said nothing explains the component words._ Three follow a pattern: `danger` for colors and destructive actions, `critical` for messages (Banner, InlineMessage; defined on the docs' notification messaging page), and `error` for form validation. `invalid` appears only in Figma's TextInput and Select (18 variants), where code, docs and Figma's own Textarea say `error`. No page explains the pattern as a whole. **Fixed 2026-12-24:** `invalid` is now `error` in this Figma file.
- **Warning or attention.** Banner and InlineMessage say `warning`; Label and the tokens say `attention`. **Not a mismatch, decided 2026-12-24:** messages say `warning`, colors say `attention`, and Figma and code agree on each component. Two exceptions: the token `control-borderColor-warning`, and the docs' degraded experiences page, which names `fg.warning`, a token that doesn't exist.
- **SelectPanel's `type`.** _Found later the same day._ Its messages use `type` in Figma and `variant` in code. **Fixed 2026-12-24.**
- **Pressed or active.** Figma has a `pressed` state on 11 component sets. No CSS variable uses that word; 64 end in `active`. In Figma, `active` means the current item in TreeView, but pressed in ToggleSwitch and NavList's sub-item. _Corrected after a closer look the same day; the first version said NavList's meant the current item._ **Fixed 2026-12-24:** those are now `pressed` and `current` in this Figma file; `active` stays in tokens and CSS.
- **Form.Validation.** That is the layer name on 192 instances in Figma's TextInput, Select and Textarea. The component is `FormControl.Validation` in Figma and in code. **Fixed 2026-12-24:** the layers now use the component's name.
- **Dialog sizes one step apart.** _Found later the same day._ Figma's centered dialogs used `small`, `medium`, `large` and `xlarge` for 320, 480, 640 and 960px. Code, docs and Figma's own side sheets use them for 296, 320, 480 and 640px. **Fixed 2026-12-24:** the centered sizes in this Figma file now match.

### In code

- **`variant` used for size.** The guide says not to. Heading, PageHeader.TitleArea and SelectPanel.Title still do, with no deprecation.
- **`variant` used for appearance.** UnderlineNav uses `'inset' | 'flush'`, which is the guide's own example of what to avoid. Breadcrumbs uses `'normal' | 'spacious'`, and AvatarStack `'cascade' | 'stack'`. Primer's check does not catch these.
- **Other size words.** KeybindingHint uses `normal` for its larger size. ProgressBar uses `barSize`, with `default` as the middle value.
- **Two names for one idea.** `count` on Button but `counter` on UnderlineNav; `block` on Button but `fullWidth` on SegmentedControl; `onClose` on Dialog but `onDismiss` on Banner; `loaderText` on TextInput, `loadingLabel` on ToggleSwitch and `loadingAnnouncement` on Button.
- **`onChange` has seven shapes** across eight components. Checkbox passes an event, ToggleSwitch a boolean, SegmentedControl an index.
- **`is` prefix.** Token has `isSelected`. DataTable's `isRowSelectable` is a function, so the rule does not apply.
- Of the 14 components that break a rule, 7 do so only through props or components that are already deprecated (or inherit one), such as `variant` on TextInput. That cleanup is under way.

**In Figma** (152 current sets, 499 properties)

- True/false properties end in `?` 135 times and don't 87 times.
- 68 properties start with a capital, including `Variant` and `Icon` on Banner. The rest use camelCase. **Fixed 2026-12-24** on Banner and on the eight components Code Connect reads. A later sweep counted 71.
- The resting state is `rest`, `rest (default)`, `default` or `Default`.
- Eight on/off properties use `on` and `off`; the others use `true` and `false`.
- Two names are misspelled: `IncativeMultiSelect` and `[Depreacted] Toast`.

### Tokens

- Figma still holds 11 old `diffBlob` names beside the new ones, such as `diffBlob/addition/bgColor/num` and `diffBlob/additionNum/bgColor`. No layer in this file uses the old ones, so they look safe to retire.
- 47 code syntax and terminal colors keep an older style (`color-prettylights-…`, `color-ansi-…`).
- Text sizes use `sm`, `md` and `lg` in the base tier (`base-text-size-md`) and `small`, `medium` and `large` everywhere else.
- Focus has both `focus-outline` and `outline-focus-width`.

### In the docs

- The rules sometimes disagree with the system. The Token names page lists five example names that don't exist as CSS variables, and the prop naming guide shows Banner with an `error` variant, where the real one is `critical`.
- The SegmentedControl page teaches `leadingIcon` and the StateLabel page teaches `variant="small"`. Both props are marked deprecated further down the same page.

### A bug found on the way

- `ProgressBar.figma.tsx` misspells "emphasis" for green, orange and gray (`success.empahsis`, `severe.empahsis`, `neutral.epmhasis`). Code copied from Figma for those three colors points to a color that doesn't exist. **Fixed 2026-12-24.**
- Found later the same day by the new check: `Dialog.figma.tsx` passes `position="bottom"`, but code only accepts `bottom` inside a responsive value such as `{narrow: 'bottom'}`. A type cast hid the mistake. **Fixed 2026-12-24.**

### Guardrails

- Docs and code are compared on every pull request (`lint:docs`), with 275 known exceptions.
- The prop naming check is not a merge gate. It runs nightly on up to five components, or on a pull request when someone starts it, and is rated a minor issue.
- Nothing compares Figma's names with the code.
- The prop naming guide sits in a folder for AI agents. I found no link to it from `contributor-docs`, so people may not know it exists.

- **Not inspected:** component pages beyond the 12 read, layer names beyond a count of default ones, Rails components, and Octicons.
- **Deviations noted:** `secondary` in Figma for `default` in code on buttons (accepted 2026-12-24); `/` in Figma and `-` in CSS; pixel sizes on Avatar; Label defaulting to `small`; Figma-only states such as `hover` and `focus`. ADR-026 already plans part renames, such as `Heading` to `Title` on Card and Blankslate.
- **First move:** agree on the shared word list (work order item 1).

## Related course lessons

- [Station 4: Shared Language](https://learn.bradfrost.com/lessons/76519839) (AI and Design Systems, paid course; enrollment required): covers props and names that disagree between components, as `count` and `counter` do here.
- [Linting Components with FigmaLint](https://learn.bradfrost.com/lessons/72507287) (AI and Design Systems, paid course; enrollment required): checks naming in Figma, the side that has no guardrail here. The demo includes GitHub Primer.

## Next service

- Work order: `ds-inspection/work-orders/2026-12-24-work-order.md`
- Evidence: `evidence/2026-12-24-prop-sweep.txt` and `evidence/2026-12-24-prop-naming-check.txt`
- Next: Station 6 (orchestration), which looks at how the three assets stay in sync
- Re-inspect by: 2027-03-24
