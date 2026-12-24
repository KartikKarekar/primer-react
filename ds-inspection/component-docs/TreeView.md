---
title: TreeView
description: 'TreeView is a list of nested items that can be expanded and collapsed.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=35020-46073
source: packages/react/src/TreeView/TreeView.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# TreeView

TreeView is a list of nested items that can be expanded and collapsed.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for real hierarchies more than one level deep, such as files in a repository.

**Use something else:**

- For site navigation, use NavList. For a flat list, use ActionList. For questions and answers, use Details.

## Anatomy

| Part                         | Purpose                                 |
| :--------------------------- | :-------------------------------------- |
| Item                         | One node, with a short label            |
| Arrow                        | Expands or collapses the node           |
| Leading and trailing visuals | Icons that add information              |
| Sub-tree                     | The nested items                        |
| Error dialog                 | Explains why nested items couldn't load |

## Options in the design

| Option | Values       | Default |
| :----- | :----------- | :------ |
| Type   | Parent, Item | Parent  |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                              |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-muted`, `control-transparent-bgColor-hover`, `control-transparent-bgColor-selected`, `fgColor-accent`, `fgColor-default`, `fgColor-muted`, `treeViewItem-leadingVisual-iconColor-rest` |
| Size and spacing  | `base-size-12`, `base-size-8`, `stack-gap-condensed`                                                                                                                                                |
| Text              | `text-body-lineHeight-medium`, `text-body-size-medium`                                                                                                                                              |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`, `boxShadow-thick`                                                                                                                                        |

## Content and layout

**Do**

- Expand every parent of the current item
- Remember which nested nodes were open
- Give all items a leading visual, or none
- Give it plenty of vertical space

**Don't**

- Put other buttons inside an item
- Rely on people going more than 10 levels deep

## Accessibility

- Give the tree an accessible name, ideally from a heading.
- It is one tab stop. Up and Down move between items, Right and Left expand and collapse, and typing jumps to a match.
- Give icons a text alternative if they carry meaning, such as a changed file.
- If text is truncated, provide another way to read it.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `hasFocus`, `type`.

### React

```tsx
import {TreeView} from '@primer/react'
```

```tsx
<TreeView aria-label="Files">
  <TreeView.Item id="src">
    src
    <TreeView.SubTree>
      <TreeView.Item id="src/index.ts">index.ts</TreeView.Item>
    </TreeView.SubTree>
  </TreeView.Item>
</TreeView>
```

#### TreeView props

| Prop              | Type                  | Default | Description                                                                                                             |
| :---------------- | :-------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------- |
| `aria-label`      | `string`              | –       | Defines a string value that labels the tree.                                                                            |
| `aria-labelledby` | `string`              | –       | Identifies the element (or elements) that labels the tree.                                                              |
| `className`       | `string`              | –       | Class name(s) used to customize styles.                                                                                 |
| `flat`            | `boolean`             | –       | Prevents the tree from indenting items. This should only be used when the tree is used to display a flat list of items. |
| `truncate`        | `boolean`             | `true`  | Whether to truncate node text.                                                                                          |
| `children`        | `React.ReactNode`     | –       | **Required.** Content                                                                                                   |
| `style`           | `React.CSSProperties` | –       | Inline styles applied to the tree element.                                                                              |

#### TreeView.Item props

