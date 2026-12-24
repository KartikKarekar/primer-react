---
title: Tooltip
description: 'This older Tooltip shows text when people hover over or focus on an element.'
category: components
status: deprecated
source: packages/react/src/Tooltip/Tooltip.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Tooltip

This older Tooltip shows text when people hover over or focus on an element.

> **Deprecated.** Use the current Tooltip from `@primer/react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                         |
| :---------------- | :----------------------------------------------------------------------------- |
| Color             | `bgColor-emphasis`, `fgColor-onEmphasis`, `tooltip-bgColor`, `tooltip-fgColor` |
| Size and spacing  | `base-size-16`                                                                 |
| Text              | `fontStack-system`, `text-body-lineHeight-small`, `text-body-size-small`       |
| Border and shadow | `borderRadius-medium`                                                          |

## Accessibility

- It can be placed on elements that aren't interactive, where keyboard users can't reach it.

## Platform mapping

### React

```tsx
import {Button} from '@primer/react'
import {Tooltip} from '@primer/react/deprecated'
```

```tsx
<Tooltip aria-label="Copy link">
  <Button>Copy</Button>
</Tooltip>
```

#### Tooltip props

| Prop         | Type                                                       | Default | Description                                                                       |
| :----------- | :--------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------- |
| `align`      | `'left' \| 'right'`                                        | –       | Aligns the tooltip to the left or right edge of the target.                       |
| `direction`  | `'n' \| 'ne' \| 'e' \| 'se' \| 's' \| 'sw' \| 'w' \| 'nw'` | `'n'`   | Sets where the tooltip renders in relation to the target.                         |
| `text`       | `string`                                                   | –       | The text displayed in the tooltip. It is also used as the tooltip's `aria-label`. |
| `noDelay`    | `boolean`                                                  | –       | When set to `true`, tooltip appears without any delay.                            |
| `aria-label` | `string`                                                   | –       | Text used in `aria-label` (for accessibility)                                     |
| `wrap`       | `boolean`                                                  | –       | Use `true` to allow text within tooltip to wrap.                                  |

## Related components

- [Tooltip](../Tooltip.md)

## Sources

- **Code:** `packages/react/src/Tooltip/Tooltip.tsx`, `packages/react/src/Tooltip/Tooltip.module.css`, `packages/react/src/Tooltip/Tooltip.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
