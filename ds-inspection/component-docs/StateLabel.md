---
title: StateLabel
description: 'StateLabel shows the status of an issue, pull request or alert.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64962
source: packages/react/src/StateLabel/StateLabel.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# StateLabel

StateLabel shows the status of an issue, pull request or alert.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it at the top of the item, and in lists where status matters.

**Use something else:**

- For other metadata, use Label.

## Options in the design

| Option  | Values                                                                                    | Default |
| :------ | :---------------------------------------------------------------------------------------- | :------ |
| Variant | issue, pull request, alert                                                                | issue   |
| Status  | draft, open, closed, merged, queued, unavailable, not planned, archived, fixed, dismissed | draft   |
| Size    | small, normal                                                                             | normal  |

### Sizes

| Size   | Height | Side padding | Gap | Corner radius | Text size |
| :----- | :----- | :----------- | :-- | :------------ | :-------- |
| normal | 32px   | 12px         | 4px | 100px         | 14px      |
| small  | 24px   | 8px          | 4px | 100px         | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Variant      | Status      | Background                           | Text                         |
| :----------- | :---------- | :----------------------------------- | :--------------------------- |
| issue        | draft       | `bgColor-draft-emphasis` #59636E     | `fgColor-onEmphasis` #FFFFFF |
| issue        | open        | `bgColor-open-emphasis` #1F883D      | `fgColor-onEmphasis` #FFFFFF |
| issue        | closed      | `bgColor-done-emphasis` #8250DF      | `fgColor-onEmphasis` #FFFFFF |
| issue        | unavailable | `bgColor-neutral-emphasis` #59636E   | `fgColor-onEmphasis` #FFFFFF |
| pull request | draft       | `bgColor-draft-emphasis` #59636E     | `fgColor-onEmphasis` #FFFFFF |
| pull request | open        | `bgColor-open-emphasis` #1F883D      | `fgColor-onEmphasis` #FFFFFF |
| pull request | merged      | `bgColor-done-emphasis` #8250DF      | `fgColor-onEmphasis` #FFFFFF |
| pull request | queued      | `bgColor-attention-emphasis` #9A6700 | `fgColor-onEmphasis` #FFFFFF |
| pull request | closed      | `bgColor-closed-emphasis` #CF222E    | `fgColor-onEmphasis` #FFFFFF |
| pull request | unavailable | `bgColor-neutral-emphasis` #59636E   | `fgColor-onEmphasis` #FFFFFF |
| issue        | not planned | `bgColor-neutral-emphasis` #59636E   | `fgColor-onEmphasis` #FFFFFF |
| issue        | archived    | `bgColor-neutral-emphasis` #59636E   | `fgColor-onEmphasis` #FFFFFF |
| pull request | archived    | `bgColor-neutral-emphasis` #59636E   | `fgColor-onEmphasis` #FFFFFF |
| alert        | open        | `bgColor-open-emphasis` #1F883D      | `fgColor-onEmphasis` #FFFFFF |
| alert        | fixed       | `bgColor-done-emphasis` #8250DF      | `fgColor-onEmphasis` #FFFFFF |
| alert        | dismissed   | `bgColor-draft-emphasis` #59636E     | `fgColor-onEmphasis` #FFFFFF |
| alert        | closed      | `bgColor-closed-emphasis` #CF222E    | `fgColor-onEmphasis` #FFFFFF |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                         |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-attention-emphasis`, `bgColor-closed-emphasis`, `bgColor-done-emphasis`, `bgColor-draft-emphasis`, `bgColor-neutral-emphasis`, `bgColor-open-emphasis`, `borderColor-attention-emphasis`, `borderColor-closed-emphasis`, `borderColor-done-emphasis`, `borderColor-draft-emphasis`, `borderColor-neutral-emphasis`, `borderColor-open-emphasis`, `fgColor-onEmphasis` |
| Size and spacing  | `base-size-12`, `base-size-4`, `base-size-8`                                                                                                                                                                                                                                                                                                                                   |
| Text              | `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`                                                                                                                                                                                                                                                                                                   |
| Border and shadow | `borderRadius-full`, `boxShadow-thin`                                                                                                                                                                                                                                                                                                                                          |

## Content and layout

**Do**

- Use the same words and icon for a status everywhere

## Accessibility

- The icon says whether it is an issue or pull request. Make sure that is available as text too.
- Don't rely on the color to show the status.

## Platform mapping

### Figma and React names

| Figma property | React prop                                                                                        |
| :------------- | :------------------------------------------------------------------------------------------------ |
| `variant`      | Part of `status`. It chooses the `issue`, `pull` or `alert` version                               |
| `status`       | `status`, with the type added. For example, `open` → `issueOpened`, `pullOpened` or `alertOpened` |
| `size`         | `size` (`normal` → `medium`)                                                                      |

### React

```tsx
import {StateLabel} from '@primer/react'
```

```tsx
<StateLabel status="issueOpened">Open</StateLabel>
```

#### StateLabel props

| Prop      | Type                                                                                                                                                                         | Default    | Description                                                                                   |
| :-------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------- | :-------------------------------------------------------------------------------------------- |
| `size`    | `'small' \| 'medium'`                                                                                                                                                        | `'medium'` | The size of the label.                                                                        |
| `variant` | `'normal' \| 'small'`                                                                                                                                                        | `'normal'` | **Deprecated.** Use `size` instead.                                                           |
| `status`  | `"alertClosed" \| "alertDismissed" \| "alertFixed" \| "alertOpened" \| "archived" \| "closed" \| "draft" \| "issueClosed" \| "issueClosedNotPlanned" \| "issueDraft" \| ...` | –          | **Required.** The status to display, which sets the label's icon, color and accessible label. |

## Design and code differences

- Code also has plain `open` and `closed` statuses without an icon. Figma doesn't need them (recorded 2026-12-24).

## Related components

- [Label](Label.md)
- [CounterLabel](CounterLabel.md)

## Sources

- **Figma:** Primer Web (Community), StateLabel `18959:64962`
- **Code:** `packages/react/src/StateLabel/StateLabel.tsx`, `packages/react/src/StateLabel/StateLabel.module.css`, `packages/react/src/StateLabel/StateLabel.figma.tsx`, `packages/react/src/StateLabel/StateLabel.docs.json`
- **Guidance:** [StateLabel on primer.style](https://primer.style/product/components/state-label/)
