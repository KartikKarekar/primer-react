---
title: NavList
description: 'NavList is a vertical list of navigation links, usually in a sidebar.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16716-62541
source: packages/react/src/NavList/NavList.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# NavList

NavList is a vertical list of navigation links, usually in a sidebar.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to move between pages or sections.

**Use something else:**

- For actions, use ActionList. For a file tree, use TreeView. For a few top-level tabs, use UnderlineNav.

## Anatomy

| Part                         | Purpose                                              |
| :--------------------------- | :--------------------------------------------------- |
| Heading                      | Names the navigation. Can be visually hidden         |
| Item                         | A link to a page                                     |
| Sub-navigation               | Nested items under a parent item                     |
| Group                        | A set of related items with its own heading          |
| Leading and trailing visuals | Icon before the label, or extra information after it |
| Trailing action              | A separate button on the item                        |

## States

| State    | What it means          |
| :------- | :--------------------- |
| Rest     | Ready to use           |
| Hover    | The pointer is over it |
| Pressed  | Being activated        |
| Disabled | Can't be used          |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**NavList**

| Applies to | Background                | Text                    |
| :--------- | :------------------------ | :---------------------- |
| All        | `bgColor-default` #FFFFFF | `fgColor-muted` #59636E |

**NavList.Item/Default**

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

**NavList.Item/SubItem**

| State    | Current selection | Background                                       | Text                       |
| :------- | :---------------- | :----------------------------------------------- | :------------------------- |
| rest     | off               | –                                                | `fgColor-default` #1F2328  |
| hover    | off               | `control-transparent-bgColor-hover` #818B981A    | `fgColor-default` #1F2328  |
| pressed  | off               | `control-transparent-bgColor-active` #818B9826   | `fgColor-default` #1F2328  |
| disabled | off               | `control-transparent-bgColor-disabled` #EFF2F5   | `fgColor-disabled` #818B98 |
| rest     | on                | `control-transparent-bgColor-selected` #818B9826 | `fgColor-default` #1F2328  |
| hover    | on                | `control-transparent-bgColor-disabled` #EFF2F5   | `fgColor-default` #1F2328  |

**NavList.Item/CollapseSection**

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

**NavList.GroupHeading**

| Applies to | Text                    |
| :--------- | :---------------------- |
| All        | `fgColor-muted` #59636E |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `borderColor-muted`, `control-bgColor-disabled`, `control-borderColor-disabled`, `control-borderColor-emphasis`, `control-checked-bgColor-disabled`, `control-checked-bgColor-rest`, `control-checked-borderColor-rest`, `control-checked-fgColor-disabled`, `control-checked-fgColor-rest`, `control-danger-bgColor-active`, `control-danger-bgColor-hover`, `control-danger-fgColor-hover`, `control-danger-fgColor-rest`, `control-fgColor-disabled`, `control-fgColor-rest`, `control-transparent-bgColor-active`, `control-transparent-bgColor-hover`, `control-transparent-bgColor-rest`, `control-transparent-bgColor-selected`, `control-transparent-borderColor-active`, `fgColor-attention`, `fgColor-default`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-2`, `base-size-20`, `base-size-4`, `base-size-8`, `control-large-paddingBlock`, `control-medium-gap`, `control-medium-paddingBlock`, `control-medium-paddingInline-condensed`, `control-medium-size`, `control-small-paddingBlock`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-lineHeight-small`, `text-body-size-medium`, `text-body-size-small`, `text-caption-lineHeight`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Border and shadow | `borderRadius-medium`, `borderRadius-small`, `borderWidth-thin`, `boxShadow-thin`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

## Content and layout

**Do**

- Use short, plain labels
- Mark one item as current

## Accessibility

- Always name the navigation, preferably with its heading. Group headings then get the right level automatically.
- Leading visuals aren't announced, so the label must be enough.
- When "Show more" adds items, move focus to the first new one.
- Name each trailing action after its item, such as "Pin item 1".

## Platform mapping

### Figma and React names

The Figma component has no properties. Edit its layers instead.

Related Figma components: NavList.Item/Default (`40009:6314`), NavList.Item/SubItem (`15175:71561`), NavList.Item/CollapseSection (`16716:62586`), NavList.GroupHeading (`40065:84253`), NavList.Divider (`40065:83912`).

### React

```tsx
import {NavList} from '@primer/react'
```

```tsx
<NavList aria-label="Settings">
  <NavList.Item href="#profile" aria-current="page">
    Profile
  </NavList.Item>
  <NavList.Item href="#emails">Emails</NavList.Item>
</NavList>
```

#### NavList props

