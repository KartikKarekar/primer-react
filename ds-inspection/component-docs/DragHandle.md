---
description: 'DragHandle is the divider people drag to resize a pane.'
category: components
status: alpha
source: packages/react/src/PageLayout/DragHandle.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# DragHandle

DragHandle is the divider people drag to resize a pane.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to build a custom resizable layout.

**Use something else:**

- In a page layout, use PageLayout's resizable pane, which includes it.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens                                                                             |
| :--------------- | :--------------------------------------------------------------------------------- |
| Color            | `bgColor-default`, `bgColor-inset`, `bgColor-neutral-muted`, `borderColor-default` |
| Size and spacing | `base-size-16`, `base-size-24`, `base-size-8`                                      |

## Content and layout

### Do

- Set sensible minimum and maximum widths
- Let a double-click reset the width

## Accessibility

- It is a slider that can be moved with the arrow keys.
- Give it a name that fits its place, and keep its current, minimum and maximum values up to date.

## Platform mapping

### React

```tsx
import {DragHandle} from '@primer/react'
```

```tsx
<DragHandle
  handleRef={handleRef}
  onDragStart={() => {}}
  onDrag={(value, isKeyboard) => resize(value, isKeyboard)}
  onDragEnd={() => {}}
  aria-label="Resize file list"
  aria-valuemin={200}
  aria-valuemax={600}
  aria-valuenow={300}
/>
```

#### DragHandle props

| Prop                | Type                                           | Default                                           | Description                                                                                                                                                                              |
| :------------------ | :--------------------------------------------- | :------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `handleRef`         | `React.RefObject<HTMLDivElement>`              | –                                                 | **Required.** Ref for imperative ARIA updates during drag                                                                                                                                |
| `onDragStart`       | `(clientX: number) => void`                    | –                                                 | **Required.** Called once when drag starts with initial cursor X position                                                                                                                |
| `onDrag`            | `(value: number, isKeyboard: boolean) => void` | –                                                 | **Required.** Called on each drag tick with cursor position (pointer) or delta (keyboard)                                                                                                |
| `onDragEnd`         | `() => void`                                   | –                                                 | **Required.** Called when drag operation completes                                                                                                                                       |
| `onDoubleClick`     | `React.MouseEventHandler<HTMLDivElement>`      | –                                                 | Reset width on double-click                                                                                                                                                              |
| `aria-label`        | `string`                                       | –                                                 | Accessible name for the slider. Defaults to `'Draggable pane splitter'`. Provide a context-specific or localized label for standalone usage. Ignored when `aria-labelledby` is provided. |
| `aria-labelledby`   | `string`                                       | –                                                 | Id of an element that labels the slider. Takes precedence over `aria-label`.                                                                                                             |
| `aria-valuemin`     | `number`                                       | –                                                 | ARIA slider min value                                                                                                                                                                    |
| `aria-valuemax`     | `number`                                       | –                                                 | ARIA slider max value                                                                                                                                                                    |
| `aria-valuenow`     | `number`                                       | –                                                 | ARIA slider current value                                                                                                                                                                |
| `dragTargetRef`     | `React.RefObject<HTMLElement \| null>`         | –                                                 | Ref to the element that receives drag-time styling/containment optimizations (e.g. the resizable pane). When omitted, those side effects are skipped.                                    |
| `contentWrapperRef` | `React.RefObject<HTMLElement \| null>`         | –                                                 | Ref to a content wrapper element that receives drag-time containment. Only needed for layouts (like PageLayout) that optimize sibling content during drag.                               |
| `formatValueText`   | `(valueNow: number) => string`                 | `` valueNow => `Pane width ${valueNow} pixels` `` | Formats the `aria-valuetext` announced for the current width.                                                                                                                            |
| `data-component`    | `string`                                       | –                                                 | Value for the `data-component` attribute.                                                                                                                                                |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [PageLayout](PageLayout.md)

## Sources

- **Code:** `packages/react/src/PageLayout/DragHandle.tsx`, `packages/react/src/PageLayout/PageLayout.module.css`, `packages/react/src/PageLayout/DragHandle.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
