---
title: UnderlineNav
description: 'This older UnderlineNav is a row of links styled as tabs.'
category: components
status: deprecated
source: packages/react/src/deprecated/UnderlineNav/UnderlineNav.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# UnderlineNav

This older UnderlineNav is a row of links styled as tabs.

> **Deprecated.** Use the current UnderlineNav from `@primer/react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                       |
| :---------------- | :----------------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-muted`, `fgColor-accent`, `fgColor-default`, `fgColor-muted`, `underlineNav-borderColor-active` |
| Size and spacing  | `base-size-16`, `base-size-8`                                                                                |
| Text              | `text-body-size-medium`, `text-title-lineHeight-large`                                                       |
| Border and shadow | `borderWidth-thin`                                                                                           |

## Accessibility

- Give the navigation an accessible name, and mark the current page.

## Platform mapping

### React

```tsx
import {UnderlineNav} from '@primer/react/deprecated'
```

```tsx
<UnderlineNav aria-label="Repository">
  <UnderlineNav.Link href="#code" selected>
    Code
  </UnderlineNav.Link>
</UnderlineNav>
```

#### UnderlineNav props

| Prop         | Type              | Default | Description                                                                            |
| :----------- | :---------------- | :------ | :------------------------------------------------------------------------------------- |
| `actions`    | `React.ReactNode` | –       | Place another element, such as a button, to the opposite side of the navigation items. |
| `align`      | `'right'`         | –       | Use `right` to have navigation items aligned right.                                    |
| `full`       | `boolean`         | –       | Used to make navigation fill the width of the container.                               |
| `aria-label` | `string`          | –       | Used to set the `aria-label` on the top level `&lt;nav>` element.                      |

#### UnderlineNav.Link props

| Prop       | Type      | Default | Description |
| :--------- | :-------- | :------ | :---------- |
| `href`     | `string`  | –       | –           |
| `selected` | `boolean` | –       | –           |

## Related components

- [UnderlineNav](../UnderlineNav.md)

## Sources

- **Code:** `packages/react/src/deprecated/UnderlineNav/UnderlineNav.tsx`, `packages/react/src/deprecated/UnderlineNav/UnderlineNav.module.css`, `packages/react/src/deprecated/UnderlineNav/UnderlineNav.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
