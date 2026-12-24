---
title: AnchoredOverlay
description: 'AnchoredOverlay opens a floating surface positioned next to the element that opened it.'
category: components
status: alpha
source: packages/react/src/AnchoredOverlay/AnchoredOverlay.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# AnchoredOverlay

AnchoredOverlay opens a floating surface positioned next to the element that opened it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to build a custom popup attached to a button.

**Use something else:**

- For a menu, use ActionMenu. For a filterable list, use SelectPanel. They already handle this for you.

## Anatomy

| Part    | Purpose                                                  |
| :------ | :------------------------------------------------------- |
| Anchor  | The element that opens the overlay and sets its position |
| Overlay | The floating surface that holds the content              |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens                       |
| :--------------- | :--------------------------- |
| Size and spacing | `base-size-4`, `base-size-8` |

## Content and layout

**Do**

- Choose from the preset widths and heights
- Provide a way to close the overlay from inside it

## Accessibility

- It can be opened and used with a keyboard or mouse, and closes with Escape or a click outside.
- Give the overlay a role and an accessible name that match its content.

## Platform mapping

### React

```tsx
import {AnchoredOverlay, Button} from '@primer/react'
```

```tsx
<AnchoredOverlay
  open={open}
  onOpen={() => setOpen(true)}
  onClose={() => setOpen(false)}
  renderAnchor={props => <Button {...props}>Show details</Button>}
>
  <p>Details</p>
</AnchoredOverlay>
```

#### AnchoredOverlay props

