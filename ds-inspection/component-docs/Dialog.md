---
title: Dialog
description: "Dialog is a floating surface that asks for people's attention and blocks the page behind it."
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16593-65798
source: packages/react/src/Dialog/Dialog.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Dialog

Dialog is a floating surface that asks for people's attention and blocks the page behind it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a short, focused task that keeps people on the page.

**Use something else:**

- For a simple confirmation, use ConfirmationDialog.
- For anything people need to link to, or that needs its own navigation, use a page.

## Anatomy

| Part     | Purpose                                   |
| :------- | :---------------------------------------- |
| Header   | Title, optional subtitle and close button |
| Body     | The content, preferably in one column     |
| Footer   | Buttons                                   |
| Backdrop | Dims the page behind                      |

## Variants

| Variant      | Meaning                                                    |
| :----------- | :--------------------------------------------------------- |
| Center       | The default on regular screens                             |
| Left         | Global navigation only                                     |
| Right        | Global actions, or quick previews on full-width pages      |
| Bottom sheet | Narrow screens, for a secondary task                       |
| Full screen  | Narrow screens, and always when the dialog has form fields |

## Options in the design

| Option   | Values                                                                     | Default |
| :------- | :------------------------------------------------------------------------- | :------ |
| Size     | small, medium, large, full, xlarge, large-portrait, medium-portrait, 960px | medium  |
| Position | center, fullscreen, bottom, left, right                                    | center  |

### Sizes

| Size            | Height         | Text size |
| :-------------- | :------------- | :-------- |
| medium          | 670px          | 12px      |
| medium-portrait | 670px          | 12px      |
| large           | 670px          | 12px      |
| xlarge          | 670px to 789px | 12px      |
| small           | 670px          | 12px      |
| full            | 670px          | 12px      |
| large-portrait  | 812px          | 12px      |
| 960px           | 863px          | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                |
| :---------------- | :---------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-default`, `fgColor-muted`, `overlay-backdrop-bgColor`, `overlay-bgColor`                 |
| Size and spacing  | `base-size-16`, `base-size-4`, `base-size-6`, `base-size-64`, `base-size-8`                           |
| Text              | `base-text-weight-normal`, `text-body-size-medium`, `text-body-size-small`, `text-title-weight-large` |
| Border and shadow | `borderRadius-large`, `borderWidth-default`, `borderWidth-thin`, `shadow-floating-small`              |

## Content and layout

**Do**

- Keep 16px of space around the content
- Check that it works on small screens

**Don't**

- Put side navigation inside it
- Use a side sheet for long forms
- Open more than two dialogs on top of each other

## Accessibility

- Give it a title that describes its purpose. The title is its accessible name.
- Focus moves in on opening, stays inside, and returns to the trigger on closing. If the trigger is gone, choose where focus goes.
- Escape closes only the top dialog.
- Put live regions inside the dialog. Some screen readers ignore those outside it.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                         |
| :------------- | :----------------------------------------------------------------- |
| `size`         | `width` (`medium-portrait` → `medium`, `large-portrait` → `large`) |
| `position`     | `position`. `bottom` and `fullscreen` apply to narrow screens only |

### React

```tsx
import {Dialog} from '@primer/react'
```

```tsx
<Dialog title="Edit profile" onClose={() => setOpen(false)}>
  Profile settings
