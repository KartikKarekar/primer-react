---
title: FormControl
description: 'FormControl connects a form field to its label, help text and validation message.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34462-69137
source: packages/react/src/FormControl/FormControl.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# FormControl

FormControl connects a form field to its label, help text and validation message.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it around every form field.

**Use something else:**

- For a set of checkboxes or radio buttons, also use CheckboxGroup or RadioGroup.

## Anatomy

| Part               | Purpose                                                         |
| :----------------- | :-------------------------------------------------------------- |
| Label              | Required. Names the field                                       |
| Required indicator | Shows that the field must be filled in                          |
| Field              | The input itself                                                |
| Caption            | Optional help or format rules                                   |
| Validation message | Says what is wrong and how to fix it, or that the value is fine |

## States

| State    | What it means |
| :------- | :------------ |
| Disabled | Can't be used |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**FormControl.Label**

| Disabled | Text                      |
| :------- | :------------------------ |
| false    | `fgColor-default` #1F2328 |
| true     | `fgColor-muted` #59636E   |

**FormControl.Caption**

| Applies to | Text                    |
| :--------- | :---------------------- |
| All        | `fgColor-muted` #59636E |

**FormControl.Validation**

| Variant | Text                      |
| :------ | :------------------------ |
| error   | `fgColor-danger` #D1242F  |
| success | `fgColor-success` #1A7F37 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens                                                                                                                          |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| Color            | `control-fgColor-disabled`, `fgColor-default`, `fgColor-muted`                                                                  |
| Size and spacing | `base-size-24`, `base-size-4`, `base-size-8`, `stack-gap-condensed`                                                             |
| Text             | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small` |

## Content and layout

**Do**

- Put the label above text fields
- Explain format rules in the caption, before people make a mistake
- Say how to fix an error

**Don't**

- Use a placeholder instead of a label

## Accessibility

- The label, caption and message are connected to the field automatically when you use its parts.
- The message must be text. A red border isn't enough.

## Platform mapping

### Figma and React names

| Figma property | React prop                                  |
| :------------- | :------------------------------------------ |
| `text`         | Content or a part of the component          |
| `required`     | `required` (same name, not in Code Connect) |
| `disabled`     | `disabled` (same name, not in Code Connect) |

Related Figma components: FormControl.Caption (`15341:47232`), FormControl.Validation (`34428:2171`).

### React

```tsx
import {FormControl, TextInput} from '@primer/react'
```

```tsx
<FormControl required>
  <FormControl.Label>Email</FormControl.Label>
  <TextInput type="email" autoComplete="email" />
  <FormControl.Caption>We only use this to sign you in.</FormControl.Caption>
