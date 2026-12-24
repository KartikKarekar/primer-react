---
title: Pagehead
description: 'Pagehead shows the title of a page above a divider.'
category: components
status: deprecated
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=33020-246
source: packages/react/src/Pagehead/Pagehead.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Pagehead

Pagehead shows the title of a page above a divider.

> **Deprecated.** Use PageHeader. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens                |
| :--------------- | :-------------------- |
| Color            | `borderColor-default` |
| Size and spacing | `base-size-24`        |

## Accessibility

- Use a real heading inside it.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `Avatar?`, `Actions?`, `Text`.

### React

```tsx
import {Pagehead} from '@primer/react/deprecated'
```

```tsx
<Pagehead>Repository</Pagehead>
```

#### Pagehead props

| Prop | Type                | Default | Description                                    |
| :--- | :------------------ | :------ | :--------------------------------------------- |
| `as` | `React.ElementType` | `'div'` | Sets the underlying HTML tag for the component |

## Design and code differences

- It has no Code Connect file, so the names above are matched by hand.

## Related components

- [PageHeader](../PageHeader.md)

## Sources

- **Figma:** Primer Web (Community), Pagehead `33020:246`
- **Code:** `packages/react/src/Pagehead/Pagehead.tsx`, `packages/react/src/Pagehead/Pagehead.module.css`, `packages/react/src/Pagehead/Pagehead.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
