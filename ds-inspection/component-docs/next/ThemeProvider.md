---
title: ThemeProvider
description: 'This is the next version of ThemeProvider. It sets the color mode and themes for everything inside it.'
category: components
status: alpha
source: packages/react/src/next/ThemeProvider.tsx
package: '@primer/react/next'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ThemeProvider

This is the next version of ThemeProvider. It sets the color mode and themes for everything inside it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to try the next version early.

**Use something else:**

- In most products, use ThemeProvider from `@primer/react`.

## Variants

| Variant       | Meaning                    |
| :------------ | :------------------------- |
| Day or light  | Always the light theme     |
| Night or dark | Always the dark theme      |
| Auto          | Follows the device setting |

## Accessibility

- Respect people's device setting by using auto, unless they choose a mode themselves.

## Platform mapping

### React

```tsx
import {ThemeProvider} from '@primer/react/next'
```

```tsx
<ThemeProvider colorMode="auto">Your app</ThemeProvider>
```

#### ThemeProvider props

| Prop                 | Type                                              | Default | Description                                                                                                                   |
| :------------------- | :------------------------------------------------ | :------ | :---------------------------------------------------------------------------------------------------------------------------- |
| `colorMode`          | `'auto' \| 'day' \| 'night' \| 'light' \| 'dark'` | –       | –                                                                                                                             |
| `dayScheme`          | `string`                                          | –       | –                                                                                                                             |
| `nightScheme`        | `string`                                          | –       | –                                                                                                                             |
| `preventSSRMismatch` | `boolean`                                         | –       | **Deprecated.** –                                                                                                             |
| `contextOnly`        | `boolean`                                         | `false` | When true, only provides theme context to descendants without rendering a wrapping `&lt;div>` with `data-*` theme attributes. |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [ThemeProvider](../ThemeProvider.md)
- [BaseStyles](../BaseStyles.md)

## Sources

- **Code:** `packages/react/src/next/ThemeProvider.tsx`, `packages/react/src/next/ThemeProvider.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