</FormControl>
```

#### FormControl props

| Prop        | Type                              | Default      | Description                                                                                                                                                                                                                                                            |
| :---------- | :-------------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `React.ReactNode`                 | –            | A `FormControl.Label`, one input component (such as `TextInput`, `Textarea`, `Select`, `Autocomplete`, `TextInputWithTokens`, `Checkbox`, `Radio`, or `SelectPanel`), and optionally `FormControl.Caption`, `FormControl.Validation`, and `FormControl.LeadingVisual`. |
| `disabled`  | `boolean`                         | `false`      | Whether the control allows user input                                                                                                                                                                                                                                  |
| `id`        | `string`                          | –            | The unique identifier for this control. Used to associate the label, validation text, and caption text. Defaults to a generated ID.                                                                                                                                    |
| `required`  | `boolean`                         | `false`      | If true, the user must specify a value for the input before the owning form can be submitted                                                                                                                                                                           |
| `layout`    | `'horizontal' \| 'vertical'`      | `'vertical'` | The direction the content flows. Vertical layout is used by default, and horizontal layout is used for checkbox and radio inputs.                                                                                                                                      |
| `className` | `string`                          | –            | Class name(s) for custom styling.                                                                                                                                                                                                                                      |
| `style`     | `React.CSSProperties`             | –            | Inline styles applied to the root element.                                                                                                                                                                                                                             |
| `ref`       | `React.RefObject<HTMLDivElement>` | –            | Reference to the element                                                                                                                                                                                                                                               |

#### FormControl.Label props

| Prop                | Type                            | Default   | Description                                                                                                                                                                                                                                                                       |
| :------------------ | :------------------------------ | :-------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `visuallyHidden`    | `boolean`                       | `false`   | Whether the label should be visually hidden                                                                                                                                                                                                                                       |
| `as`                | `"label" \| "legend" \| "span"` | `'label'` | The label element can be changed to a 'legend' when it's being used to label a fieldset, or a 'span' when it's being used to label an element that is not a form input. For example: when using a FormControl to render a labeled SegmentedControl, the label should be a 'span'. |
| `requiredText`      | `string`                        | `'*'`     | The text to display when the field is required                                                                                                                                                                                                                                    |
| `requiredIndicator` | `boolean`                       | `true`    | Whether to show or hide the required text in the accessibility tree, the required text is still shown visually.                                                                                                                                                                   |
| `htmlFor`           | `string`                        | –         | Overrides the `htmlFor` set from FormControl's React Context. The unique identifier for the associated input.                                                                                                                                                                     |
| `id`                | `string`                        | –         | The `id` of the label element. Defaults to an ID derived from FormControl's `id`.                                                                                                                                                                                                 |
| `className`         | `string`                        | –         | Class name(s) for custom styling.                                                                                                                                                                                                                                                 |
| `style`             | `React.CSSProperties`           | –         | Inline styles applied to the label element.                                                                                                                                                                                                                                       |

#### FormControl.Caption props

| Prop        | Type                  | Default | Description                                                                              |
| :---------- | :-------------------- | :------ | :--------------------------------------------------------------------------------------- |
| `children`  | `React.ReactNode`     | –       | The content (usually just text) that is rendered to give contextual info about the field |
| `id`        | `string`              | –       | Custom ID to override the ID set by FormControl's React Context                          |
| `className` | `string`              | –       | Class name(s) for custom styling.                                                        |
| `style`     | `React.CSSProperties` | –       | Inline styles applied to the caption element.                                            |

#### FormControl.Validation props

| Prop        | Type                   | Default | Description                                                                                                        |
| :---------- | :--------------------- | :------ | :----------------------------------------------------------------------------------------------------------------- |
| `children`  | `React.ReactNode`      | –       | The content (usually just text) that is rendered to give contextual info about the validation result for the field |
| `variant`   | `'error' \| 'success'` | –       | **Required.** Changes the visual style to match the validation status                                              |
| `id`        | `string`               | –       | May be used to override the ID assigned by FormControl's React Context                                             |
| `className` | `string`               | –       | Class name(s) for custom styling.                                                                                  |
| `style`     | `React.CSSProperties`  | –       | Inline styles applied to the validation message element.                                                           |

#### FormControl.LeadingVisual props

| Prop       | Type                  | Default | Description                                            |
| :--------- | :-------------------- | :------ | :----------------------------------------------------- |
| `children` | `React.ReactNode`     | –       | The visual to render before the choice input's label   |
| `style`    | `React.CSSProperties` | –       | Inline styles applied to the leading visual container. |

## Related components

- [TextInput](TextInput.md)
- [Select](Select.md)
- [Textarea](Textarea.md)
- [Checkbox](Checkbox.md)
- [Radio](Radio.md)

## Sources

- **Figma:** Primer Web (Community), FormControl.Label `34462:69137`
- **Code:** `packages/react/src/FormControl/FormControl.tsx`, `packages/react/src/FormControl/FormControl.module.css`, `packages/react/src/internal/components/CheckboxOrRadioGroup/CheckboxOrRadioGroup.module.css`, `packages/react/src/FormControl/FormControlCaption.module.css`, `packages/react/src/FormControl/FormControlLeadingVisual.module.css`, `packages/react/src/FormControl/FormControl.figma.tsx`, `packages/react/src/FormControl/FormControl.docs.json`
- **Guidance:** [FormControl on primer.style](https://primer.style/product/components/form-control/)
