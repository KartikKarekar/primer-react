---
title: ActionMenu
description: 'ActionMenu is a button that opens a menu of quick actions or selections.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=26998-2424
source: packages/react/src/ActionMenu/ActionMenu.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ActionMenu

ActionMenu is a button that opens a menu of quick actions or selections.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a short set of actions or options opened from a button.

**Use something else:**

- If people need to filter the options, use SelectPanel.
- If the content needs form fields, use Dialog.

## Anatomy

| Part    | Purpose                               |
| :------ | :------------------------------------ |
| Trigger | The button that opens the menu        |
| Overlay | The floating surface                  |
| List    | The menu items, built with ActionList |

## Options in the design

| Option  | Values                                                                                | Default     |
| :------ | :------------------------------------------------------------------------------------ | :---------- |
| Trigger | icon-button, button, button-single-selection, button-multi-selection, button-dropdown | icon-button |
| Align   | right, left, center                                                                   | right       |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**ActionMenu**

| Trigger                 | Open  | Align  | Text                                  |
| :---------------------- | :---- | :----- | :------------------------------------ |
| icon-button             | true  | left   | `fgColor-default` #1F2328             |
| icon-button             | true  | center | –                                     |
| icon-button             | true  | right  | `fgColor-default` #1F2328             |
| button-dropdown         | true  | right  | `fgColor-default` #1F2328             |
| button-dropdown         | false | right  | `fgColor-default` #1F2328             |
| button-dropdown         | true  | center | `fgColor-default` #1F2328             |
| button-dropdown         | true  | left   | `fgColor-default` #1F2328             |
| button-dropdown         | false | center | `fgColor-default` #1F2328             |
| button-dropdown         | false | left   | `fgColor-default` #1F2328             |
| icon-button             | false | left   | –                                     |
| icon-button             | false | center | –                                     |
| icon-button             | false | right  | –                                     |
| button                  | true  | left   | `fgColor-default` #1F2328             |
| button                  | true  | center | `button-default-fgColor-rest` #25292E |
| button                  | true  | right  | `button-default-fgColor-rest` #25292E |
| button-single-selection | true  | left   | `fgColor-default` #1F2328             |
| button-single-selection | true  | center | `fgColor-default` #1F2328             |
| button-single-selection | true  | right  | `fgColor-default` #1F2328             |
| button-multi-selection  | true  | left   | `fgColor-default` #1F2328             |
| button-multi-selection  | true  | center | `fgColor-default` #1F2328             |
| button-multi-selection  | true  | right  | `fgColor-default` #1F2328             |
| button-multi-selection  | false | left   | –                                     |
| button-multi-selection  | false | center | –                                     |
| button-multi-selection  | false | right  | –                                     |
| button-single-selection | false | left   | –                                     |
| button-single-selection | false | center | –                                     |
| button-single-selection | false | right  | –                                     |
| button                  | false | left   | `button-default-fgColor-rest` #25292E |
| button                  | false | center | `button-default-fgColor-rest` #25292E |
| button                  | false | right  | `button-default-fgColor-rest` #25292E |

**ActionMenu/Content**

| Applies to | Background                | Text                      |
| :--------- | :------------------------ | :------------------------ |
| All        | `overlay-bgColor` #FFFFFF | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens         |
| :--------------- | :------------- |
| Size and spacing | `base-size-36` |

## Content and layout

**Do**

- Give every item an icon, or none of them
- Keep the trailing visual for submenu arrows and keyboard shortcuts

**Don't**

- Put buttons, inputs or checkboxes inside the menu
- Use an X icon in a selection menu, where it can be confused with a checkmark
- Show a submenu's selected value on the parent item

## Accessibility

- Focus and keyboard behavior are built in. Typing a letter moves to the next item that starts with it.
- Inactive items stay focusable. Screen readers aren't told an item is inactive, so always include text that explains why.
- Disabled items can't be focused or activated.

## Platform mapping

### Figma and React names

| Figma property | React prop                                  |
| :------------- | :------------------------------------------ |
| `open`         | `open`                                      |
| `align`        | `align` (`right` → `end`, `left` → `start`) |

Figma properties with no direct prop: `trigger`.

Related Figma components: ActionMenu/Content (`26998:4650`).

### React

