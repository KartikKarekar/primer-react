---
title: SkeletonBox
description: 'SkeletonBox holds the place of content that is still loading, such as an image.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=36445-82
source: packages/react/src/Skeleton/SkeletonBox.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SkeletonBox

SkeletonBox holds the place of content that is still loading, such as an image.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for content that isn't text or an avatar.

**Use something else:**

- For text, use SkeletonText. For avatars, use SkeletonAvatar. For an unknown wait with no known shape, use Spinner.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Background              |
| :--------- | :---------------------- |
| All        | `bgColor-muted` #F6F8FA |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                   |
| :---------------- | :----------------------- |
| Color             | `skeletonLoader-bgColor` |
| Border and shadow | `borderRadius-small`     |
| Motion            | `base-duration-1000`     |

## Content and layout

**Do**

- Match the size of the real content, so the layout doesn't jump

## Accessibility

- It isn't announced. Announce loading once for the whole area, not for each placeholder.

## Platform mapping

### Figma and React names

The Figma component has no properties. Edit its layers instead.

### React

```tsx
import {SkeletonBox} from '@primer/react'
```

```tsx
<SkeletonBox height="120px" />
```

#### SkeletonBox props

| Prop        | Type                          | Default  | Description                                                                                                                                                                |
| :---------- | :---------------------------- | :------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `delay`     | `'short' \| 'long' \| number` | –        | Controls whether and how long to delay rendering the SkeletonBox. Set to 'short' to delay by 300ms, 'long' to delay by 1000ms, or provide a custom number of milliseconds. |
| `width`     | `string \| number`            | –        | Width of the skeleton "box". Accepts any valid CSS `width` value.                                                                                                          |
| `height`    | `string \| number`            | `'1rem'` | Height of the skeleton "box". Accepts any valid CSS `height` value.                                                                                                        |
| `className` | `string`                      | –        | The className of the skeleton box                                                                                                                                          |

## Related components

- [SkeletonText](SkeletonText.md)
- [SkeletonAvatar](SkeletonAvatar.md)
- [Spinner](Spinner.md)

## Sources

- **Figma:** Primer Web (Community), Skeleton/Box `36445:82`
- **Code:** `packages/react/src/Skeleton/SkeletonBox.tsx`, `packages/react/src/Skeleton/SkeletonBox.module.css`, `packages/react/src/Skeleton/skeleton.module.css`, `packages/react/src/Skeleton/SkeletonBox.figma.tsx`, `packages/react/src/Skeleton/SkeletonBox.docs.json`
- **Guidance:** [SkeletonBox on primer.style](https://primer.style/product/components/skeleton-box/)
