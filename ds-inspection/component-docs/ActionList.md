---
title: ActionList
description: 'ActionList is a vertical list of interactive actions or options.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=39883-5896
source: packages/react/src/ActionList/List.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ActionList

ActionList is a vertical list of interactive actions or options.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it as the list inside a menu, panel or sidebar.
- Use it for a list of actions, or to select one or several options.

**Use something else:**

- For page navigation, use NavList. For nested items, use TreeView.

## Anatomy

| Part                    | Purpose                                                 |
| :---------------------- | :------------------------------------------------------ |
| Item                    | One action or option                                    |
| Leading visual          | Icon or avatar before the label                         |
| Description             | Extra text, beside or below the label                   |
| Trailing visual         | Extra information, such as a count or keyboard shortcut |
| Trailing action         | A second, separate button on the item                   |
| Group and group heading | Label a set of related items                            |
| Divider                 | Separates items or groups                               |

## Options in the design

| Option           | Values                        | Default |
| :--------------- | :---------------------------- | :------ |
| Selectionvariant | single, multiple, none, radio | none    |

## States

| State        | What it means                   |
| :----------- | :------------------------------ |
| Rest         | Ready to use                    |
| Hover        | The pointer is over it          |
| Focus        | Reached by keyboard             |
| Pressed      | Being activated                 |
| Disabled     | Can't be used                   |
| Focus-button | The button inside it is focused |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**ActionList**

| Applies to | Background                | Text                    |
| :--------- | :------------------------ | :---------------------- |
| All        | `bgColor-default` #FFFFFF | `fgColor-muted` #59636E |

**ActionList.Item/Default**

| State    | Background                                     | Border                       | Text                      |
| :------- | :--------------------------------------------- | :--------------------------- | :------------------------ |
| rest     | –                                              | –                            | `fgColor-default` #1F2328 |
| focus    | –                                              | `focus-outlineColor` #0969DA | `fgColor-default` #1F2328 |
| hover    | `control-transparent-bgColor-hover` #818B981A  | –                            | `fgColor-default` #1F2328 |
| pressed  | `control-transparent-bgColor-active` #818B9826 | –                            | `fgColor-default` #1F2328 |
| disabled | –                                              | –                            | `fgColor-muted` #59636E   |

**ActionList.Item/SingleSelect**

| State    | Background                                     | Border                       | Text                      |
| :------- | :--------------------------------------------- | :--------------------------- | :------------------------ |
| rest     | –                                              | –                            | `fgColor-default` #1F2328 |
| focus    | –                                              | `focus-outlineColor` #0969DA | `fgColor-default` #1F2328 |
| hover    | `control-transparent-bgColor-hover` #818B981A  | –                            | `fgColor-default` #1F2328 |
| pressed  | `control-transparent-bgColor-active` #818B9826 | –                            | `fgColor-default` #1F2328 |
| disabled | –                                              | –                            | `fgColor-muted` #59636E   |

**ActionList.Item/MultiSelect**

| State    | Background                                     | Border                       | Text                      |
| :------- | :--------------------------------------------- | :--------------------------- | :------------------------ |
| rest     | –                                              | –                            | `fgColor-default` #1F2328 |
| focus    | –                                              | `focus-outlineColor` #0969DA | `fgColor-default` #1F2328 |
| hover    | `control-transparent-bgColor-hover` #818B981A  | –                            | `fgColor-default` #1F2328 |
| pressed  | `control-transparent-bgColor-active` #818B9826 | –                            | `fgColor-default` #1F2328 |
| disabled | –                                              | –                            | `fgColor-muted` #59636E   |

**ActionList.Item/RadioSelect**

| State    | Background                                     | Border                       | Text                      |
| :------- | :--------------------------------------------- | :--------------------------- | :------------------------ |
| rest     | –                                              | –                            | `fgColor-default` #1F2328 |
| focus    | –                                              | `focus-outlineColor` #0969DA | `fgColor-default` #1F2328 |
| hover    | `control-transparent-bgColor-hover` #818B981A  | –                            | `fgColor-default` #1F2328 |
| pressed  | `control-transparent-bgColor-active` #818B9826 | –                            | `fgColor-default` #1F2328 |
| disabled | –                                              | –                            | `fgColor-muted` #59636E   |

