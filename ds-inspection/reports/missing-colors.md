# The 305 variables missing from Figma

_From inspection: `2026-12-23-inspection.md`. Values are for the light theme. Shadow rows are checked in code and docs by the name of the whole shadow._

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

## Display color scales (190)

| Variable                 | Light value | In code | In Figma | In docs | Used by React components |
| :----------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `display/auburn/scale/0` | `#f2e9e9`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/1` | `#e6d6d5`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/2` | `#d4b7b5`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/3` | `#c59e9b`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/4` | `#b4827e`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/5` | `#9d615c`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/6` | `#8a5551`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/7` | `#744744`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/8` | `#5d3937`   |   Yes   |    No    |   No    |            No            |
| `display/auburn/scale/9` | `#432928`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/0`   | `#d1f0ff`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/1`   | `#ade1ff`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/2`   | `#75c8ff`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/3`   | `#47afff`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/4`   | `#0f8fff`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/5`   | `#006edb`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/6`   | `#005fcc`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/7`   | `#004db3`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/8`   | `#003d99`   |   Yes   |    No    |   No    |            No            |
| `display/blue/scale/9`   | `#002b75`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/0`  | `#eeeae2`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/1`  | `#dfd7c8`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/2`  | `#cbbda4`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/3`  | `#b8a484`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/4`  | `#a68b64`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/5`  | `#856d4c`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/6`  | `#755f43`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/7`  | `#64513a`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/8`  | `#51412f`   |   Yes   |    No    |   No    |            No            |
| `display/brown/scale/9`  | `#3a2e22`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/0`  | `#ffe5db`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/1`  | `#fecebe`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/2`  | `#fcab92`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/3`  | `#f88768`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/4`  | `#f25f3a`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/5`  | `#d43511`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/6`  | `#ba2e12`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/7`  | `#9b2712`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/8`  | `#7e2011`   |   Yes   |    No    |   No    |            No            |
| `display/coral/scale/9`  | `#5d180e`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/0`   | `#bdf4ff`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/1`   | `#7ae9ff`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/2`   | `#00d0fa`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/3`   | `#00b7db`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/4`   | `#0099b8`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/5`   | `#007b94`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/6`   | `#006a80`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/7`   | `#00596b`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/8`   | `#004857`   |   Yes   |    No    |   No    |            No            |
| `display/cyan/scale/9`   | `#003742`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/0`   | `#e8ecf2`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/1`   | `#d2dae4`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/2`   | `#b4c0cf`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/3`   | `#9ba9bb`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/4`   | `#808fa3`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/5`   | `#647182`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/6`   | `#5c6570`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/7`   | `#4e535a`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/8`   | `#424448`   |   Yes   |    No    |   No    |            No            |
| `display/gray/scale/9`   | `#303031`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/0`  | `#caf7ca`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/1`  | `#9ceda0`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/2`  | `#54d961`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/3`  | `#31bf46`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/4`  | `#30a147`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/5`  | `#2c8141`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/6`  | `#2b6e3f`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/7`  | `#285c3b`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/8`  | `#254b34`   |   Yes   |    No    |   No    |            No            |
| `display/green/scale/9`  | `#1d3528`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/0` | `#e5e9ff`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/1` | `#d2d7fe`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/2` | `#b1b9fb`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/3` | `#979ff7`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/4` | `#7a82f0`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/5` | `#5a61e7`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/6` | `#494edf`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/7` | `#393cd5`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/8` | `#2d2db4`   |   Yes   |    No    |   No    |            No            |
| `display/indigo/scale/9` | `#25247b`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/0`  | `#f7eea1`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/1`  | `#f0db3d`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/2`  | `#d8bd0e`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/3`  | `#c2a60a`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/4`  | `#a68c07`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/5`  | `#866e04`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/6`  | `#786002`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/7`  | `#654f01`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/8`  | `#523f00`   |   Yes   |    No    |   No    |            No            |
| `display/lemon/scale/9`  | `#3d2e00`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/0`   | `#e3f2b5`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/1`   | `#c7e580`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/2`   | `#9bd039`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/3`   | `#80b530`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/4`   | `#6c9d2f`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/5`   | `#527a29`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/6`   | `#476c28`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/7`   | `#3a5b25`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/8`   | `#2f4a21`   |   Yes   |    No    |   No    |            No            |
| `display/lime/scale/9`   | `#213319`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/0`  | `#f0f0ad`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/1`  | `#dbe170`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/2`  | `#b9c832`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/3`  | `#9bae32`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/4`  | `#819532`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/5`  | `#64762d`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/6`  | `#56682c`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/7`  | `#495a2b`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/8`  | `#3b4927`   |   Yes   |    No    |   No    |            No            |
| `display/olive/scale/9`  | `#2a331f`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/0` | `#ffe7d1`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/1` | `#fecfaa`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/2` | `#fbaf74`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/3` | `#f68c41`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/4` | `#eb670f`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/5` | `#b8500f`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/6` | `#a24610`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/7` | `#8d3c11`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/8` | `#70300f`   |   Yes   |    No    |   No    |            No            |
| `display/orange/scale/9` | `#54230d`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/0`   | `#bff8db`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/1`   | `#80efb9`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/2`   | `#1dd781`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/3`   | `#1dbf76`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/4`   | `#1aa267`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/5`   | `#167e53`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/6`   | `#156f4b`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/7`   | `#135d41`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/8`   | `#114b36`   |   Yes   |    No    |   No    |            No            |
| `display/pine/scale/9`   | `#0d3627`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/0`   | `#ffe5f1`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/1`   | `#fdc9e2`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/2`   | `#f8a5cf`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/3`   | `#f184bc`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/4`   | `#e55da5`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/5`   | `#ce2c85`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/6`   | `#b12f79`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/7`   | `#8e2e66`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/8`   | `#6e2b53`   |   Yes   |    No    |   No    |            No            |
| `display/pink/scale/9`   | `#4d233d`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/0`   | `#f8e5ff`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/1`   | `#f0cdfe`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/2`   | `#e2a7fb`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/3`   | `#d487f7`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/4`   | `#c264f2`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/5`   | `#a830e8`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/6`   | `#961edc`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/7`   | `#7d1eb8`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/8`   | `#651d96`   |   Yes   |    No    |   No    |            No            |
| `display/plum/scale/9`   | `#471769`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/0` | `#f1e5ff`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/1` | `#e6d2fe`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/2` | `#d1b1fc`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/3` | `#bc91f8`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/4` | `#a672f3`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/5` | `#894ceb`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/6` | `#783ae4`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/7` | `#6223d7`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/8` | `#4f21ab`   |   Yes   |    No    |   No    |            No            |
| `display/purple/scale/9` | `#391b79`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/0`    | `#ffe2e0`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/1`    | `#fecdcd`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/2`    | `#fda5a7`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/3`    | `#fb8389`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/4`    | `#f85461`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/5`    | `#df0c24`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/6`    | `#c50d28`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/7`    | `#a60c29`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/8`    | `#880c27`   |   Yes   |    No    |   No    |            No            |
| `display/red/scale/9`    | `#610a20`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/0`   | `#c7f5ef`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/1`   | `#89ebe1`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/2`   | `#22d3c7`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/3`   | `#1db9b4`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/4`   | `#179b9b`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/5`   | `#127e81`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/6`   | `#106e75`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/7`   | `#0d5b63`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/8`   | `#0a4852`   |   Yes   |    No    |   No    |            No            |
| `display/teal/scale/9`   | `#073740`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/0` | `#ffec9e`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/1` | `#ffd642`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/2` | `#ebb400`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/3` | `#d19d00`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/4` | `#b88700`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/5` | `#946a00`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/6` | `#805900`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/7` | `#704d00`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/8` | `#5c3d00`   |   Yes   |    No    |   No    |            No            |
| `display/yellow/scale/9` | `#422b00`   |   Yes   |    No    |   No    |            No            |