| Prop              | Type                           | Default | Description                                                                                                                                    |
| :---------------- | :----------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`      | `string`                       | –       | Accessible name for the `nav` landmark. When neither `aria-label` nor `aria-labelledby` is set, the landmark is labelled by `NavList.Heading`. |
| `aria-labelledby` | `string`                       | –       | ID of the element that labels the `nav` landmark. Defaults to the `NavList.Heading` id when `aria-label` is not set.                           |
| `children`        | `React.ReactNode`              | –       | **Required.** The list content: `NavList.Item`, `NavList.Group`, and `NavList.Divider` elements, plus an optional `NavList.Heading`.           |
| `disableItemGap`  | `boolean`                      | `false` | Disable the gap between items when the item gap feature is enabled.                                                                            |
| `ref`             | `React.RefObject<HTMLElement>` | –       | Reference to the element                                                                                                                       |

#### NavList.Heading props

| Prop             | Type                  | Default | Description                                                                                                                                                                                                        |
| :--------------- | :-------------------- | :------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`             | `'h2' \| 'h3'`        | `'h2'`  | Semantic heading level for the NavList. Also sets the default level for child group headings, which render one level deeper (h3 under an h2, h4 under an h3). Constrained to h2/h3 so the hierarchy stays shallow. |
| `visuallyHidden` | `boolean`             | `false` | Visually hide the heading while keeping it available to assistive technology and as the accessible name for the `nav` landmark.                                                                                    |
| `children`       | `ReactNode`           | –       | The text rendered as the NavList's heading.                                                                                                                                                                        |
| `id`             | `string`              | –       | Custom id for the heading element. When set, it is used as the `aria-labelledby` target that names the `nav` landmark; otherwise a generated id is used.                                                           |
| `className`      | `string`              | –       | Custom CSS class name.                                                                                                                                                                                             |
| `style`          | `React.CSSProperties` | –       | Custom CSS styles.                                                                                                                                                                                                 |

#### NavList.Item props

| Prop           | Type                                                                                 | Default | Description                                                                                                                                                                                                                                                                                                                                  |
| :------------- | :----------------------------------------------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `href`         | `string`                                                                             | –       | The URL that the item navigates to. `href` is passed to the underlying `&lt;a>` element. If `as` is specified, the component may need different props. If the item contains a sub-nav, the item is rendered as a `&lt;button>` and `href` is ignored.                                                                                        |
| `aria-current` | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false' \| boolean` | `false` | Set `aria-current` to `"page"` to indicate that the item represents the current page. Set `aria-current` to `"location"` to indicate that the item represents the current location on a page. For more information about `aria-current`, see [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current). |
| `defaultOpen`  | `boolean`                                                                            | –       | The open state of the item when it is initially rendered if the item has a SubNav.                                                                                                                                                                                                                                                           |
| `inactiveText` | `string`                                                                             | –       | Text to explain why this item is currently inactive and cannot be activated.                                                                                                                                                                                                                                                                 |
| `tooltipText`  | `string`                                                                             | –       | Text shown in a tooltip when the item is hovered or focused.                                                                                                                                                                                                                                                                                 |
| `children`     | `React.ReactNode`                                                                    | –       | **Required.** The item's content, including its label, visuals, `NavList.TrailingAction`, and an optional `NavList.SubNav`.                                                                                                                                                                                                                  |
| `ref`          | `React.RefObject<HTMLAnchorElement>`                                                 | –       | Reference to the element                                                                                                                                                                                                                                                                                                                     |
| `as`           | `React.ElementType`                                                                  | `'a'`   | Element or component to render                                                                                                                                                                                                                                                                                                               |
| `className`    | `string`                                                                             | –       | Class name(s) for custom styling.                                                                                                                                                                                                                                                                                                            |

#### NavList.Description props

| Prop        | Type                  | Default    | Description                                                                                                       |
| :---------- | :-------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------- |
| `variant`   | `'inline' \| 'block'` | `'inline'` | `inline` descriptions are positioned beside primary text. `block` descriptions are positioned below primary text. |
| `truncate`  | `boolean`             | `false`    | Whether the inline description should truncate the text on overflow.                                              |
| `className` | `string`              | –          | Custom CSS class name.                                                                                            |
| `style`     | `React.CSSProperties` | –          | Custom CSS styles.                                                                                                |

#### NavList.SubNav props

| Prop       | Type                           | Default | Description                         |
| :--------- | :----------------------------- | :------ | :---------------------------------- |
| `children` | `React.ReactNode`              | –       | The nested `NavList.Item` elements. |
| `ref`      | `React.RefObject<HTMLElement>` | –       | Reference to the element            |

#### NavList.Group props

