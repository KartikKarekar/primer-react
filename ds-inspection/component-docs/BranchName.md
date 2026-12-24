---
title: BranchName
description: 'BranchName displays the name of a Git branch as a label, usually a link.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3655-7208
source: packages/react/src/BranchName/BranchName.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# BranchName

BranchName displays the name of a Git branch as a label, usually a link.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it wherever a branch is named.

**Use something else:**

- For other metadata, use Label.

## Variants

| Variant | Meaning                                 |
| :------ | :-------------------------------------- |
| Link    | Goes to the branch. This is the default |
| Text    | Shows the name only                     |

## Options in the design

| Option | Values     | Default |
| :----- | :--------- | :------ |
| Type   | link, text | link    |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Type | Background                     | Text                     |
| :--- | :----------------------------- | :----------------------- |
| link | `bgColor-accent-muted` #DDF4FF | `fgColor-accent` #0969DA |
| text | `bgColor-accent-muted` #DDF4FF | `fgColor-muted` #59636E  |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                  |
| :---------------- | :------------------------------------------------------ |
| Color             | `bgColor-accent-muted`, `fgColor-link`, `fgColor-muted` |
| Size and spacing  | `base-size-2`, `base-size-6`                            |
| Text              | `fontStack-monospace`, `text-body-size-small`           |
| Border and shadow | `borderRadius-medium`                                   |

## Accessibility

- As a link, it can be reached with Tab and activated with Enter.
- Tell screen reader users that the text is a branch name, for example with visually hidden text.
- If it includes a branch icon, give the icon the text alternative "branch".

## Platform mapping

### Figma and React names

| Figma property | React prop             |
| :------------- | :--------------------- |
| `type`         | `as` (`text` → `span`) |

### React

```tsx
import {BranchName} from '@primer/react'
```

```tsx
<BranchName href="#">feature/new-login</BranchName>
```

#### BranchName props

| Prop        | Type                                 | Default | Description                       |
| :---------- | :----------------------------------- | :------ | :-------------------------------- |
| `className` | `string`                             | –       | Class name(s) for custom styling. |
| `ref`       | `React.RefObject<HTMLAnchorElement>` | –       | Reference to the element          |
| `as`        | `ElementType`                        | `'a'`   | Element or component to render    |

## Related components

- [Label](Label.md)
- [Link](Link.md)

## Sources

- **Figma:** Primer Web (Community), BranchName `3655:7208`
- **Code:** `packages/react/src/BranchName/BranchName.tsx`, `packages/react/src/BranchName/BranchName.module.css`, `packages/react/src/BranchName/BranchName.figma.tsx`, `packages/react/src/BranchName/BranchName.docs.json`
- **Guidance:** [BranchName on primer.style](https://primer.style/product/components/branch-name/)