**ActionList.Item/Danger**

| State   | Background                                | Border                       | Text                                   |
| :------ | :---------------------------------------- | :--------------------------- | :------------------------------------- |
| rest    | –                                         | –                            | `control-danger-fgColor-rest` #D1242F  |
| focus   | –                                         | `focus-outlineColor` #0969DA | `control-danger-fgColor-rest` #D1242F  |
| hover   | `control-danger-bgColor-hover` #FFEBE9    | –                            | `control-danger-fgColor-hover` #D1242F |
| pressed | `control-danger-bgColor-active` #FFEBE966 | –                            | `control-danger-fgColor-hover` #D1242F |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-muted`, `borderColor-muted`, `control-bgColor-disabled`, `control-borderColor-disabled`, `control-borderColor-emphasis`, `control-checked-bgColor-disabled`, `control-checked-bgColor-rest`, `control-checked-borderColor-rest`, `control-checked-fgColor-disabled`, `control-checked-fgColor-rest`, `control-danger-bgColor-active`, `control-danger-bgColor-hover`, `control-danger-fgColor-hover`, `control-danger-fgColor-rest`, `control-fgColor-disabled`, `control-fgColor-rest`, `control-transparent-bgColor-active`, `control-transparent-bgColor-hover`, `control-transparent-bgColor-rest`, `control-transparent-bgColor-selected`, `control-transparent-borderColor-active`, `fgColor-attention`, `fgColor-default`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-2`, `base-size-20`, `base-size-4`, `base-size-6`, `base-size-8`, `control-large-paddingBlock`, `control-medium-gap`, `control-medium-paddingBlock`, `control-medium-paddingInline-condensed`, `control-medium-size`, `control-small-paddingBlock`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-lineHeight-small`, `text-body-size-medium`, `text-body-size-small`, `text-caption-lineHeight`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Border and shadow | `borderRadius-medium`, `borderRadius-small`, `borderWidth-thin`, `boxShadow-thin`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

## Content and layout

**Do**

- Put danger items at the end of the list
- Ask for confirmation before a destructive action, or offer undo if it can be reversed
- Use dividers between selectable items and plain actions
- Explain why an inactive item is inactive

**Don't**

- Mix single and multiple selection in one list
- Add dividers that only create clutter

## Accessibility

- Announce when filtering a list has finished.
- In a plain list, an inactive item shows its reason in a tooltip on a focusable alert icon. In a menu or listbox, show the reason as text in the item.
- Trailing actions can be focused separately, so give each one its own accessible name.

## Platform mapping

### Figma and React names

| Figma property     | React prop         |
| :----------------- | :----------------- |
| `selectionVariant` | `selectionVariant` |

Related Figma components: ActionList.Item/Default (`15096:47245`), ActionList.Item/SingleSelect (`15614:56202`), ActionList.Item/MultiSelect (`15614:56203`), ActionList.Item/RadioSelect (`7956:101243`), ActionList.Item/Danger (`15614:56205`), ActionList.Item/Inactive (`29564:68229`), ActionList.Item/Loading (`30051:5381`), ActionList.Item/TrailingActionButton (`15836:62021`), ActionList.GroupHeading (`6:38837`), ActionList.Divider (`6:38843`).

### React

```tsx
import {ActionList} from '@primer/react'
import {LinkIcon} from '@primer/octicons-react'
```

```tsx
<ActionList>
  <ActionList.Item>
    <ActionList.LeadingVisual>
      <LinkIcon />
    </ActionList.LeadingVisual>
    Copy link
  </ActionList.Item>
  <ActionList.Divider />
  <ActionList.Item variant="danger">Delete file</ActionList.Item>
</ActionList>
```

#### ActionList props