| Prop          | Type              | Default | Description                                                                                                                                                                                                                                                        |
| :------------ | :---------------- | :------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`    | `React.ReactNode` | –       | **Required.** A related set of `NavList.Item` elements.                                                                                                                                                                                                            |
| `title`       | `string`          | –       | The text that gets rendered as the group's heading. Alternatively, you can pass the `NavList.GroupHeading` component as a child of `NavList.Group`. If both `title` and `NavList.GroupHeading` are passed, `NavList.GroupHeading` will be rendered as the heading. |
| `hideDivider` | `boolean`         | `false` | Whether to hide the divider that is rendered before the group.                                                                                                                                                                                                     |

#### NavList.GroupHeading props

| Prop             | Type                                           | Default    | Description                                                                                                                                                                                       |
| :--------------- | :--------------------------------------------- | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `as`             | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | –          | Heading level for the group heading. Sets the semantic heading tag. Defaults to one level below a `NavList.Heading` (h3 under an h2, h4 under an h3), or `h3` when there is no `NavList.Heading`. |
| `auxiliaryText`  | `string`                                       | –          | Secondary text which provides additional information about a `Group`.                                                                                                                             |
| `variant`        | `'filled' \| 'subtle'`                         | `'subtle'` | Style variations. Usage is discretionary. - `"filled"` - Superimposed on a background, offset from nearby content - `"subtle"` - Relatively less offset from nearby content                       |
| `visuallyHidden` | `boolean`                                      | `false`    | Visually hides the heading while keeping it available to assistive technologies.                                                                                                                  |
| `size`           | `'large' \| 'medium' \| 'small'`               | –          | The visual size of the heading, independent of its level.                                                                                                                                         |
| `className`      | `string`                                       | –          | Class name applied to the heading element.                                                                                                                                                        |
| `style`          | `React.CSSProperties`                          | –          | Inline styles applied to the heading element.                                                                                                                                                     |

#### NavList.Divider props

| Prop        | Type                  | Default | Description                           |
| :---------- | :-------------------- | :------ | :------------------------------------ |
| `className` | `string`              | –       | Class name applied to the divider.    |
| `style`     | `React.CSSProperties` | –       | Inline styles applied to the divider. |

#### NavList.TrailingAction props

| Prop               | Type                  | Default    | Description                                                                                                                   |
| :----------------- | :-------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `as`               | `"a" \| "button"`     | `'button'` | HTML element to render as.                                                                                                    |
| `label`            | `string`              | –          | Accessible name for the control.                                                                                              |
| `icon`             | `React.ElementType`   | –          | Octicon to pass into IconButton. When this is not set, TrailingAction renders as a `Button` instead of an `IconButton`.       |
| `href`             | `string`              | –          | href when the TrailingAction is rendered as a link.                                                                           |
| `loading`          | `boolean`             | `false`    | Whether the action is in a loading state, which shows a spinner in place of the icon. Only available when `as` is `'button'`. |
| `tooltipDirection` | `TooltipDirection`    | `'s'`      | The direction of the tooltip.                                                                                                 |
| `className`        | `string`              | –          | Class name applied to the element that wraps the action.                                                                      |
| `style`            | `React.CSSProperties` | –          | Inline styles applied to the element that wraps the action.                                                                   |

#### NavList.GroupExpand props

| Prop         | Type                                                                                                                                                                | Default       | Description                                                                                                                                                              |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`      | `string`                                                                                                                                                            | `'Show more'` | Text of the button that shows more items. It is also the button's accessible name.                                                                                       |
| `pages`      | `number`                                                                                                                                                            | `0`           | The total number of pages, used to calculate the number of items to show at a given time. When `0`, all items are shown on the first click.                              |
| `items`      | `({ text: string; trailingVisual?: Icon \| string; leadingVisual?: Icon; trailingAction?: ActionListTrailingActionProps; 'data-expand-focus-target'?: string; }...` | –             | **Required.** The items to render in the group. Each item takes `text`, optional `leadingVisual`, `trailingVisual`, and `trailingAction`, plus any `NavList.Item` props. |
| `renderItem` | `(item: { text: string; trailingVisual?: Icon \| string; leadingVisual?: Icon; trailingAction?: ActionListTrailingActionProps; 'data-expand-focus-target'?: str...` | –             | A function that returns a ReactNode to render for each item. If this is not provided, each item renders as a `NavList.Item`.                                             |
| `ref`        | `React.RefObject<HTMLButtonElement>`                                                                                                                                | –             | Reference to the element                                                                                                                                                 |

No props are documented for `NavList.LeadingVisual`, `NavList.TrailingVisual`.

## Related components

- [ActionList](ActionList.md)
- [TreeView](TreeView.md)
- [UnderlineNav](UnderlineNav.md)
- [PageLayout](PageLayout.md)

## Sources

- **Figma:** Primer Web (Community), NavList `16716:62541`
- **Code:** `packages/react/src/NavList/NavList.tsx`, `packages/react/src/ActionList/ActionList.module.css`, `packages/react/src/NavList/NavList.module.css`, `packages/react/src/_VisuallyHidden.module.css`, `packages/react/src/NavList/NavList.figma.tsx`, `packages/react/src/NavList/NavList.docs.json`
- **Guidance:** [NavList on primer.style](https://primer.style/product/components/nav-list/)
