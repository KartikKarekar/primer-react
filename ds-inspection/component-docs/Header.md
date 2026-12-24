---
title: Header
description: 'Header is the bar at the top of every page, with the logo, global links and account controls.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=26738-6196
source: packages/react/src/Header/Header.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Header

Header is the bar at the top of every page, with the logo, global links and account controls.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it once, at the top of the product.

**Use something else:**

- For the title of a page, use PageHeader.

## Anatomy

| Part | Purpose                                               |
| :--- | :---------------------------------------------------- |
| Item | One slot in the bar. It can stretch to fill the space |
| Link | A link in the bar, such as the logo                   |

## Options in the design

| Option | Values          | Default |
| :----- | :-------------- | :------ |
| Type   | Desktop, Mobile | Desktop |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Logged-in | Background              | Border                        | Text                         |
| :-------- | :---------------------- | :---------------------------- | :--------------------------- |
| True      | `bgColor-inset` #F6F8FA | `borderColor-default` #D1D9E0 | –                            |
| False     | `bgColor-inset` #F6F8FA | `borderColor-default` #D1D9E0 | `fgColor-onEmphasis` #FFFFFF |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type             | Tokens                                                                            |
| :--------------- | :-------------------------------------------------------------------------------- |
| Color            | `header-bgColor`, `header-fgColor-default`, `header-fgColor-logo`                 |
| Size and spacing | `base-size-16`                                                                    |
| Text             | `text-body-size-medium`, `text-title-lineHeight-large`, `text-title-weight-large` |

## Accessibility

- Give icon-only links an accessible name.
- Use one page banner region only.

## Platform mapping

### Figma and React names

Figma properties with no direct prop: `TabNav`, `Copilot?`, `Create new button`, `Issues?`, `PRs?`, `Logged-in`, `Type`.

### React

```tsx
import {Header} from '@primer/react'
```

```tsx
<Header>
  <Header.Item full>
    <Header.Link href="/">GitHub</Header.Link>
  </Header.Item>
</Header>
```

#### Header props

| Prop | Type                | Default    | Description                              |
| :--- | :------------------ | :--------- | :--------------------------------------- |
| `as` | `React.ElementType` | `'header'` | The element type to render the header as |

#### Header.Item props

| Prop   | Type      | Default | Description                                |
| :----- | :-------- | :------ | :----------------------------------------- |
| `full` | `boolean` | –       | Stretches item to fill the available space |

#### Header.Link props

| Prop   | Type                   | Default | Description                                                                             |
| :----- | :--------------------- | :------ | :-------------------------------------------------------------------------------------- |
| `href` | `string`               | –       | URL to be used for the Link                                                             |
| `to`   | `Location \| Pathname` | –       | Passed to the `as` component, for router link components that navigate with a `to` prop |
| `as`   | `React.ElementType`    | `'a'`   | The element type to render the link as                                                  |

## Related components

- [PageHeader](PageHeader.md)
- [UnderlineNav](UnderlineNav.md)

## Sources

- **Figma:** Primer Web (Community), Header `26738:6196`
- **Code:** `packages/react/src/Header/Header.tsx`, `packages/react/src/Header/Header.module.css`, `packages/react/src/Header/Header.figma.tsx`, `packages/react/src/Header/Header.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