| Prop               | Type                                                                                                                                                                          | Default   | Description                                                                                                                                                                               |
| :----------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`         | `ActionList.Item[] \| ActionList.LinkItem[] \| ActionList.Group[]`                                                                                                            | –         | Content                                                                                                                                                                                   |
| `variant`          | `'inset' \| 'horizontal-inset' \| 'full'`                                                                                                                                     | `'inset'` | `inset` children are offset vertically and horizontally from the list edges. `horizontal-inset` children are offset horizontally only, and `full` children are flush with the list edges. |
| `selectionVariant` | `'single' \| 'radio' \| 'multiple'`                                                                                                                                           | –         | Whether multiple Items or a single Item can be selected.                                                                                                                                  |
| `showDividers`     | `boolean`                                                                                                                                                                     | `false`   | Display a divider above each `Item` in this `List` when it does not follow a `Header` or `Divider`.                                                                                       |
| `role`             | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | –         | The ARIA role describing the function of `List` component. `listbox` or `menu` are common values.                                                                                         |
| `disableItemGap`   | `boolean`                                                                                                                                                                     | `false`   | Disable the gap between items when this `ActionList` is rendered in a `NavList`.                                                                                                          |
| `disableFocusZone` | `boolean`                                                                                                                                                                     | `false`   | Disables the focus zone for the list if applicable. Focus zone is enabled by default for `menu` and `listbox` roles, or components such as `ActionMenu` and `SelectPanel`.                |
| `className`        | `string`                                                                                                                                                                      | –         | Class name applied to the list element.                                                                                                                                                   |
| `as`               | `React.ElementType`                                                                                                                                                           | `'ul'`    | Element or component to render                                                                                                                                                            |

#### ActionList.Item props

| Prop           | Type                                                                                                                                                                          | Default     | Description                                                                                                                                                                                                                                                                                                                                                                                 |
| :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`     | `React.ReactNode`                                                                                                                                                             | –           | Primary content for an Item. Can include `ActionList.LeadingVisual`, `ActionList.Description`, and `ActionList.TrailingVisual`.                                                                                                                                                                                                                                                             |
| `variant`      | `'default' \| 'danger'`                                                                                                                                                       | `'default'` | Style variations associated with various `Item` types. - `"default"` - An action `Item`. - `"danger"` - A destructive action `Item`.                                                                                                                                                                                                                                                        |
| `size`         | `'small' \| 'medium' \| 'large'`                                                                                                                                              | `'medium'`  | The block size of the item. The `small` size also uses small body text.                                                                                                                                                                                                                                                                                                                     |
| `onSelect`     | `(event: React.MouseEvent<HTMLElement> \| React.KeyboardEvent<HTMLElement>) => void`                                                                                          | –           | Callback that is called when the item is selected using either the mouse or keyboard. `event.preventDefault()` will prevent a menu from closing when within an `&lt;ActionMenu />`. This is not called for disabled or inactive items.                                                                                                                                                      |
| `selected`     | `boolean`                                                                                                                                                                     | –           | Indicate whether the item is selected. Only applies to items that can be selected.                                                                                                                                                                                                                                                                                                          |
| `active`       | `boolean`                                                                                                                                                                     | `false`     | Indicate whether the item is active. There should never be more than one active item.                                                                                                                                                                                                                                                                                                       |
| `disabled`     | `boolean`                                                                                                                                                                     | `false`     | Items that are disabled can not be clicked, selected, or navigated through.                                                                                                                                                                                                                                                                                                                 |
| `inactiveText` | `string`                                                                                                                                                                      | –           | Text describing why the item is inactive, such as when its usual functionality is unavailable due to a system error. In an `ActionList`, an alert icon replaces the leading visual (or the trailing visual when there is no leading visual) and shows this text in a tooltip. In menus and listboxes, such as `ActionMenu`, the text appears below the item's title or description instead. |
| `loading`      | `boolean`                                                                                                                                                                     | –           | Whether the item is loading.                                                                                                                                                                                                                                                                                                                                                                |
| `role`         | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | –           | The ARIA role describing the function of `Item` component. `option` is a common value.                                                                                                                                                                                                                                                                                                      |
| `id`           | `string`                                                                                                                                                                      | –           | id to attach to the root element of the Item                                                                                                                                                                                                                                                                                                                                                |
| `className`    | `string`                                                                                                                                                                      | –           | Class name applied to the item's root element.                                                                                                                                                                                                                                                                                                                                              |
| `as`           | `React.ElementType`                                                                                                                                                           | –           | **Deprecated.** Has no effect on `ActionList.Item`. Use `ActionList.LinkItem` to render a link.                                                                                                                                                                                                                                                                                             |

#### ActionList.Heading props

