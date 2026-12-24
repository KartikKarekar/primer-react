---
title: Button
description: Button is used to initiate actions on a page or form.
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30258-5582
source: packages/react/src/Button/Button.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Button

Button is used to initiate actions on a page or form.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- **Use a button** to start an action: save, submit, open a dialog or open a menu.
- **Use a link** to go to another page.
- **Use an icon button** when there is no room for a text label. It still needs an accessible name.

## Anatomy

In reading order:

| Part            | Required | Purpose                                                                             |
| :-------------- | :------- | :---------------------------------------------------------------------------------- |
| Container       | Yes      | Background, border and click area                                                   |
| Leading visual  | No       | Decorative icon before the label                                                    |
| Label           | Yes      | Says what the action does                                                           |
| Counter         | No       | A number after the label. In code, a trailing visual replaces it if both are set    |
| Trailing visual | No       | Decorative icon after the label                                                     |
| Trailing action | No       | Always last. Hints at what the button does, such as a down arrow for opening a menu |

## Variants

| Variant   | Use it for                                                             |
| :-------- | :--------------------------------------------------------------------- |
| Secondary | Most actions. This is the default                                      |
| Primary   | The most important action. Use one per page whenever possible          |
| Danger    | Destructive actions, such as deleting                                  |
| Invisible | Low-emphasis actions. No background or border until hovered or pressed |
| Link      | An action that should look like a text link                            |

Secondary is called `default` in code. They are the same variant.

## Sizes

| Size   | Height | Side padding | Gap between parts | Text size |
| :----- | -----: | -----------: | ----------------: | --------: |
| Small  |   28px |          8px |               4px |      12px |
| Medium |   32px |         12px |               8px |      14px |
| Large  |   40px |         16px |               8px |      14px |

- Medium is the default.
- All sizes use medium weight (500), a 6px corner radius and a 1px border.
- The link variant has no padding, fixed height or corner radius. In code, its text takes the size of the text around it.

## States

| State    | What it means                                                                                         |
| :------- | :---------------------------------------------------------------------------------------------------- |
| Rest     | Ready to use                                                                                          |
| Hover    | The pointer is over the button                                                                        |
| Focus    | Reached by keyboard. Shows a 2px outline, which must not be removed                                   |
| Pressed  | Being activated                                                                                       |
| Disabled | Can't be focused or activated. Avoid it where possible                                                |
| Inactive | Looks muted but can still be focused and activated. For actions that are broken, such as in an outage |
| Loading  | The action is running. Keeps focus and ignores clicks                                                 |

If a button is both disabled and inactive, disabled wins.

### Where the loading spinner goes

The spinner replaces the first of these that the button has:

1. Leading visual
2. Trailing visual or counter
3. Trailing action
4. Label. It is hidden, but the button keeps its width

## Design tokens

Use the token, not the hex value. The hex values are for the light theme only, and tokens change with the theme. In CSS, write `--button-primary-bgColor-rest`. In Figma, the same token is `button/primary/bgColor/rest`.

### Color by variant and state

| Variant   | State                         | Background                                       | Text                                        |
| :-------- | :---------------------------- | :----------------------------------------------- | :------------------------------------------ |
| Secondary | Rest                          | `button-default-bgColor-rest` #F6F8FA            | `button-default-fgColor-rest` #25292E       |
| Secondary | Hover                         | `button-default-bgColor-hover` #EFF2F5           | `button-default-fgColor-rest` #25292E       |
| Secondary | Pressed                       | `button-default-bgColor-active` #E6EAEF          | `button-default-fgColor-rest` #25292E       |
| Secondary | Disabled                      | `button-default-bgColor-disabled` #EFF2F5        | `control-fgColor-disabled` #818B98          |
| Primary   | Rest                          | `button-primary-bgColor-rest` #1F883D            | `button-primary-fgColor-rest` #FFFFFF       |
| Primary   | Hover                         | `button-primary-bgColor-hover` #1C8139           | `button-primary-fgColor-rest` #FFFFFF       |
| Primary   | Pressed                       | `button-primary-bgColor-active` #197935          | `button-primary-fgColor-rest` #FFFFFF       |
| Primary   | Disabled                      | `button-primary-bgColor-disabled` #95D8A6        | `button-primary-fgColor-disabled` #FFFFFFCC |
| Danger    | Rest                          | `button-danger-bgColor-rest` #F6F8FA             | `button-danger-fgColor-rest` #D1242F        |
| Danger    | Hover                         | `button-danger-bgColor-hover` #CF222E            | `button-danger-fgColor-hover` #FFFFFF       |
| Danger    | Pressed                       | `button-danger-bgColor-active` #A40E26           | `button-danger-fgColor-active` #FFFFFF      |
| Danger    | Disabled                      | `button-danger-bgColor-disabled` #EFF2F5         | `button-danger-fgColor-disabled` #D1242F80  |
| Invisible | Rest                          | Transparent                                      | `button-default-fgColor-rest` #25292E       |
| Invisible | Hover                         | `button-invisible-bgColor-hover` #818B981A       | `button-default-fgColor-rest` #25292E       |
| Invisible | Pressed                       | `button-invisible-bgColor-active` #818B9826      | `button-default-fgColor-rest` #25292E       |
| Invisible | Disabled                      | `button-invisible-bgColor-disabled`, transparent | `button-invisible-fgColor-disabled` #818B98 |
| Link      | All but disabled and inactive | Transparent                                      | `fgColor-link` #0969DA                      |
| Link      | Disabled                      | Transparent                                      | `control-fgColor-disabled` #818B98          |

