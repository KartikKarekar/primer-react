---
title: CheckboxGroup
description: 'CheckboxGroup shows a set of related checkboxes under one label.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38286-5208
source: packages/react/src/CheckboxGroup/CheckboxGroup.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# CheckboxGroup

CheckboxGroup shows a set of related checkboxes under one label.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when people can choose any number of options.

**Use something else:**

- If only one option is allowed, use RadioGroup.

## Anatomy

| Part               | Purpose                                         |
| :----------------- | :---------------------------------------------- |
| Group label        | Required. Explains what the choices are about   |
| Caption            | Optional help text                              |
| Options            | The checkboxes, each with a label               |
| Validation message | An error or success message for the whole group |

## States

| State    | What it means |
| :------- | :------------ |
| Disabled | Can't be used |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens                                               |
| :--------------- | :--------------------------------------------------- |
| Color            | `fgColor-muted`                                      |
| Size and spacing | `base-size-8`                                        |
| Text             | `base-text-weight-semibold`, `text-body-size-medium` |

## Content and layout

**Do**

- Put the options in a logical order
- Say "(required)" in the group label if a choice is required

**Don't**

- Let one checkbox check or disable another

## Accessibility

- It is a fieldset, and its label is the legend.
- Keep the group label visible, even though the component allows hiding it.
- NVDA doesn't automatically read the group's caption or error when a checkbox gets focus.

## Platform mapping

### Figma and React names

| Figma property | React prop                         |
| :------------- | :--------------------------------- |
| `label?`       | Content or a part of the component |
| `caption?`     | Content or a part of the component |
| `validation?`  | Content or a part of the component |

### React

```tsx
import {Checkbox, CheckboxGroup, FormControl} from '@primer/react'
```

```tsx
<CheckboxGroup>
  <CheckboxGroup.Label>Notifications</CheckboxGroup.Label>
  <FormControl>
    <Checkbox value="email" />
    <FormControl.Label>Email</FormControl.Label>
  </FormControl>
  <FormControl>
    <Checkbox value="web" />
    <FormControl.Label>Web</FormControl.Label>
  </FormControl>
</CheckboxGroup>
```

#### CheckboxGroup props

| Prop              | Type                                                              | Default | Description                                                                                                                                                                                                                 |
| :---------------- | :---------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-labelledby` | `string`                                                          | –       | Used when associating the input group with a label other than the group's `Label` subcomponent                                                                                                                              |
| `children`        | `React.ReactNode`                                                 | –       | `CheckboxGroup.Label`, `CheckboxGroup.Caption`, `CheckboxGroup.Validation`, and a `FormControl` for each option.                                                                                                            |
| `disabled`        | `boolean`                                                         | `false` | Whether the input group allows user input                                                                                                                                                                                   |
| `id`              | `string`                                                          | –       | The unique identifier for this input group. Used to associate the label, validation text, and caption text. You may want a custom ID to make it easier to select elements in integration tests. Defaults to a generated ID. |
| `onChange`        | `(selected: string[], e?: ChangeEvent<HTMLInputElement>) => void` | –       | An onChange handler that gets called when any of the checkboxes change                                                                                                                                                      |
| `required`        | `boolean`                                                         | `false` | If true, the user must make a selection before the owning form can be submitted                                                                                                                                             |
| `className`       | `string`                                                          | –       | Class name for custom styling                                                                                                                                                                                               |

#### CheckboxGroup.Label props

| Prop             | Type      | Default | Description                                  |
| :--------------- | :-------- | :------ | :------------------------------------------- |
| `visuallyHidden` | `boolean` | `false` | Whether to visually hide the fieldset legend |
| `className`      | `string`  | –       | Class name for custom styling                |

#### CheckboxGroup.Caption props

| Prop        | Type              | Default | Description                   |
| :---------- | :---------------- | :------ | :---------------------------- |
| `children`  | `React.ReactNode` | –       | The caption content           |
| `className` | `string`          | –       | Class name for custom styling |

#### CheckboxGroup.Validation props

| Prop       | Type                   | Default | Description                                                           |
| :--------- | :--------------------- | :------ | :-------------------------------------------------------------------- |
| `children` | `React.ReactNode`      | –       | The validation message                                                |
| `variant`  | `'error' \| 'success'` | –       | **Required.** Changes the visual style to match the validation status |

## Related components

- [Checkbox](Checkbox.md)
- [RadioGroup](RadioGroup.md)
- [FormControl](FormControl.md)

## Sources

- **Figma:** Primer Web (Community), CheckboxGroup `38286:5208`
- **Code:** `packages/react/src/CheckboxGroup/CheckboxGroup.tsx`, `packages/react/src/internal/components/CheckboxOrRadioGroup/CheckboxOrRadioGroup.module.css`, `packages/react/src/CheckboxGroup/CheckboxGroup.figma.tsx`, `packages/react/src/CheckboxGroup/CheckboxGroup.docs.json`
- **Guidance:** [CheckboxGroup on primer.style](https://primer.style/product/components/checkbox-group/)
