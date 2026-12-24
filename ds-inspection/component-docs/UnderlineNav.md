---
title: UnderlineNav
description: 'UnderlineNav is a row of links styled as tabs, for moving between related pages.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=26717-1390
source: packages/react/src/UnderlineNav/UnderlineNav.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# UnderlineNav

UnderlineNav is a row of links styled as tabs, for moving between related pages.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when each tab has its own URL.

**Use something else:**

- To switch content without changing the URL, use UnderlinePanels. For many items, use NavList.

## Anatomy

| Part          | Purpose                        |
| :------------ | :----------------------------- |
| Item          | A link to a page               |
| Icon          | Optional, before the label     |
| Counter       | Optional count after the label |
| Overflow menu | Holds items that don't fit     |

## Options in the design

| Option | Values                                      | Default    |
| :----- | :------------------------------------------ | :--------- |
| Type   | other, team, user, organization, repository | repository |

## States

| State    | What it means          |
| :------- | :--------------------- |
| Rest     | Ready to use           |
| Hover    | The pointer is over it |
| Focus    | Reached by keyboard    |
| Selected | The current choice     |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**UnderlineNav**

| Applies to | Border                        | Text                      |
| :--------- | :---------------------------- | :------------------------ |
| All        | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |

**UnderlineNav.Item**

| State    | Border                                    | Text                      |
| :------- | :---------------------------------------- | :------------------------ |
| default  | –                                         | `fgColor-default` #1F2328 |
| selected | `underlineNav-borderColor-active` #FD8C73 | `fgColor-default` #1F2328 |
| hover    | –                                         | `fgColor-default` #1F2328 |
| focus    | –                                         | `fgColor-default` #1F2328 |

**UnderlineNav.OverflowMenu**

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                             |
| :---------------- | :--------------------------------------------------------------------------------- |
| Color             | `borderColor-muted`, `underlineNav-borderColor-active`                             |
| Size and spacing  | `base-size-2`, `base-size-24`, `base-size-4`, `base-size-8`, `stack-gap-condensed` |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`                             |
| Border and shadow | `borderWidth-thin`                                                                 |

## Content and layout

**Do**

- Mark the current page when the page loads
- Keep labels short, and match them to the page title
- Give every item an icon, or none
- Place it directly above the content it changes

**Don't**

- Use it for steps in order
- Stack two directly on top of each other

## Accessibility

- It is a navigation region, so give it an accessible name.
- Mark the current item for screen readers. Counts are included in the item's name.
- Icons aren't announced, so the label must be enough.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `menu?`, `overflow?`, `Type`.

Related Figma components: UnderlineNav.Item (`18843:84823`), UnderlineNav.OverflowMenu (`18843:67477`).

### React

```tsx
import {UnderlineNav} from '@primer/react'
```

```tsx
<UnderlineNav aria-label="Repository">
  <UnderlineNav.Item href="#code" aria-current="page">
    Code
  </UnderlineNav.Item>
  <UnderlineNav.Item href="#issues" counter={12}>
    Issues
  </UnderlineNav.Item>
</UnderlineNav>
```

#### UnderlineNav props

| Prop                  | Type                                                                          | Default    | Description                                                                                                                                                                                             |
| :-------------------- | :---------------------------------------------------------------------------- | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`          | `string`                                                                      | –          | A unique name for the rendered nav landmark. It is also used for a visually hidden heading, "_aria-label_ navigation", rendered before the landmark.                                                    |
| `children`            | `React.ReactNode`                                                             | –          | **Required.** The `UnderlineNav.Item` elements to render.                                                                                                                                               |
| `loadingCounters`     | `boolean`                                                                     | `false`    | Loading state for all counters. It displays loading animation for individual counters (UnderlineNav.Item) until all are resolved. It is needed to prevent multiple layout shift.                        |
| `hideIconsBreakpoint` | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge' \| 'xxlarge' \| null` | `'medium'` | Controls the container width below which icons are hidden to save space. To keep icons visible in a narrow container, use a smaller breakpoint such as `xsmall`, or set to `null` to always show icons. |
| `variant`             | `'inset' \| 'flush'`                                                          | `'inset'`  | `inset` children are offset horizontally from container edges. `flush` children are flush horizontally with container edges, which aligns the tabs with the content above and below them.               |
| `as`                  | `React.ElementType`                                                           | `'nav'`    | The HTML element or React component used to render the outermost element.                                                                                                                               |
| `className`           | `string`                                                                      | –          | Class name applied to the outermost element.                                                                                                                                                            |

#### UnderlineNav.Item props

| Prop            | Type                                                                                             | Default | Description                                                                                                                                                                                                                                                                                                                                  |
| :-------------- | :----------------------------------------------------------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-current`  | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false' \| boolean`             | `false` | Set `aria-current` to `"page"` to indicate that the item represents the current page. Set `aria-current` to `"location"` to indicate that the item represents the current location on a page. For more information about `aria-current`, see [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current). |
| `counter`       | `number \| string`                                                                               | –       | The number to display in the counter label.                                                                                                                                                                                                                                                                                                  |
| `href`          | `string`                                                                                         | –       | The URL that the item navigates to. Native anchor items default to `href="#"`. When a custom component is supplied with `as`, no default `href` is added; provide the navigation props required by that component, such as `to` for React Router.                                                                                            |
| `icon`          | `React.FunctionComponent<IconProps> \| React.ReactElement<any>`                                  | –       | **Deprecated.** The leading icon comes before item label.                                                                                                                                                                                                                                                                                    |
| `leadingVisual` | `React.ReactElement`                                                                             | –       | The leading visual comes before item label.                                                                                                                                                                                                                                                                                                  |
| `onSelect`      | `(event: React.MouseEvent<HTMLAnchorElement> \| React.KeyboardEvent<HTMLAnchorElement>) => void` | –       | Called when the item is selected by click, Enter, or Space. For example, a manual route binding can be done here (i.e. `navigate(href)` for React Router).                                                                                                                                                                                   |
| `as`            | `React.ElementType`                                                                              | `'a'`   | Renders `UnderlineNav.Item` as given component i.e. react-router's Link                                                                                                                                                                                                                                                                      |
| `children`      | `React.ReactNode`                                                                                | –       | Primary content for the item.                                                                                                                                                                                                                                                                                                                |
| `className`     | `string`                                                                                         | –       | Class name(s) for custom styling.                                                                                                                                                                                                                                                                                                            |

## Related components

- [UnderlinePanels](UnderlinePanels.md)
- [NavList](NavList.md)
- [SegmentedControl](SegmentedControl.md)

## Sources

- **Figma:** Primer Web (Community), UnderlineNav `26717:1390`
- **Code:** `packages/react/src/UnderlineNav/UnderlineNav.tsx`, `packages/react/src/UnderlineNav/UnderlineNav.module.css`, `packages/react/src/UnderlineNav/UnderlineNav.figma.tsx`, `packages/react/src/UnderlineNav/UnderlineNav.docs.json`
- **Guidance:** [UnderlineNav on primer.style](https://primer.style/product/components/underline-nav/)
