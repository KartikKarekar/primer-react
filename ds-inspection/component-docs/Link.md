---
title: Link
description: 'Link takes people to another page or resource.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=20953-78768
source: packages/react/src/Link/Link.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Link

Link takes people to another page or resource.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to go somewhere, within text or on its own.

**Use something else:**

- To start an action, use Button. For a link that looks like a button, use LinkButton.

## Variants

| Variant | Meaning                           |
| :------ | :-------------------------------- |
| Default | Accent color                      |
| Muted   | Quieter color                     |
| Inline  | Underlined, for links within text |

## Options in the design

| Option | Values        | Default |
| :----- | :------------ | :------ |
| Size   | normal, small | normal  |

### Sizes

| Size   | Height | Gap | Text size |
| :----- | :----- | :-- | :-------- |
| normal | 20px   | 4px | 14px      |
| small  | 20px   | 4px | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Muted | Text                    |
| :---- | :---------------------- |
| false | `fgColor-link` #0969DA  |
| true  | `fgColor-muted` #59636E |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type  | Tokens                            |
| :---- | :-------------------------------- |
| Color | `fgColor-accent`, `fgColor-muted` |

## Content and layout

**Do**

- Keep the text to a few words that say where it goes
- Underline links within text

**Don't**

- Write "click here" or "read more"

## Accessibility

- The text must make sense on its own, because screen reader users often browse a list of links.
- Muted looks different but is announced the same. Don't use it to carry meaning.
- If you add a hidden label, it must include all the visible text.

## Platform mapping

### Figma and React names

| Figma property    | React prop                         |
| :---------------- | :--------------------------------- |
| `inline`          | `inline`                           |
| `leadingVisual?`  | Content or a part of the component |
| `trailingVisual?` | Content or a part of the component |
| `link text`       | Content or a part of the component |
| `muted`           | `muted`                            |

Figma properties with no direct prop: `leadingVisual`, `trailingVisual`, `bold`, `size`.

### React

```tsx
import {Link} from '@primer/react'
```

```tsx
<Link href="/docs" inline>
  Documentation
</Link>
```

#### Link props

| Prop         | Type                                 | Default | Description                                                                                                                                               |
| :----------- | :----------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `href`       | `string`                             | –       | URL to be used for the Link. (The `href` is passed to the underlying `&lt;a>` element. If `as` is specified, the link behavior may need different props). |
| `muted`      | `boolean`                            | `false` | Uses a less prominent shade for Link color, and the default link shade on hover.                                                                          |
| `inline`     | `boolean`                            | `false` | Set to true for links adjacent to text, underlining them for clear visibility and improved accessibility.                                                 |
| `hoverColor` | `string`                             | –       | **Deprecated.** Has no effect. Use CSS modules to style the hover color instead.                                                                          |
| `ref`        | `React.RefObject<HTMLAnchorElement>` | –       | Reference to the element                                                                                                                                  |
| `as`         | `ElementType`                        | `'a'`   | Element or component to render                                                                                                                            |
| `className`  | `string`                             | –       | Class name(s) for custom styling.                                                                                                                         |

## Design and code differences

- Figma has `bold` and `size` options. Code has no props for them.

## Related components

- [Button](Button.md)
- [LinkButton](LinkButton.md)
- [NavList](NavList.md)

## Sources

- **Figma:** Primer Web (Community), Link `20953:78768`
- **Code:** `packages/react/src/Link/Link.tsx`, `packages/react/src/Link/Link.module.css`, `packages/react/src/Link/Link.figma.tsx`, `packages/react/src/Link/Link.docs.json`
- **Guidance:** [Link on primer.style](https://primer.style/product/components/link/)
