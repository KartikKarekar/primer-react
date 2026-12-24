---
title: Autocomplete
description: 'Autocomplete lets people filter a list of options and pick one or more values for a field.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=35998-101114
source: packages/react/src/Autocomplete/Autocomplete.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Autocomplete

Autocomplete lets people filter a list of options and pick one or more values for a field.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when a field accepts free text or a value from a known list.
- Use it for option lists too long to scan.

**Use something else:**

- For a short list, use RadioGroup or CheckboxGroup.

## Anatomy

| Part    | Purpose                              |
| :------ | :----------------------------------- |
| Input   | The text field people type in        |
| Overlay | The floating surface under the field |
| Menu    | The matching options                 |

## Options in the design

| Option    | Values                             | Default   |
| :-------- | :--------------------------------- | :-------- |
| Menustate | empty, populated, add-new, loading | populated |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens         |
| :--------------- | :------------- |
| Size and spacing | `base-size-16` |

## Content and layout

**Do**

- Order options by how likely they are to be picked, or alphabetically
- Change the filter if the default, which ignores letter case, doesn't suit the content

**Don't**

- Turn filtering off

## Accessibility

- Label the field with FormControl, and connect the menu to that label.
- When several values can be picked, selected items move to the top after the menu closes. Change this if it would confuse people.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `menu?`, `menuState`.

### React

```tsx
import {Autocomplete, FormControl} from '@primer/react'
```

```tsx
<FormControl>
  <FormControl.Label id="branch-label">Branch</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input />
    <Autocomplete.Overlay>
      <Autocomplete.Menu
        items={[
          {text: 'main', id: 'main'},
          {text: 'develop', id: 'develop'},
        ]}
        selectedItemIds={[]}
        aria-labelledby="branch-label"
      />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>
```

#### Autocomplete props

| Prop       | Type              | Default | Description                                                                                                     |
| :--------- | :---------------- | :------ | :-------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | Content                                                                                                         |
| `id`       | `string`          | –       | May be used to customize how the ID is set on the text input to be used by ARIA attributes on related elements. |

#### Autocomplete.Input props

