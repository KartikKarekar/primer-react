---
title: Banner
description: 'Banner highlights important information.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34303-2712
source: packages/react/src/Banner/Banner.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Banner

Banner highlights important information.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for messages about the page or a section.

**Use something else:**

- For the result of one action, next to where it happened, use InlineMessage.
- For success that is already clear on the page, show nothing.

## Anatomy

| Part           | Purpose                                                        |
| :------------- | :------------------------------------------------------------- |
| Icon           | Matches the variant. Only info and upsell accept a custom icon |
| Title          | Required, but can be visually hidden if the message is short   |
| Description    | The message                                                    |
| Actions        | Up to two: one primary and one secondary                       |
| Dismiss button | Shown when the message can be closed                           |

## Variants

| Variant  | Meaning                                                   |
| :------- | :-------------------------------------------------------- |
| Info     | Helpful but not critical information. This is the default |
| Warning  | A possible problem                                        |
| Critical | An error or destructive action                            |
| Success  | An action worked, when that isn't obvious                 |
| Upsell   | A feature available on a higher plan                      |

## Options in the design

| Option  | Values                                   | Default |
| :------ | :--------------------------------------- | :------ |
| Variant | warning, critical, success, info, upsell | warning |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant  | Title | Background                        | Border                                  | Text                      |
| :------- | :---- | :-------------------------------- | :-------------------------------------- | :------------------------ |
| warning  | false | `bgColor-attention-muted` #FFF8C5 | `borderColor-attention-muted` #D4A72C66 | –                         |
| warning  | true  | `bgColor-attention-muted` #FFF8C5 | `borderColor-attention-muted` #D4A72C66 | `fgColor-default` #1F2328 |
| critical | false | `bgColor-danger-muted` #FFEBE9    | `borderColor-danger-muted` #FF818266    | –                         |
| critical | true  | `bgColor-danger-muted` #FFEBE9    | `borderColor-danger-muted` #FF818266    | `fgColor-default` #1F2328 |
| success  | false | `bgColor-success-muted` #DAFBE1   | `borderColor-success-muted` #4AC26B66   | –                         |
| success  | true  | `bgColor-success-muted` #DAFBE1   | `borderColor-success-muted` #4AC26B66   | `fgColor-default` #1F2328 |
| info     | false | `bgColor-accent-muted` #DDF4FF    | `borderColor-accent-muted` #54AEFF66    | –                         |
| info     | true  | `bgColor-accent-muted` #DDF4FF    | `borderColor-accent-muted` #54AEFF66    | `fgColor-default` #1F2328 |
| upsell   | false | `bgColor-done-muted` #FBEFFF      | `borderColor-done-muted` #C297FF66      | –                         |
| upsell   | true  | `bgColor-done-muted` #FBEFFF      | `borderColor-done-muted` #C297FF66      | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                   |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-muted`, `bgColor-attention-muted`, `bgColor-danger-muted`, `bgColor-success-muted`, `bgColor-upsell-muted`, `borderColor-accent-muted`, `borderColor-attention-muted`, `borderColor-danger-muted`, `borderColor-success-muted`, `borderColor-upsell-muted`, `fgColor-accent`, `fgColor-attention`, `fgColor-danger`, `fgColor-success`, `fgColor-upsell` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-2`, `base-size-20`, `base-size-32`, `base-size-4`, `base-size-6`, `base-size-8`                                                                                                                                                                                                                                               |
| Text              | `base-text-weight-semibold`, `text-body-lineHeight-medium`, `text-body-size-medium`                                                                                                                                                                                                                                                                                      |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                                                                                                                                                                                                                                                                                                                                |

## Content and layout

**Do**

- Place it near the section it is about, or above the page title if it applies to the whole page
- Remember that someone dismissed it, when that makes sense
- Use the flush style only in tight spaces, such as dialogs and tables

**Don't**

- Make it dismissible if closing it would hide something critical
- Use more than two actions

## Accessibility

- It is a named page region with a heading, so screen reader users can find it.
- If it appears after an action and blocks the user, move focus to it. If it isn't critical, announce it in a live region instead.
- When it is dismissed, move focus somewhere useful.
- State the type of message in text, not only through color.