```tsx
import {ActionList, ActionMenu} from '@primer/react'
```

```tsx
<ActionMenu>
  <ActionMenu.Button>Options</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList>
      <ActionList.Item>Rename</ActionList.Item>
      <ActionList.Item variant="danger">Delete</ActionList.Item>
    </ActionList>
  </ActionMenu.Overlay>
</ActionMenu>
```

#### ActionMenu props

| Prop           | Type                                                   | Default | Description                                                                                                     |
| :------------- | :----------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------- |
| `children`     | `React.ReactElement<any>[] \| React.ReactElement<any>` | –       | **Required.** Recommended: `ActionMenu.Button` or `ActionMenu.Anchor` with `ActionMenu.Overlay`                 |
| `open`         | `boolean`                                              | –       | If defined, will control the open/closed state of the overlay. Must be used in conjunction with `onOpenChange`. |
| `onOpenChange` | `(s: boolean) => void`                                 | –       | If defined, will control the open/closed state of the overlay. Must be used in conjunction with `open`.         |
| `anchorRef`    | `React.RefObject<HTMLElement \| null>`                 | –       | Ref to the element the menu is anchored to. Useful for defining an external anchor.                             |

#### ActionMenu.Button props

| Prop       | Type              | Default | Description                |
| :--------- | :---------------- | :------ | :------------------------- |
| `children` | `React.ReactNode` | –       | The content of the button. |

#### ActionMenu.Anchor props

| Prop       | Type                      | Default | Description                                                                  |
| :--------- | :------------------------ | :------ | :--------------------------------------------------------------------------- |
| `children` | `React.ReactElement<any>` | –       | **Required.** Accepts a single child element                                 |
| `id`       | `string`                  | –       | ID for the anchor element. The menu is labelled by the anchor using this ID. |

#### ActionMenu.Overlay props

| Prop                  | Type                                                                                                                                                              | Default                                     | Description                                                                                                                       |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------- |
| `children`            | `React.ReactNode`                                                                                                                                                 | –                                           | **Required.** Content rendered inside the overlay.                                                                                |
| `align`               | `'start' \| 'center' \| 'end'`                                                                                                                                    | `'start'`                                   | –                                                                                                                                 |
| `side`                | `'inside-top' \| 'inside-bottom' \| 'inside-left' \| 'inside-right' \| 'inside-center' \| 'outside-top' \| 'outside-bottom' \| 'outside-left' \| 'outside-right'` | `'outside-bottom'`                          | Controls which side of the anchor the menu will appear. Submenus default to `'outside-right'`.                                    |
| `onPositionChange`    | `({ position }: { position: AnchorPosition; }) => void`                                                                                                           | –                                           | Callback that is called when the position of the overlay changes                                                                  |
| `preventFocusOnClose` | `boolean`                                                                                                                                                         | `false`                                     | If true, focus will not be returned to the anchor or returnFocusRef when the menu closes. Consumers must manage focus themselves. |
| `variant`             | `ResponsiveValue<'anchored', 'anchored' \| 'fullscreen'>`                                                                                                         | `{regular: 'anchored', narrow: 'anchored'}` | Sets the variant for narrow screen sizes. Use `{narrow: 'fullscreen'}` to show the overlay fullscreen on narrow viewports.        |
| `data-test-id`        | `unknown`                                                                                                                                                         | –                                           | ID to use for React testing utilities.                                                                                            |

#### ActionMenu.Divider props

| Prop        | Type                  | Default | Description                           |
| :---------- | :-------------------- | :------ | :------------------------------------ |
| `className` | `string`              | –       | Class name applied to the divider.    |
| `style`     | `React.CSSProperties` | –       | Inline styles applied to the divider. |

## Related components

- [ActionList](ActionList.md)
- [SelectPanel](SelectPanel.md)
- [Dialog](Dialog.md)

## Sources

- **Figma:** Primer Web (Community), ActionMenu `26998:2424`
- **Code:** `packages/react/src/ActionMenu/ActionMenu.tsx`, `packages/react/src/ActionMenu/ActionMenu.module.css`, `packages/react/src/ActionMenu/ActionMenu.figma.tsx`, `packages/react/src/ActionMenu/ActionMenu.docs.json`
- **Guidance:** [ActionMenu on primer.style](https://primer.style/product/components/action-menu/)
