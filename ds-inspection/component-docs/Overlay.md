---
title: Overlay
description: 'Overlay is the floating surface used by menus, panels and dialogs.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=9685-44751
source: packages/react/src/Overlay/Overlay.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Overlay

Overlay is the floating surface used by menus, panels and dialogs.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to build a new kind of floating component.

**Use something else:**

- In a product, use Dialog, ActionMenu, SelectPanel or AnchoredOverlay.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**Overlay**

| Header | Background                | Text                      |
| :----- | :------------------------ | :------------------------ |
| off    | `overlay-bgColor` #FFFFFF | –                         |
| on     | `overlay-bgColor` #FFFFFF | `fgColor-default` #1F2328 |

**OverlayHeader**

| Size   | Hasheading | Background                | Text                      |
| :----- | :--------- | :------------------------ | :------------------------ |
| medium | off        | `overlay-bgColor` #FFFFFF | `fgColor-default` #1F2328 |
| medium | on         | `overlay-bgColor` #FFFFFF | –                         |
| large  | on         | `overlay-bgColor` #FFFFFF | `fgColor-default` #1F2328 |

**OverlayFooter**

| Applies to | Background                | Text                      |
| :--------- | :------------------------ | :------------------------ |
| All        | `overlay-bgColor` #FFFFFF | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                        |
| :---------------- | :-------------------------------------------- |
| Color             | `overlay-bgColor`                             |
| Border and shadow | `borderRadius-large`, `shadow-floating-small` |

## Content and layout

**Do**

- Choose from the preset widths and heights

## Accessibility

- Give it an accessible name and a role, such as dialog or menu.
- Focus moves to its first control on opening. Escape closes it and returns focus to the trigger.
- The control that opens it must say that it opens a dialog or menu.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `overflow`     | `overflow` |

Figma properties with no direct prop: `Slot`, `header`, `footer`.

Related Figma components: OverlayHeader (`9439:36366`), OverlayFooter (`10734:33975`).

### React

```tsx
import {Overlay} from '@primer/react'
```

```tsx
<Overlay role="dialog" aria-label="Details" returnFocusRef={buttonRef} onEscape={close} onClickOutside={close}>
  Details
</Overlay>
```

#### Overlay props