## Platform mapping

### Figma and React names

| Figma property     | React prop           |
| :----------------- | :------------------- |
| `primaryAction?`   | `primaryAction`      |
| `leadingVisual`    | `leadingVisual`      |
| `secondaryAction?` | `secondaryAction`    |
| `variant`          | `variant`            |
| `title?`           | `hideTitle`, `title` |
| `dismissible?`     | `onDismiss`          |

Figma properties with no direct prop: `narrow?`.

### React

```tsx
import {Banner} from '@primer/react'
```

```tsx
<Banner title="Two-factor authentication required" description="Turn it on to keep access." variant="warning" />
```

#### Banner props

| Prop              | Type                                                         | Default     | Description                                                                                                                                                                                               |
| :---------------- | :----------------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`      | `string`                                                     | –           | Provide an optional label to override the default name for the Banner landmark region                                                                                                                     |
| `className`       | `string`                                                     | –           | Provide an optional className to add to the outermost element rendered by the Banner                                                                                                                      |
| `description`     | `React.ReactNode`                                            | –           | Provide an optional description for the Banner. This should provide supplemental information about the Banner                                                                                             |
| `hideTitle`       | `boolean`                                                    | `false`     | Whether to hide the title visually. The title is still used as the accessible name.                                                                                                                       |
| `icon`            | `React.ReactNode`                                            | –           | **Deprecated.** Provide a custom icon for the Banner. This is only available when `variant` is `info` or `upsell`                                                                                         |
| `leadingVisual`   | `React.ReactNode`                                            | –           | Provide a custom leading visual for the Banner. This is only available when `variant` is `info` or `upsell`                                                                                               |
| `onDismiss`       | `() => void`                                                 | –           | Optionally provide a handler to be called when the banner is dismissed. Providing this prop will show a dismiss button.                                                                                   |
| `primaryAction`   | `React.ReactNode`                                            | –           | Provide an optional primary action for the Banner.                                                                                                                                                        |
| `secondaryAction` | `React.ReactNode`                                            | –           | Provide an optional secondary action for the Banner                                                                                                                                                       |
| `title`           | `React.ReactNode`                                            | –           | The title for the Banner. This will be used as the accessible name and is required unless `Banner.Title` is used as a child.                                                                              |
| `variant`         | `'critical' \| 'info' \| 'success' \| 'upsell' \| 'warning'` | `'info'`    | Specify the type of the Banner                                                                                                                                                                            |
| `layout`          | `'default' \| 'compact'`                                     | `'default'` | Specify the layout of the Banner. Compact layout will reduce the padding.                                                                                                                                 |
| `actionsLayout`   | `'inline' \| 'stacked' \| 'default'`                         | `'default'` | Override the responsive layout of the action buttons. 'inline' layout will display the buttons inline with the title and description, while 'stacked' layout will always render the buttons in a new row. |
| `flush`           | `boolean`                                                    | `false`     | Full width banner specifically for use within confined spaces, such as dialogs, tables, cards, or boxes where available space is limited.                                                                 |

#### Banner.Title props

| Prop        | Type                                   | Default | Description                                 |
| :---------- | :------------------------------------- | :------ | :------------------------------------------ |
| `as`        | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h2'`  | The heading element to render the title as. |
| `className` | `string`                               | –       | Class name(s) for custom styling.           |

#### Banner.Description props

| Prop        | Type     | Default | Description                       |
| :---------- | :------- | :------ | :-------------------------------- |
| `className` | `string` | –       | Class name(s) for custom styling. |

No props are documented for `Banner.PrimaryAction`, `Banner.SecondaryAction`.

## Related components

- [InlineMessage](InlineMessage.md)
- [Flash](deprecated/Flash.md)

## Sources

- **Figma:** Primer Web (Community), Banner `34303:2712`
- **Code:** `packages/react/src/Banner/Banner.tsx`, `packages/react/src/Banner/Banner.module.css`, `packages/react/src/Banner/Banner.figma.tsx`, `packages/react/src/Banner/Banner.docs.json`
- **Guidance:** [Banner on primer.style](https://primer.style/product/components/banner/)
