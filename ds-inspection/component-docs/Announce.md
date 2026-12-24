---
title: Announce
description: 'Announce reads its text aloud to screen reader users when it appears or changes.'
category: components
status: draft
source: packages/react/src/live-region/Announce.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Announce

Announce reads its text aloud to screen reader users when it appears or changes.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to build a custom announcement.

**Use something else:**

- For most cases, use AriaStatus for updates and AriaAlert for urgent messages.

## Variants

| Variant   | Meaning                                                    |
| :-------- | :--------------------------------------------------------- |
| Polite    | Waits until the screen reader is free. This is the default |
| Assertive | Interrupts                                                 |

## Content and layout

**Do**

- Keep messages short

## Accessibility

- Its text is also visible. Put it in VisuallyHidden if only screen readers need it.
- Don't announce the same thing twice.

## Platform mapping

### React

```tsx
import {Announce} from '@primer/react/experimental'
```

```tsx
<Announce>3 results found</Announce>
```

#### Announce props

| Prop             | Type                      | Default    | Description                                                                                                      |
| :--------------- | :------------------------ | :--------- | :--------------------------------------------------------------------------------------------------------------- |
| `as`             | `React.ElementType`       | `'div'`    | Element or component to render                                                                                   |
| `announceOnShow` | `boolean`                 | `false`    | Specify if the content of the element should be announced when this component is rendered and is not hidden      |
| `hidden`         | `boolean`                 | `false`    | Specify if the element is hidden                                                                                 |
| `delayMs`        | `number`                  | –          | Provide a delay in milliseconds before the announcement is made. This will only work with `polite` announcements |
| `politeness`     | `'assertive' \| 'polite'` | `'polite'` | The politeness level to use for the announcement                                                                 |

## Design and code differences

- The code comment and props table say `announceOnShow` is off by default. The code turns it on.
- It has no component of its own in Primer Web (Community).

## Related components

- [AriaStatus](AriaStatus.md)
- [AriaAlert](AriaAlert.md)
- [VisuallyHidden](VisuallyHidden.md)

## Sources

- **Code:** `packages/react/src/live-region/Announce.tsx`, `packages/react/src/live-region/Announce.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