| Prop                   | Type                                                                                                    | Default | Description                                                                                                                                                                                                                                                                   |
| :--------------------- | :------------------------------------------------------------------------------------------------------ | :------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`             | `React.ReactNode`                                                                                       | –       | **Required.** Content                                                                                                                                                                                                                                                         |
| `id`                   | `string`                                                                                                | –       | **Required.** A unique identifier for the item.                                                                                                                                                                                                                               |
| `aria-label`           | `string`                                                                                                | –       | Defines a string value that labels the current element.                                                                                                                                                                                                                       |
| `aria-labelledby`      | `string`                                                                                                | –       | Identifies the element (or elements) that labels the current element.                                                                                                                                                                                                         |
| `className`            | `string`                                                                                                | –       | Class name(s) used to customize styles.                                                                                                                                                                                                                                       |
| `current`              | `boolean`                                                                                               | `false` | Indicates whether the item is the current item. No more than one item should be current at once. The path to the current item will be expanded by default.                                                                                                                    |
| `defaultExpanded`      | `boolean`                                                                                               | –       | The expanded state of the item when it is initially rendered. Use when you do not need to control the state.                                                                                                                                                                  |
| `expanded`             | `boolean \| null`                                                                                       | –       | The controlled expanded state of item. Must be used in conjunction with `onExpandedChange`.                                                                                                                                                                                   |
| `secondaryActions`     | `({ label: string; onClick: () => void; icon: Icon; count?: number \| string; className?: string; })[]` | –       | An array of secondary actions to render as a trailing action. Each action should have a `label`, `icon`, and `onClick` handler.                                                                                                                                               |
| `containIntrinsicSize` | `string`                                                                                                | –       | The size of this item's contents. Passing this will set `content-visibility: auto` on the content container, delaying rendering until the item is in the viewport.                                                                                                            |
| `onExpandedChange`     | `(expanded: boolean) => void`                                                                           | –       | Event handler called when the expanded state of the item changes.                                                                                                                                                                                                             |
| `onSelect`             | `(event: React.MouseEvent<HTMLElement> \| React.KeyboardEvent<HTMLElement>) => void`                    | –       | Event handler called when the item is clicked or activated with `Enter` or `Space`. When provided, it replaces the default behavior of toggling the item's expanded state.                                                                                                    |
| `ref`                  | `React.Ref<HTMLElement>`                                                                                | –       | Reference to the element                                                                                                                                                                                                                                                      |
| `as`                   | `React.ElementType`                                                                                     | `'li'`  | The element type to render the tree item as. When set to a different element type or component, the polymorphic element is rendered with `role="treeitem"` and is wrapped in an `li` element with `role="none"` so the markup remains valid inside a `ul` with `role="tree"`. |

#### TreeView.LeadingVisual props

| Prop       | Type                                                                        | Default | Description                                                                                                             |
| :--------- | :-------------------------------------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode \| ((props: { isExpanded: boolean; }) => React.ReactNode)` | –       | **Required.** Content to render. Pass a function to render different content depending on whether the item is expanded. |
| `label`    | `string`                                                                    | –       | An accessible name describing what the visual indicates or represents. Not needed for decorative visuals.               |

#### TreeView.TrailingVisual props

| Prop       | Type                                                                        | Default | Description                                                                                                             |
| :--------- | :-------------------------------------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode \| ((props: { isExpanded: boolean; }) => React.ReactNode)` | –       | **Required.** Content to render. Pass a function to render different content depending on whether the item is expanded. |
| `label`    | `string`                                                                    | –       | An accessible name describing what the visual indicates or represents. Not needed for decorative visuals.               |

#### TreeView.LeadingAction props

| Prop       | Type                                                                        | Default | Description                                                                                                             |
| :--------- | :-------------------------------------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode \| ((props: { isExpanded: boolean; }) => React.ReactNode)` | –       | **Required.** Content to render. Pass a function to render different content depending on whether the item is expanded. |
| `label`    | `string`                                                                    | –       | An accessible name describing what the visual indicates or represents. Not needed for decorative visuals.               |

#### TreeView.SubTree props

| Prop         | Type                                          | Default | Description                                                                                                                                                                                                                                                                                                                                                                                 |
| :----------- | :-------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`   | `React.ReactNode`                             | –       | Content                                                                                                                                                                                                                                                                                                                                                                                     |
| `state`      | `'initial' \| 'loading' \| 'done' \| 'error'` | –       | Specify a state if items in the subtree are loaded asynchronously. In the `'initial'` state, items are neither loaded nor loading. In the `'loading'` state, items are loading and the subtree renders a loading indicator. In the `'done'` state, items are loaded, and screen readers announce when a subtree enters it. The `'error'` state means an error occurred while loading items. |
| `count`      | `number`                                      | –       | The number of items expected to be in the subtree. When in the loading state, the subtree renders a skeleton loading placeholder with the specified count of items.                                                                                                                                                                                                                         |
| `aria-label` | `string`                                      | –       | An accessible name for the subtree. It is recommended that you provide a short version of the parent list item's name as the name of the subtree.                                                                                                                                                                                                                                           |

#### TreeView.ErrorDialog props

| Prop        | Type              | Default   | Description                                                                              |
| :---------- | :---------------- | :-------- | :--------------------------------------------------------------------------------------- |
| `children`  | `React.ReactNode` | –         | **Required.** The content of the dialog. This is usually a message explaining the error. |
| `title`     | `string`          | `'Error'` | The title of the dialog. This is usually a short description of the error.               |
| `onRetry`   | `() => void`      | –         | Event handler called when the user clicks the retry button.                              |
| `onDismiss` | `() => void`      | –         | Event handler called when the dialog is dismissed.                                       |

No props are documented for `TreeView.DirectoryIcon`.

## Related components

- [NavList](NavList.md)
- [ActionList](ActionList.md)
- [SplitPageLayout](SplitPageLayout.md)

## Sources

- **Figma:** Primer Web (Community), TreeView.Item `35020:46073`
- **Code:** `packages/react/src/TreeView/TreeView.tsx`, `packages/react/src/TreeView/TreeView.module.css`, `packages/react/src/TreeView/TreeViewItem.figma.tsx`, `packages/react/src/TreeView/TreeView.docs.json`
- **Guidance:** [TreeView on primer.style](https://primer.style/product/components/tree-view/)
