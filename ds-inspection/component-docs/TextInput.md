---
title: TextInput
description: 'TextInput is a field for one line of text.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15341-46504
source: packages/react/src/TextInput/TextInput.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# TextInput

TextInput is a field for one line of text.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for short values, such as a name, email or search.

**Use something else:**

- For several lines, use Textarea. For known values, use Select or Autocomplete.

## Anatomy

| Part                      | Purpose                                        |
| :------------------------ | :--------------------------------------------- |
| Label                     | Required, from FormControl                     |
| Field                     | Where people type                              |
| Leading visual            | Icon or short text at the start                |
| Trailing visual or action | Extra information, or a button such as "Clear" |
| Caption and validation    | Help text and messages, from FormControl       |

## Options in the design

| Option     | Values               | Default |
| :--------- | :------------------- | :------ |
| Size       | small, medium, large | medium  |
| Validation | none, success, error | none    |

### Sizes

| Size   | Height       | Gap | Text size |
| :----- | :----------- | :-- | :-------- |
| medium | 56px to 80px | 4px | 14px      |
| small  | 52px to 76px | 4px | 14px      |
| large  | 64px to 88px | 4px | 14px      |

Measured in Figma. A range means the value depends on the other options. Heights include the label and any caption.

## States

| State     | What it means                           |
| :-------- | :-------------------------------------- |
| Rest      | Ready to use                            |
| Focus     | Reached by keyboard                     |
| Disabled  | Can't be used                           |
| Loading   | Waiting for something to finish         |
| Read-only | Can be read and copied, but not changed |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| State     | Text                      |
| :-------- | :------------------------ |
| rest      | `fgColor-default` #1F2328 |
| focus     | `fgColor-default` #1F2328 |
| disabled  | `fgColor-muted` #59636E   |
| read-only | `fgColor-default` #1F2328 |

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

- Match the width to the expected value
- Use a placeholder only as an example

**Don't**

- Put important information in the placeholder

## Accessibility

- Connect a visible label. A placeholder isn't a label.
- Explain an invalid value in text, not only with a red border.
- Set autocomplete for personal information, such as name and email.
- If typing filters a list, announce the result.

## Platform mapping

### Figma and React names

| Figma property    | React prop                                                        |
| :---------------- | :---------------------------------------------------------------- |
| `label?`          | `FormControl.Label`                                               |
| `caption?`        | `FormControl.Caption`                                             |
| `leadingVisual?`  | `leadingVisual`                                                   |
| `trailingAction?` | `trailingAction`                                                  |
| `trailingAction`  | `trailingAction`                                                  |
| `icon`            | `leadingVisual`                                                   |
| `size`            | `size`                                                            |
| `state`           | `disabled`, `readOnly`. The rest is automatic                     |
| `validation`      | `validationStatus`, plus `FormControl.Validation` for the message |
| `inset?`          | Closest match is `contrast`, which is deprecated                  |
| `fullWidth?`      | `block`                                                           |

Figma properties with no direct prop: `inputTextType`, `trailingActionDisabled`, `inputTextDisabled`.

### React

```tsx
import {FormControl, TextInput} from '@primer/react'
import {RepoIcon} from '@primer/octicons-react'
```

```tsx
<FormControl>
  <FormControl.Label>Repository name</FormControl.Label>
  <TextInput leadingVisual={RepoIcon} />
</FormControl>
```

#### TextInput props

