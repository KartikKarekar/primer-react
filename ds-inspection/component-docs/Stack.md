---
title: Stack
description: 'Stack arranges items in a row or column with even spacing.'
category: components
status: alpha
source: packages/react/src/Stack/Stack.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Stack

Stack arranges items in a row or column with even spacing.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for simple layouts and consistent gaps.

**Use something else:**

- For the structure of a whole page, use PageLayout.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens                                                                                                                                                                      |
| :--------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Size and spacing | `base-size-12`, `base-size-4`, `stack-gap-condensed`, `stack-gap-normal`, `stack-gap-spacious`, `stack-padding-condensed`, `stack-padding-normal`, `stack-padding-spacious` |

## Content and layout

**Do**

- Change direction by screen size, so content reflows
- Use smaller gaps for items that belong together

## Accessibility

- It has no meaning for screen readers. The order of items must make sense without the layout.
- Add your own lists, headings or landmarks where they are needed.

## Platform mapping

### React

```tsx
import {Button, Stack} from '@primer/react'
```

```tsx
<Stack direction="horizontal" gap="condensed" align="center">
  <Button>Cancel</Button>
  <Button variant="primary">Save</Button>
</Stack>
```

#### Stack props

| Prop            | Type                                                                                                                                                            | Default      | Description                                                                                                               |
| :-------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------- | :------------------------------------------------------------------------------------------------------------------------ |
| `as`            | `ElementType`                                                                                                                                                   | `'div'`      | Customize the element type of the rendered container                                                                      |
| `gap`           | `'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious' \| ResponsiveValue<'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious'>` | –            | Specify the gap between children elements in the stack                                                                    |
| `direction`     | `'horizontal' \| 'vertical' \| ResponsiveValue<'horizontal' \| 'vertical'>`                                                                                     | `'vertical'` | Specify the direction for the stack container                                                                             |
| `align`         | `'stretch' \| 'start' \| 'center' \| 'end' \| 'baseline' \| ResponsiveValue<'stretch' \| 'start' \| 'center' \| 'end' \| 'baseline'>`                           | `'stretch'`  | Specify the alignment between items in the cross-axis of the direction                                                    |
| `wrap`          | `'wrap' \| 'nowrap' \| 'balance' \| ResponsiveValue<'wrap' \| 'nowrap' \| 'balance'>`                                                                           | `'nowrap'`   | Specify whether items are forced onto one line or can wrap onto multiple lines                                            |
| `justify`       | `'start' \| 'center' \| 'end' \| 'space-between' \| 'space-evenly' \| ResponsiveValue<'start' \| 'center' \| 'end' \| 'space-between' \| 'space-evenly'>`       | `'start'`    | Specify how items will be distributed in the stacking direction                                                           |
| `padding`       | `'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious' \| ResponsiveValue<'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious'>` | `'none'`     | Specify the padding of the stack container                                                                                |
| `paddingBlock`  | `'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious' \| ResponsiveValue<'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious'>` | –            | Specify the block (vertical) padding of the stack container. Overrides the block axis of `padding` when both are set.     |
| `paddingInline` | `'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious' \| ResponsiveValue<'none' \| 'tight' \| 'condensed' \| 'cozy' \| 'normal' \| 'spacious'>` | –            | Specify the inline (horizontal) padding of the stack container. Overrides the inline axis of `padding` when both are set. |
| `className`     | `string`                                                                                                                                                        | –            | Class name for custom styling                                                                                             |

#### Stack.Item props

| Prop        | Type                                  | Default | Description                                                   |
| :---------- | :------------------------------------ | :------ | :------------------------------------------------------------ |
| `as`        | `ElementType`                         | `'div'` | Customize the element type of the rendered container          |
| `grow`      | `boolean \| ResponsiveValue<boolean>` | `false` | Allow item to keep size or expand to fill the available space |
| `shrink`    | `boolean \| ResponsiveValue<boolean>` | `true`  | Allow item to keep size or shrink to fit the available space  |
| `className` | `string`                              | –       | Class name for custom styling                                 |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [PageLayout](PageLayout.md)
- [Hidden](Hidden.md)

## Sources

- **Code:** `packages/react/src/Stack/Stack.tsx`, `packages/react/src/Stack/Stack.module.css`, `packages/react/src/Stack/Stack.docs.json`
- **Guidance:** [Stack on primer.style](https://primer.style/product/components/stack/)
