---
title: Breadcrumbs
description: 'Breadcrumbs show where the current page sits in the site and link back to its parent pages.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=20135-70690
source: packages/react/src/Breadcrumbs/Breadcrumbs.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Breadcrumbs

Breadcrumbs show where the current page sits in the site and link back to its parent pages.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use them on deeply nested pages, or pages without section navigation.

**Use something else:**

- For links between sibling pages, use UnderlineNav or NavList.

## Options in the design

| Option | Values                     | Default |
| :----- | :------------------------- | :------ |
| Items  | 2, 3, 4, 5, 6, 7, 8, 9, 10 | 2       |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                   |
| :--------- | :--------------------- |
| All        | `fgColor-link` #0969DA |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                              |
| :---------------- | :------------------------------------------------------------------------------------------------------------------ |
| Color             | `control-transparent-bgColor-hover`, `fgColor-default`, `fgColor-link`, `fgColor-muted`, `overlay-bgColor`          |
| Size and spacing  | `base-size-4`, `base-size-6`, `control-small-size`, `overlay-offset`, `overlay-width-small`, `overlay-width-xsmall` |
| Text              | `base-text-weight-semibold`, `text-body-size-medium`                                                                |
| Border and shadow | `borderRadius-large`, `borderRadius-medium`, `borderRadius-small`, `shadow-floating-small`                          |

## Content and layout

**Do**

- Make each item a link, ending with the current page
- Keep to 10 items or fewer

## Accessibility

- They are a navigation region named "Breadcrumbs", with the items in an ordered list.
- Mark the last item as the current page. In React, this isn't automatic.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `items`.

### React

```tsx
import {Breadcrumbs} from '@primer/react'
```

```tsx
<Breadcrumbs>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/settings">Settings</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/settings/profile" selected>
    Profile
  </Breadcrumbs.Item>
</Breadcrumbs>
```

#### Breadcrumbs props

| Prop        | Type                                   | Default    | Description                                                                                                                                                                                                                                                                                                                                                                        |
| :---------- | :------------------------------------- | :--------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                               | –          | Optional class name for the breadcrumbs container.                                                                                                                                                                                                                                                                                                                                 |
| `children`  | `React.ReactNode`                      | –          | Breadcrumb items to render. Each item should be a `Breadcrumbs.Item` component.                                                                                                                                                                                                                                                                                                    |
| `overflow`  | `'wrap' \| 'menu' \| 'menu-with-root'` | `'wrap'`   | Controls the overflow behavior of the breadcrumbs. By default all overflowing crumbs will "wrap" in the given space taking up extra height. In the "menu" option we'll see the overflowing crumbs as part of a menu like dropdown instead of the root breadcrumb. In "menu-with-root" we see that instead of the root, the menu button will take the place of the next breadcrumb. |
| `variant`   | `'normal' \| 'spacious'`               | `'normal'` | Controls the visual variant of the breadcrumbs. By default, the breadcrumbs will have a normal appearance. In the "spacious" option, the breadcrumbs will have increased padding and a more relaxed layout.                                                                                                                                                                        |
| `style`     | `React.CSSProperties`                  | –          | Allows passing of CSS custom properties to the breadcrumbs container.                                                                                                                                                                                                                                                                                                              |

#### Breadcrumbs.Item props

| Prop        | Type                                 | Default | Description                                                                                           |
| :---------- | :----------------------------------- | :------ | :---------------------------------------------------------------------------------------------------- |
| `selected`  | `boolean`                            | `false` | Whether this item represents the current page. Sets `aria-current="page"` for accessibility.          |
| `to`        | `string \| Partial<Path>`            | –       | Used when the item is rendered using a component like React Router's `Link`. The path to navigate to. |
| `href`      | `string`                             | –       | The URL that the breadcrumb item links to. Used with regular anchor elements.                         |
| `children`  | `React.ReactNode`                    | –       | The content to display inside the breadcrumb item, typically text.                                    |
| `ref`       | `React.RefObject<HTMLAnchorElement>` | –       | Reference to the element                                                                              |
| `as`        | `ElementType`                        | `'a'`   | The element or component to render the item as.                                                       |
| `className` | `string`                             | –       | Class name(s) for custom styling.                                                                     |

## Related components

- [PageHeader](PageHeader.md)
- [NavList](NavList.md)

## Sources

- **Figma:** Primer Web (Community), Breadcrumbs `20135:70690`
- **Code:** `packages/react/src/Breadcrumbs/Breadcrumbs.tsx`, `packages/react/src/Breadcrumbs/Breadcrumbs.module.css`, `packages/react/src/Breadcrumbs/Breadcrumbs.figma.tsx`, `packages/react/src/Breadcrumbs/Breadcrumbs.docs.json`
- **Guidance:** [Breadcrumbs on primer.style](https://primer.style/product/components/breadcrumbs/)
