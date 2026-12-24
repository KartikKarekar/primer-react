---
title: Details
description: 'Details shows or hides content when its button is activated.'
category: components
status: alpha
source: packages/react/src/Details/Details.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Details

Details shows or hides content when its button is activated.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for optional content that most people can skip.

**Use something else:**

- For required or critical information, always show it.

## Anatomy

| Part    | Purpose                                                           |
| :------ | :---------------------------------------------------------------- |
| Summary | The control that opens and closes the content. It must come first |
| Content | What is shown or hidden                                           |

## Content and layout

**Do**

- Say what will be shown in the button label
- Start open if people are likely to miss something useful

## Accessibility

- Enter and Space toggle it, and screen readers announce whether it is open.
- Focus must not jump when it opens or closes.

## Platform mapping

### React

```tsx
import {Details} from '@primer/react'
```

```tsx
<Details>
  <Details.Summary>Show error log</Details.Summary>
  <p>No errors found.</p>
</Details>
```

Details has no documented props of its own.

#### Details.Summary props

| Prop       | Type                | Default     | Description                        |
| :--------- | :------------------ | :---------- | :--------------------------------- |
| `as`       | `React.ElementType` | `'summary'` | HTML element to render summary as. |
| `children` | `React.ReactNode`   | –           | Content of the summary.            |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Button](Button.md)
- [Dialog](Dialog.md)

## Sources

- **Code:** `packages/react/src/Details/Details.tsx`, `packages/react/src/Details/Details.module.css`, `packages/react/src/Details/Details.docs.json`
- **Guidance:** [Details on primer.style](https://primer.style/product/components/details/)