- **Focus:** keeps the rest colors and adds an outline in `focus-outlineColor` #0969DA.
- **Inactive:** all variants use `button-inactive-bgColor` #E6EAEF and `button-inactive-fgColor` #59636E. Link keeps a transparent background.

### Size and shape

| Property      | Small                                   | Medium                                | Large                                  |
| :------------ | :-------------------------------------- | :------------------------------------ | :------------------------------------- |
| Height        | `control-small-size`                    | `control-medium-size`                 | `control-large-size`                   |
| Side padding  | `control-small-paddingInline-condensed` | `control-medium-paddingInline-normal` | `control-large-paddingInline-spacious` |
| Gap           | `control-small-gap`                     | `base-size-8`                         | `control-large-gap`                    |
| Text size     | `text-body-size-small`                  | `text-body-size-medium`               | `text-body-size-medium`                |
| Corner radius | `borderRadius-medium`                   | `borderRadius-medium`                 | `borderRadius-medium`                  |
| Border width  | `borderWidth-thin`                      | `borderWidth-thin`                    | `borderWidth-thin`                     |

### Motion

Text, icon, background and border colors change over 80ms with `cubic-bezier(0.65, 0, 0.35, 1)`. Pressed applies at once.

## Content and layout

| Do                                               | Don't                                          |
| :----------------------------------------------- | :--------------------------------------------- |
| Keep labels short, on one line                   | Let a label break over several lines           |
| Use sentence case                                | Use all caps or other text formats             |
| Pair a primary button with a secondary one       | Put several primary buttons together           |
| Put the primary button at the end of a group     | Put the primary button at the start of a group |
| Write "2 selected" when several items are chosen | List every selected item, separated by commas  |

## Accessibility

- **Label:** the text must make sense without the icon or color. Screen readers ignore leading and trailing visuals.
- **Custom accessible name:** it must include the full visible label, so people using speech input can activate the button.
- **Target size:** at least 24×24px. A small button with a very short label, such as "i", can be narrower than this.
- **Opening a menu:** the arrow icon isn't announced. Say that the button opens something, and whether it is open. On the web, use `aria-haspopup` and `aria-expanded`.
- **Disabled:** keyboard users can't reach the button or learn why it is unavailable. Consider inactive instead.
- **Inactive:** always respond when activated, for example with a dialog that explains the problem. Only announce it as disabled if activating it does nothing.
- **Loading:** keep the button in place and focusable, and announce the status. If the action fails, move focus to the heading of the error message.
- **Changing labels:** if activating the button changes its label, such as "Star" to "Starred", make sure the change is announced.

## Platform mapping

### Figma and React names

