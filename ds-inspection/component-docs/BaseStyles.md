---
title: BaseStyles
description: 'BaseStyles sets the default text, color and link styles for everything inside it.'
category: components
status: alpha
source: packages/react/src/BaseStyles.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# BaseStyles

BaseStyles sets the default text, color and link styles for everything inside it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it once, near the root of the app and inside ThemeProvider.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type  | Tokens                              |
| :---- | :---------------------------------- |
| Color | `fgColor-accent`, `fgColor-default` |
| Text  | `fontStack-system`                  |

## Content and layout

**Do**

- Let components inherit from it instead of setting fonts again

## Accessibility

- It has no role and isn't announced.

## Platform mapping

### React

```tsx
import {BaseStyles, ThemeProvider} from '@primer/react'
```

```tsx
<ThemeProvider>
  <BaseStyles>Your app</BaseStyles>
</ThemeProvider>
```

#### BaseStyles props

| Prop        | Type                  | Default | Description                    |
| :---------- | :-------------------- | :------ | :----------------------------- |
| `as`        | `React.ElementType`   | `'div'` | Element or component to render |
| `className` | `string`              | –       | CSS class for custom styling   |
| `style`     | `React.CSSProperties` | –       | Inline styles                  |
| `color`     | `string`              | –       | Default text color             |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [ThemeProvider](ThemeProvider.md)
- [Text](Text.md)

## Sources

- **Code:** `packages/react/src/BaseStyles.tsx`, `packages/react/src/BaseStyles.module.css`, `packages/react/src/BaseStyles.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
