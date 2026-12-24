---
title: Dialog
description: 'This older Dialog shows content on top of the page.'
category: components
status: deprecated
source: packages/react/src/deprecated/DialogV1/Dialog.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Dialog

This older Dialog shows content on top of the page.

> **Deprecated.** Use the current Dialog from `@primer/react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                |
| :---------------- | :------------------------------------------------------------------------------------ |
| Color             | `bgColor-default`, `bgColor-muted`, `borderColor-default`, `overlay-backdrop-bgColor` |
| Size and spacing  | `base-size-16`, `base-size-8`                                                         |
| Text              | `base-text-weight-semibold`, `text-body-size-medium`                                  |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`, `shadow-floating-large`                    |

## Accessibility

- See the current Dialog for accessibility rules.

## Platform mapping

### React

```tsx
import {Dialog} from '@primer/react/deprecated'
```

```tsx
<Dialog isOpen={open} onDismiss={() => setOpen(false)} aria-labelledby="title">
  <Dialog.Header id="title">Edit profile</Dialog.Header>
</Dialog>
```

#### Dialog props

| Prop              | Type                                   | Default | Description                                                                                                                                               |
| :---------------- | :------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isOpen`          | `boolean`                              | –       | Whether or not the dialog is open                                                                                                                         |
| `onDismiss`       | `() => void`                           | –       | Function that will be called when the dialog is closed                                                                                                    |
| `returnFocusRef`  | `React.RefObject<HTMLElement \| null>` | –       | The element to restore focus back to after the `Dialog` is closed                                                                                         |
| `initialFocusRef` | `React.RefObject<HTMLElement \| null>` | –       | Element inside of the `Dialog` you'd like to be focused when the Dialog is opened. If nothing is passed to `initialFocusRef` the close button is focused. |
| `aria-labelledby` | `string`                               | –       | Pass an id to use for the aria-label. Use either a `aria-label` or an `aria-labelledby` but not both.                                                     |
| `aria-label`      | `string`                               | –       | Pass a label to be used to describe the Dialog. Use either a `aria-label` or an `aria-labelledby` but not both.                                           |
| `narrow`          | `boolean`                              | –       | –                                                                                                                                                         |
| `wide`            | `boolean`                              | –       | –                                                                                                                                                         |

No props are documented for `Dialog.Header`.

## Related components

- [Dialog](../Dialog.md)

## Sources

- **Code:** `packages/react/src/deprecated/DialogV1/Dialog.tsx`, `packages/react/src/deprecated/DialogV1/Dialog.module.css`, `packages/react/src/deprecated/DialogV1/Dialog.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