| Concept               | Figma property                         | React prop                 |
| :-------------------- | :------------------------------------- | :------------------------- |
| Variant               | `variant`, with `secondary`            | `variant`, with `default`  |
| Size                  | `size`                                 | `size`                     |
| Alignment             | `alignContent`                         | `alignContent`             |
| Label                 | Text layer                             | `children`                 |
| Leading visual        | `leadingVisual?` and `leadingVisual`   | `leadingVisual`            |
| Trailing visual       | `trailingVisual?` and `trailingVisual` | `trailingVisual`           |
| Counter               | `counter?`                             | `count`                    |
| Trailing action       | `dropdown?`, down arrow only           | `trailingAction`, any icon |
| Disabled              | `state=disabled`                       | `disabled`                 |
| Inactive              | `state=inactive`                       | `inactive`                 |
| Loading               | Separate `LoadingButton` component     | `loading`                  |
| Hover, focus, pressed | `state`                                | Automatic                  |

### React

```tsx
import {Button} from '@primer/react'

<Button variant="primary">Save changes</Button>
<Button variant="danger" leadingVisual={TrashIcon}>Delete branch</Button>
<Button loading={isSaving} loadingAnnouncement="Saving profile">Save profile</Button>
```

| Prop                    | Type                                                          | Default     | Description                                                            |
| :---------------------- | :------------------------------------------------------------ | :---------- | :--------------------------------------------------------------------- |
| `variant`               | `'default' \| 'primary' \| 'invisible' \| 'danger' \| 'link'` | `'default'` | Visual style. `'secondary'` doesn't exist                              |
| `size`                  | `'small' \| 'medium' \| 'large'`                              | `'medium'`  | Button and text size                                                   |
| `alignContent`          | `'start' \| 'center'`                                         | `'center'`  | Content alignment when visuals are present                             |
| `block`                 | `boolean`                                                     | `false`     | Fills the width of its container                                       |
| `labelWrap`             | `boolean`                                                     | `false`     | Lets a long label wrap                                                 |
| `leadingVisual`         | `ElementType \| ReactElement \| null`                         | –           | Visual before the label                                                |
| `trailingVisual`        | `ElementType \| ReactElement \| null`                         | –           | Visual after the label                                                 |
| `trailingAction`        | `ElementType \| null`                                         | –           | Icon at the end of the button                                          |
| `count`                 | `number \| string`                                            | –           | Number to show. Hidden if `trailingVisual` is set                      |
| `disabled`              | `boolean`                                                     | –           | Disables the button                                                    |
| `inactive`              | `boolean`                                                     | –           | Looks muted but stays interactive                                      |
| `loading`               | `boolean`                                                     | –           | Shows a spinner, sets `aria-disabled` and stops `onClick`              |
| `loadingAnnouncement`   | `string`                                                      | `'Loading'` | Announced when loading starts. Don't add a second live region          |
| `notificationIndicator` | `'button' \| 'leadingVisual'`                                 | –           | Dot for new activity. Explain it in the accessible name or description |
| `as`                    | Element or component                                          | `'button'`  | Element to render. With `'a'`, `href` is required                      |

It also accepts standard HTML button attributes, including `onClick`, and a `ref`.

To avoid losing focus, pass `loading={false}` when not loading instead of leaving the prop out.

## Design and code differences

| Difference                                                                   | Status                                                                                                                         |
| :--------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| `secondary` in Figma is `default` in code                                    | Accepted 2026-12-24                                                                                                            |
| Loading is a separate component in Figma and a prop in code                  | Handled in Code Connect                                                                                                        |
| Medium link button is 20px high in Figma and 21px in code                    | Known                                                                                                                          |
| Figma's LoadingButton has no link variant. Code allows it                    | Not yet recorded                                                                                                               |
| `block`, `labelWrap` and `notificationIndicator` aren't Figma properties     | Not yet recorded                                                                                                               |
| Primer's accessibility page says inactive sets `aria-disabled`. Code doesn't | Needs a decision: correct the page or the code. Until then, set `aria-disabled` yourself if activating the button does nothing |

## Related components

- **IconButton:** a button with an icon and no visible label
- **LinkButton:** a link that looks like a button
- **ButtonGroup:** a row of related buttons
- **ActionMenu and SelectPanel:** often opened by a button

## Sources

- **Figma:** Primer Web (Community), Button `30258:5582` and LoadingButton `30094:1958`
- **Code:** `Button.tsx`, `ButtonBase.tsx`, `ButtonBase.module.css`, `types.ts` and `Button.docs.json` in `packages/react/src/Button/`
- **Guidance:** [Usage](https://primer.style/product/components/button/guidelines/) and [accessibility](https://primer.style/product/components/button/accessibility/) on primer.style
