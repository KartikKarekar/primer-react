---
title: InlineMessage
description: 'InlineMessage tells people the result of an action, close to where it happened.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=32109-348
source: packages/react/src/InlineMessage/InlineMessage.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# InlineMessage

InlineMessage tells people the result of an action, close to where it happened.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it below a field, next to a button or in a table.

**Use something else:**

- For messages about the whole page, use Banner.
- For form field errors, use FormControl's validation message.

## Variants

| Variant     | Meaning                           |
| :---------- | :-------------------------------- |
| Critical    | An action failed                  |
| Warning     | A possible problem                |
| Success     | An action worked                  |
| Unavailable | Something can't be used right now |

## Options in the design

| Option  | Values                                  | Default  |
| :------ | :-------------------------------------- | :------- |
| Variant | critical, warning, success, unavailable | critical |
| Size    | medium, small                           | medium   |

### Sizes

| Size   | Height | Gap | Text size |
| :----- | :----- | :-- | :-------- |
| medium | 20px   | 4px | 14px      |
| small  | 20px   | 4px | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant     | Text                        |
| :---------- | :-------------------------- |
| critical    | `fgColor-danger` #D1242F    |
| warning     | `fgColor-attention` #9A6700 |
| success     | `fgColor-success` #1A7F37   |
| unavailable | `fgColor-neutral` #59636E   |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type  | Tokens                                                                                                       |
| :---- | :----------------------------------------------------------------------------------------------------------- |
| Color | `fgColor-attention`, `fgColor-danger`, `fgColor-default`, `fgColor-muted`, `fgColor-success`                 |
| Text  | `text-body-lineHeight-medium`, `text-body-lineHeight-small`, `text-body-size-medium`, `text-body-size-small` |

## Content and layout

**Do**

- Keep it to one short sentence

## Accessibility

- It isn't announced automatically. Put it in a live region if it appears after an action.
- Say what happened in words. Don't rely on the icon or color.

## Platform mapping

### Figma and React names

| Figma property | React prop                         |
| :------------- | :--------------------------------- |
| `text`         | Content or a part of the component |
| `variant`      | `variant`                          |
| `size`         | `size`                             |

### React

```tsx
import {InlineMessage} from '@primer/react/experimental'
```

```tsx
<InlineMessage variant="success">Changes saved</InlineMessage>
```

#### InlineMessage props

| Prop            | Type                                                    | Default    | Description                                                                                     |
| :-------------- | :------------------------------------------------------ | :--------- | :---------------------------------------------------------------------------------------------- |
| `size`          | `'small' \| 'medium'`                                   | `'medium'` | Specify the size of the InlineMessage                                                           |
| `variant`       | `'critical' \| 'success' \| 'unavailable' \| 'warning'` | –          | Specify the type of the InlineMessage                                                           |
| `leadingVisual` | `React.ElementType \| React.ReactNode`                  | –          | A custom leading visual (icon or other element) to display instead of the default variant icon. |

## Related components

- [Banner](Banner.md)
- [FormControl](FormControl.md)

## Sources

- **Figma:** Primer Web (Community), Inline message `32109:348`
- **Code:** `packages/react/src/InlineMessage/InlineMessage.tsx`, `packages/react/src/InlineMessage/InlineMessage.module.css`, `packages/react/src/InlineMessage/InlineMessage.figma.tsx`, `packages/react/src/InlineMessage/InlineMessage.docs.json`
- **Guidance:** [InlineMessage on primer.style](https://primer.style/product/components/inline-message/)