| Prop                  | Type                                                                                                                                                                          | Default      | Description                                                                                                                                                                                                                                                                                           |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `preventFocusOnOpen`  | `boolean`                                                                                                                                                                     | `false`      | If `true`, focus is not moved into the overlay when it first mounts, even if `initialFocusRef` is provided.                                                                                                                                                                                           |
| `preventFocusOnClose` | `boolean`                                                                                                                                                                     | `false`      | If `true`, focus is not returned to `returnFocusRef` when the overlay unmounts. Consumers must manage focus themselves.                                                                                                                                                                               |
| `returnFocusRef`      | `React.RefObject<HTMLElement \| null>`                                                                                                                                        | –            | Ref for the element to focus when the overlay closes.                                                                                                                                                                                                                                                 |
| `onClickOutside`      | `(e: TouchOrMouseEvent) => void`                                                                                                                                              | –            | Called when the user clicks outside of the overlay. Typically sets the overlay's visibility state to `false`.                                                                                                                                                                                         |
| `onEscape`            | `(e: KeyboardEvent) => void`                                                                                                                                                  | –            | Called when the user presses `Escape`. Typically sets the overlay's visibility state to `false`.                                                                                                                                                                                                      |
| `ignoreClickRefs`     | `React.RefObject<HTMLElement \| null>[]`                                                                                                                                      | –            | Refs to elements whose clicks are ignored by `onClickOutside`. Use it to ignore the element that toggles the overlay so it isn't toggled twice.                                                                                                                                                       |
| `initialFocusRef`     | `React.RefObject<HTMLElement \| null>`                                                                                                                                        | –            | Ref for the element to focus when the overlay opens. If not provided, the first focusable element in the overlay is focused.                                                                                                                                                                          |
| `width`               | `'small' \| 'medium' \| 'large' \| 'xlarge' \| 'xxlarge' \| 'auto'`                                                                                                           | `'auto'`     | Sets the width of the overlay, pick from our set list of widths, or pass `auto` to size it to its content. `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `480px`, `xlarge` corresponds to `640px`, `xxlarge` corresponds to `960px`.                        |
| `height`              | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge' \| 'auto' \| 'initial' \| 'fit-content'`                                                                              | `'auto'`     | Sets the height of the overlay, pick from our set list of heights, or pass `auto` to size it to its content. `xsmall` corresponds to `192px`, `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `432px`, `xlarge` corresponds to `600px`.                       |
| `maxHeight`           | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge' \| 'fit-content'`                                                                                                     | –            | Sets the maximum height of the overlay, pick from our set list of heights. `xsmall` corresponds to `192px`, `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `432px`, `xlarge` corresponds to `600px`. When unset, the overlay is no taller than the viewport. |
| `maxWidth`            | `'small' \| 'medium' \| 'large' \| 'xlarge' \| 'xxlarge'`                                                                                                                     | –            | Sets the maximum width of the overlay, pick from our set list of widths. `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `480px`, `xlarge` corresponds to `640px`, `xxlarge` corresponds to `960px`.                                                          |
| `visibility`          | `'visible' \| 'hidden'`                                                                                                                                                       | `'visible'`  | Sets the visibility of the overlay.                                                                                                                                                                                                                                                                   |
| `anchorSide`          | `'inside-top' \| 'inside-bottom' \| 'inside-left' \| 'inside-right' \| 'inside-center' \| 'outside-top' \| 'outside-bottom' \| 'outside-left' \| 'outside-right'`             | –            | If provided, the overlay slides into position from this side of the anchor with a brief animation.                                                                                                                                                                                                    |
| `top`                 | `React.CSSProperties['top']`                                                                                                                                                  | –            | Vertical top position of the overlay, relative to its closest positioned ancestor (often its `Portal`).                                                                                                                                                                                               |
| `left`                | `React.CSSProperties['left']`                                                                                                                                                 | –            | Horizontal left position of the overlay, relative to its closest positioned ancestor (often its `Portal`). Defaults to `0` when `right` is not set.                                                                                                                                                   |
| `right`               | `React.CSSProperties['right']`                                                                                                                                                | –            | Horizontal right position of the overlay, relative to its closest positioned ancestor (often its `Portal`).                                                                                                                                                                                           |
| `bottom`              | `React.CSSProperties['bottom']`                                                                                                                                               | –            | Vertical bottom position of the overlay, relative to its closest positioned ancestor (often its `Portal`).                                                                                                                                                                                            |
| `position`            | `React.CSSProperties['position']`                                                                                                                                             | `'absolute'` | The CSS `position` of the overlay, which sets how it is positioned relative to its `Portal`.                                                                                                                                                                                                          |
| `portalContainerName` | `string`                                                                                                                                                                      | –            | If defined, the overlay is rendered in the named portal. See also `Portal`.                                                                                                                                                                                                                           |
| `overflow`            | `'auto' \| 'hidden' \| 'scroll' \| 'visible'`                                                                                                                                 | `'auto'`     | Sets the CSS `overflow` of the overlay.                                                                                                                                                                                                                                                               |
| `preventOverflow`     | `boolean`                                                                                                                                                                     | `true`       | When `false`, the overlay's width is capped so it fits within the viewport.                                                                                                                                                                                                                           |
| `role`                | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | `'none'`     | ARIA role of the overlay, most often `dialog` or `menu`.                                                                                                                                                                                                                                              |
| `data-test-id`        | `unknown`                                                                                                                                                                     | –            | Sets a `data-test-id` attribute on the overlay element.                                                                                                                                                                                                                                               |
| `responsiveVariant`   | `'fullscreen'`                                                                                                                                                                | –            | Sets the responsive variant for narrow screen sizes.                                                                                                                                                                                                                                                  |
| `children`            | `React.ReactNode`                                                                                                                                                             | –            | Content rendered inside the overlay.                                                                                                                                                                                                                                                                  |
| `className`           | `string`                                                                                                                                                                      | –            | Class name applied to the overlay element.                                                                                                                                                                                                                                                            |
| `style`               | `React.CSSProperties`                                                                                                                                                         | –            | Inline styles applied to the overlay element.                                                                                                                                                                                                                                                         |

## Related components

- [AnchoredOverlay](AnchoredOverlay.md)
- [Dialog](Dialog.md)
- [ActionMenu](ActionMenu.md)

## Sources

- **Figma:** Primer Web (Community), Overlay `9685:44751`
- **Code:** `packages/react/src/Overlay/Overlay.tsx`, `packages/react/src/Overlay/Overlay.module.css`, `packages/react/src/Overlay/Overlay.figma.tsx`, `packages/react/src/Overlay/Overlay.docs.json`
- **Guidance:** [Overlay on primer.style](https://primer.style/product/components/overlay/)
