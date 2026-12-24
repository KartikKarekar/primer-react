---
title: AriaStatus
description: 'AriaStatus announces an update to screen reader users when they are free to hear it.'
category: components
status: alpha
source: packages/react/src/live-region/AriaStatus.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# AriaStatus

AriaStatus announces an update to screen reader users when they are free to hear it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for results, progress and saved changes.

**Use something else:**

- For urgent errors, use AriaAlert.

## Content and layout

**Do**

- Keep messages short

## Accessibility

- It announces when its text changes. To announce when it first appears, turn on `announceOnShow`.

## Platform mapping

### React

```tsx
import {AriaStatus} from '@primer/react'
```

```tsx
<AriaStatus announceOnShow>3 results found</AriaStatus>
```

#### AriaStatus props

| Prop             | Type          | Default | Description                                                                                                 |
| :--------------- | :------------ | :------ | :---------------------------------------------------------------------------------------------------------- |
| `announceOnShow` | `boolean`     | `false` | Specify if the content of the element should be announced when this component is rendered and is not hidden |
| `hidden`         | `boolean`     | `false` | Specify if the element is hidden                                                                            |
| `delayMs`        | `number`      | –       | Provide a delay in milliseconds before the announcement is made                                             |
| `as`             | `ElementType` | `'div'` | Element or component to render                                                                              |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [AriaAlert](AriaAlert.md)
- [Announce](Announce.md)
- [VisuallyHidden](VisuallyHidden.md)

## Sources

- **Code:** `packages/react/src/live-region/AriaStatus.tsx`, `packages/react/src/live-region/AriaStatus.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
