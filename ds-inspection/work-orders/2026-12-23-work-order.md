# Work Order: Primer

_From inspection: `reports/2026-12-23-inspection.md` · Written: 2026-12-23_

Station 1 is yellow, so there are no reds. Items are in suggested order. In this course copy you can practise 1, 3 and 4 on your own Figma file; the others would be proposals to Primer's team.

## 🟡 Schedule (yellows)

### 1. Re-sync Figma's color and shadow variables

- **Evidence:** [verified] 305 missing, 75 with different values
- **Scope:** functional and component tiers only; the 526 base colors compared already match
- **First move:** compare against `dist/figma/themes/*.json`, starting with the `fgColor` and `bgColor` groups
- **Done when:** `scripts/compare-figma-colors.py` reports 0 missing and 0 differing on a fresh export · **Effort:** M

### 2. Fix primary button contrast in the dark themes

- **Evidence:** [verified] white text is 3.61:1 on press and 4.08:1 on hover in dark
- **First move:** try darker hover and active backgrounds, since the current ones get lighter
- **Done when:** both states reach 4.5:1 in every theme · **Effort:** S, plus design review

### 3. Link Figma typography to the base tier

- **Evidence:** [verified] six base sizes missing; line heights are typed-in pixels
- **First move:** add the six base sizes and link the `text/*/size` variables to them
- **Needs a decision:** whether line heights follow the code's ratios or the 4px grid
- **Done when:** every text size links to a base size, and code and Figma agree on line height · **Effort:** M

### 4. Add the 11 missing size variables

- **Evidence:** [verified] four border widths, two focus outline values, five control values
- **Done when:** all 106 expected size variables exist in Figma · **Effort:** S

### 5. Correct the docs examples

- **Evidence:** [verified] nonexistent names on Token names and Migrating; a failing import on Theming; outdated Figma notes, including the reference to the Primer Primitives library
- **Done when:** every token named on those pages exists in the package · **Effort:** S

### 6. Document and use the motion and z-index tokens

- **Evidence:** [verified] no docs on the primitives pages; 0 uses of z-index tokens; 43 raw motion lines
- **First move:** write one docs page for each, then convert Tooltip as a pilot
- **Done when:** both are documented and new raw values are flagged by lint · **Effort:** M

### 7. Review the dark dimmed theme's contrast

- **Evidence:** [verified] 33 of the 52 pairs below target are in this theme
- **Needs a decision:** how much contrast a deliberately soft theme should give up
- **Done when:** text reaches 4.5:1 and focus 3:1, or the exception is documented · **Effort:** M

## 🔧 Access upgrades

- None needed for base colors: they can be read through Primer Web.

## Cadence

- Re-inspect: 2027-03-23
- Worth automating: the Figma comparison and the contrast check, both in `ds-inspection/scripts/`