| Prop               | Type                                                     | Default     | Description                                                                                                                                                                                                                                    |
| :----------------- | :------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`               | `React.ComponentType<any>`                               | `TextInput` | The component to render as the text input.                                                                                                                                                                                                     |
| `openOnFocus`      | `boolean`                                                | `false`     | **Deprecated.** When `true`, the autocomplete menu opens when the input is focused or clicked.                                                                                                                                                 |
| `block`            | `boolean`                                                | `false`     | Whether the input takes the full width of its container.                                                                                                                                                                                       |
| `contrast`         | `boolean`                                                | `false`     | **Deprecated.** Uses a higher-contrast background color.                                                                                                                                                                                       |
| `disabled`         | `boolean`                                                | `false`     | Whether the input is disabled.                                                                                                                                                                                                                 |
| `monospace`        | `boolean`                                                | `false`     | Whether the input text uses a monospace font.                                                                                                                                                                                                  |
| `size`             | `'small' \| 'medium' \| 'large'`                         | –           | Creates a smaller or larger input than the default.                                                                                                                                                                                            |
| `validationStatus` | `'error' \| 'success'`                                   | –           | Styles the input to match a form validation status.                                                                                                                                                                                            |
| `leadingVisual`    | `React.ElementType \| React.ReactNode`                   | –           | A visual that renders inside the input before the typing area                                                                                                                                                                                  |
| `trailingVisual`   | `React.ElementType \| React.ReactNode`                   | –           | A visual that renders inside the input after the typing area                                                                                                                                                                                   |
| `trailingAction`   | `React.ReactElement<React.HTMLProps<HTMLButtonElement>>` | –           | A `TextInput.Action` button that renders inside the input after the typing area                                                                                                                                                                |
| `loading`          | `boolean`                                                | –           | Whether to show a loading indicator in the input                                                                                                                                                                                               |
| `loaderPosition`   | `'auto' \| 'leading' \| 'trailing'`                      | `'auto'`    | Which position to render the loading indicator - 'auto': at the end of the input, unless a `leadingVisual` is passed. Then, it will render at the beginning - 'leading': at the beginning of the input - 'trailing': at the end of the input   |
| `loaderText`       | `string`                                                 | `'Loading'` | Text for screen readers to convey the loading state, should be descriptive and explain what is loading. This prop should only be used if there is visible context explaining what is loading, to ensure that context is provided to all users. |
| `characterLimit`   | `number`                                                 | –           | Optional character limit for the input. If provided, a character counter will be displayed below the input. When the limit is exceeded, validation styling will be applied.                                                                    |
| `icon`             | `React.ElementType`                                      | –           | **Deprecated.** An icon component rendered at the start of the input.                                                                                                                                                                          |
| `variant`          | `'small' \| 'medium' \| 'large'`                         | –           | **Deprecated.** Creates a smaller or larger input than the default.                                                                                                                                                                            |
| `width`            | `string \| number`                                       | –           | **Deprecated.** Sets the width of the input.                                                                                                                                                                                                   |
| `minWidth`         | `string \| number`                                       | –           | **Deprecated.** Sets the minimum width of the input.                                                                                                                                                                                           |
| `maxWidth`         | `string \| number`                                       | –           | **Deprecated.** Sets the maximum width of the input.                                                                                                                                                                                           |

#### Autocomplete.Overlay props

| Prop            | Type                           | Default | Description                                                                                                                  |
| :-------------- | :----------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------- |
| `menuAnchorRef` | `React.RefObject<HTMLElement>` | –       | The ref of the element that the position of the menu is based on. By default, the menu is positioned based on the text input |
| `children`      | `React.ReactNode`              | –       | Content rendered inside the overlay, usually an `Autocomplete.Menu`.                                                         |
| `overlayProps`  | `Partial<OverlayProps>`        | –       | **Deprecated.** Props to be spread on the internal `Overlay` component.                                                      |

#### Autocomplete.Menu props

| Prop                       | Type                                                                             | Default                   | Description                                                                                                                                                                                                                                                                                |
| :------------------------- | :------------------------------------------------------------------------------- | :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`                    | `T[]`                                                                            | –                         | **Required.** The options for field values that are displayed in the dropdown menu. One or more may be selected depending on the value of the `selectionVariant` prop.                                                                                                                     |
| `selectedItemIds`          | `string[]`                                                                       | –                         | **Required.** The IDs of the selected items                                                                                                                                                                                                                                                |
| `aria-labelledby`          | `string`                                                                         | –                         | **Required.** The ID of the element that labels the menu.                                                                                                                                                                                                                                  |
| `addNewItem`               | `T & { handleAddItem: (item: Omit<T, 'onAction' \| 'leadingVisual'>) => void; }` | –                         | A menu item that is used to allow users make a selection that is not available in the array passed to the `items` prop. This menu item gets appended to the end of the list of options.                                                                                                    |
| `emptyStateText`           | `React.ReactNode \| false \| null`                                               | `'No selectable options'` | The text that appears in the menu when there are no options in the array passed to the `items` prop. Pass `false` or `null` to render nothing.                                                                                                                                             |
| `filterFn`                 | `(item: T, i: number) => boolean`                                                | –                         | A custom function used to filter the options in the array passed to the `items` prop. By default, we filter out items that don't match the value of the autocomplete text input. The default filter is not case-sensitive.                                                                 |
| `loading`                  | `boolean`                                                                        | –                         | Whether the data is loading for the menu items                                                                                                                                                                                                                                             |
| `sortOnCloseFn`            | `(itemIdA: string, itemIdB: string) => number`                                   | –                         | The sort function that is applied to the options in the array passed to the `items` prop after the user closes the menu. By default, selected items are sorted to the top after the user closes the menu.                                                                                  |
| `selectionVariant`         | `'single' \| 'multiple'`                                                         | `'single'`                | Whether there can be one item selected from the menu or multiple items selected from the menu                                                                                                                                                                                              |
| `onOpenChange`             | `(open: boolean) => void`                                                        | –                         | Function that gets called when the menu is opened or closed                                                                                                                                                                                                                                |
| `onSelectedChange`         | `(item: T \| T[]) => void`                                                       | –                         | The function that is called when an item in the list is selected or deselected                                                                                                                                                                                                             |
| `customScrollContainerRef` | `React.MutableRefObject<HTMLElement \| null>`                                    | –                         | If the menu is rendered in a scrolling element other than the `Autocomplete.Overlay` component, pass the ref of that element to `customScrollContainerRef` to ensure the container automatically scrolls when the user highlights an item in the menu that is outside the scroll container |

## Related components

- [SelectPanel](SelectPanel.md)
- [Select](Select.md)
- [TextInput](TextInput.md)

## Sources

- **Figma:** Primer Web (Community), Autocomplete `35998:101114`
- **Code:** `packages/react/src/Autocomplete/Autocomplete.tsx`, `packages/react/src/Autocomplete/AutocompleteMenu.module.css`, `packages/react/src/Autocomplete/AutocompleteOverlay.module.css`, `packages/react/src/Autocomplete/Autocomplete.figma.tsx`, `packages/react/src/Autocomplete/Autocomplete.docs.json`
- **Guidance:** [Autocomplete on primer.style](https://primer.style/product/components/autocomplete/)