| Prop             | Type                                           | Default | Description                                                                      |
| :--------------- | :--------------------------------------------- | :------ | :------------------------------------------------------------------------------- |
| `children`       | `React.ReactNode`                              | –       | Use to give a heading to list                                                    |
| `as`             | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | –       | **Required.** The level of the heading.                                          |
| `size`           | `'large' \| 'medium' \| 'small'`               | –       | The visual size of the heading, independent of its level.                        |
| `visuallyHidden` | `boolean`                                      | `false` | Visually hides the heading while keeping it available to assistive technologies. |
| `className`      | `string`                                       | –       | Class name applied to the heading element.                                       |
| `style`          | `React.CSSProperties`                          | –       | Inline styles applied to the heading element.                                    |

#### ActionList.LinkItem props

| Prop           | Type                                 | Default     | Description                                                                                                                                                                                                                                                                                                                                                                                 |
| :------------- | :----------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`     | `React.ReactNode`                    | –           | Primary content for an Item. Can include `ActionList.LeadingVisual`, `ActionList.Description`, and `ActionList.TrailingVisual`.                                                                                                                                                                                                                                                             |
| `active`       | `boolean`                            | `false`     | Indicate whether the item is active. There should never be more than one active item.                                                                                                                                                                                                                                                                                                       |
| `size`         | `'small' \| 'medium' \| 'large'`     | `'medium'`  | The block size of the item. The `small` size also uses small body text.                                                                                                                                                                                                                                                                                                                     |
| `variant`      | `'default' \| 'danger'`              | `'default'` | Style variations associated with various `Item` types. - `"default"` - An action `Item`. - `"danger"` - A destructive action `Item`.                                                                                                                                                                                                                                                        |
| `inactiveText` | `string`                             | –           | Text describing why the item is inactive, such as when its usual functionality is unavailable due to a system error. In an `ActionList`, an alert icon replaces the leading visual (or the trailing visual when there is no leading visual) and shows this text in a tooltip. In menus and listboxes, such as `ActionMenu`, the text appears below the item's title or description instead. |
| `className`    | `string`                             | –           | Class name applied to the item's root element.                                                                                                                                                                                                                                                                                                                                              |
| `ref`          | `React.RefObject<HTMLAnchorElement>` | –           | Reference to the element                                                                                                                                                                                                                                                                                                                                                                    |
| `as`           | `React.ElementType`                  | `'a'`       | Element or component to render                                                                                                                                                                                                                                                                                                                                                              |

#### ActionList.LeadingVisual props

| Prop       | Type              | Default | Description                                    |
| :--------- | :---------------- | :------ | :--------------------------------------------- |
| `children` | `React.ReactNode` | –       | Icon (or similar) positioned before item text. |

#### ActionList.TrailingVisual props

| Prop       | Type              | Default | Description                        |
| :--------- | :---------------- | :------ | :--------------------------------- |
| `children` | `React.ReactNode` | –       | Visual positioned after item text. |

#### ActionList.TrailingAction props

| Prop               | Type                                                       | Default    | Description                                                                                                                   |
| :----------------- | :--------------------------------------------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `as`               | `"a" \| "button"`                                          | `'button'` | HTML element to render as.                                                                                                    |
| `label`            | `string`                                                   | –          | Accessible name for the action. It is also the visible text when `icon` is not set.                                           |
| `icon`             | `React.ElementType`                                        | –          | Octicon to render in an `IconButton`. When this is not set, the action renders as a `Button` with `label` as its text.        |
| `href`             | `string`                                                   | –          | URL for the action when it is rendered as a link with `as="a"`.                                                               |
| `loading`          | `boolean`                                                  | `false`    | Whether the action is in a loading state, which shows a spinner in place of the icon. Only available when `as` is `'button'`. |
| `tooltipDirection` | `'n' \| 'ne' \| 'e' \| 'se' \| 's' \| 'sw' \| 'w' \| 'nw'` | `'w'`      | Direction of the tooltip shown when hovering over the TrailingAction. Only applies when `icon` is set.                        |
| `className`        | `string`                                                   | –          | Class name applied to the element that wraps the action.                                                                      |
| `style`            | `React.CSSProperties`                                      | –          | Inline styles applied to the element that wraps the action.                                                                   |

#### ActionList.Description props

| Prop        | Type                  | Default    | Description                                                                                                                                                      |
| :---------- | :-------------------- | :--------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `React.ReactNode`     | –          | Content                                                                                                                                                          |
| `variant`   | `'inline' \| 'block'` | `'inline'` | Secondary text style variations. - `"inline"` - Secondary text is positioned beside primary text. - `"block"` - Secondary text is positioned below primary text. |
| `className` | `string`              | –          | Class name applied to the description element.                                                                                                                   |
| `truncate`  | `boolean`             | `false`    | Whether the inline description should truncate the text on overflow.                                                                                             |
| `style`     | `React.CSSProperties` | –          | Inline styles applied to the description element.                                                                                                                |

#### ActionList.GroupHeading props

| Prop                 | Type                                           | Default    | Description                                                                                                                                                                                                 |
| :------------------- | :--------------------------------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`           | `React.ReactNode`                              | –          | Use to give a heading to the groups                                                                                                                                                                         |
| `variant`            | `'filled' \| 'subtle'`                         | `'subtle'` | Style variations. Usage is discretionary. - `"filled"` - Superimposed on a background, offset from nearby content - `"subtle"` - Relatively less offset from nearby content                                 |
| `auxiliaryText`      | `string`                                       | –          | Secondary text which provides additional information about a `Group`.                                                                                                                                       |
| `as`                 | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | –          | The level of the heading. It is required for lists (enforced at runtime in development), and should not be set for `menu` or `listbox` roles such as `ActionMenu`, where group headings are presentational. |
| `headingWrapElement` | `'div' \| 'li'`                                | `'div'`    | Element that wraps the heading and its auxiliary text.                                                                                                                                                      |
| `className`          | `string`                                       | –          | Class name applied to the heading element.                                                                                                                                                                  |
| `style`              | `React.CSSProperties`                          | –          | Inline styles applied to the heading element.                                                                                                                                                               |

