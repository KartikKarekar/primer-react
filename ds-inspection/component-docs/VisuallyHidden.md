---
title: VisuallyHidden
description: 'VisuallyHidden hides text on screen but keeps it for screen readers.'
category: components
status: alpha
source: packages/react/src/VisuallyHidden/VisuallyHidden.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# VisuallyHidden

VisuallyHidden hides text on screen but keeps it for screen readers.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to add context that sighted people get from the design.

**Use something else:**

- To hide content from everyone, remove it. To hide it by screen size, use Hidden.

## Content and layout

**Do**

- Prefer visible text when there is room

**Don't**

- Hide information that everyone would find useful

## Accessibility

- If something inside it gets focus, it becomes visible.

## Platform mapping

### React

```tsx
import {VisuallyHidden} from '@primer/react'
```

```tsx
<VisuallyHidden>Opens in a new tab</VisuallyHidden>
```

#### VisuallyHidden props

| Prop        | Type              | Default | Description                                                              |
| :---------- | :---------------- | :------ | :----------------------------------------------------------------------- |
| `children`  | `React.ReactNode` | –       | Content that is hidden visually but available to assistive technologies. |
| `className` | `string`          | –       | CSS class for custom styling                                             |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Hidden](Hidden.md)
- [AriaStatus](AriaStatus.md)

## Sources

- **Code:** `packages/react/src/VisuallyHidden/VisuallyHidden.tsx`, `packages/react/src/VisuallyHidden/VisuallyHidden.module.css`, `packages/react/src/VisuallyHidden/VisuallyHidden.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
