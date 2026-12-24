# Figma and code alignment log

_23 Dec 2026. Figma: Primer Web (Community). Code: `@primer/primitives` 11.5.1. The code was the source of truth, so all token and component changes were made in Figma._

The same log is in the Figma file, on the page "Figma and code alignment with the Figma console MCP".

## Result

| Color and shadow tokens (969 in code) | Before | After |
| :------------------------------------ | -----: | ----: |
| Same                                  |    591 |   653 |
| Different                             |     73 |    24 |
| Missing in Figma                      |    305 |   292 |

All 37 different tokens that React components use now match in all nine themes. Another 12 match because they are linked to variables that were fixed.

## How we narrowed it down

1. **969** color and shadow tokens in the code, each compared with the Figma variable of the same name in nine themes.
2. **378** gaps: 73 different and 305 missing.
3. **86** of those are used in `packages/react/src` stylesheets: 37 different and 49 missing.
4. **50** closed: 37 fixed with 28 edits, because nine take their value from another one on the list, and 13 added.
5. **36** still open: 35 Button keyboard hint colors and one draft border. Figma has no layer to link them to.

## Steps

| Step                           | What changed                                                                                                                                                                                        | Check                                                                               |
| :----------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| 1. Compare Button              | Nothing                                                                                                                                                                                             | Danger hover and pressed were one step too dark                                     |
| 2. Danger colors               | 2 variables                                                                                                                                                                                         | 12 variants followed                                                                |
| 3. Compare all tokens          | Nothing                                                                                                                                                                                             | 73 different, 305 missing                                                           |
| 4. Trace usage                 | Nothing                                                                                                                                                                                             | 30 of 37 linked to components directly; ProgressBar shared the toggle's track color |
| 5. Restore point               | Saved version "Before token alignment with code"                                                                                                                                                    | In version history                                                                  |
| 6. Progress bar                | Added `progressBar/track/bgColor` and `borderColor`, linked 30 variants                                                                                                                             | Nine themes match                                                                   |
| 7. Toggle switch               | `controlTrack/bgColor/rest`, `controlKnob/bgColor/rest`, `controlKnob/borderColor/rest`                                                                                                             | 17 of 17 values                                                                     |
| 8. Controls, overlays, buttons | 15 variables; nine linked ones followed                                                                                                                                                             | 57 of 57 values                                                                     |
| 9. Main text                   | `fgColor/default`, `bgColor/black` in light high contrast                                                                                                                                           | 2 of 2 values                                                                       |
| 10. Shadows and draft          | 8 shadow variables; linked the small shadow's first color; added 10 `shadow/resting/medium/*` variables and used them in the style; added `bgColor/draft-emphasis` and linked 4 StateLabel variants | 125 of 125 values                                                                   |
| 11. Button layers              | `button/default/bgColor/disabled` in light (was white); relinked default and danger disabled, primary focus ring, and the loading danger label                                                      | 42 layers, sizes unchanged                                                          |
| 12. Compare again              | Nothing                                                                                                                                                                                             | 712 variables read; all 37 match; no unexpected changes                             |

## Decisions

- **Code is the source of truth.** It is what people see in the product.
- **Different values first, missing ones second.** Components are already linked to the different ones.
- **Only add a token if a layer can use it.** An unlinked token changes nothing.
- **ProgressBar before the toggle.** They shared a color.
- **Link to an existing variable where possible,** so the next change needs fewer edits.

## Still open

- 35 Button keyboard hint colors: Figma's Button has no keyboard hint yet.
- Draft border: no StateLabel layer has a border.
- 24 different and 256 missing tokens that the React components here do not use.
- 11 size and 6 typography tokens.
- Design decisions on Button: label weight (Figma 600, code 500) and hover shadow size.
- `shadow/resting/medium` is ready, but no current Figma component uses it. Code uses it on Token and CircleBadge.
- IconButton and ButtonGroup may have the same wrong layer links as Button.
- Primary button contrast in dark themes needs a fix in `@primer/primitives`.
- The Figma library and Button's Code Connect mapping are not published.

## Code changes

- `packages/react/src/Button/Button.figma.tsx`: Code Connect now points to this Figma file and covers the counter, dropdown and LoadingButton. No React component code changed.

## Tools

Steps 1 and 2 used the Figma console MCP. Its connection dropped, so steps 3 to 12 used the official Figma MCP.

To undo steps 6 to 11, restore "Before token alignment with code" in Figma's version history. That also removes the log page.
