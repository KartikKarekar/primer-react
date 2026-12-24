---
title: SideNav
description: 'SideNav is a vertical list of links.'
category: components
status: deprecated
source: packages/react/src/SideNav.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SideNav

SideNav is a vertical list of links.

> **Deprecated.** Use NavList. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                           |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-muted`, `bgColor-neutral-muted`, `borderColor-default`, `borderColor-muted`, `fgColor-accent`, `fgColor-default`, `fgColor-muted`, `underlineNav-borderColor-active` |
| Size and spacing  | `base-size-16`, `base-size-4`                                                                                                                                                                    |
| Text              | `base-text-weight-medium`                                                                                                                                                                        |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                                                                                                                                                        |

## Accessibility

- Give the navigation an accessible name, and mark the current page.

## Platform mapping

### React

```tsx
import {SideNav} from '@primer/react'
```

```tsx
<SideNav aria-label="Settings">
  <SideNav.Link href="#profile" selected>
    Profile
  </SideNav.Link>
</SideNav>
```

#### SideNav props

| Prop         | Type                        | Default | Description                    |
| :----------- | :-------------------------- | :------ | :----------------------------- |
| `as`         | `React.ElementType`         | –       | Element or component to render |
| `variant`    | `'lightweight' \| 'normal'` | –       | –                              |
| `bordered`   | `boolean`                   | –       | –                              |
| `className`  | `string`                    | –       | CSS class for custom styling   |
| `children`   | `React.ReactNode`           | –       | Content                        |
| `aria-label` | `string`                    | –       | –                              |

#### SideNav.Link props

| Prop         | Type                 | Default | Description                                                                                               |
| :----------- | :------------------- | :------ | :-------------------------------------------------------------------------------------------------------- |
| `as`         | `React.ElementType`  | –       | Element or component to render                                                                            |
| `hoverColor` | `string`             | –       | **Deprecated.** Has no effect. Use CSS modules to style the hover color instead.                          |
| `muted`      | `boolean`            | `false` | Uses a less prominent shade for Link color, and the default link shade on hover.                          |
| `inline`     | `boolean`            | `false` | Set to true for links adjacent to text, underlining them for clear visibility and improved accessibility. |
| `to`         | `To`                 | –       | –                                                                                                         |
| `selected`   | `boolean`            | –       | –                                                                                                         |
| `variant`    | `'full' \| 'normal'` | –       | –                                                                                                         |

## Related components

- [NavList](../NavList.md)

## Sources

- **Code:** `packages/react/src/SideNav.tsx`, `packages/react/src/SideNav.module.css`, `packages/react/src/Link/Link.module.css`, `packages/react/src/SideNav.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
