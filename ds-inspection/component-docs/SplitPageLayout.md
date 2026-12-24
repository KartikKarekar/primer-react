---
title: SplitPageLayout
description: 'SplitPageLayout divides the full height of a page into a side pane and main content.'
category: components
status: alpha
source: packages/react/src/SplitPageLayout/SplitPageLayout.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SplitPageLayout

SplitPageLayout divides the full height of a page into a side pane and main content.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for pages where people pick an item on one side and work with it on the other.

**Use something else:**

- For a standard page, use PageLayout.

## Anatomy

| Part                       | Purpose                              |
| :------------------------- | :----------------------------------- |
| Pane                       | The side area, often with navigation |
| Content                    | The main area                        |
| Header, sidebar and footer | Optional extra areas                 |

## Content and layout

**Do**

- Check that the pane stacks or collapses well on narrow screens

## Accessibility

- Its areas are landmarks. Name the pane if a page has more than one.

## Platform mapping

### React

```tsx
import {SplitPageLayout} from '@primer/react'
```

```tsx
<SplitPageLayout>
  <SplitPageLayout.Pane position="start" aria-label="Settings">
    Navigation
  </SplitPageLayout.Pane>
  <SplitPageLayout.Content>Content</SplitPageLayout.Content>
</SplitPageLayout>
```

#### SplitPageLayout props

| Prop        | Type     | Default | Description                    |
| :---------- | :------- | :------ | :----------------------------- |
| `className` | `string` | –       | Class name for custom styling. |

#### SplitPageLayout.Header props

| Prop                | Type                                                                                  | Default     | Description                                                                                                                     |
| :------------------ | :------------------------------------------------------------------------------------ | :---------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`        | `string`                                                                              | –           | A unique label for the rendered banner landmark                                                                                 |
| `aria-labelledby`   | `string`                                                                              | –           | An id to an element which uniquely labels the rendered banner landmark                                                          |
| `padding`           | `'none' \| 'condensed' \| 'normal'`                                                   | `'normal'`  | The amount of padding inside the header.                                                                                        |
| `divider`           | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'line'`    | The divider below the header. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.          |
| `hidden`            | `boolean \| ResponsiveValue<boolean>`                                                 | `false`     | Whether the header is hidden. Accepts a responsive value to hide it at specific viewport widths.                                |
| `dividerWhenNarrow` | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'` | **Deprecated.** The divider below the header at narrow viewport widths. Use the `divider` prop with a responsive value instead. |
| `className`         | `string`                                                                              | –           | Class name for custom styling.                                                                                                  |
| `style`             | `React.CSSProperties`                                                                 | –           | Inline styles                                                                                                                   |

#### SplitPageLayout.Content props

| Prop              | Type                                        | Default    | Description                                                                                       |
| :---------------- | :------------------------------------------ | :--------- | :------------------------------------------------------------------------------------------------ |
| `aria-label`      | `string`                                    | –          | A unique label for the rendered main landmark                                                     |
| `aria-labelledby` | `string`                                    | –          | An id to an element which uniquely labels the rendered main landmark                              |
| `as`              | `React.ElementType`                         | `'main'`   | Provide an optional element type for the outermost element rendered by the component.             |
| `width`           | `'full' \| 'medium' \| 'large' \| 'xlarge'` | `'large'`  | The maximum width of the content region.                                                          |
| `padding`         | `'none' \| 'condensed' \| 'normal'`         | `'normal'` | The amount of padding inside the content.                                                         |
| `hidden`          | `boolean \| ResponsiveValue<boolean>`       | `false`    | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. |
| `className`       | `string`                                    | –          | Class name for custom styling.                                                                    |
| `style`           | `React.CSSProperties`                       | –          | Inline styles                                                                                     |

#### SplitPageLayout.Pane props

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
| `sticky`             | `boolean`                                                                             | `true`        | Whether the pane sticks to the top of the viewport while the content scrolls.                                                                                                                                                                                                                                                                                                                                  |
| `offsetHeader`       | `string \| number`                                                                    | `0`           | Pushes a sticky pane down to make room for a sticky header. A number is treated as pixels; use a string to include a unit, such as `'5rem'`.                                                                                                                                                                                                                                                                   |
| `padding`            | `'none' \| 'condensed' \| 'normal'`                                                   | `'normal'`    | The amount of padding inside the pane.                                                                                                                                                                                                                                                                                                                                                                         |
| `divider`            | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'line'`      | The divider between the pane and the content. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.                                                                                                                                                                                                                                                                         |
| `hidden`             | `boolean \| ResponsiveValue<boolean>`                                                 | `false`       | Whether the pane is hidden. Accepts a responsive value to hide it at specific viewport widths.                                                                                                                                                                                                                                                                                                                 |
| `position`           | `'start' \| 'end' \| ResponsiveValue<'start' \| 'end'>`                               | `'start'`     | Which side of the page the pane is on. Accepts a responsive value to change the side at different viewport widths.                                                                                                                                                                                                                                                                                             |
| `positionWhenNarrow` | `'inherit' \| 'start' \| 'end'`                                                       | `'inherit'`   | **Deprecated.** Which side of the page the pane is on at narrow viewport widths. Use the `position` prop with a responsive value instead.                                                                                                                                                                                                                                                                      |
| `dividerWhenNarrow`  | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'`   | **Deprecated.** The divider between the pane and the content at narrow viewport widths. Use the `divider` prop with a responsive value instead.                                                                                                                                                                                                                                                                |
| `id`                 | `string`                                                                              | –             | Id for the pane element.                                                                                                                                                                                                                                                                                                                                                                                       |
| `className`          | `string`                                                                              | –             | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                                                                 |
| `style`              | `React.CSSProperties`                                                                 | –             | Inline styles                                                                                                                                                                                                                                                                                                                                                                                                  |

