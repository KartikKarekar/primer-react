---
title: Token
description: 'Token is a compact label for an object, often one of several that can be removed.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=10351-34099
source: packages/react/src/Token/Token.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Token

Token is a compact label for an object, often one of several that can be removed.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for selected or applied items, such as filters.

**Use something else:**

- For metadata people can't act on, use Label. For GitHub issue labels, use IssueLabelToken.

## Anatomy

| Part           | Purpose                   |
| :------------- | :------------------------ |
| Leading visual | Decorative icon or avatar |
| Text           | Names the object          |
| Remove button  | Optional                  |

## Options in the design

| Option | Values                       | Default |
| :----- | :--------------------------- | :------ |
| Size   | large, medium, small, xlarge | small   |

### Sizes

| Size   | Height | Side padding | Corner radius | Text size |
| :----- | :----- | :----------- | :------------ | :-------- |
| medium | 20px   | 8px          | 100px         | 12px      |
| large  | 24px   | 8px          | 100px         | 12px      |
| xlarge | 32px   | 8px          | 100px         | 14px      |
| small  | 16px   | 4px to 8px   | 100px         | 12px      |

Measured in Figma. A range means the value depends on the other options.

## States

| State    | What it means          |
| :------- | :--------------------- |
| Rest     | Ready to use           |
| Hover    | The pointer is over it |
| Disabled | Can't be used          |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**Token**

| State   | Selected | Background                        | Border                         | Text                      |
| :------ | :------- | :-------------------------------- | :----------------------------- | :------------------------ |
| default | false    | `bgColor-neutral-muted` #818B981F | `borderColor-muted` #D1D9E0B2  | `fgColor-muted` #59636E   |
| hover   | false    | `bgColor-neutral-muted` #818B981F | `borderColor-muted` #D1D9E0B2  | `fgColor-default` #1F2328 |
| default | true     | `bgColor-neutral-muted` #818B981F | `borderColor-emphasis` #818B98 | `fgColor-default` #1F2328 |
| hover   | true     | `bgColor-neutral-muted` #818B981F | `borderColor-emphasis` #818B98 | `fgColor-default` #1F2328 |

**IssueLabelToken**

| Adaptive color (background) | Text                         |
| :-------------------------- | :--------------------------- |
| dark                        | `fgColor-onEmphasis` #FFFFFF |
| light                       | `fgColor-default` #1F2328    |

**AvatarToken**

| State | Selected | Background                        | Border                         | Text                      |
| :---- | :------- | :-------------------------------- | :----------------------------- | :------------------------ |
| rest  | false    | `bgColor-neutral-muted` #818B981F | `borderColor-default` #D1D9E0  | `fgColor-muted` #59636E   |
| hover | false    | `bgColor-neutral-muted` #818B981F | `borderColor-default` #D1D9E0  | `fgColor-default` #1F2328 |
| rest  | true     | `bgColor-neutral-muted` #818B981F | `borderColor-emphasis` #818B98 | `fgColor-default` #1F2328 |
| hover | true     | `bgColor-neutral-muted` #818B981F | `borderColor-emphasis` #818B98 | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                              |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-neutral-muted`, `borderColor-emphasis`, `borderColor-muted`, `control-transparent-bgColor-active`, `control-transparent-bgColor-hover`, `fgColor-default`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-20`, `base-size-24`, `base-size-32`, `base-size-4`, `base-size-6`, `base-size-8`                                                         |
| Text              | `base-text-lineHeight-normal`, `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`                                                                         |
| Border and shadow | `borderRadius-full`, `shadow-resting-medium`                                                                                                                                        |

## Content and layout

**Do**

- Say how many are hidden when space is short, such as "+3"
- Give people a way to see every token

**Don't**

- Use tokens in place of buttons or links

## Accessibility

- If it acts as a link or button, render it as one.
- Removable tokens that are links or buttons should be large or extra large. Smaller remove buttons are under 24×24px.
- Backspace or Delete removes a token. IssueLabelToken doesn't tell screen readers this, so add it yourself.
- Primer's accessibility page says the default token doesn't have enough contrast in dark mode.

## Platform mapping

### Figma and React names

| Figma property  | React prop       |
| :-------------- | :--------------- |
| `state`         | Mostly automatic |
| `size`          | `size`           |
| `leadingVisual` | `leadingVisual`  |

Figma properties with no direct prop: `selected?`, `❌ remove?`.

Related Figma components: IssueLabelToken (`10490:36900`), AvatarToken (`10359:34056`).

### React

```tsx
import {Token} from '@primer/react'
```

```tsx
<Token text="bug" onRemove={() => {}} />
```

#### Token props

| Prop               | Type                                         | Default    | Description                                                                                                                   |
| :----------------- | :------------------------------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `leadingVisual`    | `React.ElementType`                          | –          | A component that renders before the token text. It is not rendered when `size` is `'small'`.                                  |
| `text`             | `React.ReactNode`                            | –          | The text label inside the token                                                                                               |
| `as`               | `'button' \| 'a' \| 'span'`                  | `'span'`   | The element to render the token as                                                                                            |
| `onRemove`         | `() => void`                                 | –          | The function that gets called when a user clicks the remove button, or keys "Backspace" or "Delete" when focused on the token |
| `hideRemoveButton` | `boolean`                                    | –          | Whether the remove button should be rendered in the token                                                                     |
| `isSelected`       | `boolean`                                    | –          | Whether the token is selected                                                                                                 |
| `id`               | `number \| string`                           | –          | A unique identifier that can be associated with the token                                                                     |
| `size`             | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` | Which size the token will be rendered at                                                                                      |
| `disabled`         | `boolean`                                    | –          | Whether or not the token is disabled (non-interactive).                                                                       |

#### IssueLabelToken props

| Prop               | Type                                         | Default    | Description                                                                                                                   |
| :----------------- | :------------------------------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `fillColor`        | `string`                                     | `'#999'`   | The color that corresponds to the label                                                                                       |
| `text`             | `React.ReactNode`                            | –          | The text label inside the token                                                                                               |
| `as`               | `'button' \| 'a' \| 'span'`                  | `'span'`   | The element to render the token as                                                                                            |
| `onRemove`         | `() => void`                                 | –          | The function that gets called when a user clicks the remove button, or keys `Backspace` or `Delete` when focused on the token |
| `hideRemoveButton` | `boolean`                                    | –          | Whether the remove button should be rendered in the token                                                                     |
| `isSelected`       | `boolean`                                    | –          | Whether the token is selected                                                                                                 |
| `id`               | `number \| string`                           | –          | A unique identifier that can be associated with the token                                                                     |
| `size`             | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` | Which size the token will be rendered at                                                                                      |
| `disabled`         | `boolean`                                    | –          | Whether or not the token is disabled (non-interactive).                                                                       |

## Design and code differences

- It has no Code Connect file, so the names above are matched by hand.

## Related components

- [Label](Label.md)
- [LabelGroup](LabelGroup.md)
- [IssueLabel](IssueLabel.md)

## Sources

- **Figma:** Primer Web (Community), Token `10351:34099`
- **Code:** `packages/react/src/Token/Token.tsx`, `packages/react/src/Token/Token.module.css`, `packages/react/src/Token/TokenBase.module.css`, `packages/react/src/Token/_RemoveTokenButton.module.css`, `packages/react/src/Token/_TokenTextContainer.module.css`, `packages/react/src/Token/Token.docs.json`
- **Guidance:** [Token on primer.style](https://primer.style/product/components/token/)
