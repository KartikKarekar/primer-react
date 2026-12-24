---
title: TextInputWithTokens
description: 'TextInputWithTokens is a text field that holds a list of values as tokens.'
category: components
status: deprecated
source: packages/react/src/TextInputWithTokens/TextInputWithTokens.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# TextInputWithTokens

TextInputWithTokens is a text field that holds a list of values as tokens.

> **Deprecated.** Primer's accessibility page says not to use it until its problems are fixed. Consider SelectPanel or Autocomplete. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## States

| State    | What it means                   |
| :------- | :------------------------------ |
| Disabled | Can't be used                   |
| Loading  | Waiting for something to finish |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                     |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-inset`, `bgColor-success-emphasis`, `borderColor-accent-emphasis`, `borderColor-danger-emphasis`, `control-bgColor-disabled`, `control-borderColor-danger`, `control-borderColor-disabled`, `control-borderColor-rest`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-20`, `base-size-24`, `base-size-28`, `base-size-32`, `base-size-4`, `base-size-40`, `base-size-6`, `base-size-8`                                                                                                                                                                |
| Text              | `fontStack-monospace`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small`, `text-title-size-medium`                                                                                                                                                                                   |
| Border and shadow | `borderRadius-medium`, `borderWidth-thick`, `borderWidth-thin`, `shadow-inset`                                                                                                                                                                                                                             |

## Accessibility

- Keyboard users can reach the tokens only with the arrow keys, from the start of the field.
- Screen readers don't say that the field contains tokens. Removing them is unreliable in NVDA and JAWS.

## Platform mapping

### React

```tsx
import {TextInputWithTokens} from '@primer/react'
```

```tsx
<TextInputWithTokens tokens={[{text: 'bug', id: 1}]} onTokenRemove={() => {}} />
```

#### TextInputWithTokens props

| Prop                     | Type                                         | Default    | Description                                                                                                                                                                                                                                  |
| :----------------------- | :------------------------------------------- | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens`                 | `TokenProps[]`                               | –          | **Required.** The array of tokens to render                                                                                                                                                                                                  |
| `onTokenRemove`          | `(tokenId: string \| number) => void`        | –          | **Required.** The function that gets called when a token is removed                                                                                                                                                                          |
| `tokenComponent`         | `React.ComponentType<any>`                   | `Token`    | The component used to render each token                                                                                                                                                                                                      |
| `maxHeight`              | `React.CSSProperties['maxHeight']`           | –          | The maximum height of the component. If the content in the input exceeds this height, it will scroll vertically                                                                                                                              |
| `preventTokenWrapping`   | `boolean`                                    | `false`    | Whether tokens should render inline horizontally. By default, tokens wrap to new lines.                                                                                                                                                      |
| `size`                   | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'xlarge'` | The size of the tokens and text input                                                                                                                                                                                                        |
| `hideTokenRemoveButtons` | `boolean`                                    | `false`    | Whether the remove buttons should be hidden in the tokens                                                                                                                                                                                    |
| `validationStatus`       | `'error' \| 'success'`                       | –          | Styles the input to match a form validation status.                                                                                                                                                                                          |
| `visibleTokenCount`      | `number`                                     | –          | The number of tokens to display before truncating                                                                                                                                                                                            |
| `block`                  | `boolean`                                    | `false`    | Whether the input takes the full width of its container.                                                                                                                                                                                     |
| `contrast`               | `boolean`                                    | `false`    | **Deprecated.** Uses a higher-contrast background color.                                                                                                                                                                                     |
| `disabled`               | `boolean`                                    | `false`    | Whether the input is disabled.                                                                                                                                                                                                               |
| `leadingVisual`          | `React.ElementType \| React.ReactNode`       | –          | A visual that renders inside the input before the typing area                                                                                                                                                                                |
| `trailingVisual`         | `React.ElementType \| React.ReactNode`       | –          | A visual that renders inside the input after the typing area                                                                                                                                                                                 |
| `loading`                | `boolean`                                    | –          | Whether to show a loading indicator in the input                                                                                                                                                                                             |
| `loaderPosition`         | `'auto' \| 'leading' \| 'trailing'`          | `'auto'`   | Which position to render the loading indicator - 'auto': at the end of the input, unless a `leadingVisual` is passed. Then, it will render at the beginning - 'leading': at the beginning of the input - 'trailing': at the end of the input |
| `icon`                   | `React.ElementType`                          | –          | **Deprecated.** An icon component rendered at the start of the input.                                                                                                                                                                        |
| `variant`                | `'small' \| 'medium' \| 'large'`             | –          | **Deprecated.** Creates a smaller or larger input than the default.                                                                                                                                                                          |
| `width`                  | `string \| number`                           | –          | **Deprecated.** Sets the width of the input.                                                                                                                                                                                                 |
| `minWidth`               | `string \| number`                           | –          | **Deprecated.** Sets the minimum width of the input.                                                                                                                                                                                         |
| `maxWidth`               | `string \| number`                           | –          | **Deprecated.** Sets the maximum width of the input.                                                                                                                                                                                         |

## Related components

- [SelectPanel](../SelectPanel.md)
- [Autocomplete](../Autocomplete.md)
- [Token](../Token.md)

## Sources

- **Code:** `packages/react/src/TextInputWithTokens/TextInputWithTokens.tsx`, `packages/react/src/TextInputWithTokens/TextInputWithTokens.module.css`, `packages/react/src/internal/components/TextInputWrapper.module.css`, `packages/react/src/TextInputWithTokens/TextInputWithTokens.docs.json`
- **Guidance:** [TextInputWithTokens on primer.style](https://primer.style/product/components/text-input-with-tokens/)
