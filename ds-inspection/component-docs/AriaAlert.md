---
title: AriaAlert
description: 'AriaAlert announces an urgent message to screen reader users, interrupting what is being read.'
category: components
status: alpha
source: packages/react/src/live-region/AriaAlert.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# AriaAlert

AriaAlert announces an urgent message to screen reader users, interrupting what is being read.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for errors people must know about now.

**Use something else:**

- For anything that can wait, use AriaStatus.

## Content and layout

**Do**

- Keep messages short

## Accessibility

- It announces as soon as it appears. Use it rarely, because it interrupts.

## Platform mapping

### React

```tsx
import {AriaAlert} from '@primer/react'
```

```tsx
<AriaAlert>Your session has expired</AriaAlert>
```

#### AriaAlert props

| Prop             | Type          | Default | Description                                                                                                 |
| :--------------- | :------------ | :------ | :---------------------------------------------------------------------------------------------------------- |
| `announceOnShow` | `boolean`     | `true`  | Specify if the content of the element should be announced when this component is rendered and is not hidden |
| `hidden`         | `boolean`     | `false` | Specify if the element is hidden                                                                            |
| `as`             | `ElementType` | `'div'` | Element or component to render                                                                              |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [AriaStatus](AriaStatus.md)
- [Announce](Announce.md)
- [Banner](Banner.md)

## Sources

- **Code:** `packages/react/src/live-region/AriaAlert.tsx`, `packages/react/src/live-region/AriaAlert.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
