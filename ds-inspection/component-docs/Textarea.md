---
title: Textarea
description: 'Textarea is a field for several lines of text.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30948-151237
source: packages/react/src/Textarea/Textarea.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Textarea

Textarea is a field for several lines of text.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for longer text, such as comments and descriptions.

**Use something else:**

- For one short line, use TextInput.

## Anatomy

| Part               | Purpose                              |
| :----------------- | :----------------------------------- |
| Label              | Required, from FormControl           |
| Field              | Where people type                    |
| Caption            | Optional help text                   |
| Validation message | Explains a problem and how to fix it |

## Options in the design

| Option     | Values               | Default     |
| :--------- | :------------------- | :---------- |
| Validation | none, error, success | none        |
| Text type  | Value, Placeholder   | Placeholder |

## States

| State    | What it means       |
| :------- | :------------------ |
| Rest     | Ready to use        |
| Focus    | Reached by keyboard |
| Disabled | Can't be used       |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| State    | Text                      |
| :------- | :------------------------ |
| default  | `fgColor-default` #1F2328 |
| focus    | `fgColor-default` #1F2328 |
| disabled | `fgColor-muted` #59636E   |

The text color is the label's. For the control itself, see the code tokens below. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                       |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-inset`, `bgColor-success-emphasis`, `borderColor-accent-emphasis`, `borderColor-danger-emphasis`, `control-bgColor-disabled`, `control-borderColor-danger`, `control-borderColor-disabled`, `control-borderColor-rest`, `fgColor-danger`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-20`, `base-size-24`, `base-size-28`, `base-size-32`, `base-size-40`, `base-size-8`, `control-xsmall-gap`                                                                                                                                                                                          |
| Text              | `fontStack-monospace`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small`, `text-title-size-medium`                                                                                                                                                                                                     |
| Border and shadow | `borderRadius-medium`, `borderWidth-thick`, `borderWidth-thin`, `shadow-inset`                                                                                                                                                                                                                                               |

## Content and layout

**Do**

- Set the height to suggest how much to write
- Keep the label and caption short

**Don't**

- Use a placeholder instead of a label

## Accessibility

- Connect a visible label above the field.
- Explain errors in text, not only with color.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                        |
| :------------- | :---------------------------------------------------------------- |
| `caption?`     | `FormControl.Caption`                                             |
| `label?`       | `FormControl.Label`                                               |
| `text`         | Content or a part of the component                                |
| `contrast`     | `contrast`                                                        |
| `state`        | `disabled`. The rest is automatic                                 |
| `validation`   | `validationStatus`, plus `FormControl.Validation` for the message |

Figma properties with no direct prop: `text type`.

### React

```tsx
import {FormControl, Textarea} from '@primer/react'
```

```tsx
<FormControl>
  <FormControl.Label>Description</FormControl.Label>
  <Textarea rows={4} />
</FormControl>
```

#### Textarea props

| Prop               | Type                                             | Default  | Description                                                                                                                                                                                                                                               |
| :----------------- | :----------------------------------------------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `required`         | `boolean`                                        | –        | Indicates to the user and assistive technologies that the field value is required                                                                                                                                                                         |
| `cols`             | `number`                                         | `30`     | Specifies the visible width of a text area.                                                                                                                                                                                                               |
| `rows`             | `number`                                         | `7`      | Specifies the visible height of a text area.                                                                                                                                                                                                              |
| `block`            | `boolean`                                        | `false`  | Whether the textarea takes the full width of its container.                                                                                                                                                                                               |
| `resize`           | `'none' \| 'both' \| 'horizontal' \| 'vertical'` | `'both'` | Which directions the user can resize the textarea in.                                                                                                                                                                                                     |
| `autoSize`         | `boolean`                                        | `false`  | Allows the textarea to grow to fit its content                                                                                                                                                                                                            |
| `characterLimit`   | `number`                                         | –        | Optional character limit for the textarea. If provided, a character counter will be displayed below the textarea. When the value exceeds the limit, the textarea uses validation styling and includes the over-limit count in its accessible description. |
| `contrast`         | `boolean`                                        | `false`  | **Deprecated.** Uses a higher-contrast background color.                                                                                                                                                                                                  |
| `disabled`         | `boolean`                                        | `false`  | Apply inactive visual appearance to the Textarea                                                                                                                                                                                                          |
| `validationStatus` | `'error' \| 'success'`                           | –        | Styles the textarea to match a form validation status.                                                                                                                                                                                                    |
| `ref`              | `React.RefObject<HTMLTextAreaElement>`           | –        | Reference to the element                                                                                                                                                                                                                                  |
| `className`        | `string`                                         | –        | The className to apply to the wrapper element                                                                                                                                                                                                             |
| `style`            | `React.CSSProperties`                            | –        | CSS styles to apply to the Textarea                                                                                                                                                                                                                       |
| `minHeight`        | `number`                                         | –        | The minimum height of the Textarea                                                                                                                                                                                                                        |
| `maxHeight`        | `number`                                         | –        | The maximum height of the Textarea                                                                                                                                                                                                                        |

## Related components

- [TextInput](TextInput.md)
- [FormControl](FormControl.md)

## Sources

- **Figma:** Primer Web (Community), Textarea `30948:151237`
- **Code:** `packages/react/src/Textarea/Textarea.tsx`, `packages/react/src/Textarea/TextArea.module.css`, `packages/react/src/_VisuallyHidden.module.css`, `packages/react/src/internal/components/TextInputWrapper.module.css`, `packages/react/src/Textarea/Textarea.figma.tsx`, `packages/react/src/Textarea/Textarea.docs.json`
- **Guidance:** [Textarea on primer.style](https://primer.style/product/components/textarea/)