## Button keyboard hints (35)

| Variable                                              | Light value | In code | In Figma | In docs | Used by React components |
| :---------------------------------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `buttonKeybindingHint/danger/bgColor/active`          | `#1f232866` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/bgColor/disabled`        | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/bgColor/hover`           | `#1f232833` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/bgColor/rest`            | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/borderColor/active`      | `#1f232826` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/borderColor/disabled`    | `#818b981a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/borderColor/hover`       | `#1f232826` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/borderColor/rest`        | `#d1d9e0b3` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/fgColor/active`          | `#ffffff`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/fgColor/disabled`        | `#818b98`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/fgColor/hover`           | `#ffffff`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/danger/fgColor/rest`            | `#59636e`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/bgColor/disabled`       | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/bgColor/rest`           | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/borderColor/disabled`   | `#818b981a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/borderColor/rest`       | `#d1d9e0b3` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/fgColor/disabled`       | `#818b98`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/default/fgColor/rest`           | `#59636e`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/inactive/bgColor`               | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/inactive/borderColor`           | `#d1d9e0b3` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/inactive/fgColor`               | `#59636e`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/bgColor/active`       | `#818b9826` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/bgColor/disabled`     | `#ffffff00` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/bgColor/hover`        | `#818b981a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/bgColor/rest`         | `#eff2f5`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/borderColor/disabled` | `#818b981a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/borderColor/rest`     | `#ffffff00` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/fgColor/disabled`     | `#818b98`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/invisible/fgColor/rest`         | `#59636e`   |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/bgColor/disabled`       | `#002d111a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/bgColor/rest`           | `#002d1133` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/borderColor/disabled`   | `#818b981a` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/borderColor/rest`       | `#1f232826` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/fgColor/disabled`       | `#ffffffcc` |   Yes   |    No    |   No    |           Yes            |
| `buttonKeybindingHint/primary/fgColor/rest`           | `#ffffff`   |   Yes   |    No    |   No    |           Yes            |

