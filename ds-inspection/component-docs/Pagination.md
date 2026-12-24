---
title: Pagination
description: 'Pagination is a row of links for moving through pages of content.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34607-94621
source: packages/react/src/Pagination/Pagination.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Pagination

Pagination is a row of links for moving through pages of content.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when content is easier to browse in pages.

**Use something else:**

- If everything fits on one page, don't show it.

## Anatomy

| Part              | Purpose                              |
| :---------------- | :----------------------------------- |
| Previous and next | Move one page at a time              |
| Page numbers      | Go to a specific page. Can be hidden |

## States

| State    | What it means          |
| :------- | :--------------------- |
| Rest     | Ready to use           |
| Hover    | The pointer is over it |
| Disabled | Can't be used          |
| Current  | The current page       |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**Pagination**

| Applies to | Text                    |
| :--------- | :---------------------- |
| All        | `fgColor-muted` #59636E |

**Pagination.Page**

| State   | Background                        | Border                        | Text                         |
| :------ | :-------------------------------- | :---------------------------- | :--------------------------- |
| rest    | –                                 | –                             | `fgColor-default` #1F2328    |
| hover   | –                                 | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328    |
| current | `bgColor-accent-emphasis` #0969DA | –                             | `fgColor-onEmphasis` #FFFFFF |

**Pagination.PageDirection**

| State    | Border                        | Text                    |
| :------- | :---------------------------- | :---------------------- |
| default  | –                             | `fgColor-link` #0969DA  |
| hover    | `borderColor-default` #D1D9E0 | `fgColor-link` #0969DA  |
| disabled | –                             | `fgColor-muted` #59636E |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                             |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-emphasis`, `borderColor-muted`, `control-transparent-bgColor-hover`, `fgColor-accent`, `fgColor-default`, `fgColor-disabled`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-20`, `base-size-32`, `base-size-4`, `base-size-8`                                                                                                       |
| Border and shadow | `borderRadius-medium`                                                                                                                                              |

## Content and layout

**Do**

- Give every page its own URL
- Place it after the content
- Balance the number of items per page

**Don't**

- Hide the page numbers on narrow screens only. People who zoom in would lose them

## Accessibility

- It is a navigation region named "Pagination". The current page is marked for screen readers.
- If the content changes without a page load, move focus to the start of the new content.

## Platform mapping

### Figma and React names

| Figma property | React prop  |
| :------------- | :---------- |
| `showPages`    | `showPages` |

Related Figma components: Pagination.Page (`4289:274`), Pagination.PageDirection (`4289:265`).

### React

```tsx
import {Pagination} from '@primer/react'
```

```tsx
<Pagination pageCount={10} currentPage={2} onPageChange={(event, page) => goTo(page)} />
```

#### Pagination props

| Prop                   | Type                                                                                                                                                                | Default | Description                                                                                    |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------ | :--------------------------------------------------------------------------------------------- |
| `currentPage`          | `number`                                                                                                                                                            | –       | **Required.** The currently selected page.                                                     |
| `pageCount`            | `number`                                                                                                                                                            | –       | **Required.** The total number of pages.                                                       |
| `hrefBuilder`          | `(n: number) => string`                                                                                                                                             | –       | A function to generate links based on page number. Defaults to linking to `#&lt;page number>`. |
| `marginPageCount`      | `number`                                                                                                                                                            | `1`     | How many pages to always show at the left and right of the component.                          |
| `onPageChange`         | `(e: React.MouseEvent, n: number) => void`                                                                                                                          | –       | Called with event and page number when a page is clicked.                                      |
| `showPages`            | `boolean \| ResponsiveValue<boolean>`                                                                                                                               | `true`  | Whether or not to show the individual page links.                                              |
| `surroundingPageCount` | `number`                                                                                                                                                            | `2`     | How many pages to display on each side of the currently selected page.                         |
| `renderPage`           | `(props: { key: string; children: ReactNode; number: number; className: string; 'data-component': "Pagination.Page"; } & Omit<{ href?: string \| undefined; rel...` | –       | Provide a custom component or render prop to render each page link within the component.       |
| `className`            | `string`                                                                                                                                                            | –       | Class name for custom styling                                                                  |

## Related components

- [DataTable](DataTable.md)

## Sources

- **Figma:** Primer Web (Community), Pagination `34607:94621`
- **Code:** `packages/react/src/Pagination/Pagination.tsx`, `packages/react/src/Pagination/Pagination.module.css`, `packages/react/src/Pagination/Pagination.figma.tsx`, `packages/react/src/Pagination/Pagination.docs.json`
- **Guidance:** [Pagination on primer.style](https://primer.style/product/components/pagination/)
