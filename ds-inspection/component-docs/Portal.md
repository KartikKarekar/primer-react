---
title: Portal
description: 'Portal renders content in another part of the document, outside its parent.'
category: components
status: alpha
source: packages/react/src/Portal/Portal.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Portal

Portal renders content in another part of the document, outside its parent.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when a floating element would be cut off by its container.

**Use something else:**

- Dialog, ActionMenu and other overlays already do this.

**Note:** The default container sits near the end of the document. You can register your own.

## Accessibility

- Moving content changes reading order. Manage focus so keyboard and screen reader users reach it.

## Platform mapping

### React

```tsx
import {Portal} from '@primer/react'
```

```tsx
<Portal>Rendered outside the parent</Portal>
```

#### Portal props

| Prop            | Type         | Default | Description                                                                                                                                                               |
| :-------------- | :----------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onMount`       | `() => void` | –       | Called when this portal is added to the DOM                                                                                                                               |
| `containerName` | `string`     | –       | Renders the portal children into the container registered with the given name (see `registerPortalRoot`). If omitted, children are rendered into the default portal root. |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Overlay](Overlay.md)
- [Dialog](Dialog.md)

## Sources

- **Code:** `packages/react/src/Portal/Portal.tsx`, `packages/react/src/Portal/Portal.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