## Label borders (19)

| Variable                   | Light value | In code | In Figma | In docs | Used by React components |
| :------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `label/auburn/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/blue/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/brown/borderColor`  | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/coral/borderColor`  | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/cyan/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/gray/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/green/borderColor`  | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/indigo/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/lemon/borderColor`  | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/lime/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/olive/borderColor`  | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/orange/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/pine/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/pink/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/plum/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/purple/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/red/borderColor`    | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/teal/borderColor`   | `#ffffff00` |   Yes   |    No    |   No    |            No            |
| `label/yellow/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |            No            |

## Contribution graph (18)

| Variable                             | Light value | In code | In Figma | In docs | Used by React components |
| :----------------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `contribution/default/bgColor/0`     | `#eff2f5`   |   Yes   |    No    |   No    |            No            |
| `contribution/default/bgColor/1`     | `#aceebb`   |   Yes   |    No    |   No    |            No            |
| `contribution/default/bgColor/2`     | `#4ac26b`   |   Yes   |    No    |   No    |            No            |
| `contribution/default/bgColor/3`     | `#2da44e`   |   Yes   |    No    |   No    |            No            |
| `contribution/default/bgColor/4`     | `#116329`   |   Yes   |    No    |   No    |            No            |
| `contribution/default/borderColor/0` | `#1f23280d` |   Yes   |    No    |   No    |            No            |
| `contribution/default/borderColor/1` | `#1f23280d` |   Yes   |    No    |   No    |            No            |
| `contribution/default/borderColor/2` | `#1f23280d` |   Yes   |    No    |   No    |            No            |
| `contribution/default/borderColor/3` | `#1f23280d` |   Yes   |    No    |   No    |            No            |
| `contribution/default/borderColor/4` | `#1f23280d` |   Yes   |    No    |   No    |            No            |
| `contribution/halloween/bgColor/1`   | `#f0db3d`   |   Yes   |    No    |   No    |            No            |
| `contribution/halloween/bgColor/2`   | `#ffd642`   |   Yes   |    No    |   No    |            No            |
| `contribution/halloween/bgColor/3`   | `#f68c41`   |   Yes   |    No    |   No    |            No            |
| `contribution/halloween/bgColor/4`   | `#1f2328`   |   Yes   |    No    |   No    |            No            |
| `contribution/winter/bgColor/1`      | `#b6e3ff`   |   Yes   |    No    |   No    |            No            |
| `contribution/winter/bgColor/2`      | `#54aeff`   |   Yes   |    No    |   No    |            No            |
| `contribution/winter/bgColor/3`      | `#0969da`   |   Yes   |    No    |   No    |            No            |
| `contribution/winter/bgColor/4`      | `#0a3069`   |   Yes   |    No    |   No    |            No            |

## Chart colors (14)

