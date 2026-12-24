---
title: SkeletonAvatar
description: 'SkeletonAvatar holds the place of an avatar that is still loading.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=29994-6840
source: packages/react/src/SkeletonAvatar/SkeletonAvatar.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SkeletonAvatar

SkeletonAvatar holds the place of an avatar that is still loading.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it where an avatar will appear.

**Use something else:**

- For text, use SkeletonText. For other shapes, use SkeletonBox.

## Options in the design

| Option | Values                                         | Default |
| :----- | :--------------------------------------------- | :------ |
| Size   | 16px, 20px, 24px, 28px, 32px, 40px, 48px, 64px | 16px    |
| Shape  | circle, square                                 | circle  |

### Sizes

| Size | Height | Corner radius |
| :--- | :----- | :------------ |
| 16px | 16px   | 3px to 9999px |
| 20px | 20px   | 3px to 9999px |
| 24px | 24px   | 6px to 9999px |
| 28px | 28px   | 6px to 9999px |
| 32px | 32px   | 6px to 9999px |
| 40px | 40px   | 6px to 9999px |
| 48px | 48px   | 6px to 9999px |
| 64px | 64px   | 6px to 9999px |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                   |
| :---------------- | :----------------------- |
| Color             | `skeletonLoader-bgColor` |
| Border and shadow | `borderRadius-medium`    |
| Motion            | `base-duration-1000`     |

## Content and layout

**Do**

- Use the same size and shape as the real avatar

## Accessibility

- It isn't announced. Announce loading once for the whole area, not for each placeholder.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                                                                                      |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `size`         | `size` (`16px` → `16`, `20px` → `20`, `24px` → `24`, `28px` → `28`, `32px` → `32`, `40px` → `40`, `48px` → `48`, `64px` → `64`) |
| `shape`        | `square`                                                                                                                        |

### React

```tsx
import {SkeletonAvatar} from '@primer/react/experimental'
```

```tsx
<SkeletonAvatar size={32} />
```

#### SkeletonAvatar props

| Prop        | Type                                | Default | Description                                                                                                |
| :---------- | :---------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------- |
| `size`      | `number \| ResponsiveValue<number>` | `20`    | Sets the width and height of the skeleton avatar in pixels.                                                |
| `square`    | `boolean`                           | `false` | Sets the shape of the skeleton avatar to a square if true. If false, the skeleton avatar will be circular. |
| `className` | `string`                            | –       | Class name for custom styling.                                                                             |

## Related components

- [Avatar](Avatar.md)
- [SkeletonText](SkeletonText.md)
- [SkeletonBox](SkeletonBox.md)

## Sources

- **Figma:** Primer Web (Community), Skeleton/Avatar `29994:6840`
- **Code:** `packages/react/src/SkeletonAvatar/SkeletonAvatar.tsx`, `packages/react/src/SkeletonAvatar/SkeletonAvatar.module.css`, `packages/react/src/Skeleton/skeleton.module.css`, `packages/react/src/SkeletonAvatar/SkeletonAvatar.figma.tsx`, `packages/react/src/SkeletonAvatar/SkeletonAvatar.docs.json`
- **Guidance:** [SkeletonAvatar on primer.style](https://primer.style/product/components/skeleton-avatar/)
