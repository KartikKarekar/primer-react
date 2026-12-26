# Work Order: Primer, Station 4 (Shared language)

_From inspection: `reports/2026-12-24-inspection.md` · Written: 2026-12-24_

Station 4 is yellow, so there are no reds. In this course copy you can do items 2 and 3 yourself. The others change Primer's public API or docs, so they would be proposals to its team.

## 🟡 Schedule (yellows)

### 1. Agree on a shared word list (done 2026-12-24)

- **Evidence:** [verified] secondary/default, warning/attention, pressed/active; danger, critical and error follow a pattern that no page explains as a whole
- **Started 2026-12-24:** `WORD-LIST.md` covers secondary/default (accepted), danger, critical and error, warning/attention (keep both), and pressed/active/current
- **First move:** write one page that lists each idea, the word to use, and where a different word is deliberate
- **Needs a decision:** which word wins in each group
- **Done when:** the page exists and is linked from the contributor docs · **Effort:** S

### 2. Fix the ProgressBar typos (done 2026-12-24)

- **Evidence:** [verified] three misspelled color names in `ProgressBar.figma.tsx`
- **First move:** correct "emphasis" for green, orange and gray
- **Done when:** all eight colors point to a real token · **Effort:** S

### 3. Match Figma's names to the code

- **Evidence:** [verified] `secondary`, `invalid`, `Form.Validation`, capitalised Banner properties, mixed use of `?`
- **Done 2026-12-24:** `invalid` renamed to `error` on 12 TextInput and 6 Select variants, plus 7 captions. 60 placed copies stayed linked and the components look identical. Restore point: "Before renaming invalid to error on TextInput and Select"
- **Done 2026-12-24:** the IconButton, ProgressBar and Dialog Code Connect files point to this Figma file, and ProgressBar's now uses the public name `ProgressBar.Item`. Code Connect is still not published
- **Accepted 2026-12-24:** `secondary` stays on Figma's buttons, with a note in four component descriptions
- **Done 2026-12-24:** `Form.Validation` layers renamed to `FormControl.Validation` in TextInput, Select and Textarea (40 originals, 152 in placed copies). The TextInput, Textarea, Select, Autocomplete and FormControl Code Connect files use the new name and point to this Figma file. Restore point: "Before renaming Form.Validation to FormControl.Validation"
- **Done 2026-12-24:** Banner's seven properties renamed to match the code (`Icon` is now `leadingVisual`, `Small` is now `narrow?`), plus 15 captions. All 36 placed copies kept their settings. `Banner.figma.tsx` updated and pointed to this file. `dismissible?` / `onDismiss` accepted on the word list. Restore point: "Before renaming Banner properties"
- **Done 2026-12-24:** six centered Dialog sizes renamed so each name means the same width as in code, and position `full` is now `fullscreen`. All 20 placed copies unchanged. `Dialog.figma.tsx` now passes `width`. Restore point: "Before renaming Dialog sizes and fullscreen"
- **Done 2026-12-24:** seven stickers in the Dialog page's guide show the new names. They use Roboto Mono now, because SF Mono isn't available to the connection. Restore point: "Before updating the Dialog guide's size labels"
- **Done 2026-12-24:** state `active` is now `pressed` on ToggleSwitch (8 variants, 2 captions) and NavList's sub-item (1), and `current` on TreeView's parts (3). `TreeViewItem.figma.tsx` updated and pointed to this file. Restore point: "Before renaming active to pressed and current"
- **Done 2026-12-24:** the 14 capitalised properties Code Connect reads, and SelectPanel's message `type`, now `variant`. Seven Code Connect files updated. Restore point: "Before renaming capitalised properties read by Code Connect"
- **Done 2026-12-24:** RadioGroup's validation message uses the current FormControl.Validation. Lookups fixed for RadioGroup, Blankslate, Pagination and ProgressBar. Restore point: "Before swapping RadioGroup's validation message"
- **Done 2026-12-24:** 33 more Code Connect files linked to this Figma file, nine of them with fixes. The name check covers 50 of the 51 files
- **Done 2026-12-24:** every import line Code Connect suggests now works, and the check covers them
- **Done 2026-12-24:** `.github/workflows/check_figma_names.yml` runs the check on pull requests
- **Next move:** make the check required before merging, and publish Code Connect (see `scripts/README.md`)
- **Optional:** 29 capitalised properties on 13 components that Code Connect doesn't read
- **Careful:** Code Connect looks properties up by name. Change its files in the same pass, and save a version in Figma first
- **Done when:** the five traced components agree in all three places, or the difference is on the word list · **Effort:** M

### 4. Correct the docs (fixed here, ready to send)

- **Evidence:** [verified] "secondary" in the Button guidelines; two pages teaching deprecated props; Dismissible and Dismissable; Banner's `error` in the prop guide; `fg.warning` on the degraded experiences page; five token examples that don't exist
- **Done 2026-12-24:** the prop naming guide and three SegmentedControl stories are fixed in this fork. The corrections for primer.style are in `docs-corrections.md`, not sent
- **Done when:** every prop, value and token named on those pages exists and is current · **Effort:** S

### 5. Rename the remaining props that break the guide (for Primer's team)

- **Evidence:** [verified] `variant` for size on Heading, PageHeader.TitleArea and SelectPanel.Title; `variant` for appearance on UnderlineNav, Breadcrumbs and AvatarStack; `isSelected` on Token; `normal` on KeybindingHint
- **First move:** add the new prop next to the old one and mark the old one deprecated, as TextInput already did
- **Careful:** removing a prop breaks products that use it, so wait for a major version and ship a codemod
- **Done when:** the naming check reports no gaps outside deprecated props · **Effort:** L

### 6. Catch drift before merge (done 2026-12-24)

- **Evidence:** [verified] the prop check is not a merge gate; nothing compares Figma with code
- **First move:** run `NAMES-DEFAULTS` on changed components in CI, with today's 14 as known exceptions
- **Done 2026-12-24:** `scripts/check-prop-names.mts` runs `NAMES-DEFAULTS` on pull requests and fails on a new break. `known-prop-names.json` lists the 14 that existed
- **Written 2026-12-24, runs on pull requests:** `scripts/check-figma-names.mts` checks that Code Connect values exist in the code. It found four bad values: three ProgressBar typos and Dialog's `position="bottom"`. All are fixed. It now also checks the names Code Connect looks up against a list saved from Figma. The four older problems it found there are fixed, and it passes
- **Done when:** a new prop that breaks the guide fails the pull request · **Effort:** M

### 7. Fix the two mismatches from the re-inspection

- **Found 2026-12-24:** Figma's SegmentedControl button says `leadingIcon?` where code says `leadingVisual`. StateLabel says `normal` where code says `medium`. See `reports/2026-12-24-reinspection.md`
- **Still open 2026-12-24, second re-inspection:** neither is renamed, and StateLabel's `status` isn't on the word list
- **Also found then:** ToggleSwitch says `label position` where code says `statusLabelPosition`. Token says `selected?` where code says `isSelected`, and one of its properties is named `❌ remove?`
- **Done when:** both use the code's name in Figma and in Code Connect, and StateLabel's `status` is in the word list

## Cadence

- Re-inspect: 2027-03-24
- Yesterday's Station 1 work order is still open: `work-orders/2026-12-23-work-order.md`
- Re-inspected 2026-12-24, second time: 7/10, no change. See `reports/2026-12-24-stations-4-and-6-reinspection.md`
