---
title: CircleBadge
description: 'CircleBadge shows the logo of a third-party service inside a circle.'
category: components
status: deprecated
source: packages/react/src/CircleBadge/CircleBadge.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# CircleBadge

CircleBadge shows the logo of a third-party service inside a circle.

> **Deprecated.** Use an icon from `@primer/octicons-react` with your own styling. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                  |
| :---------------- | :---------------------- |
| Color             | `bgColor-default`       |
| Border and shadow | `shadow-resting-medium` |

## Accessibility

- Give the icon a text alternative unless the service is named nearby.

## Platform mapping

### React

```tsx
import {CircleBadge} from '@primer/react'
import {ZapIcon} from '@primer/octicons-react'
```

```tsx
<CircleBadge>
  <CircleBadge.Icon icon={ZapIcon} aria-label="Integration" />
</CircleBadge>
```

#### CircleBadge props

| Prop      | Type                              | Default    | Description                                                                 |
| :-------- | :-------------------------------- | :--------- | :-------------------------------------------------------------------------- |
| `variant` | `'small' \| 'medium' \| 'large'`  | `'medium'` | Creates a smaller or larger badge. Has no effect if the `size` prop is set  |
| `size`    | `number`                          | –          | Sets the size of the badge in pixels. Overrides the `variant` prop when set |
| `inline`  | `boolean`                         | `false`    | Styles the badge to `display: inline`                                       |
| `ref`     | `React.RefObject<HTMLDivElement>` | –          | Reference to the element                                                    |
| `as`      | `React.ElementType`               | `'div'`    | The element or component to render the badge as.                            |

#### CircleBadge.Icon props

| Prop | Type                | Default | Description                                                                                                                    |
| :--- | :------------------ | :------ | :----------------------------------------------------------------------------------------------------------------------------- |
| `as` | `React.ElementType` | –       | Passed through to the icon component. Has no effect on icons from `@primer/octicons-react`, which always render an `&lt;svg>`. |

## Related components

- [Avatar](../Avatar.md)

## Sources

- **Code:** `packages/react/src/CircleBadge/CircleBadge.tsx`, `packages/react/src/CircleBadge/CircleBadge.module.css`, `packages/react/src/CircleBadge/CircleBadge.docs.json`
- **Guidance:** [CircleBadge on primer.style](https://primer.style/product/components/circle-badge/)
