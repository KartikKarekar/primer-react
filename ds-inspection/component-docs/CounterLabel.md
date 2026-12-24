---
title: CounterLabel
description: 'CounterLabel adds a count to navigation items and buttons.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64970
source: packages/react/src/CounterLabel/CounterLabel.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# CounterLabel

CounterLabel adds a count to navigation items and buttons.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it beside a label to show how many items there are.

**Use something else:**

- For text or status, use Label.

## Variants

| Variant   | Meaning       |
| :-------- | :------------ |
| Primary   | More emphasis |
| Secondary | Less emphasis |

## Options in the design

| Option  | Values             | Default |
| :------ | :----------------- | :------ |
| Variant | primary, secondary | primary |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant   | Background                         | Border                             | Text                         |
| :-------- | :--------------------------------- | :--------------------------------- | :--------------------------- |
| primary   | `bgColor-neutral-emphasis` #59636E | –                                  | `fgColor-onEmphasis` #FFFFFF |
| secondary | `bgColor-neutral-muted` #818B981F  | `counter-borderColor`, transparent | `fgColor-default` #1F2328    |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                              |
| :---------------- | :------------------------------------------------------------------------------------------------------------------ |
| Color             | `bgColor-neutral-emphasis`, `bgColor-neutral-muted`, `counter-borderColor`, `fgColor-default`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-2`, `base-size-6`                                                                                        |
| Text              | `base-text-weight-semibold`, `text-body-size-small`                                                                 |
| Border and shadow | `borderWidth-thin`                                                                                                  |

## Content and layout

**Do**

- Load all counts together, so the layout shifts only once

## Accessibility

- Always place it next to text that says what is being counted, such as "Issues".

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `variant`      | `variant`  |

### React

```tsx
import {CounterLabel} from '@primer/react'
```

```tsx
<CounterLabel>12</CounterLabel>
```

#### CounterLabel props

| Prop        | Type                       | Default | Description                                                                                                                                                                        |
| :---------- | :------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`   | `'primary' \| 'secondary'` | –       | Pass in 'primary' for a darker background and inverse text, or 'secondary' for a lighter background and primary text. Omitting the variant prop renders the default counter scheme |
| `scheme`    | `'primary' \| 'secondary'` | –       | **Deprecated.** Use `variant` instead.                                                                                                                                             |
| `className` | `string`                   | –       | Class name(s) for custom styling.                                                                                                                                                  |

## Related components

- [Button](Button.md)
- [UnderlineNav](UnderlineNav.md)
- [Label](Label.md)

## Sources

- **Figma:** Primer Web (Community), CounterLabel `18959:64970`
- **Code:** `packages/react/src/CounterLabel/CounterLabel.tsx`, `packages/react/src/CounterLabel/CounterLabel.module.css`, `packages/react/src/CounterLabel/CounterLabel.figma.tsx`, `packages/react/src/CounterLabel/CounterLabel.docs.json`
- **Guidance:** [CounterLabel on primer.style](https://primer.style/product/components/counter-label/)
