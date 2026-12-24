---
title: PageLayout
description: 'PageLayout arranges the header, main content, side pane and footer of a page.'
category: components
status: alpha
source: packages/react/src/PageLayout/PageLayout.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# PageLayout

PageLayout arranges the header, main content, side pane and footer of a page.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for most pages.

**Use something else:**

- For a full-height split view, use SplitPageLayout. For smaller layouts, use Stack.

## Anatomy

| Part    | Purpose                           |
| :------ | :-------------------------------- |
| Header  | Page title and actions            |
| Content | The main content                  |
| Pane    | Side content, at the start or end |
| Sidebar | Full-height side area             |
| Footer  | Content at the bottom             |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens                                                                             |
| :--------------- | :--------------------------------------------------------------------------------- |
| Color            | `bgColor-default`, `bgColor-inset`, `bgColor-neutral-muted`, `borderColor-default` |
| Size and spacing | `base-size-16`, `base-size-24`, `base-size-8`                                      |

## Content and layout

**Do**

- Keep the same structure from page to page
- Check that panes stack in a sensible order on narrow screens

**Don't**

- Fill a sticky area with controls or long text

## Accessibility

- Its areas are landmarks. Name them if a page has more than one of the same kind.
- Provide a link that skips to the main content.
- Sticky areas must not cover the focused element.

## Platform mapping

### React

```tsx
import {PageLayout} from '@primer/react'
```

```tsx
<PageLayout>
  <PageLayout.Header>Header</PageLayout.Header>
  <PageLayout.Content>Content</PageLayout.Content>
  <PageLayout.Pane aria-label="Details">Pane</PageLayout.Pane>
</PageLayout>
```

#### PageLayout props

| Prop             | Type                                        | Default    | Description                                                                 |
| :--------------- | :------------------------------------------ | :--------- | :-------------------------------------------------------------------------- |
| `containerWidth` | `'full' \| 'medium' \| 'large' \| 'xlarge'` | `'xlarge'` | The maximum width of the page container.                                    |
| `padding`        | `'none' \| 'condensed' \| 'normal'`         | `'normal'` | The spacing between the outer edges of the page container and the viewport. |
| `columnGap`      | `'none' \| 'condensed' \| 'normal'`         | `'normal'` | The horizontal spacing between the content and the pane or sidebar.         |
| `rowGap`         | `'none' \| 'condensed' \| 'normal'`         | `'normal'` | The vertical spacing between the header, content, and footer.               |
| `className`      | `string`                                    | –          | Class name for custom styling.                                              |
| `style`          | `React.CSSProperties`                       | –          | Inline styles                                                               |

#### PageLayout.Header props

| Prop                | Type                                                                                  | Default     | Description                                                                                                                     |
| :------------------ | :------------------------------------------------------------------------------------ | :---------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`        | `string`                                                                              | –           | A unique label for the rendered banner landmark                                                                                 |
| `aria-labelledby`   | `string`                                                                              | –           | An id to an element which uniquely labels the rendered banner landmark                                                          |
| `padding`           | `'none' \| 'condensed' \| 'normal'`                                                   | `'none'`    | The amount of padding inside the header.                                                                                        |
| `divider`           | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'none'`    | The divider below the header. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.          |
| `dividerWhenNarrow` | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'` | **Deprecated.** The divider below the header at narrow viewport widths. Use the `divider` prop with a responsive value instead. |
| `hidden`            | `boolean \| ResponsiveValue<boolean>`                                                 | `false`     | Whether the header is hidden. Accepts a responsive value to hide it at specific viewport widths.                                |
| `className`         | `string`                                                                              | –           | Class name for custom styling.                                                                                                  |
| `style`             | `React.CSSProperties`                                                                 | –           | Inline styles                                                                                                                   |

#### PageLayout.Content props

| Prop              | Type                                        | Default  | Description                                                                                       |
| :---------------- | :------------------------------------------ | :------- | :------------------------------------------------------------------------------------------------ |
| `aria-label`      | `string`                                    | –        | A unique label for the rendered main landmark                                                     |
| `aria-labelledby` | `string`                                    | –        | An id to an element which uniquely labels the rendered main landmark                              |
| `as`              | `React.ElementType`                         | `'main'` | Provide an optional element type for the outermost element rendered by the component.             |
| `width`           | `'full' \| 'medium' \| 'large' \| 'xlarge'` | `'full'` | The maximum width of the content region.                                                          |
| `padding`         | `'none' \| 'condensed' \| 'normal'`         | `'none'` | The amount of padding inside the content.                                                         |
| `hidden`          | `boolean \| ResponsiveValue<boolean>`       | `false`  | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. |
| `className`       | `string`                                    | –        | Class name for custom styling.                                                                    |
| `style`           | `React.CSSProperties`                       | –        | Inline styles                                                                                     |

#### PageLayout.Pane props

