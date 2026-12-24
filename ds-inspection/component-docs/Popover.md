---
title: Popover
description: 'Popover points at part of the page to bring attention to it.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=19015-63778
source: packages/react/src/Popover/Popover.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Popover

Popover points at part of the page to bring attention to it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it sparingly, such as to introduce a new feature.

**Use something else:**

- For errors or critical information, use Banner. To block the page, use Dialog. For a control's label, use Tooltip.

## Anatomy

| Part    | Purpose                                      |
| :------ | :------------------------------------------- |
| Caret   | The arrow that points at the related element |
| Content | A heading, short text and a dismiss button   |

## Options in the design

| Option | Values                                                                                                                   | Default |
| :----- | :----------------------------------------------------------------------------------------------------------------------- | :------ |
| Caret  | top, top-left, top-right, bottom, bottom-left, bottom-right, left, left-top, left-bottom, right, right-top, right-bottom | top     |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-default`, `overlay-bgColor`                                                                                                                                                                                                                              |
| Size and spacing  | `base-size-16`, `base-size-24`, `base-size-8`, `overlay-height-large`, `overlay-height-medium`, `overlay-height-small`, `overlay-height-xlarge`, `overlay-width-large`, `overlay-width-medium`, `overlay-width-small`, `overlay-width-xlarge`, `overlay-width-xsmall` |
| Border and shadow | `borderRadius-medium`, `shadow-floating-small`                                                                                                                                                                                                                        |

## Content and layout

**Do**

- Always include a visible way to close it

**Don't**

- Show several at once

## Accessibility

- Its accessibility behavior isn't built in. You must set a role, move focus in and out, and close it with Escape.
- Place it directly after the related element in the document.

## Platform mapping

### Figma and React names

| Figma property | React prop                         |
| :------------- | :--------------------------------- |
| `heading`      | Content or a part of the component |
| `body`         | Content or a part of the component |
| `caret`        | `caret`                            |

### React

```tsx
import {Button, Heading, Popover} from '@primer/react'
```

```tsx
<Popover open relative caret="top">
  <Popover.Content>
    <Heading as="h3">New: saved replies</Heading>
    <Button>Got it</Button>
  </Popover.Content>
</Popover>
```

#### Popover props

| Prop        | Type                                                                                                                                                                     | Default | Description                                                     |
| :---------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------- |
| `caret`     | `'top' \| 'bottom' \| 'left' \| 'right' \| 'bottom-left' \| 'bottom-right' \| 'top-left' \| 'top-right' \| 'left-bottom' \| 'left-top' \| 'right-bottom' \| 'right-top'` | `'top'` | Controls the position of the caret.                             |
| `open`      | `boolean`                                                                                                                                                                | `false` | Controls the visibility of the popover.                         |
| `relative`  | `boolean`                                                                                                                                                                | `false` | Set to `true` to render the popover using relative positioning. |
| `className` | `string`                                                                                                                                                                 | –       | Class name for custom styling.                                  |

#### Popover.Content props

| Prop              | Type                                                                    | Default         | Description                                                              |
| :---------------- | :---------------------------------------------------------------------- | :-------------- | :----------------------------------------------------------------------- |
| `width`           | `'xsmall' \| 'small' \| 'large' \| 'medium' \| 'auto' \| 'xlarge'`      | `'small'`       | Sets the width of the popover content.                                   |
| `height`          | `'small' \| 'large' \| 'medium' \| 'auto' \| 'xlarge' \| 'fit-content'` | `'fit-content'` | Sets the height of the popover content.                                  |
| `overflow`        | `'auto' \| 'hidden' \| 'scroll' \| 'visible'`                           | –               | Sets the overflow behavior of the popover content.                       |
| `onClickOutside`  | `(event: MouseEvent \| TouchEvent) => void`                             | –               | Callback fired when a click is detected outside the popover content.     |
| `onEscape`        | `(event: KeyboardEvent) => void`                                        | –               | Callback fired when the Escape key is pressed while the popover is open. |
| `ignoreClickRefs` | `React.RefObject<HTMLElement>[]`                                        | –               | Refs to elements that should be ignored when detecting outside clicks.   |
| `className`       | `string`                                                                | –               | Class name for custom styling.                                           |

## Related components

- [Tooltip](Tooltip.md)
- [Dialog](Dialog.md)
- [AnchoredOverlay](AnchoredOverlay.md)

## Sources

- **Figma:** Primer Web (Community), Popover `19015:63778`
- **Code:** `packages/react/src/Popover/Popover.tsx`, `packages/react/src/Popover/Popover.module.css`, `packages/react/src/Popover/Popover.figma.tsx`, `packages/react/src/Popover/Popover.docs.json`
- **Guidance:** [Popover on primer.style](https://primer.style/product/components/popover/)
