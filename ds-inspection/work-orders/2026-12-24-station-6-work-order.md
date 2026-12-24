# Work Order: Primer, Station 6 (Orchestration)

_From inspection: `reports/2026-12-24-station-6-inspection.md` · Written: 2026-12-24_

No reds. These are recommendations, in the order that helps most. All evidence is `[verified]`.

## Schedule (yellows)

### 1. Put Figma in the definition of done

- **Evidence:** the pull request template and contributor guide never mention Figma
- **First move:** add one line to the pull request template: "Figma updated, or not needed because…". Remove the old `docs/` instructions from the guide
- **Written 2026-12-24:** the pull request template has a Figma section, the review list asks about Figma, and the old `docs/` instructions are gone
- **Done when:** every component change says what happened in Figma · **Effort:** S

### 2. Make Label, StateLabel and Button look the same

- **Evidence:** Label is 2px taller and bolder in Figma. StateLabel's small size is 28px in Figma and 24px in code. Button's label is bolder in Figma
- **First move:** decide on Button's weight, then change Figma to match the code
- **Done 2026-12-24:** Label is 20px and 24px high in Figma, as in code (20 variants; 26 placed copies followed). Restore point: "Before matching Label and StateLabel to the code"
- **Done 2026-12-24, once SF Pro Text was installed:** Label, Button and LoadingButton text is Medium (500), and small StateLabel is 24px with 12px text and a 12px icon, as in code. Placed copies that had saved the old bold style were updated too. Restore points: "Before matching text weights and adding StateLabel statuses" and "Before matching LoadingButton text weight"
- **Done when:** heights, text sizes and weights match · **Effort:** S

### 3. Add what Figma is missing

- **Evidence:** StateLabel has no `archived`. Label has no button states
- **First move:** add `archived` in Figma and to its Code Connect file
- **Done 2026-12-24:** StateLabel has `archived`, `not planned` (`issueClosedNotPlanned` in code) and a new `alert` variant with `open`, `fixed`, `dismissed` and `closed`. That is 14 new variants, all mapped in Code Connect
- **Done 2026-12-24:** Button has a `link` style in six states. ActionList has `radio`, with a new `ActionList.Item/RadioSelect` component in 30 variants. Both are mapped in Code Connect. IconButton's `link` is recorded as code only. Restore point: "Before adding Button link and ActionList radio"
- **Recorded as code only:** Label's button states, StateLabel's plain `open` and `closed`, and UnderlineNav's `aria-current` values. See `WORD-LIST.md`
- **Done when:** both exist in Figma, or are recorded as code only · **Effort:** M

### 4. Compare Figma and code automatically

- **Evidence:** nothing checks token values, sizes or missing variants
- **First move:** extend the saved Figma list with values and variants, and compare it with the code on a schedule. Merge pull request 1 first
- **Built 2026-12-24:** `check-figma-tokens.mts` compares token values, and `check-figma-names.mts` now reports options missing in Figma. Known gaps when built: 309 tokens missing, 24 different, 16 options missing. After items 3 and 5, 8 options are left, all code only. Both run on pull requests
- **Added 2026-12-24:** `check-figma-sizes.mts` compares heights, corners, text sizes and weights of seven components with their CSS. One known difference: Button's `link` is 1px shorter in Figma. Its results match the live Storybook
- **Limit:** the checks read lists saved from Figma. A change made only in Figma shows up after the lists are saved again
- **Done when:** a changed token value or a new variant is reported without anyone looking · **Effort:** M

### 5. Load tokens into Figma from the package

- **Evidence:** the package ships Figma files, but this copy lacks 292 color and shadow tokens and has 24 different values
- **First move:** try importing one theme file into a copy of the library
- **Careful:** the import could overwrite this course's edits. Save a restore point first
- **Done 2026-12-24:** 309 variables added and 24 corrected, without importing a file, so nothing else was overwritten. They link to the base colors where Figma's base library has them. All 1,108 tokens match in all nine themes. Restore point: "Before adding missing tokens and StateLabel statuses"
- **Done when:** the token diff shows no different values · **Effort:** M

### 6. Publish Code Connect

- **Evidence:** the mappings are ready, but Figma shows none of them
- **First move:** create a Figma access token, then follow `scripts/README.md`
- **Done 2026-12-24:** the library and 125 mappings are published. Button (with `link`), LoadingButton, IconButton, ButtonGroup, Label, StateLabel and ActionList were read back from Figma and show their React code. Two list buttons were mapped for the first time: `ActionList/ActionButton` and `ActionList.Item/TrailingActionButton`
- **Limit:** IconButton and `ActionList.TrailingAction` show `icon={YourIcon}`, because the icons come from a library this course can't publish mappings to. Developers have to pick the icon
- **Done when:** a Button in Figma shows its React code · **Effort:** S

### 7. Relink instances of deleted components

- **Status: postponed 2026-12-24**, by the file's owner. Not started; nothing was changed in Figma
- **Evidence:** at least 217, including 107 of `FormControl.Label`
- **Counted again 2026-12-24:** 356 instances. The largest groups are `FormControl.Label` (107), LoadingButton (72) and DataTable's text cells (57). A second count, by layer name, found more labels inside placed copies, so count again before starting
- **Do these first:** 92 labels inside the main TextInput (54), Select (30) and Textarea (8) components. They affect published code: Textarea's eight variants with a deleted label show no label in Code Connect, and the two with the current one do. TextInput and Select probably have the same problem, but weren't checked
- **Can wait:** instances of components marked `[DEPRECATED]`
- **Before changing anything:** list what each instance should point to, get the list approved, and save a restore point
- **First move:** swap them to the current component, as was done for RadioGroup
- **Done when:** none are left on current pages · **Effort:** M

### 8. Fix Textarea's placeholder in Code Connect

- **Found 2026-12-24, in the re-inspection:** the placeholder variants show `value="Placeholder"`. The example should use the `placeholder` prop
- **Done when:** Figma shows `placeholder="…"` for those variants, after publishing again · **Effort:** S

## Cadence

- Re-inspect: 2027-03-24
- Stations 1 and 4 still have open items in their own work orders
- Re-inspected 2026-12-24: 7/10, was 6/10. See `reports/2026-12-24-stations-4-and-6-reinspection.md`
