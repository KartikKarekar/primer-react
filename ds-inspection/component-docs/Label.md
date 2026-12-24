---
title: Label
description: 'Label adds a short piece of metadata, such as a status or category.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-65008
source: packages/react/src/Label/Label.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Label

Label adds a short piece of metadata, such as a status or category.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to classify something, such as "Beta" or "Private".

**Use something else:**

- For the state of an issue or pull request, use StateLabel. For a count, use CounterLabel.
- For something people can remove, use Token.

## Options in the design

| Option  | Values                                                                                  | Default |
| :------ | :-------------------------------------------------------------------------------------- | :------ |
| Size    | small, large                                                                            | small   |
| Variant | default, primary, secondary, accent, success, attention, severe, danger, done, sponsors | default |

### Sizes

| Size  | Height | Side padding | Gap  | Corner radius | Text size |
| :---- | :----- | :----------- | :--- | :------------ | :-------- |
| large | 24px   | 9px          | 10px | 100px         | 12px      |
| small | 20px   | 7px          | 10px | 100px         | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant   | Border                                   | Text                        |
| :-------- | :--------------------------------------- | :-------------------------- |
| default   | `borderColor-default` #D1D9E0            | `fgColor-default` #1F2328   |
| primary   | `borderColor-emphasis` #818B98           | `fgColor-default` #1F2328   |
| secondary | `borderColor-muted` #D1D9E0B2            | `fgColor-muted` #59636E     |
| accent    | `borderColor-accent-emphasis` #0969DA    | `fgColor-accent` #0969DA    |
| success   | `borderColor-success-emphasis` #1A7F37   | `fgColor-success` #1A7F37   |
| attention | `borderColor-attention-emphasis` #9A6700 | `fgColor-attention` #9A6700 |
| severe    | `borderColor-severe-emphasis` #BC4C00    | `fgColor-severe` #BC4C00    |
| danger    | `borderColor-danger-emphasis` #CF222E    | `fgColor-danger` #D1242F    |
| done      | `borderColor-done-emphasis` #8250DF      | `fgColor-done` #8250DF      |
| sponsors  | `borderColor-sponsors-emphasis` #BF3989  | `fgColor-sponsors` #BF3989  |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Color             | `bgColor-accent-emphasis`, `bgColor-attention-emphasis`, `bgColor-done-emphasis`, `bgColor-severe-emphasis`, `bgColor-sponsors-emphasis`, `bgColor-success-emphasis`, `borderColor-danger-emphasis`, `borderColor-default`, `borderColor-muted`, `button-invisible-bgColor-active`, `button-invisible-bgColor-hover`, `button-invisible-fgColor-disabled`, `fgColor-accent`, `fgColor-attention`, `fgColor-danger`, `fgColor-default`, `fgColor-done`, `fgColor-muted`, `fgColor-severe`, `fgColor-sponsors`, `fgColor-success` |
| Size and spacing  | `base-size-20`, `base-size-24`, `base-size-6`, `base-size-8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Text              | `base-text-weight-medium`, `text-body-size-small`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Border and shadow | `borderRadius-full`, `borderWidth-thin`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

## Content and layout

**Do**

- Keep it to one or two words
- Make the text clear without its color, such as "Failed"

## Accessibility

- It is plain text with no meaning of its own. Put several labels in a list, or use LabelGroup.
- Don't rely on color to carry the meaning.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `size`         | `size`     |
| `variant`      | `variant`  |

Figma properties with no direct prop: `text`.

### React

```tsx
import {Label} from '@primer/react'
```

```tsx
<Label variant="success">Stable</Label>
```

#### Label props

| Prop      | Type                 | Default     | Description                     |
| :-------- | :------------------- | :---------- | :------------------------------ |
| `variant` | `LabelColorOptions`  | `'default'` | The color of the label          |
| `size`    | `'small' \| 'large'` | `'small'`   | How large the label is rendered |
| `as`      | `React.ElementType`  | `'span'`    | Element or component to render  |

## Related components

- [LabelGroup](LabelGroup.md)
- [StateLabel](StateLabel.md)
- [IssueLabel](IssueLabel.md)
- [CounterLabel](CounterLabel.md)

## Sources

- **Figma:** Primer Web (Community), Label `18959:65008`
- **Code:** `packages/react/src/Label/Label.tsx`, `packages/react/src/Label/Label.module.css`, `packages/react/src/Label/Label.figma.tsx`, `packages/react/src/Label/Label.docs.json`
- **Guidance:** [Label on primer.style](https://primer.style/product/components/label/)
