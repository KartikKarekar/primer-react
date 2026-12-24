---
title: Avatar
description: 'Avatar is an image that represents a user or organization.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3805-11
source: packages/react/src/Avatar/Avatar.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Avatar

Avatar is an image that represents a user or organization.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to represent users, organizations, bots or teams.

**Use something else:**

- To show several people in a small space, use AvatarStack.

## Variants

| Variant | Meaning                                             |
| :------ | :-------------------------------------------------- |
| Circle  | People. This is the default                         |
| Square  | Organizations, bots and teams, by GitHub convention |

## Options in the design

| Option | Values                                         | Default |
| :----- | :--------------------------------------------- | :------ |
| Size   | 16px, 20px, 24px, 28px, 32px, 40px, 48px, 64px | 16px    |

### Sizes

| Size | Height | Corner radius |
| :--- | :----- | :------------ |
| 64px | 64px   | 6px to 9999px |
| 48px | 48px   | 6px to 9999px |
| 40px | 40px   | 6px to 9999px |
| 32px | 32px   | 6px to 9999px |
| 28px | 28px   | 6px to 9999px |
| 24px | 24px   | 6px to 9999px |
| 20px | 20px   | 4px to 9999px |
| 16px | 16px   | 4px to 9999px |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Border                         |
| :--------- | :----------------------------- |
| All        | `avatar-borderColor` #1F232826 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                |
| :---------------- | :-------------------- |
| Color             | `avatar-borderColor`  |
| Border and shadow | `borderRadius-medium` |

## Content and layout

**Do**

- Use the available sizes, from 16px to 64px

## Accessibility

- Provide alternative text that names the user or organization.
- If the name is already shown next to the image, use empty alternative text so it isn't read twice.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                                                                                      |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `size`         | `size` (`16px` → `16`, `20px` → `20`, `24px` → `24`, `28px` → `28`, `32px` → `32`, `40px` → `40`, `48px` → `48`, `64px` → `64`) |
| `square`       | `square`                                                                                                                        |

### React

```tsx
import {Avatar} from '@primer/react'
```

```tsx
<Avatar src="https://avatars.githubusercontent.com/u/92997159?v=4" alt="mona" size={32} />
```

#### Avatar props

| Prop        | Type                                | Default | Description                                                                              |
| :---------- | :---------------------------------- | :------ | :--------------------------------------------------------------------------------------- |
| `alt`       | `string`                            | `''`    | Provide alt text when the Avatar is used without the user's name next to it.             |
| `size`      | `number \| ResponsiveValue<number>` | `20`    | Sets the width and height of the avatar in pixels.                                       |
| `square`    | `boolean`                           | `false` | Sets the shape of the avatar to a square if true. If false, the avatar will be circular. |
| `src`       | `string`                            | –       | **Required.** URL of the avatar image.                                                   |
| `className` | `string`                            | –       | Additional class name.                                                                   |

## Related components

- [AvatarStack](AvatarStack.md)
- [SkeletonAvatar](SkeletonAvatar.md)

## Sources

- **Figma:** Primer Web (Community), Avatar `3805:11`
- **Code:** `packages/react/src/Avatar/Avatar.tsx`, `packages/react/src/Avatar/Avatar.module.css`, `packages/react/src/Avatar/Avatar.figma.tsx`, `packages/react/src/Avatar/Avatar.docs.json`
- **Guidance:** [Avatar on primer.style](https://primer.style/product/components/avatar/)
