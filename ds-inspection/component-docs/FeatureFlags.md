---
title: FeatureFlags
description: 'FeatureFlags turns Primer features on or off for everything inside it.'
category: components
status: draft
source: packages/react/src/FeatureFlags/FeatureFlags.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# FeatureFlags

FeatureFlags turns Primer features on or off for everything inside it.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to try a Primer change before it becomes the default.

**Use something else:**

- For your product's own flags, use your own flag system.

**Note:** Flags set closer to a component override those set further out.

## Content and layout

**Do**

- Wrap the smallest area that needs the flag

## Accessibility

- It shows nothing on screen. A flag can change a component's accessibility behavior, so test again after switching one on.

## Platform mapping

### React

```tsx
import {Timeline} from '@primer/react'
import {FeatureFlags} from '@primer/react/experimental'
```

```tsx
<FeatureFlags flags={{primer_react_timeline_list_semantics: true}}>
  <Timeline />
</FeatureFlags>
```

#### FeatureFlags props

| Prop    | Type                                       | Default | Description                                                                   |
| :------ | :----------------------------------------- | :------ | :---------------------------------------------------------------------------- |
| `flags` | `{ [key: string]: boolean \| undefined; }` | –       | **Required.** Object where keys are feature flag names and values are boolean |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [BaseStyles](BaseStyles.md)
- [ThemeProvider](ThemeProvider.md)

## Sources

- **Code:** `packages/react/src/FeatureFlags/FeatureFlags.tsx`, `packages/react/src/FeatureFlags/FeatureFlags.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
