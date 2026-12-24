---
title: ButtonGroup
description: 'ButtonGroup joins related buttons into one row.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=36325-3634
source: packages/react/src/ButtonGroup/ButtonGroup.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ButtonGroup

ButtonGroup joins related buttons into one row.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a few actions that work on the same thing.
- Use it for a split button: a main action joined to a button that opens related actions.

**Use something else:**

- To choose an option, use SegmentedControl. For tabs, use UnderlineNav or UnderlinePanels.

## Options in the design

| Option  | Values                     | Default   |
| :------ | :------------------------- | :-------- |
| Size    | medium, small              | medium    |
| Variant | secondary, primary, danger | secondary |

### Sizes

| Size   | Height | Text size |
| :----- | :----- | :-------- |
| medium | 32px   | 14px      |
| small  | 28px   | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant   | Text                                  |
| :-------- | :------------------------------------ |
| secondary | `button-default-fgColor-rest` #25292E |
| primary   | `button-primary-fgColor-rest` #FFFFFF |
| danger    | `button-danger-fgColor-rest` #D1242F  |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                |
| :---------------- | :-------------------- |
| Border and shadow | `borderRadius-medium` |

## Content and layout

**Do**

- Use the default button style for most groups
- Include one primary button at most

**Don't**

- Group buttons only because they are close together
- Mix text and icon-only buttons, except in a split button
- Put an invisible button beside other styles

## Accessibility

- By default, the grouping is only visual, and each button is its own tab stop.
- With the toolbar role, the group is a single tab stop and arrow keys move between buttons. Give it an accessible name.
- In a split button, the arrow button must say that it opens a menu and whether the menu is open.

## Platform mapping

### Figma and React names

| Figma property | React prop               |
| :------------- | :----------------------- |
| `Size`         | `size` on each button    |
| `variant`      | `variant` on each button |

Figma properties with no direct prop: `2nd Button?`, `3rd Button?`, `4th Button?`, `5th Button?`.

### React

```tsx
import {Button, ButtonGroup} from '@primer/react'
```

```tsx
<ButtonGroup>
  <Button>Copy</Button>
  <Button>Paste</Button>
</ButtonGroup>
```

#### ButtonGroup props

| Prop        | Type                              | Default | Description                                                                             |
| :---------- | :-------------------------------- | :------ | :-------------------------------------------------------------------------------------- |
| `role`      | `string`                          | –       | The role of the group. Set to `toolbar` to enable arrow key navigation between buttons. |
| `className` | `string`                          | –       | Class name(s) for custom styling.                                                       |
| `ref`       | `React.RefObject<HTMLDivElement>` | –       | Reference to the element                                                                |

## Related components

- [Button](Button.md)
- [IconButton](IconButton.md)
- [SegmentedControl](SegmentedControl.md)

## Sources

- **Figma:** Primer Web (Community), ButtonGroup `36325:3634`
- **Code:** `packages/react/src/ButtonGroup/ButtonGroup.tsx`, `packages/react/src/ButtonGroup/ButtonGroup.module.css`, `packages/react/src/ButtonGroup/ButtonGroup.figma.tsx`, `packages/react/src/ButtonGroup/ButtonGroup.docs.json`
- **Guidance:** [ButtonGroup on primer.style](https://primer.style/product/components/button-group/)
