# Token parity check: Figma variables and code

_This is the state before the alignment work. See `2026-12-23-alignment-log.md` for what changed._

_Checked 2026-12-23, after the danger button fix. Figma: Primer Web (Community), read live. Code: `@primer/primitives` 11.5.1 as installed in this repo._

## Result

| Foundation                  | In code | Same |                          Different | Missing in Figma |
| :-------------------------- | ------: | ---: | ---------------------------------: | ---------------: |
| Color and shadow (9 themes) |     969 |  591 |                                 73 |              305 |
| Size and space              |     106 |   95 |                                  0 |               11 |
| Typography                  |      49 |   27 | 16 line heights stored differently |                6 |

A color counts as the same only if it matches in all nine themes. Code stores line heights as ratios and Figma stores pixels. Of the ten Figma line heights, three equal the code result and seven are off by 1px or less.

Figma also has 35 color variables and 6 `space/*` variables that the package export does not have.

## Different values used by React components (37)

Uses are counted from `var()` references in `packages/react/src` stylesheets.

| Token                                  | Uses | Theme: Figma / code                                                                                                                                                                                                                                                                                                                                                      |
| :------------------------------------- | ---: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fgColor/default`                      |   78 | light-high-contrast: `1f2328` / `010409`                                                                                                                                                                                                                                                                                                                                 |
| `fgColor/disabled`                     |   10 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `overlay/bgColor`                      |    8 | dark: `151b23` / `010409`; dark-high-contrast: `151b23` / `010409`; dark-colorblind: `151b23` / `010409`; dark-tritanopia: `151b23` / `010409`                                                                                                                                                                                                                           |
| `control/fgColor/disabled`             |    7 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `control/transparent/bgColor/selected` |    6 | dark: `656c761a` / `656c7633`; dark-colorblind: `656c761a` / `656c7633`; dark-tritanopia: `656c761a` / `656c7633`                                                                                                                                                                                                                                                        |
| `control/checked/bgColor/disabled`     |    4 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `shadow/floating/small/2/color`        |    4 | dark-dimmed: `1c212866` / `01040966`                                                                                                                                                                                                                                                                                                                                     |
| `shadow/floating/small/3/color`        |    4 | dark-dimmed: `1c212866` / `01040966`                                                                                                                                                                                                                                                                                                                                     |
| `shadow/resting/small/1/blur`          |    4 | light: `0` / `1`; dark: `0` / `1`; dark-dimmed: `0` / `1`; light-high-contrast: `0` / `1`; dark-high-contrast: `0` / `1`; light-colorblind: `0` / `1`; dark-colorblind: `0` / `1`; light-tritanopia: `0` / `1`; dark-tritanopia: `0` / `1`                                                                                                                               |
| `shadow/resting/small/1/color`         |    4 | light: `1f23280f` / `1f23280a`; dark: `01040966` / `01040999`; dark-dimmed: `1c212866` / `01040999`; light-high-contrast: `0104090f` / `0104090a`; dark-high-contrast: `01040966` / `01040999`; light-colorblind: `1f23280f` / `1f23280a`; dark-colorblind: `01040966` / `01040999`; light-tritanopia: `1f23280f` / `1f23280a`; dark-tritanopia: `01040966` / `01040999` |
| `shadow/resting/small/2/blur`          |    4 | light: `3` / `2`; light-high-contrast: `3` / `2`; light-colorblind: `3` / `2`; light-tritanopia: `3` / `2`                                                                                                                                                                                                                                                               |
| `shadow/resting/small/2/color`         |    4 | light: `1f232814` / `1f232808`; dark: `01040966` / `01040999`; dark-dimmed: `1c212866` / `01040999`; light-high-contrast: `01040914` / `01040908`; dark-high-contrast: `01040966` / `01040999`; light-colorblind: `1f232814` / `1f232808`; dark-colorblind: `01040966` / `01040999`; light-tritanopia: `1f232814` / `1f232808`; dark-tritanopia: `01040966` / `01040999` |
| `button/danger/iconColor/hover`        |    3 | dark-dimmed: `ffffff` / `cdd9e5`                                                                                                                                                                                                                                                                                                                                         |
| `button/invisible/bgColor/active`      |    3 | dark-high-contrast: `3d444d` / `212830`                                                                                                                                                                                                                                                                                                                                  |
| `button/invisible/bgColor/hover`       |    3 | dark-high-contrast: `2f3742` / `151b23`                                                                                                                                                                                                                                                                                                                                  |
| `controlKnob/bgColor/rest`             |    3 | dark: `010409` / `262c36`; dark-dimmed: `151b23` / `2a313c`; dark-high-contrast: `010409` / `2a313c`; dark-colorblind: `010409` / `262c36`; dark-tritanopia: `010409` / `262c36`                                                                                                                                                                                         |
| `controlKnob/borderColor/rest`         |    3 | light: `818b98` / `d1d9e0`; dark: `656c76` / `3d444d`; dark-dimmed: `656c76` / `3d444d`; light-colorblind: `818b98` / `d1d9e0`; dark-colorblind: `656c76` / `3d444d`; light-tritanopia: `818b98` / `d1d9e0`; dark-tritanopia: `656c76` / `3d444d`                                                                                                                        |
| `controlTrack/bgColor/rest`            |    3 | dark: `262c36` / `010409`; dark-dimmed: `2a313c` / `151b23`; dark-high-contrast: `2a313c` / `010409`; dark-colorblind: `262c36` / `010409`; dark-tritanopia: `262c36` / `010409`                                                                                                                                                                                         |
| `avatar/borderColor`                   |    2 | light-high-contrast: `010409e5` / `454c54`; dark-high-contrast: `ffffffe5` / `b7bdc8`                                                                                                                                                                                                                                                                                    |
| `button/danger/borderColor/active`     |    2 | dark: `ffffff1a` / `ffffff26`; dark-dimmed: `cdd9e51a` / `cdd9e526`; light-high-contrast: `013d14` / `6e011a`; dark-colorblind: `ffffff1a` / `ffffff26`; dark-tritanopia: `ffffff1a` / `ffffff26`                                                                                                                                                                        |
| `button/invisible/fgColor/disabled`    |    2 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `buttonCounter/danger/fgColor/hover`   |    2 | dark-dimmed: `ffffff` / `cdd9e5`                                                                                                                                                                                                                                                                                                                                         |
| `control/danger/fgColor/hover`         |    2 | dark-high-contrast: `ff9492` / `ffffff`                                                                                                                                                                                                                                                                                                                                  |
| `controlTrack/bgColor/disabled`        |    2 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `bgColor/black`                        |    1 | light-high-contrast: `1f2328` / `010409`                                                                                                                                                                                                                                                                                                                                 |
| `button/danger/borderColor/hover`      |    1 | dark: `ffffff1a` / `ffffff26`; dark-dimmed: `cdd9e51a` / `cdd9e526`; light-high-contrast: `013d14` / `6e011a`; dark-colorblind: `ffffff1a` / `ffffff26`; dark-tritanopia: `ffffff1a` / `ffffff26`                                                                                                                                                                        |
| `button/danger/fgColor/rest`           |    1 | dark-colorblind: `e6713e` / `f0883e`                                                                                                                                                                                                                                                                                                                                     |
| `button/danger/iconColor/rest`         |    1 | dark-colorblind: `e6713e` / `f0883e`                                                                                                                                                                                                                                                                                                                                     |
| `button/primary/bgColor/disabled`      |    1 | dark-dimmed: `50a254` / `105823`                                                                                                                                                                                                                                                                                                                                         |
| `button/primary/borderColor/disabled`  |    1 | dark-dimmed: `50a254` / `105823`                                                                                                                                                                                                                                                                                                                                         |
| `button/primary/borderColor/hover`     |    1 | dark: `ffffff1a` / `ffffff26`; dark-dimmed: `cdd9e51a` / `cdd9e526`; dark-colorblind: `ffffff1a` / `ffffff26`; dark-tritanopia: `ffffff1a` / `ffffff26`                                                                                                                                                                                                                  |
| `button/primary/borderColor/rest`      |    1 | dark: `ffffff1a` / `ffffff26`; dark-dimmed: `cdd9e51a` / `cdd9e526`; dark-colorblind: `ffffff1a` / `ffffff26`; dark-tritanopia: `ffffff1a` / `ffffff26`                                                                                                                                                                                                                  |
| `buttonCounter/danger/fgColor/rest`    |    1 | light-high-contrast: `980e1e` / `86061d`; light-colorblind: `c21c2c` / `953800`                                                                                                                                                                                                                                                                                          |
| `control/checked/borderColor/disabled` |    1 | dark: `656c7699` / `656c76`; dark-colorblind: `656c7699` / `656c76`; dark-tritanopia: `656c7699` / `656c76`                                                                                                                                                                                                                                                              |
| `control/danger/bgColor/hover`         |    1 | light-high-contrast: `fff0ee` / `a0111f`                                                                                                                                                                                                                                                                                                                                 |
| `shadow/floating/large/2/color`        |    1 | dark-dimmed: `1c2128` / `010409`                                                                                                                                                                                                                                                                                                                                         |
| `shadow/inset/color`                   |    1 | dark-dimmed: `1c21283d` / `0104093d`                                                                                                                                                                                                                                                                                                                                     |

## Missing in Figma and used by React components (49)

- `bgColor/draft-emphasis`
- `borderColor/draft-emphasis`
- `buttonKeybindingHint/danger/bgColor/active`
- `buttonKeybindingHint/danger/bgColor/disabled`
- `buttonKeybindingHint/danger/bgColor/hover`
- `buttonKeybindingHint/danger/bgColor/rest`
- `buttonKeybindingHint/danger/borderColor/active`
- `buttonKeybindingHint/danger/borderColor/disabled`
- `buttonKeybindingHint/danger/borderColor/hover`
- `buttonKeybindingHint/danger/borderColor/rest`
- `buttonKeybindingHint/danger/fgColor/active`
- `buttonKeybindingHint/danger/fgColor/disabled`
- `buttonKeybindingHint/danger/fgColor/hover`
- `buttonKeybindingHint/danger/fgColor/rest`
- `buttonKeybindingHint/default/bgColor/disabled`
- `buttonKeybindingHint/default/bgColor/rest`
- `buttonKeybindingHint/default/borderColor/disabled`
- `buttonKeybindingHint/default/borderColor/rest`
- `buttonKeybindingHint/default/fgColor/disabled`
- `buttonKeybindingHint/default/fgColor/rest`
- `buttonKeybindingHint/inactive/bgColor`
- `buttonKeybindingHint/inactive/borderColor`
- `buttonKeybindingHint/inactive/fgColor`
- `buttonKeybindingHint/invisible/bgColor/active`
- `buttonKeybindingHint/invisible/bgColor/disabled`
- `buttonKeybindingHint/invisible/bgColor/hover`
- `buttonKeybindingHint/invisible/bgColor/rest`
- `buttonKeybindingHint/invisible/borderColor/disabled`
- `buttonKeybindingHint/invisible/borderColor/rest`
- `buttonKeybindingHint/invisible/fgColor/disabled`
- `buttonKeybindingHint/invisible/fgColor/rest`
- `buttonKeybindingHint/primary/bgColor/disabled`
- `buttonKeybindingHint/primary/bgColor/rest`
- `buttonKeybindingHint/primary/borderColor/disabled`
- `buttonKeybindingHint/primary/borderColor/rest`
- `buttonKeybindingHint/primary/fgColor/disabled`
- `buttonKeybindingHint/primary/fgColor/rest`
- `progressBar/track/bgColor`
- `progressBar/track/borderColor`
- `shadow/resting/medium/1/blur`
- `shadow/resting/medium/1/color`
- `shadow/resting/medium/1/offsetX`
- `shadow/resting/medium/1/offsetY`
- `shadow/resting/medium/1/spread`
- `shadow/resting/medium/2/blur`
- `shadow/resting/medium/2/color`
- `shadow/resting/medium/2/offsetX`
- `shadow/resting/medium/2/offsetY`
- `shadow/resting/medium/2/spread`

## Missing size variables (11)

`control/small/paddingInline/spacious`, `control/large/paddingInline/condensed`, `control/xlarge/paddingInline/condensed`, `controlStack/small/gap/auto`, `controlStack/medium/gap/auto`, `borderWidth/default`, `borderWidth/thin`, `borderWidth/thick`, `borderWidth/thicker`, `outline/focus/offset`, `outline/focus/width`

## Missing typography variables (6)

`base/text/size/xs`, `sm`, `md`, `lg`, `xl`, `2xl`

## Data

- `evidence/figma-color-variables-after-danger-fix.txt`
- `evidence/figma-code-differences-after-danger-fix.json`
