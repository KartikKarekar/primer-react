---
title: ScrollableRegion
description: 'ScrollableRegion makes content that scrolls usable with a keyboard.'
category: components
status: draft
source: packages/react/src/ScrollableRegion/ScrollableRegion.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ScrollableRegion

ScrollableRegion makes content that scrolls usable with a keyboard.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it around wide or tall content that can overflow, such as a table or code block.

## Content and layout

**Do**

- Give it a name that describes the content

## Accessibility

- When the content overflows, it becomes a named region that can be focused and scrolled with the arrow keys. When everything fits, it adds no tab stop.

## Platform mapping

### React

```tsx
import {ScrollableRegion} from '@primer/react/experimental'
```

```tsx
<ScrollableRegion aria-label="Build log">
  <pre>Build output</pre>
</ScrollableRegion>
```

#### ScrollableRegion props

| Prop              | Type              | Default | Description                                                                                                   |
| :---------------- | :---------------- | :------ | :------------------------------------------------------------------------------------------------------------ |
| `aria-label`      | `string`          | –       | Labels the region when it overflows. Provide either `aria-label` or `aria-labelledby`.                        |
| `aria-labelledby` | `string`          | –       | Id of the element that labels the region when it overflows. Provide either `aria-label` or `aria-labelledby`. |
| `children`        | `React.ReactNode` | –       | Content                                                                                                       |
| `className`       | `string`          | –       | CSS class for custom styling                                                                                  |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [DataTable](DataTable.md)

## Sources

- **Code:** `packages/react/src/ScrollableRegion/ScrollableRegion.tsx`, `packages/react/src/ScrollableRegion/ScrollableRegion.module.css`, `packages/react/src/ScrollableRegion/ScrollableRegion.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
