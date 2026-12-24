# Multi-Point Inspection Report: Primer

_Inspected: 2026-12-23 · Technician: Claude Code (Opus 5.6) · Previous inspection: first inspection_
_Vehicle profile: `ds-inspection/GARAGE.md` (checked in 2026-12-23)_

## The short version

Primer's token architecture is strong. It has three real tiers (base, functional, component), nine color themes, and no broken references in 1,954 source tokens. The docs' color values match the code exactly. The weak leg is the community Figma file: it lacks 305 of the 969 color and shadow variables the code package expects, and 75 of the 664 shared ones have a different value in at least one theme. Typography is the least aligned foundation, because Figma stores its own sizes and pixel line heights instead of linking to the base tokens. The base colors underneath do match the code, so the color drift is in the functional and component tiers. The first thing to do is re-sync the Figma variables from the file the token package already ships.

**Station 1: 7/10, yellow.** Only one of ten stations was run, so there is no overall score.

## Inspection sheet

|   # | Station                         | Quality      | Light | Score |
| --: | :------------------------------ | :----------- | :---: | ----: |
|   1 | Coverage & gaps                 | Complete     |  🟡   |  7/10 |
|   2 | Best practices                  | Sound        |  N/I  |   N/I |
|   3 | Accessibility                   | Sound        |  N/I  |   N/I |
|   4 | Shared language                 | Sound        |  N/I  |   N/I |
|   5 | Testing & validation            | Sound        |  N/I  |   N/I |
|   6 | Orchestration                   | Synchronized |  N/I  |   N/I |
|   7 | Governance & version control    | Extensible   |  N/I  |   N/I |
|   8 | Feedback & adoption             | Extensible   |  N/I  |   N/I |
|   9 | Machine-readable docs & context | AI-Ready     |  N/I  |   N/I |
|  10 | Agent access                    | AI-Ready     |  N/I  |   N/I |

**Lights:** 0 green · 1 yellow · 0 red · 9 not inspected

## Evidence basis

- Code, tokens, Figma variables and docs were all read directly. Findings are `[verified]`, except one marked `[reported]`.
- The Figma file is a community copy, so its gaps may not exist in GitHub's internal library.

## How the tokens are built

