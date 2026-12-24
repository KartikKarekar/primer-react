---
title: Heading
description: 'Heading titles a page or section and shows its place in the page structure.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=21069-78785
source: packages/react/src/Heading/Heading.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Heading

Heading titles a page or section and shows its place in the page structure.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for every page and section title.

**Use something else:**

- For large text that isn't a title, use Text.

## Variants

| Variant | Meaning          |
| :------ | :--------------- |
| Large   | Page titles      |
| Medium  | Section titles   |
| Small   | Smaller sections |

## Options in the design

| Option  | Values               | Default |
| :------ | :------------------- | :------ |
| Variant | large, medium, small | large   |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Text                      |
| :--------- | :------------------------ |
| All        | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type | Tokens                                                                                                                                          |
| :--- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| Text | `base-text-weight-semibold`, `text-title-shorthand-large`, `text-title-shorthand-medium`, `text-title-shorthand-small`, `text-title-size-large` |

## Content and layout

**Do**

- Choose the level from the page structure, and the size from the design

**Don't**

- Skip heading levels

## Accessibility

- Screen reader users move around by headings, so levels must match the outline. If a design's annotation and its look disagree, follow the annotation.
- Keep supporting text outside the heading.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `variant`      | `variant`  |

Figma properties with no direct prop: `heading`.

### React

```tsx
import {Heading} from '@primer/react'
```

```tsx
<Heading as="h2" variant="medium">
  Repositories
</Heading>
```

#### Heading props

| Prop      | Type                                           | Default | Description                                                   |
| :-------- | :--------------------------------------------- | :------ | :------------------------------------------------------------ |
| `as`      | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h2'`  | The heading level to render.                                  |
| `variant` | `'large' \| 'medium' \| 'small'`               | –       | Sets the font size of the heading independently of its level. |

## Related components

- [Text](Text.md)
- [PageHeader](PageHeader.md)

## Sources

- **Figma:** Primer Web (Community), Heading `21069:78785`
- **Code:** `packages/react/src/Heading/Heading.tsx`, `packages/react/src/Heading/Heading.module.css`, `packages/react/src/Heading/Heading.figma.tsx`, `packages/react/src/Heading/Heading.docs.json`
- **Guidance:** [Heading on primer.style](https://primer.style/product/components/heading/)