#### ActionList.Group props

| Prop               | Type                                         | Default    | Description                                                                                                                                                                 |
| :----------------- | :------------------------------------------- | :--------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`         | `ActionList.Item[] \| ActionList.LinkItem[]` | –          | Content                                                                                                                                                                     |
| `title`            | `string`                                     | –          | **Deprecated.** Text for the group heading. Use `ActionList.GroupHeading` instead.                                                                                          |
| `auxiliaryText`    | `string`                                     | –          | Secondary text which provides additional information about a `Group`.                                                                                                       |
| `variant`          | `'filled' \| 'subtle'`                       | `'subtle'` | Style variations. Usage is discretionary. - `"filled"` - Superimposed on a background, offset from nearby content - `"subtle"` - Relatively less offset from nearby content |
| `selectionVariant` | `"multiple" \| "radio" \| "single" \| false` | –          | Whether multiple Items or a single Item can be selected in the Group. Overrides value on ActionList root.                                                                   |
| `role`             | `AriaRole`                                   | –          | ARIA role describing the function of the list inside the group. `listbox` and `menu` are common values.                                                                     |

#### ActionList.Divider props

| Prop        | Type                  | Default | Description                           |
| :---------- | :-------------------- | :------ | :------------------------------------ |
| `className` | `string`              | –       | Class name applied to the divider.    |
| `style`     | `React.CSSProperties` | –       | Inline styles applied to the divider. |

## Related components

- [ActionMenu](ActionMenu.md)
- [SelectPanel](SelectPanel.md)
- [NavList](NavList.md)

## Sources

- **Figma:** Primer Web (Community), ActionList `39883:5896`
- **Code:** `packages/react/src/ActionList/List.tsx`, `packages/react/src/ActionList/Item.tsx`, `packages/react/src/ActionList/Group.tsx`, `packages/react/src/ActionList/Heading.module.css`, `packages/react/src/_VisuallyHidden.module.css`, `packages/react/src/ActionList/ActionList.module.css`, `packages/react/src/ActionList/Group.module.css`, `packages/react/src/ActionList/ActionList.figma.tsx`, `packages/react/src/ActionList/ActionList.docs.json`
- **Guidance:** [ActionList on primer.style](https://primer.style/product/components/action-list/)
