---
title: Hidden
description: 'Hidden hides content on the screen sizes you choose.'
category: components
status: draft
source: packages/react/src/Hidden/Hidden.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Hidden

Hidden hides content on the screen sizes you choose.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when a layout needs different content on narrow, regular or wide screens.

**Use something else:**

- To hide content visually but keep it for screen readers, use VisuallyHidden.

## Variants

| Variant | Meaning                                                                   |
| :------ | :------------------------------------------------------------------------ |
| Narrow  | Hidden below 768px                                                        |
| Regular | Hidden from 768px up to 1400px. Add wide to hide it on larger screens too |
| Wide    | Hidden from 1400px                                                        |

## Content and layout

**Don't**

- Remove a feature on narrow screens without another way to reach it

## Accessibility

- Hidden content is also hidden from screen readers. People who zoom in get the narrow layout, so nothing essential can be missing there.

## Platform mapping

### React

```tsx
import {Hidden} from '@primer/react/experimental'
```

```tsx
<Hidden when="narrow">Shown on larger screens only</Hidden>
```

#### Hidden props

| Prop        | Type                                                                        | Default | Description                                                            |
| :---------- | :-------------------------------------------------------------------------- | :------ | :--------------------------------------------------------------------- |
| `when`      | `Array<'narrow' \| 'regular' \| 'wide'> \| 'narrow' \| 'regular' \| 'wide'` | –       | **Required.** In which viewport(s) the children are going to be hidden |
| `children`  | `React.ReactNode`                                                           | –       | **Required.** The content to hide in the given viewport(s)             |
| `className` | `string`                                                                    | –       | Class name(s) for custom styling                                       |
| `style`     | `CSSProperties`                                                             | –       | Inline styles applied to the wrapping element                          |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [VisuallyHidden](VisuallyHidden.md)
- [Stack](Stack.md)

## Sources

- **Code:** `packages/react/src/Hidden/Hidden.tsx`, `packages/react/src/Hidden/Hidden.module.css`, `packages/react/src/Hidden/Hidden.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
