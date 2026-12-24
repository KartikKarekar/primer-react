---
title: Select
description: 'Select lets people choose one option from a dropdown list.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15341-46907
source: packages/react/src/Select/Select.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Select

Select lets people choose one option from a dropdown list.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for more than about 6 options, or to save space.

**Use something else:**

- For 6 or fewer options with room to show them, use RadioGroup.
- If people need to search the options, use SelectPanel or Autocomplete.

## Options in the design

| Option     | Values               | Default |
| :--------- | :------------------- | :------ |
| Size       | medium, small, large | medium  |
| Validation | none, success, error | none    |

### Sizes

| Size   | Height       | Gap | Corner radius | Text size |
| :----- | :----------- | :-- | :------------ | :-------- |
| medium | 56px to 80px | 4px | 6px           | 14px      |
| small  | 52px to 76px | 4px | 6px           | 14px      |
| large  | 64px to 88px | 4px | 6px           | 14px      |

Measured in Figma. A range means the value depends on the other options. Heights include the label and any caption.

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
| rest     | `fgColor-default` #1F2328 |
| disabled | `fgColor-muted` #59636E   |
| focus    | `fgColor-default` #1F2328 |

The text color is the label's. For the control itself, see the code tokens below. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                     |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-inset`, `bgColor-success-emphasis`, `borderColor-accent-emphasis`, `borderColor-danger-emphasis`, `control-bgColor-disabled`, `control-borderColor-danger`, `control-borderColor-disabled`, `control-borderColor-rest`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-20`, `base-size-24`, `base-size-28`, `base-size-32`, `base-size-4`, `base-size-40`, `base-size-8`                                                                                                                                                                               |
| Text              | `fontStack-monospace`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small`, `text-title-size-medium`                                                                                                                                                                                   |
| Border and shadow | `borderRadius-medium`, `borderWidth-thick`, `borderWidth-thin`, `shadow-inset`                                                                                                                                                                                                                             |

## Content and layout

**Do**

- Preselect an option when possible
- Order options logically. Alphabetical is a good default

**Don't**

- Use a placeholder instead of a label
- Start options with an emoji. It breaks typing to find an option

## Accessibility

- It is the platform's own control, so keyboard behavior is built in.
- Connect a visible label above it, and put help text below.
- Choosing an option must not move people to another page without warning.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                        |
| :------------- | :---------------------------------------------------------------- |
| `label?`       | `FormControl.Label`                                               |
| `caption?`     | `FormControl.Caption`                                             |
| `size`         | `size`                                                            |
| `state`        | `disabled`. The rest is automatic                                 |
| `validation`   | `validationStatus`, plus `FormControl.Validation` for the message |
| `fullWidth?`   | `block`                                                           |

Figma properties with no direct prop: `menu?`.

### React

```tsx
import {FormControl, Select} from '@primer/react'
```

```tsx
<FormControl>
  <FormControl.Label>Role</FormControl.Label>
  <Select>
    <Select.Option value="read">Read</Select.Option>
    <Select.Option value="write">Write</Select.Option>
  </Select>
</FormControl>
```

#### Select props

| Prop               | Type                             | Default | Description                                                                                                                |
| :----------------- | :------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------- |
| `className`        | `string`                         | –       | Class name applied to the wrapper element.                                                                                 |
| `block`            | `boolean`                        | `false` | Whether the input takes the full width of its container.                                                                   |
| `disabled`         | `boolean`                        | `false` | Whether the input is disabled.                                                                                             |
| `placeholder`      | `string`                         | –       | Placeholder text to show when no option is selected. When `required` is set, this option is hidden from the dropdown menu. |
| `size`             | `'small' \| 'medium' \| 'large'` | –       | Creates a smaller or larger input than the default.                                                                        |
| `validationStatus` | `'error' \| 'success'`           | –       | Styles the input to match a form validation status.                                                                        |

#### Select.Option props

| Prop    | Type     | Default | Description                                                                   |
| :------ | :------- | :------ | :---------------------------------------------------------------------------- |
| `value` | `string` | –       | **Required.** The value submitted with the form when this option is selected. |

No props are documented for `Select.OptGroup`.

## Related components

- [RadioGroup](RadioGroup.md)
- [SelectPanel](SelectPanel.md)
- [Autocomplete](Autocomplete.md)
- [FormControl](FormControl.md)

## Sources

- **Figma:** Primer Web (Community), Select `15341:46907`
- **Code:** `packages/react/src/Select/Select.tsx`, `packages/react/src/Select/Select.module.css`, `packages/react/src/internal/components/TextInputWrapper.module.css`, `packages/react/src/Select/Select.figma.tsx`, `packages/react/src/Select/Select.docs.json`
- **Guidance:** [Select on primer.style](https://primer.style/product/components/select/)
