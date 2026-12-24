---
title: Checkbox
description: 'Checkbox is a form control for choosing one or more options.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15341-46321
source: packages/react/src/Checkbox/Checkbox.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Checkbox

Checkbox is a form control for choosing one or more options.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for choices that are saved with a form.

**Use something else:**

- For a setting that applies at once, use ToggleSwitch. For one choice out of several, use RadioGroup.

## Variants

| Variant       | Meaning                                                |
| :------------ | :----------------------------------------------------- |
| Unchecked     | Not selected                                           |
| Checked       | Selected                                               |
| Indeterminate | Some, but not all, of the related options are selected |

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
| focus    | `fgColor-default` #1F2328 |
| disabled | `fgColor-muted` #59636E   |

The text color is the label's. For the control itself, see the code tokens below. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                              |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `control-bgColor-disabled`, `control-borderColor-disabled`, `control-borderColor-emphasis`, `control-checked-bgColor-disabled`, `control-checked-bgColor-rest`, `control-checked-borderColor-disabled`, `control-checked-fgColor-disabled`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-16`, `base-size-2`                                                                                                                                                                                                                                                       |
| Border and shadow | `borderRadius-small`, `borderWidth-thin`                                                                                                                                                                                                                                            |

## Content and layout

**Do**

- Put related checkboxes in a CheckboxGroup
- Show validation on the group, not on one checkbox

**Don't**

- Hide the label

## Accessibility

- Connect a visible label to the right of the checkbox, with any caption below it.
- Space toggles it. Screen readers announce checked, unchecked and mixed.
- Icons beside the label aren't announced, so the label must make sense without them.

## Platform mapping

### Figma and React names

| Figma property   | React prop                        |
| :--------------- | :-------------------------------- |
| `caption?`       | `FormControl.Caption`             |
| `state`          | `disabled`. The rest is automatic |
| `checked?`       | `checked`                         |
| `indeterminate?` | `indeterminate`                   |

### React

```tsx
import {Checkbox, FormControl} from '@primer/react'
```

```tsx
<FormControl>
  <Checkbox value="updates" />
  <FormControl.Label>Email me updates</FormControl.Label>
</FormControl>
```

#### Checkbox props

| Prop               | Type                                 | Default | Description                                                                                                                                   |
| :----------------- | :----------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| `checked`          | `boolean`                            | –       | Modifies true/false value of the native checkbox                                                                                              |
| `defaultChecked`   | `boolean`                            | –       | Checks the input by default in uncontrolled mode                                                                                              |
| `disabled`         | `boolean`                            | –       | Modifies the native disabled state of the checkbox                                                                                            |
| `indeterminate`    | `boolean`                            | `false` | Applies an [indeterminate state](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#attr-indeterminate) to the checkbox |
| `onChange`         | `(event: React.ChangeEvent) => void` | –       | A callback function that is triggered when the checked state has been changed                                                                 |
| `required`         | `boolean`                            | –       | Indicates whether the checkbox must be checked                                                                                                |
| `validationStatus` | `'error' \| 'success'`               | –       | Only used to inform ARIA attributes. Individual checkboxes do not have validation styles.                                                     |
| `value`            | `string`                             | –       | A unique value that is never shown to the user. Used during form submission and to identify which checkbox inputs are selected                |
| `ref`              | `React.RefObject<HTMLInputElement>`  | –       | Reference to the element                                                                                                                      |

## Related components

- [CheckboxGroup](CheckboxGroup.md)
- [FormControl](FormControl.md)
- [ToggleSwitch](ToggleSwitch.md)
- [Radio](Radio.md)

## Sources

- **Figma:** Primer Web (Community), Checkbox `15341:46321`
- **Code:** `packages/react/src/Checkbox/Checkbox.tsx`, `packages/react/src/Checkbox/Checkbox.module.css`, `packages/react/src/Checkbox/shared.module.css`, `packages/react/src/Checkbox/Checkbox.figma.tsx`, `packages/react/src/Checkbox/Checkbox.docs.json`
- **Guidance:** [Checkbox on primer.style](https://primer.style/product/components/checkbox/)