| Prop               | Type                                                     | Default     | Description                                                                                                                                                                                                                                    |
| :----------------- | :------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`       | `string`                                                 | –           | Gives the input an accessible name.                                                                                                                                                                                                            |
| `autoComplete`     | `string`                                                 | –           | Allows input to autofill based on value given.                                                                                                                                                                                                 |
| `block`            | `boolean`                                                | `false`     | Whether the input takes the full width of its container.                                                                                                                                                                                       |
| `characterLimit`   | `number`                                                 | –           | Optional character limit for the input. If provided, a character counter will be displayed below the input. When the limit is exceeded, validation styling will be applied.                                                                    |
| `contrast`         | `boolean`                                                | `false`     | **Deprecated.** Uses a higher-contrast background color.                                                                                                                                                                                       |
| `disabled`         | `boolean`                                                | `false`     | Whether the input is disabled.                                                                                                                                                                                                                 |
| `size`             | `'small' \| 'medium' \| 'large'`                         | –           | Creates a smaller or larger input than the default.                                                                                                                                                                                            |
| `loading`          | `boolean`                                                | –           | Whether to show a loading indicator in the input                                                                                                                                                                                               |
| `loaderPosition`   | `'auto' \| 'leading' \| 'trailing'`                      | `'auto'`    | Which position to render the loading indicator - 'auto': at the end of the input, unless a `leadingVisual` is passed. Then, it will render at the beginning - 'leading': at the beginning of the input - 'trailing': at the end of the input   |
| `loaderText`       | `string`                                                 | `'Loading'` | Text for screen readers to convey the loading state, should be descriptive and explain what is loading. This prop should only be used if there is visible context explaining what is loading, to ensure that context is provided to all users. |
| `leadingVisual`    | `React.ElementType \| React.ReactNode`                   | –           | A visual that renders inside the input before the typing area                                                                                                                                                                                  |
| `monospace`        | `boolean`                                                | `false`     | Whether the input text uses a monospace font.                                                                                                                                                                                                  |
| `trailingVisual`   | `React.ElementType \| React.ReactNode`                   | –           | A visual that renders inside the input after the typing area                                                                                                                                                                                   |
| `trailingAction`   | `React.ReactElement<React.HTMLProps<HTMLButtonElement>>` | –           | A `TextInput.Action` button that renders inside the input after the typing area                                                                                                                                                                |
| `validationStatus` | `'error' \| 'success'`                                   | –           | Styles the input to match a form validation status.                                                                                                                                                                                            |
| `variant`          | `'small' \| 'medium' \| 'large'`                         | –           | **Deprecated.** Creates a smaller or larger input than the default.                                                                                                                                                                            |
| `width`            | `string \| number`                                       | –           | **Deprecated.** Sets the width of the input.                                                                                                                                                                                                   |
| `maxWidth`         | `string \| number`                                       | –           | **Deprecated.** Sets the maximum width of the input.                                                                                                                                                                                           |
| `minWidth`         | `string \| number`                                       | –           | **Deprecated.** Sets the minimum width of the input.                                                                                                                                                                                           |
| `icon`             | `React.ElementType`                                      | –           | **Deprecated.** An icon component rendered at the start of the input.                                                                                                                                                                          |
| `ref`              | `React.RefObject<HTMLInputElement>`                      | –           | Reference to the element                                                                                                                                                                                                                       |

#### TextInput.Action props

| Prop               | Type                                                          | Default       | Description                                                                                                          |
| :----------------- | :------------------------------------------------------------ | :------------ | :------------------------------------------------------------------------------------------------------------------- |
| `aria-label`       | `string`                                                      | –             | Text that appears in a tooltip. If an icon is passed, this is also used as the label used by assistive technologies. |
| `tooltipDirection` | `'n' \| 'ne' \| 'e' \| 'se' \| 's' \| 'sw' \| 'w' \| 'nw'`    | `'s'`         | Sets where the tooltip renders in relation to the button.                                                            |
| `icon`             | `React.FunctionComponent<React.PropsWithChildren<IconProps>>` | –             | The icon to render inside the button                                                                                 |
| `variant`          | `'default' \| 'primary' \| 'invisible' \| 'danger'`           | `'invisible'` | **Deprecated.** Determines the styles on the button.                                                                 |
| `children`         | `React.ReactNode`                                             | –             | **Deprecated.** Content rendered inside the button.                                                                  |
| `ref`              | `React.RefObject<HTMLButtonElement>`                          | –             | Reference to the element                                                                                             |

## Related components

- [FormControl](FormControl.md)
- [Textarea](Textarea.md)
- [Autocomplete](Autocomplete.md)
- [Select](Select.md)

## Sources

- **Figma:** Primer Web (Community), TextInput `15341:46504`
- **Code:** `packages/react/src/TextInput/TextInput.tsx`, `packages/react/src/TextInput/TextInput.module.css`, `packages/react/src/_VisuallyHidden.module.css`, `packages/react/src/internal/components/TextInputWrapper.module.css`, `packages/react/src/TextInput/TextInput.figma.tsx`, `packages/react/src/TextInput/TextInput.docs.json`
- **Guidance:** [TextInput on primer.style](https://primer.style/product/components/text-input/)