| Tier | Primer's name |                       Source tokens | Job                   | Example                                    |
| :--- | :------------ | ----------------------------------: | :-------------------- | :----------------------------------------- |
| 1    | Base          | 895 (including each theme's scales) | Raw values            | `base.color.green.5`, `base.size.16`       |
| 2    | Functional    |                                 702 | What a value is for   | `fgColor.default`, `text.body.size.medium` |
| 3    | Component     |                                 357 | One component's needs | `button.primary.bgColor.hover`             |

In atomic design terms these sit below atoms: they are the ingredients atoms such as Button are made from.

Base colors are not published as CSS variables (0 found). Product code can only reach color through the functional and component tiers. That is a good guardrail.

## Three-way comparison

| Foundation                  | Code                                                          | Figma                                                                             | Docs                                            |
| :-------------------------- | :------------------------------------------------------------ | :-------------------------------------------------------------------------------- | :---------------------------------------------- |
| Color                       | Nine themes, functional and component tiers                   | 9 modes; missing and differing values below                                       | 223 documented light values, all match the code |
| Size and space              | 19 positive base steps from 2 to 128, plus negatives          | All 19 base steps; 95 of 106 expected size variables, all 95 with matching values | Documented                                      |
| Border width, focus outline | Tokens exist                                                  | 6 variables missing                                                               | Documented                                      |
| Radius                      | 3, 6, 12, full                                                | Matches                                                                           | Documented                                      |
| Typography                  | Sizes 12, 14, 16, 20, 32, 40; four weights; five line heights | Same sizes, but line heights in pixels and sizes not linked to base               | Matches the code                                |
| Shadow                      | Tokens in all themes                                          | Resting shadows and the dimmed theme differ                                       | Documented on the color page                    |
| Motion, z-index             | Tokens exist (17 and 15)                                      | None                                                                              | Not on the primitives pages                     |

## Color results at a glance

The code expects 969 color and shadow variables in Figma. A variable counts as "same" only if it matches in all nine themes. Rerun on 2026-12-23: all 699 Figma variables read again, no change.

| Group                                | Expected |    Same | Different |      Missing in Figma |
| :----------------------------------- | -------: | ------: | --------: | --------------------: |
| Everyday background, text and border |       83 |      70 |         8 |      5 (draft status) |
| Controls, focus and selection        |       40 |      34 |         6 |                     0 |
| Charts                               |       34 |      20 |         0 | 14 (seven extra hues) |
| Display colors                       |       95 |      95 |         0 |                     0 |
| Display color scales                 |      190 |       0 |         0 |                   190 |
| Shadows                              |      115 |      90 |        15 |                    10 |
| Code syntax and terminal             |       47 |      40 |         7 |                     0 |
| Component colors                     |      365 |     240 |        39 |                    86 |
| **Total**                            |  **969** | **589** |    **75** |               **305** |

No everyday or control color differs in the light theme. In those two groups the differences are in dark, dark dimmed, high contrast and colorblind themes.

### The 305 missing variables: code, Figma and docs

All 305 exist in the code and none exist in Figma. The docs list 32 of them, so **273 are missing from both Figma and the docs**. "In docs" means named on any of the 30 primer.style pages checked. "Used by React components" means the name appears in this repo's component source; GitHub's own products may use the others.

| Group                  | Variables | In code | In Figma | In docs | Used by React components | Note                                                              |
| :--------------------- | --------: | :-----: | :------: | :-----: | :----------------------: | :---------------------------------------------------------------- |
| Display color scales   |       190 |   Yes   |    No    |   No    |            No            | 19 hues, 10 steps each; the 95 main display colors are in Figma   |
| Button keyboard hints  |        35 |   Yes   |    No    |   No    |           Yes            | Used by Button today                                              |
| Label borders          |        19 |   Yes   |    No    |   No    |            No            | 19 hues; label text and background colors are in Figma            |
| Contribution graph     |        18 |   Yes   |    No    |   No    |            No            | Default, Halloween and winter sets                                |
| Chart colors           |        14 |   Yes   |    No    |   Yes   |            No            | Brown, coral, lemon, lime, olive, pine, plum                      |
| Progress bar           |        10 |   Yes   |    No    |   No    |         2 of 10          | 8 fill colors and 2 track colors                                  |
| Medium resting shadow  |        10 |   Yes   |    No    |   Yes   |           Yes            | Figma has an older one-layer version; the code now has two layers |
| Draft status           |         5 |   Yes   |    No    |   Yes   |          2 of 5          | 2 background, 2 border, 1 text                                    |
| Button disabled states |         3 |   Yes   |    No    |   Yes   |            No            | Icon color for danger and primary, text color for default         |
| Dashboard background   |         1 |   Yes   |    No    |   No    |            No            | One color                                                         |
| **Total**              |   **305** | **305** |  **0**   | **32**  |          **49**          |                                                                   |

### The other direction: in Figma, but not in the package's Figma export (35)

| Group                              | Variables | In code (CSS) | In Figma | In docs | Note                                                                                                               |
| :--------------------------------- | --------: | :-----------: | :------: | :-----: | :----------------------------------------------------------------------------------------------------------------- |
| Diff colors, old names             |        11 |      No       |   Yes    |   No    | The code renamed these, for example to `diffBlob/additionNum/bgColor`                                              |
| Other old names                    |         3 |      No       |   Yes    |   No    | `diffStat/addition/bgColor`, `button/outline/borderColor/selected`, `underlineNav/iconColor/timelineBadge/bgColor` |
| Legacy floating shadow             |        10 |      Yes      |   Yes    |   No    | Still in the CSS                                                                                                   |
| Resting shadows, older version     |        10 |      Yes      |   Yes    |   Yes   | Figma holds an older layer structure                                                                               |
| Default button disabled background |         1 |      Yes      |   Yes    |   Yes   | Only missing from the export                                                                                       |

Every variable is listed in [missing-colors.md](missing-colors.md).

## Station records

### Station 1 — Coverage & gaps: YELLOW (7/10)

- **Inventory:** about 60 component pages in Figma · 74 component folders in code · 62 in docs · 40 matched by name in all three
- **Evidence level:** live for all three

### What is healthy

- [verified] 0 unresolved references across 1,954 source tokens.
- [verified] All 95 size variables that Figma shares with the code have the same value.
- [verified] All 223 light color values documented on primer.style match the package.
- [verified] Components use tokens heavily: 2,189 uses of 412 different Primer variables across 119 stylesheets.
- [verified] On four sampled Figma pages (Button, Text Input, Dialog, Banner), all 893 solid paints are bound to a variable or alias.

### Color

- [verified] Base colors are in sync. Primer Web links to 533 base colors across five sets: 526 match the code exactly, 5 are links to other variables whose values were not compared, and 2 old grays (`gray/1` light, `gray/7` dark) no longer exist in the code.
- [verified] Those base colors come from an external library, not from a collection inside Primer Web. [reported] The user found the separate Primer Primitives file marked as deprecated. The docs' contribution page still tells designers to use that library.
- [verified] 305 of 969 expected variables are missing from Figma. The largest groups are the display color scales (190), button keyboard hints (35), label (19) and contribution graph (18). The draft status colors (5) and seven chart hues (14) are also missing.
- [verified] 35 Figma variables are not in the package, including 11 under old `diffBlob` names and 10 for a `legacy` shadow.
- [verified] 75 of 664 shared variables differ in at least one theme: 11 in light, 26 in dark, 36 in dark dimmed, 34 in light high contrast. Example: `fgColor/default` in light high contrast is `#1f2328` in Figma and `#010409` in code.
- [verified] 35 shared variables hold a raw value in Figma where the code links to another token.
- [verified] In code, 12 color tokens above the base tier hold a raw value, including `fgColor.danger` and `bgColor.success.emphasis`.

**Contrast** (738 pairs computed from the code values, across nine themes)

- [verified] White text on the primary button falls below 4.5:1 on press in all five dark themes (3.61 in dark) and on hover in four of them (4.08 in dark).
- [verified] Dark dimmed accounts for 33 of the 52 pairs below target. Red text is 4.02:1 and link text 4.33:1 on the default background. The focus outline is 2.96:1 against a 3:1 target.
- [verified] The resting input border is 1.43:1 in light. Whether that fails WCAG depends on whether the border is the only thing that identifies the field, so treat it as a question for the team.

### Size and space

- [verified] Figma lacks 11 variables: four border widths, two focus outline values and five control padding or gap values.
- [verified] Figma has six `space/*` variables that the package does not have.
- [verified] Components often use base sizes directly (609 uses). Primer's docs allow this, so it is a noted choice and not a fault.
- [verified] On Text Input and Dialog, none of the 206 padding and gap values checked are linked to variables. Button links 389 of 859 and Banner 332 of 422.

### Typography

- [verified] Figma's base collection has only the four weights. The six base sizes are missing, so text sizes hold raw numbers.
- [verified] The package's Figma export gives line heights no collection, and Figma holds pixel values instead. They disagree slightly with code: body medium is 20px in Figma and 21px in code; title medium is 32px and 32.5px; display is 56px and 55px.
- [verified] The docs say line heights align to the 4px grid. Several computed values do not, including 21px and 32.5px.
- [verified] The nine CodeInline text styles link only their font family. Size, weight and line height are typed in.
- [verified] Figma uses SF Pro, and the code's font stack leads with Mona Sans. The package's own Figma export also specifies SF Pro, so this is deliberate.

### Motion and layering

- [verified] No component stylesheet uses the z-index tokens; 33 lines set a raw number, including `1000000` in Tooltip.
- [verified] 43 transition or animation lines use raw timings, against 7 uses of the motion tokens.

### Docs

- [verified] The Token names page gives five examples that don't exist as CSS variables: `base-color-green-5`, `base-fontWeight-semibold`, `boxShadow-inset-thick`, `control-danger-borderColor-rest` and `text-codeInline-fontSize`. The first is a real token that is deliberately not published.
- [verified] The Migrating page recommends `--base-size-14` and `--base-size-56`, which don't exist.
- [verified] The Theming page imports from `@primer/primitives`, which fails with version 11.5.1 because the package has no JavaScript entry.
- [verified] The Figma page says only color and size are available as variables, and the color page describes two modes. The file has typography variables and nine modes.

### Component coverage

- [verified] 19 components have code and docs but no Figma page of the same name, including Card, Timeline, Stack, PageLayout and ActionBar. Some may live inside another page.
- [verified] Figma has pages with no same-named code or docs, including Toast, Comment Box and Footer.

- **Not inspected:** base colors that Primer Web does not link to, Octicons beyond its page list, every Figma page except the four sampled, hover and focus states component by component, and how GitHub's products use the tokens.
- **Deviations noted:** direct use of base sizes; SF Pro in Figma; unpublished base colors.
- **First move:** re-sync the Figma variables from `@primer/primitives/dist/figma`.

## Related course lessons

- [Station 1: Coverage & Gaps](https://learn.bradfrost.com/lessons/76494809) (AI and Design Systems, paid course; enrollment required): covers uneven coverage across design, code and docs, the main finding here.
- [3. MVP Tier 2 Token in Figma](https://learn.bradfrost.com/lessons/63226914) (Subatomic, paid course; enrollment required): shows how to link a tier 2 variable to tier 1, which Figma's text sizes lack.

## Next service

- Work order: `ds-inspection/work-orders/2026-12-23-work-order.md`
- Next: Station 2, or Station 3 (accessibility) to follow up the contrast findings
- Re-inspect by: 2027-03-23
