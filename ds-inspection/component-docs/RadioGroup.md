---
title: RadioGroup
description: 'RadioGroup shows a short list of options where only one can be chosen.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=38325-1047
source: packages/react/src/RadioGroup/RadioGroup.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# RadioGroup

RadioGroup shows a short list of options where only one can be chosen.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for up to about 6 options that should all be visible.

**Use something else:**

- For longer lists, use Select, ActionMenu or Autocomplete.
- If people can choose several, use CheckboxGroup.

## Anatomy

| Part               | Purpose                                   |
| :----------------- | :---------------------------------------- |
| Group label        | Required. Explains the choice             |
| Caption            | Optional help text                        |
| Options            | The radio buttons, each with a label      |
| Validation message | An error or success message for the group |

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

- Put the options in a logical order, stacked vertically
- Preselect the most likely option
- Add a "None" option if no choice is valid, because a radio button can't be cleared

## Accessibility

- It is a fieldset, and its label is the legend. Keep the label visible.
- The group is one tab stop. Arrow keys move between options and select them.
- Say "(required)" in the group label if a choice is required.

## Platform mapping

### Figma and React names

| Figma property | React prop                         |
| :------------- | :--------------------------------- |
| `label?`       | Content or a part of the component |
| `caption?`     | Content or a part of the component |
| `validation?`  | Content or a part of the component |

### React

```tsx
import {FormControl, Radio, RadioGroup} from '@primer/react'
```

```tsx
<RadioGroup name="visibility">
  <RadioGroup.Label>Visibility</RadioGroup.Label>
  <FormControl>
    <Radio value="public" />
    <FormControl.Label>Public</FormControl.Label>
  </FormControl>
  <FormControl>
    <Radio value="private" />
    <FormControl.Label>Private</FormControl.Label>
  </FormControl>
</RadioGroup>
```

#### RadioGroup props

| Prop              | Type                                                                    | Default | Description                                                                                                                                                                                                                 |
| :---------------- | :---------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-labelledby` | `string`                                                                | –       | Used when associating the input group with a label other than the group's `Label` subcomponent                                                                                                                              |
| `children`        | `React.ReactNode`                                                       | –       | `RadioGroup.Label`, `RadioGroup.Caption`, `RadioGroup.Validation`, and a `FormControl` for each option.                                                                                                                     |
| `disabled`        | `boolean`                                                               | `false` | Whether the input group allows user input                                                                                                                                                                                   |
| `id`              | `string`                                                                | –       | The unique identifier for this input group. Used to associate the label, validation text, and caption text. You may want a custom ID to make it easier to select elements in integration tests. Defaults to a generated ID. |
| `name`            | `string`                                                                | –       | **Required.** The name used to identify this group of radios                                                                                                                                                                |
| `onChange`        | `(selected: string \| null, e?: ChangeEvent<HTMLInputElement>) => void` | –       | An onChange handler that gets called when the selection changes                                                                                                                                                             |
| `required`        | `boolean`                                                               | `false` | If true, the user must make a selection before the owning form can be submitted                                                                                                                                             |
| `className`       | `string`                                                                | –       | Class name for custom styling                                                                                                                                                                                               |

#### RadioGroup.Label props

| Prop             | Type      | Default | Description                                  |
| :--------------- | :-------- | :------ | :------------------------------------------- |
| `visuallyHidden` | `boolean` | `false` | Whether to visually hide the fieldset legend |
| `className`      | `string`  | –       | Class name for custom styling                |

#### RadioGroup.Caption props

| Prop        | Type              | Default | Description                   |
| :---------- | :---------------- | :------ | :---------------------------- |
| `children`  | `React.ReactNode` | –       | The caption content           |
| `className` | `string`          | –       | Class name for custom styling |

#### RadioGroup.Validation props

| Prop       | Type                   | Default | Description                                                           |
| :--------- | :--------------------- | :------ | :-------------------------------------------------------------------- |
| `children` | `React.ReactNode`      | –       | The validation message                                                |
| `variant`  | `'error' \| 'success'` | –       | **Required.** Changes the visual style to match the validation status |

## Related components

- [Radio](Radio.md)
- [CheckboxGroup](CheckboxGroup.md)
- [Select](Select.md)
- [SegmentedControl](SegmentedControl.md)

## Sources

- **Figma:** Primer Web (Community), RadioGroup `38325:1047`
- **Code:** `packages/react/src/RadioGroup/RadioGroup.tsx`, `packages/react/src/internal/components/CheckboxOrRadioGroup/CheckboxOrRadioGroup.module.css`, `packages/react/src/RadioGroup/RadioGroup.figma.tsx`, `packages/react/src/RadioGroup/RadioGroup.docs.json`
- **Guidance:** [RadioGroup on primer.style](https://primer.style/product/components/radio-group/)
