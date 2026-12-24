---
title: Truncate
description: 'Truncate shortens text that doesn''t fit and ends it with "…".'
category: components
status: alpha
source: packages/react/src/Truncate/Truncate.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Truncate

Truncate shortens text that doesn't fit and ends it with "…".

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it as a last resort for long text in a tight space.

**Use something else:**

- If the text can wrap or have more room, do that instead.

## Content and layout

**Don't**

- Truncate links, buttons or other controls

## Accessibility

- Screen readers still read the full text.
- The full text shows only in a mouse tooltip, so keyboard and touch users can't see it. Provide another way.

## Platform mapping

### React

```tsx
import {Truncate} from '@primer/react'
```

```tsx
<Truncate title="a-very-long-branch-name-that-does-not-fit">a-very-long-branch-name-that-does-not-fit</Truncate>
```

#### Truncate props

| Prop         | Type                  | Default | Description                                                          |
| :----------- | :-------------------- | :------ | :------------------------------------------------------------------- |
| `title`      | `string`              | –       | **Required.** The full text, set as the element's `title` attribute. |
| `maxWidth`   | `number \| string`    | `125`   | Sets the max-width of the text. Numbers are treated as pixels.       |
| `inline`     | `boolean`             | `false` | Displays text as inline block and vertical aligns to the top.        |
| `expandable` | `boolean`             | `false` | Allows the truncated text to be displayed on hover.                  |
| `as`         | `ElementType`         | `'div'` | The element or component to render as.                               |
| `className`  | `string`              | –       | Class name for custom styling                                        |
| `style`      | `React.CSSProperties` | –       | Inline styles for the element                                        |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Text](Text.md)
- [Tooltip](Tooltip.md)

## Sources

- **Code:** `packages/react/src/Truncate/Truncate.tsx`, `packages/react/src/Truncate/Truncate.module.css`, `packages/react/src/Truncate/Truncate.docs.json`
- **Guidance:** [Truncate on primer.style](https://primer.style/product/components/truncate/)
