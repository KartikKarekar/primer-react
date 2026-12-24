---
title: Flash
description: 'Flash shows a message about the result of an action.'
category: components
status: deprecated
source: packages/react/src/Flash/Flash.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Flash

Flash shows a message about the result of an action.

> **Deprecated.** Use Banner. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Variants

| Variant | Meaning              |
| :------ | :------------------- |
| Default | General information  |
| Success | An action worked     |
| Warning | A possible problem   |
| Danger  | Something went wrong |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-muted`, `bgColor-attention-muted`, `bgColor-danger-muted`, `bgColor-success-muted`, `borderColor-accent-muted`, `borderColor-attention-muted`, `borderColor-danger-muted`, `borderColor-success-muted`, `fgColor-accent`, `fgColor-attention`, `fgColor-danger`, `fgColor-default`, `fgColor-success` |
| Size and spacing  | `base-size-16`, `base-size-8`                                                                                                                                                                                                                                                                                         |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                                                                                                                                                                                                                                                                             |

## Accessibility

- It has no role or announcement of its own. Banner handles this better.

## Platform mapping

### React

```tsx
import {Flash} from '@primer/react/deprecated'
```

```tsx
<Flash variant="success">Changes saved</Flash>
```

#### Flash props

| Prop        | Type                                              | Default     | Description                          |
| :---------- | :------------------------------------------------ | :---------- | :----------------------------------- |
| `full`      | `boolean`                                         | `false`     | Creates a full width Flash component |
| `variant`   | `'default' \| 'warning' \| 'success' \| 'danger'` | `'default'` | Sets the background color and border |
| `className` | `string`                                          | –           | Class name(s) for custom styling.    |
| `ref`       | `React.RefObject<HTMLDivElement>`                 | –           | Reference to the element             |
| `as`        | `React.ElementType`                               | `'div'`     | Element or component to render       |

## Related components

- [Banner](../Banner.md)
- [InlineMessage](../InlineMessage.md)

## Sources

- **Code:** `packages/react/src/Flash/Flash.tsx`, `packages/react/src/Flash/Flash.module.css`, `packages/react/src/Flash/Flash.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
