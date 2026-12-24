---
title: Text
description: "Text applies Primer's text sizes and weights."
category: components
status: alpha
source: packages/react/src/Text/Text.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Text

Text applies Primer's text sizes and weights.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for body text that needs a set size or weight.

**Use something else:**

- For titles, use Heading.

## Variants

| Variant                         | Meaning      |
| :------------------------------ | :----------- |
| Large, medium, small            | Text sizes   |
| Light, normal, medium, semibold | Text weights |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type | Tokens                                                                                                                                                                                                                                                                          |
| :--- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Text | `base-text-weight-light`, `base-text-weight-medium`, `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-lineHeight-large`, `text-body-lineHeight-medium`, `text-body-lineHeight-small`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small` |

## Content and layout

**Do**

- Use tokens for text color

## Accessibility

- It adds no meaning. Use a heading or list element where one is needed.
- Check that the color has enough contrast with the background.

## Platform mapping

### React

```tsx
import {Text} from '@primer/react'
```

```tsx
<Text size="small" weight="semibold">
  Last updated today
</Text>
```

#### Text props

| Prop         | Type                                                        | Default  | Description                                      |
| :----------- | :---------------------------------------------------------- | :------- | :----------------------------------------------- |
| `as`         | `ElementType`                                               | `'span'` | Element or component to render                   |
| `size`       | `'large' \| 'medium' \| 'small'`                            | –        | Sets the font size of the text.                  |
| `weight`     | `'light' \| 'normal' \| 'medium' \| 'semibold'`             | –        | Sets the font weight of the text.                |
| `whiteSpace` | `'pre' \| 'normal' \| 'nowrap' \| 'pre-wrap' \| 'pre-line'` | –        | Sets the CSS `white-space` property of the text. |
| `className`  | `string`                                                    | –        | Class name(s) for custom styling.                |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Heading](Heading.md)
- [Truncate](Truncate.md)

## Sources

- **Code:** `packages/react/src/Text/Text.tsx`, `packages/react/src/Text/Text.module.css`, `packages/react/src/Text/Text.docs.json`
- **Guidance:** [Text on primer.style](https://primer.style/product/components/text/)
