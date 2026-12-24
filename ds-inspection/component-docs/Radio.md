---
title: Radio
description: 'Radio is a form control for choosing one option from a short list.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=15341-46367
source: packages/react/src/Radio/Radio.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Radio

Radio is a form control for choosing one option from a short list.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it only inside a RadioGroup.

**Use something else:**

- To allow several choices, use Checkbox.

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

| Type              | Tokens                                                                                                                                                                                                                                                |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `control-bgColor-disabled`, `control-borderColor-disabled`, `control-borderColor-emphasis`, `control-checked-bgColor-disabled`, `control-checked-bgColor-rest`, `control-checked-fgColor-disabled`, `control-checked-fgColor-rest` |
| Size and spacing  | `base-size-16`, `base-size-2`                                                                                                                                                                                                                         |
| Border and shadow | `borderRadius-full`, `borderWidth-thicker`, `borderWidth-thin`                                                                                                                                                                                        |

## Content and layout

**Do**

- Make a choice required on the group, not on one radio button
- Show validation on the group

## Accessibility

- Connect a visible label to the right of it.
- See RadioGroup for keyboard and screen reader behavior.

## Platform mapping

### Figma and React names

| Figma property | React prop                        |
| :------------- | :-------------------------------- |
| `caption?`     | `FormControl.Caption`             |
| `state`        | `disabled`. The rest is automatic |
| `checked?`     | `checked`                         |

### React

```tsx
import {FormControl, Radio} from '@primer/react'
```

```tsx
<FormControl>
  <Radio name="visibility" value="public" />
  <FormControl.Label>Public</FormControl.Label>
</FormControl>
```

#### Radio props

| Prop             | Type                                 | Default | Description                                                                                                                                         |
| :--------------- | :----------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`          | `string`                             | –       | **Required.** A unique value that is never shown to the user. Used during form submission and to identify which radio button in a group is selected |
| `name`           | `string`                             | –       | Name attribute of the input element. Required for grouping radio inputs                                                                             |
| `checked`        | `boolean`                            | –       | Indicates whether the radio button is selected                                                                                                      |
| `defaultChecked` | `boolean`                            | –       | Selects the radio by default in uncontrolled mode                                                                                                   |
| `onChange`       | `(event: React.ChangeEvent) => void` | –       | A callback function that is triggered when the input state has been changed                                                                         |
| `disabled`       | `boolean`                            | –       | Modifies the native disabled state of the radio button                                                                                              |
| `required`       | `boolean`                            | –       | Indicates whether the radio button must be checked before the form can be submitted                                                                 |
| `ref`            | `React.RefObject<HTMLInputElement>`  | –       | Reference to the element                                                                                                                            |

## Related components

- [RadioGroup](RadioGroup.md)
- [Checkbox](Checkbox.md)
- [FormControl](FormControl.md)

## Sources

- **Figma:** Primer Web (Community), Radio `15341:46367`
- **Code:** `packages/react/src/Radio/Radio.tsx`, `packages/react/src/Checkbox/shared.module.css`, `packages/react/src/Radio/Radio.module.css`, `packages/react/src/Radio/Radio.figma.tsx`, `packages/react/src/Radio/Radio.docs.json`
- **Guidance:** [Radio on primer.style](https://primer.style/product/components/radio/)
