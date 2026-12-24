---
title: SkeletonText
description: 'SkeletonText holds the place of text that is still loading.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=30013-6946
source: packages/react/src/SkeletonText/SkeletonText.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SkeletonText

SkeletonText holds the place of text that is still loading.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it where text will appear.

**Use something else:**

- For avatars, use SkeletonAvatar. For other shapes, use SkeletonBox.

## Options in the design

| Option | Values                                                                                   | Default |
| :----- | :--------------------------------------------------------------------------------------- | :------ |
| Size   | display, titleLarge, titleMedium, titleSmall, subtitle, bodyLarge, bodyMedium, bodySmall | display |

### Sizes

| Size        | Height |
| :---------- | :----- |
| display     | 80px   |
| titleLarge  | 48px   |
| titleMedium | 32px   |
| titleSmall  | 24px   |
| subtitle    | 32px   |
| bodyLarge   | 24px   |
| bodyMedium  | 18px   |
| bodySmall   | 20px   |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `skeletonLoader-bgColor`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Text              | `text-body-lineHeight-large`, `text-body-lineHeight-medium`, `text-body-lineHeight-small`, `text-body-size-large`, `text-body-size-medium`, `text-body-size-small`, `text-display-lineHeight`, `text-display-size`, `text-subtitle-lineHeight`, `text-subtitle-size`, `text-title-lineHeight-large`, `text-title-lineHeight-medium`, `text-title-lineHeight-small`, `text-title-size-large`, `text-title-size-medium`, `text-title-size-small` |
| Border and shadow | `borderRadius-medium`, `borderRadius-small`                                                                                                                                                                                                                                                                                                                                                                                                    |
| Motion            | `base-duration-1000`                                                                                                                                                                                                                                                                                                                                                                                                                           |

## Content and layout

**Do**

- Match the text size and likely number of lines
- Limit the width to match the real text

## Accessibility

- It isn't announced. Announce loading once for the whole area, not for each placeholder.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `size`         | `size`     |

Related Figma components: Skeleton/Text - multi-line (`30013:6984`).

### React

```tsx
import {SkeletonText} from '@primer/react/experimental'
```

```tsx
<SkeletonText lines={3} />
```

#### SkeletonText props

| Prop        | Type                                                                                                                     | Default        | Description                                                                                           |
| :---------- | :----------------------------------------------------------------------------------------------------------------------- | :------------- | :---------------------------------------------------------------------------------------------------- |
| `size`      | `'display' \| 'titleLarge' \| 'titleMedium' \| 'titleSmall' \| 'bodyLarge' \| 'bodyMedium' \| 'bodySmall' \| 'subtitle'` | `'bodyMedium'` | Size of the text that the skeleton is replacing.                                                      |
| `lines`     | `number`                                                                                                                 | `1`            | Number of lines of skeleton text to render.                                                           |
| `maxWidth`  | `string \| number`                                                                                                       | –              | Maximum width that the line(s) of skeleton text can take up. Accepts any valid CSS `max-width` value. |
| `className` | `string`                                                                                                                 | –              | Class name for custom styling.                                                                        |

## Related components

- [SkeletonBox](SkeletonBox.md)
- [SkeletonAvatar](SkeletonAvatar.md)
- [Text](Text.md)

## Sources

- **Figma:** Primer Web (Community), Skeleton/Text `30013:6946`
- **Code:** `packages/react/src/SkeletonText/SkeletonText.tsx`, `packages/react/src/SkeletonText/SkeletonText.module.css`, `packages/react/src/Skeleton/skeleton.module.css`, `packages/react/src/SkeletonText/SkeletonText.figma.tsx`, `packages/react/src/SkeletonText/SkeletonText.docs.json`
- **Guidance:** [SkeletonText on primer.style](https://primer.style/product/components/skeleton-text/)