</Dialog>
```

#### Dialog props

| Prop              | Type                                                                                                          | Default                                 | Description                                                                                                                                                                                                                                                                                                                   |
| :---------------- | :------------------------------------------------------------------------------------------------------------ | :-------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`           | `React.ReactNode`                                                                                             | `'Dialog'`                              | Title of the Dialog. Also serves as the aria-label for this Dialog.                                                                                                                                                                                                                                                           |
| `subtitle`        | `React.ReactNode`                                                                                             | –                                       | The Dialog's subtitle. Optional. Rendered below the title in smaller type with less contrast. Also serves as the aria-describedby for this Dialog.                                                                                                                                                                            |
| `renderHeader`    | `React.FunctionComponent<React.PropsWithChildren<DialogHeaderProps>>`                                         | –                                       | Provide a custom renderer for the dialog header. This content is rendered directly into the dialog body area, full bleed from edge to edge, top to the start of the body element. Warning: using a custom renderer may violate Primer UX principles.                                                                          |
| `renderBody`      | `React.FunctionComponent<React.PropsWithChildren<DialogProps>>`                                               | –                                       | Provide a custom render function for the dialog body. This content is rendered directly into the dialog body area, full bleed from edge to edge, header to footer. Warning: using a custom renderer may violate Primer UX principles.                                                                                         |
| `renderFooter`    | `React.FunctionComponent<React.PropsWithChildren<DialogProps>>`                                               | –                                       | Provide a custom render function for the dialog footer. This content is rendered directly into the dialog footer area, full bleed from edge to edge, end of the body element to bottom. Warning: using a custom renderer may violate Primer UX principles.                                                                    |
| `footerButtons`   | `DialogButtonProps[]`                                                                                         | –                                       | Specifies the buttons to be rendered in the Dialog footer.                                                                                                                                                                                                                                                                    |
| `onClose`         | `(gesture: 'close-button' \| 'escape') => void`                                                               | –                                       | **Required.** This method is invoked when a gesture to close the dialog is used (either an Escape key press, clicking the backdrop, or clicking the "X" in the top-right corner). The gesture argument indicates the gesture that was used to close the dialog ('close-button' or 'escape').                                  |
| `role`            | `'dialog' \| 'alertdialog'`                                                                                   | `'dialog'`                              | The ARIA role to assign to this dialog. See [dialog modal](https://www.w3.org/TR/wai-aria-practices-1.1/#dialog_modal) and [alert dialog](https://www.w3.org/TR/wai-aria-practices-1.1/#alertdialog).                                                                                                                         |
| `width`           | `DialogWidth`                                                                                                 | `'xlarge'`                              | The width of the dialog. small: 296px medium: 320px large: 480px xlarge: 640px Also accepts any valid CSS width value (e.g. '400px', '80rem') or a number, which is interpreted as a pixel width.                                                                                                                             |
| `height`          | `DialogHeight`                                                                                                | `'auto'`                                | The height of the dialog. small: 296x480 large: 480x640 auto: variable based on contents                                                                                                                                                                                                                                      |
| `returnFocusRef`  | `React.RefObject<HTMLElement \| null>`                                                                        | –                                       | Return focus to this element when the Dialog closes, instead of the element that had focus immediately before the Dialog opened                                                                                                                                                                                               |
| `initialFocusRef` | `React.RefObject<HTMLElement \| null>`                                                                        | –                                       | The element to focus when the Dialog opens                                                                                                                                                                                                                                                                                    |
| `position`        | `'center' \| 'left' \| 'right' \| ResponsiveValue<'left' \| 'right' \| 'bottom' \| 'fullscreen' \| 'center'>` | `{narrow: 'center', regular: 'center'}` | The position of the dialog                                                                                                                                                                                                                                                                                                    |
| `align`           | `'top' \| 'center' \| 'bottom'`                                                                               | –                                       | The vertical alignment of the dialog. Only applies when position is 'center' (the default). top: positions the Dialog ~4rem from the top of the screen, horizontally centered center: (default) vertically centers the Dialog on the screen bottom: positions the Dialog near the bottom of the screen, horizontally centered |
| `className`       | `string`                                                                                                      | –                                       | Additional class names to apply to the dialog                                                                                                                                                                                                                                                                                 |
| `style`           | `React.CSSProperties`                                                                                         | –                                       | Additional styles to apply to the dialog                                                                                                                                                                                                                                                                                      |

#### Dialog.Buttons props

| Prop      | Type                  | Default | Description                                               |
| :-------- | :-------------------- | :------ | :-------------------------------------------------------- |
| `buttons` | `DialogButtonProps[]` | –       | **Required.** The buttons to render in the Dialog footer. |

#### Dialog.CloseButton props

| Prop        | Type                         | Default | Description                                   |
| :---------- | :--------------------------- | :------ | :-------------------------------------------- |
| `onClose`   | `() => void`                 | –       | **Required.** Callback for closing the Dialog |
| `onKeyDown` | `React.KeyboardEventHandler` | –       | Handle key presses on the close button.       |

#### DialogButtonProps props

| Prop         | Type                                             | Default | Description                                                                                                                  |
| :----------- | :----------------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------- |
| `buttonType` | `'default' \| 'primary' \| 'danger' \| 'normal'` | –       | The variant of Button to use                                                                                                 |
| `content`    | `React.ReactNode`                                | –       | **Required.** The Button's inner text                                                                                        |
| `autoFocus`  | `boolean`                                        | –       | If true, and if this is the only button with autoFocus set to true, focus this button automatically when the dialog appears. |
| `ref`        | `React.RefObject<HTMLButtonElement \| null>`     | –       | A reference to the rendered Button’s DOM node, used together with `autoFocus` for `focusTrap`’s `initialFocus`.              |

No props are documented for `Dialog.Body`, `Dialog.Footer`, `Dialog.Header`, `Dialog.Title`, `Dialog.Subtitle`.

## Design and code differences

- Figma's portrait sizes also limit the height. Code has no match, so only the width is used (accepted 2026-12-24).
- Figma's `960px` size has no name in code. Use `width="960px"`.

## Related components

- [ConfirmationDialog](ConfirmationDialog.md)
- [Popover](Popover.md)
- [Overlay](Overlay.md)

## Sources

- **Figma:** Primer Web (Community), Dialog `16593:65798`
- **Code:** `packages/react/src/Dialog/Dialog.tsx`, `packages/react/src/Dialog/Dialog.module.css`, `packages/react/src/Dialog/Dialog.figma.tsx`, `packages/react/src/Dialog/Dialog.docs.json`
- **Guidance:** [Dialog on primer.style](https://primer.style/product/components/dialog/)
