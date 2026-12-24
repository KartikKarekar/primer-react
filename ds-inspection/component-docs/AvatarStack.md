---
title: AvatarStack
description: 'AvatarStack displays two or more avatars in an overlapping row.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=3805-24
source: packages/react/src/AvatarStack/AvatarStack.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# AvatarStack

AvatarStack displays two or more avatars in an overlapping row.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to show several people or teams when space is limited.

**Use something else:**

- If four avatars or fewer fit side by side, show them separately.

## Options in the design

| Option    | Values      | Default |
| :-------- | :---------- | :------ |
| Alignment | left, right | left    |
| Avatars   | 5, 4, 3, 2  | 5       |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type             | Tokens               |
| :--------------- | :------------------- |
| Color            | `avatar-borderColor` |
| Size and spacing | `base-size-4`        |

## Content and layout

**Do**

- Show at least 2 avatars

## Accessibility

- Give each avatar alternative text, or name the whole group nearby in text.

## Platform mapping

### Figma and React names

| Figma property | React prop                   |
| :------------- | :--------------------------- |
| `alignment`    | `alignRight`                 |
| `Avatars`      | The number of avatars inside |

### React

```tsx
import {Avatar, AvatarStack} from '@primer/react'
```

```tsx
<AvatarStack>
  <Avatar alt="mona" src="https://avatars.githubusercontent.com/u/92997159?v=4" />
  <Avatar alt="hubot" src="https://avatars.githubusercontent.com/u/480938?v=4" />
</AvatarStack>
```

#### AvatarStack props

| Prop            | Type                                | Default     | Description                                                                                                                   |
| :-------------- | :---------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `React.ReactNode`                   | –           | **Required.** A set of Avatar components to stack                                                                             |
| `alignRight`    | `boolean`                           | `false`     | Align the avatars to the right                                                                                                |
| `disableExpand` | `boolean`                           | `false`     | Do not spread the avatars on hover                                                                                            |
| `variant`       | `'cascade' \| 'stack'`              | `'cascade'` | The style of overlapping avatars. `'cascade'` increases the overlap for 3rd+ avatars, while `'stack'` uses a uniform overlap. |
| `shape`         | `'circle' \| 'square'`              | `'circle'`  | The shape of the avatars.                                                                                                     |
| `size`          | `number \| ResponsiveValue<number>` | –           | The size of the avatar children in pixels. When omitted, the smallest `size` of the `Avatar` children is used.                |
| `className`     | `string`                            | –           | Class name for custom styling.                                                                                                |
| `style`         | `React.CSSProperties`               | –           | Inline styles for the AvatarStack container.                                                                                  |

## Design and code differences

- The docs give a maximum of 4 avatars. Figma has an option for 5.

## Related components

- [Avatar](Avatar.md)

## Sources

- **Figma:** Primer Web (Community), AvatarStack `3805:24`
- **Code:** `packages/react/src/AvatarStack/AvatarStack.tsx`, `packages/react/src/AvatarStack/AvatarStack.module.css`, `packages/react/src/AvatarStack/AvatarStack.figma.tsx`, `packages/react/src/AvatarStack/AvatarStack.docs.json`
- **Guidance:** [AvatarStack on primer.style](https://primer.style/product/components/avatar-stack/)
