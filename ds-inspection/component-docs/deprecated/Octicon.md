---
title: Octicon
description: "Octicon displays an icon from GitHub's icon set."
category: components
status: deprecated
source: packages/react/src/Octicon/Octicon.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Octicon

Octicon displays an icon from GitHub's icon set.

> **Deprecated.** Use the icon directly from `@primer/octicons-react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Accessibility

- Give the icon a text alternative if it carries meaning. Otherwise it is hidden from screen readers.

## Platform mapping

### React

```tsx
import {Octicon} from '@primer/react/deprecated'
import {CheckIcon} from '@primer/octicons-react'
```

```tsx
<Octicon icon={CheckIcon} />
```

#### Octicon props

| Prop            | Type                                                          | Default        | Description                                                                                                                            |
| :-------------- | :------------------------------------------------------------ | :------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`    | `string`                                                      | –              | Specifies the aria-label attribute, which is read verbatim by screen readers                                                           |
| `icon`          | `React.ElementType`                                           | –              | **Required.** The [Octicon](https://primer.style/octicons/) icon component to render.                                                  |
| `fill`          | `string`                                                      | `currentColor` | Sets an override color for the Octicon. Compatible with colors from the [Primer color system](https://primer.style/primitives/colors). |
| `size`          | `number \| 'small' \| 'medium' \| 'large'`                    | `16`           | Sets the uniform `width` and `height` of the SVG element                                                                               |
| `verticalAlign` | `'middle' \| 'text-bottom' \| 'text-top' \| 'top' \| 'unset'` | `text-bottom`  | Sets the `vertical-align` CSS property                                                                                                 |
| `as`            | `React.ElementType`                                           | –              | Passed through to the icon component. Has no effect on icons from `@primer/octicons-react`, which always render an `&lt;svg>`.         |

## Related components

- [IconButton](../IconButton.md)

## Sources

- **Code:** `packages/react/src/Octicon/Octicon.tsx`, `packages/react/src/Octicon/Octicon.figma.tsx`, `packages/react/src/Octicon/Octicon.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
