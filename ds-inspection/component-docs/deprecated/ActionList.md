---
title: ActionList
description: 'This older ActionList builds a list from a list of item objects.'
category: components
status: deprecated
source: packages/react/src/deprecated/ActionList/List.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ActionList

This older ActionList builds a list from a list of item objects.

> **Deprecated.** Use the current ActionList from `@primer/react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                    |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-emphasis`, `bgColor-accent-muted`, `bgColor-danger-muted`, `bgColor-default`, `bgColor-muted`, `borderColor-default`, `borderColor-muted`, `fgColor-danger`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-16`, `base-size-8`                                                                                                                                                                                                                             |
| Text              | `text-body-size-small`                                                                                                                                                                                                                                    |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`, `shadow-resting-small`                                                                                                                                                                                         |

## Accessibility

- See the current ActionList for accessibility rules.

## Platform mapping

### React

```tsx
import {ActionList} from '@primer/react/deprecated'
```

```tsx
<ActionList items={[{text: 'Rename'}]} />
```

#### ActionList props

| Prop               | Type                                                                                                                                                                          | Default | Description                                                                                                                                                                                                                 |
| :----------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `role`             | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | –       | The ARIA role describing the function of `List` component. `listbox` is a common value.                                                                                                                                     |
| `id`               | `string`                                                                                                                                                                      | –       | id to attach to the base DOM node of the list                                                                                                                                                                               |
| `aria-label`       | `string`                                                                                                                                                                      | –       | aria-label to attach to the base DOM node of the list                                                                                                                                                                       |
| `renderItem`       | `(props: ItemProps) => React.ReactElement<any>`                                                                                                                               | –       | A `List`-level custom `Item` renderer. Every `Item` within this `List` without a `Group`-level or `Item`-level custom `Item` renderer will be rendered using this function component.                                       |
| `renderGroup`      | `(props: GroupProps) => React.ReactElement`                                                                                                                                   | –       | A `List`-level custom `Group` renderer. Every `Group` within this `List` without a `Group`-level custom `Item` renderer will be rendered using this function component.                                                     |
| `variant`          | `'inset' \| 'horizontal-inset' \| 'full'`                                                                                                                                     | –       | Style variations. Usage is discretionary. - `"inset"` - `List` children are offset (vertically and horizontally) from `List`’s edges - `"full"` - `List` children are flush (vertically and horizontally) with `List` edges |
| `selectionVariant` | `'single' \| 'multiple' \| 'radio'`                                                                                                                                           | –       | For `Item`s which can be selected, whether `multiple` `Item`s or a `single` `Item` can be selected                                                                                                                          |
| `showItemDividers` | `boolean`                                                                                                                                                                     | –       | Whether to display a divider above each `Item` in this `List` when it does not follow a `Header` or `Divider`.                                                                                                              |
| `className`        | `string`                                                                                                                                                                      | –       | CSS class for custom styling                                                                                                                                                                                                |
| `items`            | `ItemInput[]`                                                                                                                                                                 | –       | **Required.** A collection of `Item` props, plus associated group identifiers and `Item`-level custom `Item` renderers.                                                                                                     |

#### ActionList.Group props

| Prop               | Type          | Default | Description                                                                                                     |
| :----------------- | :------------ | :------ | :-------------------------------------------------------------------------------------------------------------- |
| `header`           | `HeaderProps` | –       | Props for a `Header` to render in the `Group`.                                                                  |
| `groupId`          | `string`      | –       | The id of the group.                                                                                            |
| `items`            | `ItemProps[]` | –       | `Items` to render in the `Group`.                                                                               |
| `showItemDividers` | `boolean`     | –       | Whether to display a divider above each `Item` in this `Group` when it does not follow a `Header` or `Divider`. |

#### ActionList.Item props

| Prop                 | Type                                                                                                                                                                          | Default | Description                                                                                                                                                                              |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`                 | `React.ElementType`                                                                                                                                                           | `"div"` | Element or component to render                                                                                                                                                           |
| `text`               | `string`                                                                                                                                                                      | –       | Primary text which names an `Item`.                                                                                                                                                      |
| `description`        | `string`                                                                                                                                                                      | –       | Secondary text which provides additional information about an `Item`.                                                                                                                    |
| `descriptionVariant` | `'inline' \| 'block'`                                                                                                                                                         | –       | Secondary text style variations. Usage is discretionary. - `"inline"` - Secondary text is positioned beside primary text. - `"block"` - Secondary text is positioned below primary text. |
| `leadingVisual`      | `React.ElementType`                                                                                                                                                           | –       | Icon (or similar) positioned before `Item` text.                                                                                                                                         |
| `trailingIcon`       | `React.ElementType`                                                                                                                                                           | –       | **Deprecated.** –                                                                                                                                                                        |
| `trailingText`       | `string`                                                                                                                                                                      | –       | **Deprecated.** –                                                                                                                                                                        |
| `trailingVisual`     | `React.ElementType \| React.ReactNode`                                                                                                                                        | –       | Icon or text positioned after `Item` text.                                                                                                                                               |
| `variant`            | `'default' \| 'danger'`                                                                                                                                                       | –       | Style variations associated with various `Item` types. - `"default"` - An action `Item`. - `"danger"` - A destructive action `Item`.                                                     |
| `showDivider`        | `boolean`                                                                                                                                                                     | –       | Whether to display a divider above the `Item` when it does not follow a `Header` or `Divider`.                                                                                           |
| `selected`           | `boolean`                                                                                                                                                                     | –       | For `Item`s which can be selected, whether the `Item` is currently selected.                                                                                                             |
| `selectionVariant`   | `'single' \| 'multiple' \| 'radio'`                                                                                                                                           | –       | For `Item`s which can be selected, whether `multiple` `Item`s or a `single` `Item` can be selected                                                                                       |
| `groupId`            | `string`                                                                                                                                                                      | –       | Designates the group that an item belongs to.                                                                                                                                            |
| `disabled`           | `boolean`                                                                                                                                                                     | –       | Items that are disabled can not be clicked, selected, or navigated through.                                                                                                              |
| `onAction`           | `(item: ItemProps, event: React.MouseEvent<HTMLDivElement> \| React.KeyboardEvent<HTMLDivElement>) => void`                                                                   | –       | Callback that will trigger both on click selection and keyboard selection.                                                                                                               |
| `id`                 | `number \| string`                                                                                                                                                            | –       | An id associated with this item. Should be unique between items                                                                                                                          |
| `children`           | `React.ReactNode`                                                                                                                                                             | –       | Node to be included inside the item before the text.                                                                                                                                     |
| `role`               | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | –       | The ARIA role describing the function of `List` component. `option` is a common value.                                                                                                   |
| `item`               | `ItemInput`                                                                                                                                                                   | –       | An item to pass back in the `onAction` callback, meant as                                                                                                                                |

No props are documented for `ActionList.Divider`.

## Related components

- [ActionList](../ActionList.md)

## Sources

- **Code:** `packages/react/src/deprecated/ActionList/List.tsx`, `packages/react/src/deprecated/ActionList/Item.tsx`, `packages/react/src/deprecated/ActionList/Item.module.css`, `packages/react/src/deprecated/ActionList/Divider.module.css`, `packages/react/src/deprecated/ActionList/List.module.css`, `packages/react/src/deprecated/ActionList/ActionList.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
