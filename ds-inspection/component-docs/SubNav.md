---
title: SubNav
description: 'SubNav is a horizontal row of links for a second level of navigation.'
category: components
status: alpha
source: packages/react/src/SubNav/SubNav.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SubNav

SubNav is a horizontal row of links for a second level of navigation.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a few related pages below the main navigation.

**Use something else:**

- For most page navigation, use UnderlineNav. For longer lists, use NavList.

## Anatomy

| Part  | Purpose          |
| :---- | :--------------- |
| Links | Groups the links |
| Link  | One page         |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                     |
| :---------------- | :--------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-emphasis`, `bgColor-muted`, `borderColor-default`, `fgColor-default`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-16`, `base-size-8`                                                                              |
| Text              | `base-text-weight-medium`, `text-body-size-medium`                                                         |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                                                                  |

## Content and layout

**Do**

- Mark the current page

## Accessibility

- It is a navigation region, so give it a name that differs from others on the page.

## Platform mapping

### React

```tsx
import {SubNav} from '@primer/react'
```

```tsx
<SubNav aria-label="Settings">
  <SubNav.Links>
    <SubNav.Link href="#general" selected>
      General
    </SubNav.Link>
    <SubNav.Link href="#access">Access</SubNav.Link>
  </SubNav.Links>
</SubNav>
```

#### SubNav props

| Prop         | Type              | Default | Description                                                                            |
| :----------- | :---------------- | :------ | :------------------------------------------------------------------------------------- |
| `actions`    | `React.ReactNode` | –       | Place another element, such as a button, to the opposite side of the navigation items. |
| `align`      | `'right'`         | –       | Use `right` to have navigation items aligned right.                                    |
| `full`       | `boolean`         | –       | Used to make navigation fill the width of the container.                               |
| `label`      | `string`          | –       | Used to set the `aria-label` on the top level `&lt;nav>` element.                      |
| `aria-label` | `string`          | –       | Used to set the `aria-label` on the top level `&lt;nav>` element.                      |

#### SubNav.Link props

| Prop       | Type                      | Default | Description                                                                                           |
| :--------- | :------------------------ | :------ | :---------------------------------------------------------------------------------------------------- |
| `href`     | `string`                  | –       | –                                                                                                     |
| `selected` | `boolean`                 | –       | Whether this item represents the current page. Sets `aria-current` and the selected styles.           |
| `to`       | `string \| Partial<Path>` | –       | Used when the item is rendered using a component like React Router's `Link`. The path to navigate to. |

No props are documented for `SubNav.Links`.

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [UnderlineNav](UnderlineNav.md)
- [NavList](NavList.md)

## Sources

- **Code:** `packages/react/src/SubNav/SubNav.tsx`, `packages/react/src/SubNav/SubNav.module.css`, `packages/react/src/SubNav/SubNav.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