| Prop                           | Type                                                                                                                                                              | Default                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                         | `boolean`                                                                                                                                                         | –                                           | **Required.** Determines whether the overlay portion of the component should be shown or not.                                                                                                                                                                                                                                                                                                                                                                                                               |
| `onOpen`                       | `(gesture: 'anchor-click' \| 'anchor-key-press', event?: React.KeyboardEvent<HTMLElement>) => unknown`                                                            | –                                           | A callback which is called whenever the overlay is currently closed and an "open gesture" is detected.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `onClose`                      | `(gesture: 'anchor-click' \| 'click-outside' \| 'escape' \| 'close') => unknown`                                                                                  | –                                           | A callback which is called whenever the overlay is currently open and a "close gesture" is detected.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `renderAnchor`                 | `(<T extends Omit<React.HTMLAttributes<HTMLElement>, "aria-label" \| "aria-labelledby">>(props: T) => Element) \| null`                                           | –                                           | **Required.** A custom function component used to render the anchor element. When `renderAnchor` is `null`, `anchorRef` is required.                                                                                                                                                                                                                                                                                                                                                                        |
| `anchorRef`                    | `React.RefObject<HTMLElement \| null>`                                                                                                                            | –                                           | An override to the internal ref spread on to the anchor and used to position the overlay. When `renderAnchor` is `null`, use it to position the overlay against an anchor rendered elsewhere.                                                                                                                                                                                                                                                                                                               |
| `anchorId`                     | `string`                                                                                                                                                          | –                                           | An override to the internal id that is passed to the anchor.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `side`                         | `'inside-top' \| 'inside-bottom' \| 'inside-left' \| 'inside-right' \| 'inside-center' \| 'outside-top' \| 'outside-bottom' \| 'outside-left' \| 'outside-right'` | `'outside-bottom'`                          | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `align`                        | `'start' \| 'center' \| 'end'`                                                                                                                                    | `'start'`                                   | –                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `alignmentOffset`              | `number`                                                                                                                                                          | `4`                                         | An additional offset, in pixels, to move the floating element from the aligning edge. Positive values move the floating element in the direction of center-alignment. Negative values move the floating element away from center-alignment. When align is `'center`, positive offsets move the floating element right (top or bottom anchor side) or down (left or right anchor side). If using outside positioning, or if `align` is set to `'center'`, this defaults to `0` instead of `4`.               |
| `anchorOffset`                 | `number`                                                                                                                                                          | `4`                                         | The number of pixels between the anchor edge and the floating element. Positive values move the floating element farther from the anchor element (for outside positioning) or further inside the anchor element (for inside positioning). Negative values have the opposite effect. If `side` is set to `'inside-center'`, this defaults to `0` instead of `4`.                                                                                                                                             |
| `overlayProps`                 | `Partial<OverlayProps>`                                                                                                                                           | –                                           | Props to be spread on the internal `Overlay` component.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `focusTrapSettings`            | `Partial<FocusTrapHookSettings>`                                                                                                                                  | –                                           | Settings to apply to the focus trap on the internal `Overlay` component.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `focusZoneSettings`            | `Partial<FocusZoneHookSettings>`                                                                                                                                  | –                                           | Settings to apply to the focus zone on the internal `Overlay` component.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `className`                    | `string`                                                                                                                                                          | –                                           | Optional className to be added to the overlay component.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `preventOverflow`              | `boolean`                                                                                                                                                         | `true`                                      | When `false`, the overlay's width is capped so it fits within the viewport.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `height`                       | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge' \| 'auto' \| 'initial' \| 'fit-content'`                                                                  | `'auto'`                                    | Sets the height of the overlay, pick from our set list of heights, or pass `auto` to size it to its content. `xsmall` corresponds to `192px`, `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `432px`, `xlarge` corresponds to `600px`.                                                                                                                                                                                                                             |
| `width`                        | `'small' \| 'medium' \| 'large' \| 'xlarge' \| 'xxlarge' \| 'auto'`                                                                                               | `'auto'`                                    | Sets the width of the overlay, pick from our set list of widths, or pass `auto` to size it to its content. `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `480px`, `xlarge` corresponds to `640px`, `xxlarge` corresponds to `960px`.                                                                                                                                                                                                                              |
| `pinPosition`                  | `boolean`                                                                                                                                                         | `false`                                     | If true, the overlay will attempt to prevent position shifting when sitting at the top of the anchor.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `variant`                      | `ResponsiveValue<'anchored', 'anchored' \| 'fullscreen'>`                                                                                                         | `{regular: 'anchored', narrow: 'anchored'}` | Sets the variant for narrow screen sizes. Use `{narrow: 'fullscreen'}` to show the overlay fullscreen on narrow viewports.                                                                                                                                                                                                                                                                                                                                                                                  |
| `onPositionChange`             | `({ position }: { position: AnchorPosition; }) => void`                                                                                                           | –                                           | Called with the overlay's new position whenever it changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `displayCloseButton`           | `boolean`                                                                                                                                                         | `true`                                      | Displays a close button in the overlay when `variant.narrow` is `'fullscreen'` and `onClose` is provided.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `closeButtonProps`             | `Partial<IconButtonProps>`                                                                                                                                        | `{}`                                        | Props to be spread on the close button in the overlay.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `renderAs`                     | `'portal' \| 'popover'`                                                                                                                                           | `'portal'`                                  | When `"popover"`, uses the Popover API only if the CSS anchor positioning feature flag is enabled and the browser supports native CSS anchor positioning. Has no effect otherwise.                                                                                                                                                                                                                                                                                                                          |
| `cssAnchorPositioningSettings` | `{ fallbackStrategy?: 'default' \| 'none' \| 'opposite-side'; disable?: boolean; }`                                                                               | –                                           | Settings for CSS anchor positioning behavior when CSS anchor positioning is active. `fallbackStrategy` controls CSS fallback behavior: - `"default"`: use built-in CSS fallback rules. - `"none"`: keep the requested side with no CSS fallbacks. - `"opposite-side"`: only allow fallback to the opposite side. `disable`: When `true`, opts this overlay out of native CSS anchor positioning (and the Popover API) even if `primer_react_css_anchor_positioning` is enabled and the browser supports it. |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Overlay](Overlay.md)
- [ActionMenu](ActionMenu.md)
- [SelectPanel](SelectPanel.md)

## Sources

- **Code:** `packages/react/src/AnchoredOverlay/AnchoredOverlay.tsx`, `packages/react/src/AnchoredOverlay/AnchoredOverlay.module.css`, `packages/react/src/AnchoredOverlay/AnchoredOverlay.docs.json`
- **Guidance:** [AnchoredOverlay on primer.style](https://primer.style/product/components/anchored-overlay/)
