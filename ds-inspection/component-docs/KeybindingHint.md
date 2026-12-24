---
title: KeybindingHint
description: "KeybindingHint shows a keyboard shortcut with the right key symbols for the user's device."
category: components
status: draft
source: packages/react/src/KeybindingHint/KeybindingHint.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# KeybindingHint

KeybindingHint shows a keyboard shortcut with the right key symbols for the user's device.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it beside an action to show a shortcut that already works.

**Use something else:**

- It doesn't create the shortcut. Wire that up separately.

## Variants

| Variant   | Meaning                          |
| :-------- | :------------------------------- |
| Condensed | Key symbols. This is the default |
| Full      | Key names written out            |

## Content and layout

**Do**

- Show it at the end of a button or menu item, or in a tooltip
- Use "Mod" so each platform shows its own key

**Don't**

- Show shortcuts that don't work in the current context

## Accessibility

- Screen readers get the key names in words.

## Platform mapping

### React

```tsx
import {KeybindingHint} from '@primer/react/experimental'
```

```tsx
<KeybindingHint keys="Mod+K" />
```

#### KeybindingHint props

| Prop        | Type                                      | Default       | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------- | :---------------------------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `keys`      | `string`                                  | –             | **Required.** The keys involved in this keybinding. These should be the full names of the keys as would be returned by `KeyboardEvent.key` (e.g. "Control", "Shift", "ArrowUp", "a", etc.). Combine keys with the "+" character to form chords. To represent the "+" key, use "Plus". Combine chords/keys with " " to form sequences that should be pressed one after the other. For example, "a b" represents "a then b". To represent the " " key, use "Space". The fake key name "Mod" can be used to represent "Command" on macOS and "Control" on other platforms. See [github/hotkey](https://github.com/github/hotkey) for format details. |
| `format`    | `'condensed' \| 'full'`                   | `'condensed'` | Control the display format. Condensed is most useful in menus and tooltips, while the full form is better for prose.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `variant`   | `'normal' \| 'onEmphasis' \| 'onPrimary'` | `'normal'`    | Set to `onEmphasis` for display on emphasis colors, and `onPrimary` for display on primary buttons.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `size`      | `'small' \| 'normal'`                     | `'normal'`    | Control the size of the hint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `className` | `string`                                  | –             | Additional class name to apply to the hint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Button](Button.md)
- [ActionList](ActionList.md)
- [Tooltip](Tooltip.md)

## Sources

- **Code:** `packages/react/src/KeybindingHint/KeybindingHint.tsx`, `packages/react/src/KeybindingHint/KeybindingHint.module.css`, `packages/react/src/KeybindingHint/KeybindingHint.docs.json`
- **Guidance:** [KeybindingHint on primer.style](https://primer.style/product/components/keybinding-hint/)