| Variable                    | Light value | In code | In Figma | In docs | Used by React components |
| :-------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `data/brown/color/emphasis` | `#856d4c`   |   Yes   |    No    |   Yes   |            No            |
| `data/brown/color/muted`    | `#eeeae2`   |   Yes   |    No    |   Yes   |            No            |
| `data/coral/color/emphasis` | `#d43511`   |   Yes   |    No    |   Yes   |            No            |
| `data/coral/color/muted`    | `#ffe5db`   |   Yes   |    No    |   Yes   |            No            |
| `data/lemon/color/emphasis` | `#866e04`   |   Yes   |    No    |   Yes   |            No            |
| `data/lemon/color/muted`    | `#f7eea1`   |   Yes   |    No    |   Yes   |            No            |
| `data/lime/color/emphasis`  | `#527a29`   |   Yes   |    No    |   Yes   |            No            |
| `data/lime/color/muted`     | `#e3f2b5`   |   Yes   |    No    |   Yes   |            No            |
| `data/olive/color/emphasis` | `#64762d`   |   Yes   |    No    |   Yes   |            No            |
| `data/olive/color/muted`    | `#f0f0ad`   |   Yes   |    No    |   Yes   |            No            |
| `data/pine/color/emphasis`  | `#167e53`   |   Yes   |    No    |   Yes   |            No            |
| `data/pine/color/muted`     | `#bff8db`   |   Yes   |    No    |   Yes   |            No            |
| `data/plum/color/emphasis`  | `#a830e8`   |   Yes   |    No    |   Yes   |            No            |
| `data/plum/color/muted`     | `#f8e5ff`   |   Yes   |    No    |   Yes   |            No            |

## Progress bar (10)

| Variable                        | Light value | In code | In Figma | In docs | Used by React components |
| :------------------------------ | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `progressBar/bgColor/accent`    | `#0969da`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/attention` | `#9a6700`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/danger`    | `#cf222e`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/done`      | `#8250df`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/neutral`   | `#59636e`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/severe`    | `#bc4c00`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/sponsors`  | `#bf3989`   |   Yes   |    No    |   No    |            No            |
| `progressBar/bgColor/success`   | `#1f883d`   |   Yes   |    No    |   No    |            No            |
| `progressBar/track/bgColor`     | `#d1d9e0`   |   Yes   |    No    |   No    |           Yes            |
| `progressBar/track/borderColor` | `#ffffff00` |   Yes   |    No    |   No    |           Yes            |

## Medium resting shadow (10)

| Variable                          | Light value | In code | In Figma | In docs | Used by React components |
| :-------------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `shadow/resting/medium/1/blur`    | `1`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/1/color`   | `#25292e1a` |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/1/offsetX` | `0`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/1/offsetY` | `1`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/1/spread`  | `0`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/2/blur`    | `6`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/2/color`   | `#25292e1f` |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/2/offsetX` | `0`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/2/offsetY` | `3`         |   Yes   |    No    |   Yes   |           Yes            |
| `shadow/resting/medium/2/spread`  | `0`         |   Yes   |    No    |   Yes   |           Yes            |

## Draft status (5)

| Variable                     | Light value | In code | In Figma | In docs | Used by React components |
| :--------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `bgColor/draft-emphasis`     | `#59636e`   |   Yes   |    No    |   Yes   |           Yes            |
| `bgColor/draft-muted`        | `#818b981f` |   Yes   |    No    |   Yes   |            No            |
| `borderColor/draft-emphasis` | `#59636e`   |   Yes   |    No    |   Yes   |           Yes            |
| `borderColor/draft-muted`    | `#d1d9e0b3` |   Yes   |    No    |   Yes   |            No            |
| `fgColor/draft`              | `#59636e`   |   Yes   |    No    |   Yes   |            No            |

## Button disabled states (3)

| Variable                            | Light value | In code | In Figma | In docs | Used by React components |
| :---------------------------------- | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `button/danger/iconColor/disabled`  | `#d1242f80` |   Yes   |    No    |   Yes   |            No            |
| `button/default/fgColor/disabled`   | `#818b98`   |   Yes   |    No    |   Yes   |            No            |
| `button/primary/iconColor/disabled` | `#ffffffcc` |   Yes   |    No    |   Yes   |            No            |

## Dashboard background (1)

| Variable            | Light value | In code | In Figma | In docs | Used by React components |
| :------------------ | :---------- | :-----: | :------: | :-----: | :----------------------: |
| `dashboard/bgColor` | `#ffffff`   |   Yes   |    No    |   No    |            No            |
