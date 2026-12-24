---
title: TabNav
description: 'TabNav is a row of links that look like folder tabs.'
category: components
status: deprecated
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=24375-94677
source: packages/react/src/TabNav/TabNav.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# TabNav

TabNav is a row of links that look like folder tabs.

> **Deprecated.** Use UnderlineNav for links, or UnderlinePanels for tabs on one page. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## Options in the design

| Option | Values     | Default |
| :----- | :--------- | :------ |
| Items  | 2, 3, 4, 5 | 5       |

## States

| State    | What it means          |
| :------- | :--------------------- |
| Rest     | Ready to use           |
| Hover    | The pointer is over it |
| Selected | The current choice     |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**TabNav**

| Applies to | Border                        | Text                      |
| :--------- | :---------------------------- | :------------------------ |
| All        | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |

**TabNav.Link**

| State    | Background                | Border                        | Text                      |
| :------- | :------------------------ | :---------------------------- | :------------------------ |
| rest     | –                         | –                             | `fgColor-muted` #59636E   |
| hover    | –                         | –                             | `fgColor-default` #1F2328 |
| selected | `bgColor-default` #FFFFFF | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                      |
| :---------------- | :---------------------------------------------------------- |
| Color             | `bgColor-default`, `borderColor-default`, `fgColor-default` |
| Size and spacing  | `base-size-12`, `base-size-8`                               |
| Text              | `text-body-size-medium`                                     |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                   |

## Accessibility

- Give the navigation an accessible name, and mark the current page.

## Platform mapping

### Figma and React names

| Figma property    | React prop                         |
| :---------------- | :--------------------------------- |
| `trailingAction?` | Content or a part of the component |

Figma properties with no direct prop: `leadingGap?`, `(unnamed)`.

Related Figma components: TabNav.Link (`18247:69223`).

### React

```tsx
import {TabNav} from '@primer/react/deprecated'
```

```tsx
<TabNav aria-label="Main">
  <TabNav.Link href="#code" selected>
    Code
  </TabNav.Link>
</TabNav>
```

#### TabNav props

| Prop         | Type     | Default | Description                                                       |
| :----------- | :------- | :------ | :---------------------------------------------------------------- |
| `aria-label` | `string` | –       | Used to set the `aria-label` on the top level `&lt;nav>` element. |

#### TabNav.Link props

| Prop        | Type                      | Default | Description                                                                                                            |
| :---------- | :------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------- |
| `as`        | `React.ElementType`       | `'a'`   | The element or component to render.                                                                                    |
| `href`      | `string`                  | –       | The URL the link points to.                                                                                            |
| `selected`  | `boolean`                 | –       | Whether the tab is selected. Sets `aria-selected` and the selected styles.                                             |
| `to`        | `string \| Partial<Path>` | –       | Used when the item is rendered using a component like React Router's `Link`. The path to navigate to.                  |
| `className` | `string`                  | –       | Class name applied to the link.                                                                                        |
| `disabled`  | `boolean`                 | –       | Passed through to the rendered element, so it only takes effect on elements that support `disabled`, such as `button`. |

## Related components

- [UnderlineNav](../UnderlineNav.md)
- [UnderlinePanels](../UnderlinePanels.md)

## Sources

- **Figma:** Primer Web (Community), TabNav `24375:94677`
- **Code:** `packages/react/src/TabNav/TabNav.tsx`, `packages/react/src/TabNav/TabNav.module.css`, `packages/react/src/TabNav/TabNav.figma.tsx`, `packages/react/src/TabNav/TabNav.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