| Prop                 | Type                                                                                  | Default       | Description                                                                                                                                                                                                                                                                                                                                                                                                    |
| :------------------- | :------------------------------------------------------------------------------------ | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`         | `string`                                                                              | –             | Label for the pane. Required if the pane overflows and doesn't have `aria-labelledby`.                                                                                                                                                                                                                                                                                                                         |
| `aria-labelledby`    | `string`                                                                              | –             | Id of an element that labels the pane. Required if the pane overflows and doesn't have `aria-label`.                                                                                                                                                                                                                                                                                                           |
| `width`              | `PaneWidthValue`                                                                      | `'medium'`    | The width of the pane. - Named sizes: `'small'` \| `'medium'` \| `'large'` - Custom object: `{min: string, default: string, max: string}` When `resizable` is enabled, this defines the default width and constraints (min/max bounds for dragging). Use `currentWidth` to control the displayed width.                                                                                                        |
| `minWidth`           | `number`                                                                              | `256`         | Minimum width of the pane in pixels. Only used with named `width` sizes. Ignored when `width` is a custom object (use `width.min` instead).                                                                                                                                                                                                                                                                    |
| `resizable`          | `boolean`                                                                             | `false`       | Enable resizable pane behavior. When `true`, the pane may be resized by the user via drag or keyboard. Uses localStorage persistence by default unless `onResizeEnd` is provided. Note: With default localStorage persistence in SSR, the server-rendered width may differ from the stored client width, causing a brief layout shift on hydration. Use `onResizeEnd` with server-aware storage to avoid this. |
| `currentWidth`       | `number`                                                                              | –             | Current/controlled width value in pixels. Required when `onResizeEnd` is provided. When provided, this is used as the current pane width instead of internal state. The `width` prop still defines the default used when resetting (e.g., double-click). Pass `undefined` when the persisted value has not loaded yet (e.g., async fetch).                                                                     |
| `onResizeEnd`        | `(width: number) => void`                                                             | –             | Callback fired when a resize operation ends (drag release or keyboard key up). When provided, this callback is used instead of localStorage persistence. Requires `currentWidth`.                                                                                                                                                                                                                              |
| `widthStorageKey`    | `string`                                                                              | `'paneWidth'` | localStorage key used to persist the pane width across sessions. Only applies when `resizable` is `true` and no `onResizeEnd` callback is provided.                                                                                                                                                                                                                                                            |
| `sticky`             | `boolean`                                                                             | `false`       | Whether the pane sticks to the top of the viewport while the content scrolls.                                                                                                                                                                                                                                                                                                                                  |
| `offsetHeader`       | `string \| number`                                                                    | `0`           | Pushes a sticky pane down to make room for a sticky header. A number is treated as pixels; use a string to include a unit, such as `'5rem'`.                                                                                                                                                                                                                                                                   |
| `padding`            | `'none' \| 'condensed' \| 'normal'`                                                   | `'none'`      | The amount of padding inside the pane.                                                                                                                                                                                                                                                                                                                                                                         |
| `divider`            | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'none'`      | The divider between the pane and the content. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.                                                                                                                                                                                                                                                                         |
| `dividerWhenNarrow`  | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'`   | **Deprecated.** The divider between the pane and the content at narrow viewport widths. Use the `divider` prop with a responsive value instead.                                                                                                                                                                                                                                                                |
| `hidden`             | `boolean \| ResponsiveValue<boolean>`                                                 | `false`       | Whether the pane is hidden. Accepts a responsive value to hide it at specific viewport widths.                                                                                                                                                                                                                                                                                                                 |
| `position`           | `'start' \| 'end' \| ResponsiveValue<'start' \| 'end'>`                               | `'end'`       | Which side of the page the pane is on. Accepts a responsive value to change the side at different viewport widths.                                                                                                                                                                                                                                                                                             |
| `ref`                | `React.RefObject<HTMLDivElement>`                                                     | –             | Reference to the element                                                                                                                                                                                                                                                                                                                                                                                       |
| `positionWhenNarrow` | `'inherit' \| 'start' \| 'end'`                                                       | `'inherit'`   | **Deprecated.** Which side of the page the pane is on at narrow viewport widths. Use the `position` prop with a responsive value instead.                                                                                                                                                                                                                                                                      |
| `id`                 | `string`                                                                              | –             | Id for the pane element.                                                                                                                                                                                                                                                                                                                                                                                       |
| `className`          | `string`                                                                              | –             | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                                                                 |
| `style`              | `React.CSSProperties`                                                                 | –             | Inline styles                                                                                                                                                                                                                                                                                                                                                                                                  |

#### PageLayout.Sidebar props

