---
title: LabelGroup
description: "LabelGroup lays out several labels and can hide those that don't fit."
category: components
status: alpha
source: packages/react/src/LabelGroup/LabelGroup.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# LabelGroup

LabelGroup lays out several labels and can hide those that don't fit.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when an item has more than one label.

## Variants

| Variant | Meaning                                            |
| :------ | :------------------------------------------------- |
| Overlay | Hidden labels open in a popup. This is the default |
| Inline  | Hidden labels expand in place                      |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens        |
| :--------------- | :------------ |
| Size and spacing | `base-size-4` |

## Content and layout

**Do**

- Group labels that relate to the same thing

## Accessibility

- It is a list, so screen readers announce how many labels there are.
- The button that shows the rest says how many are hidden and whether they are open.

## Platform mapping

### React

```tsx
import {Label, LabelGroup} from '@primer/react'
```

```tsx
<LabelGroup visibleChildCount={2}>
  <Label>Bug</Label>
  <Label>Design</Label>
  <Label>Docs</Label>
</LabelGroup>
```

#### LabelGroup props

| Prop                | Type                    | Default     | Description                                                                                                                                                                                           |
| :------------------ | :---------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `overflowStyle`     | `'inline' \| 'overlay'` | `'overlay'` | How hidden tokens should be shown. `'inline'` shows the hidden tokens after the visible tokens. `'overlay'` shows all tokens in an overlay that appears on top of the visible tokens.                 |
| `visibleChildCount` | `'auto' \| number`      | –           | How many tokens to show. `'auto'` truncates the tokens to fit in the parent container. Passing a number will truncate after that number tokens. If this is undefined, tokens will never be truncated. |
| `as`                | `React.ElementType`     | `'ul'`      | Customize the element type of the rendered container                                                                                                                                                  |
| `className`         | `string`                | –           | Class name(s) for custom styling                                                                                                                                                                      |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Label](Label.md)
- [Token](Token.md)

## Sources

- **Code:** `packages/react/src/LabelGroup/LabelGroup.tsx`, `packages/react/src/LabelGroup/LabelGroup.module.css`, `packages/react/src/LabelGroup/LabelGroup.docs.json`
- **Guidance:** [LabelGroup on primer.style](https://primer.style/product/components/label-group/)
