---
title: ConfirmationDialog
description: 'ConfirmationDialog asks people to confirm or cancel an important action.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16593-65794
source: packages/react/src/ConfirmationDialog/ConfirmationDialog.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ConfirmationDialog

ConfirmationDialog asks people to confirm or cancel an important action.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for actions that are destructive, can't be undone or affect many people.
- Use it when an action could lose unsaved work.

**Use something else:**

- For routine actions, or ones that are easy to undo, don't ask.
- For complex decisions or several steps, use a page.

## Anatomy

| Part           | Purpose                                |
| :------------- | :------------------------------------- |
| Title          | A short question that names the action |
| Body           | Explains what will happen              |
| Cancel button  | Closes the dialog without acting       |
| Confirm button | Carries out the action                 |

## Variants

| Variant | Meaning                                         |
| :------ | :---------------------------------------------- |
| Small   | Short title and one or two lines of text, 296px |
| Medium  | Most confirmations, 320px. This is the default  |
| Large   | Longer explanations, 480px                      |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

## Content and layout

**Do**

- Write a specific title, such as "Delete repository?"
- Name the action on the button, in one to three words
- Use the danger style for destructive actions

**Don't**

- Write "Are you sure?"
- Label the buttons "OK", "Yes" or "No"

## Accessibility

- It is announced as an alert dialog, named by its title.
- Focus starts on Cancel for danger actions and on Confirm for others. It returns to the trigger on close.
- Escape does the same as Cancel.

## Platform mapping

### Figma and React names

The Figma component has no properties. Edit its layers instead.

### React

```tsx
import {ConfirmationDialog} from '@primer/react'
```

```tsx
<ConfirmationDialog
  title="Delete branch?"
  confirmButtonContent="Delete"
  confirmButtonType="danger"
  onClose={gesture => {
    if (gesture === 'confirm') deleteBranch()
  }}
>
  This can't be undone.
</ConfirmationDialog>
```

#### ConfirmationDialog props

| Prop                   | Type                                                                     | Default    | Description                                                                                                                                                                                                                                                                                                                            |
| :--------------------- | :----------------------------------------------------------------------- | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onClose`              | `(gesture: 'confirm' \| 'close-button' \| 'cancel' \| 'escape') => void` | –          | **Required.** This callback is invoked when a gesture to close the dialog is performed. The first argument indicates the gesture.                                                                                                                                                                                                      |
| `title`                | `React.ReactNode`                                                        | –          | **Required.** The title of the ConfirmationDialog. This is usually a brief question.                                                                                                                                                                                                                                                   |
| `cancelButtonContent`  | `React.ReactNode`                                                        | `'Cancel'` | The text to use for the cancel button.                                                                                                                                                                                                                                                                                                 |
| `confirmButtonContent` | `React.ReactNode`                                                        | `'OK'`     | The text to use for the confirm button.                                                                                                                                                                                                                                                                                                |
| `confirmButtonType`    | `'normal' \| 'primary' \| 'danger'`                                      | `'normal'` | The type of button to use for the confirm button.                                                                                                                                                                                                                                                                                      |
| `cancelButtonLoading`  | `boolean`                                                                | `false`    | Whether the cancel button is in a loading state.                                                                                                                                                                                                                                                                                       |
| `confirmButtonLoading` | `boolean`                                                                | `false`    | Whether the confirm button is in a loading state.                                                                                                                                                                                                                                                                                      |
| `overrideButtonFocus`  | `'cancel' \| 'confirm'`                                                  | –          | Overrides the button that should be initially focused when the dialog is opened. By default, the confirm button is focused initially unless it is a dangerous action, in which case the cancel button is focused. This should rarely be overridden, in order to ensure that the user does not accidentally confirm a dangerous action. |
| `className`            | `string`                                                                 | –          | Additional class names to apply to the dialog                                                                                                                                                                                                                                                                                          |
| `width`                | `DialogWidth`                                                            | `'medium'` | The width of the dialog. small: 296px medium: 320px large: 480px xlarge: 640px Also accepts any valid CSS width value (e.g. '400px', '80rem') or a number, which is interpreted as a pixel width.                                                                                                                                      |
| `height`               | `DialogHeight`                                                           | `'auto'`   | The height of the dialog. small: 480px large: 640px auto: variable based on contents                                                                                                                                                                                                                                                   |

## Related components

- [Dialog](Dialog.md)
- [Button](Button.md)

## Sources

- **Figma:** Primer Web (Community), ConfirmationDialog `16593:65794`
- **Code:** `packages/react/src/ConfirmationDialog/ConfirmationDialog.tsx`, `packages/react/src/ConfirmationDialog/ConfirmationDialog.figma.tsx`, `packages/react/src/ConfirmationDialog/ConfirmationDialog.docs.json`
- **Guidance:** [ConfirmationDialog on primer.style](https://primer.style/product/components/confirmation-dialog/)