| Prop                | Type                                  | Default     | Description                                                                                                                                                                                                                                                                                                                                   |
| :------------------ | :------------------------------------ | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`        | `string`                              | –           | A unique label for the sidebar region.                                                                                                                                                                                                                                                                                                        |
| `aria-labelledby`   | `string`                              | –           | An id to an element which uniquely labels the sidebar region.                                                                                                                                                                                                                                                                                 |
| `position`          | `'start' \| 'end'`                    | `'start'`   | Position of the sidebar relative to the page layout. The sidebar spans the full height of the layout, adjacent to the header, content, and footer.                                                                                                                                                                                            |
| `width`             | `PaneWidth \| CustomWidthOptions`     | `'medium'`  | Width configuration for the sidebar. When `resizable` is enabled, this defines the default width and constraints (min/max bounds for dragging). Use `currentWidth` to control the displayed width.                                                                                                                                            |
| `minWidth`          | `number`                              | `256`       | Minimum width of the sidebar when resizable                                                                                                                                                                                                                                                                                                   |
| `resizable`         | `boolean`                             | `false`     | Whether the sidebar can be resized by the user. No persistence is applied by default; pass `widthStorageKey` to persist the width to localStorage, or use `onResizeEnd` with `currentWidth` for controlled persistence.                                                                                                                       |
| `currentWidth`      | `number`                              | –           | Current/controlled width value in pixels. Required when `onResizeEnd` is provided. When provided, this is used as the current sidebar width instead of internal state. The `width` prop still defines the default used when resetting (e.g., double-click). Pass `undefined` when the persisted value has not loaded yet (e.g., async fetch). |
| `onResizeEnd`       | `(width: number) => void`             | –           | Callback fired when a resize operation ends (drag release or keyboard key up). When provided, this callback is used instead of localStorage persistence. Requires `currentWidth`.                                                                                                                                                             |
| `widthStorageKey`   | `string`                              | –           | localStorage key used to persist the sidebar width across sessions. Only applies when `resizable` is `true` and no `onResizeEnd` callback is provided. When omitted, localStorage is not used.                                                                                                                                                |
| `padding`           | `'none' \| 'condensed' \| 'normal'`   | `'none'`    | The amount of padding inside the sidebar.                                                                                                                                                                                                                                                                                                     |
| `divider`           | `'none' \| 'line'`                    | `'none'`    | Divider style between the sidebar and the rest of the layout.                                                                                                                                                                                                                                                                                 |
| `sticky`            | `boolean`                             | `false`     | Whether the sidebar sticks to the viewport when scrolling. When enabled, the sidebar uses `position: sticky` with `top: 0` and `height: 100vh`.                                                                                                                                                                                               |
| `responsiveVariant` | `'default' \| 'fullscreen'`           | `'default'` | Controls sidebar behavior at narrow viewport widths (below 768px). - `'default'`: the sidebar retains its normal inline layout. - `'fullscreen'`: the sidebar expands to cover the full viewport like a dialog overlay.                                                                                                                       |
| `hidden`            | `boolean \| ResponsiveValue<boolean>` | `false`     | Whether the sidebar is hidden. Accepts a responsive value to hide it at specific viewport widths.                                                                                                                                                                                                                                             |
| `id`                | `string`                              | –           | Optional id for the sidebar element                                                                                                                                                                                                                                                                                                           |
| `className`         | `string`                              | –           | Class name for custom styling.                                                                                                                                                                                                                                                                                                                |
| `style`             | `React.CSSProperties`                 | –           | Inline styles                                                                                                                                                                                                                                                                                                                                 |

#### PageLayout.Footer props

| Prop                | Type                                                                                  | Default     | Description                                                                                                                     |
| :------------------ | :------------------------------------------------------------------------------------ | :---------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`        | `string`                                                                              | –           | A unique label for the rendered contentinfo landmark                                                                            |
| `aria-labelledby`   | `string`                                                                              | –           | An id to an element which uniquely labels the rendered contentinfo landmark                                                     |
| `padding`           | `'none' \| 'condensed' \| 'normal'`                                                   | `'none'`    | The amount of padding inside the footer.                                                                                        |
| `divider`           | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'none'`    | The divider above the footer. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.          |
| `dividerWhenNarrow` | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'` | **Deprecated.** The divider above the footer at narrow viewport widths. Use the `divider` prop with a responsive value instead. |
| `hidden`            | `boolean \| ResponsiveValue<boolean>`                                                 | `false`     | Whether the footer is hidden. Accepts a responsive value to hide it at specific viewport widths.                                |
| `className`         | `string`                                                                              | –           | Class name for custom styling.                                                                                                  |
| `style`             | `React.CSSProperties`                                                                 | –           | Inline styles                                                                                                                   |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [SplitPageLayout](SplitPageLayout.md)
- [PageHeader](PageHeader.md)
- [NavList](NavList.md)
- [Stack](Stack.md)

## Sources

- **Code:** `packages/react/src/PageLayout/PageLayout.tsx`, `packages/react/src/PageLayout/PageLayout.module.css`, `packages/react/src/PageLayout/PageLayout.docs.json`
- **Guidance:** [PageLayout on primer.style](https://primer.style/product/components/page-layout/)