#### SplitPageLayout.Sidebar props

| Prop                | Type                                  | Default     | Description                                                                                                                                                                                                                                                                                                                                   |
| :------------------ | :------------------------------------ | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`        | `string`                              | –           | A unique label for the sidebar region.                                                                                                                                                                                                                                                                                                        |
| `aria-labelledby`   | `string`                              | –           | An id to an element which uniquely labels the sidebar region.                                                                                                                                                                                                                                                                                 |
| `position`          | `'start' \| 'end'`                    | `'start'`   | Position of the sidebar relative to the page layout. The sidebar spans the full height of the layout, adjacent to the header, content, and footer.                                                                                                                                                                                            |
| `width`             | `PaneWidth \| CustomWidthOptions`     | `'medium'`  | Width configuration for the sidebar. When `resizable` is enabled, this defines the default width and constraints (min/max bounds for dragging). Use `currentWidth` to control the displayed width.                                                                                                                                            |
| `minWidth`          | `number`                              | `256`       | Minimum width of the sidebar when resizable                                                                                                                                                                                                                                                                                                   |
| `resizable`         | `boolean`                             | `false`     | Whether the sidebar can be resized by the user. No persistence is applied by default; pass `widthStorageKey` to persist the width to localStorage, or use `onResizeEnd` with `currentWidth` for controlled persistence.                                                                                                                       |
| `padding`           | `'none' \| 'condensed' \| 'normal'`   | `'normal'`  | The amount of padding inside the sidebar.                                                                                                                                                                                                                                                                                                     |
| `divider`           | `'none' \| 'line'`                    | `'line'`    | Divider style between the sidebar and the rest of the layout.                                                                                                                                                                                                                                                                                 |
| `sticky`            | `boolean`                             | `false`     | Whether the sidebar sticks to the viewport when scrolling. When enabled, the sidebar uses `position: sticky` with `top: 0` and `height: 100vh`.                                                                                                                                                                                               |
| `responsiveVariant` | `'default' \| 'fullscreen'`           | `'default'` | Controls sidebar behavior at narrow viewport widths (below 768px). - `'default'`: the sidebar retains its normal inline layout. - `'fullscreen'`: the sidebar expands to cover the full viewport like a dialog overlay.                                                                                                                       |
| `hidden`            | `boolean \| ResponsiveValue<boolean>` | `false`     | Whether the sidebar is hidden. Accepts a responsive value to hide it at specific viewport widths.                                                                                                                                                                                                                                             |
| `currentWidth`      | `number`                              | –           | Current/controlled width value in pixels. Required when `onResizeEnd` is provided. When provided, this is used as the current sidebar width instead of internal state. The `width` prop still defines the default used when resetting (e.g., double-click). Pass `undefined` when the persisted value has not loaded yet (e.g., async fetch). |
| `onResizeEnd`       | `(width: number) => void`             | –           | Callback fired when a resize operation ends (drag release or keyboard key up). When provided, this callback is used instead of localStorage persistence. Requires `currentWidth`.                                                                                                                                                             |
| `widthStorageKey`   | `string`                              | –           | localStorage key used to persist the sidebar width across sessions. Only applies when `resizable` is `true` and no `onResizeEnd` callback is provided. When omitted, localStorage is not used.                                                                                                                                                |
| `id`                | `string`                              | –           | Optional id for the sidebar element                                                                                                                                                                                                                                                                                                           |
| `className`         | `string`                              | –           | Class name for custom styling.                                                                                                                                                                                                                                                                                                                |
| `style`             | `React.CSSProperties`                 | –           | Inline styles                                                                                                                                                                                                                                                                                                                                 |

#### SplitPageLayout.Footer props

| Prop                | Type                                                                                  | Default     | Description                                                                                                                     |
| :------------------ | :------------------------------------------------------------------------------------ | :---------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`        | `string`                                                                              | –           | A unique label for the rendered contentinfo landmark                                                                            |
| `aria-labelledby`   | `string`                                                                              | –           | An id to an element which uniquely labels the rendered contentinfo landmark                                                     |
| `padding`           | `'none' \| 'condensed' \| 'normal'`                                                   | `'normal'`  | The amount of padding inside the footer.                                                                                        |
| `divider`           | `'none' \| 'line' \| ResponsiveValue<'none' \| 'line', 'none' \| 'line' \| 'filled'>` | `'line'`    | The divider above the footer. Accepts a responsive value, where `'filled'` is also available at the narrow breakpoint.          |
| `hidden`            | `boolean \| ResponsiveValue<boolean>`                                                 | `false`     | Whether the footer is hidden. Accepts a responsive value to hide it at specific viewport widths.                                |
| `dividerWhenNarrow` | `'inherit' \| 'none' \| 'line' \| 'filled'`                                           | `'inherit'` | **Deprecated.** The divider above the footer at narrow viewport widths. Use the `divider` prop with a responsive value instead. |
| `className`         | `string`                                                                              | –           | Class name for custom styling.                                                                                                  |
| `style`             | `React.CSSProperties`                                                                 | –           | Inline styles                                                                                                                   |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [PageLayout](PageLayout.md)
- [NavList](NavList.md)
- [TreeView](TreeView.md)

## Sources

- **Code:** `packages/react/src/SplitPageLayout/SplitPageLayout.tsx`, `packages/react/src/SplitPageLayout/SplitPageLayout.docs.json`
- **Guidance:** [SplitPageLayout on primer.style](https://primer.style/product/components/split-page-layout/)
