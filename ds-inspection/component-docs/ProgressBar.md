---
title: ProgressBar
description: 'ProgressBar shows how complete something is, or how parts make up a whole.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=34727-143491
source: packages/react/src/ProgressBar/ProgressBar.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ProgressBar

ProgressBar shows how complete something is, or how parts make up a whole.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when you know how much is done.
- Use several segments to compare parts, such as done, in progress and open.

**Use something else:**

- If you don't know how long something will take, use Spinner.

## Anatomy

| Part  | Purpose                   |
| :---- | :------------------------ |
| Track | The full width of the bar |
| Item  | A filled segment          |

## Options in the design

| Option | Values                           | Default |
| :----- | :------------------------------- | :------ |
| Size   | large, default, small            | default |
| Items  | 1, 2, 3, 4, 5, 6, 7, 8, 9, empty | 1       |

### Sizes

| Size    | Height | Gap        | Corner radius |
| :------ | :----- | :--------- | :------------ |
| large   | 10px   | 2px to 5px | 6px           |
| small   | 5px    | 2px to 5px | 6px           |
| default | 8px    | 2px to 5px | 6px           |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Background                          | Border                                       |
| :--------- | :---------------------------------- | :------------------------------------------- |
| All        | `progressBar-track-bgColor` #D1D9E0 | `progressBar-track-borderColor`, transparent |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                       |
| :---------------- | :----------------------------------------------------------- |
| Color             | `progressBar-track-bgColor`, `progressBar-track-borderColor` |
| Border and shadow | `borderRadius-small`                                         |

## Content and layout

**Do**

- Show the value as text beside the bar

## Accessibility

- Give it a name that says what is progressing, such as "Tasks: 8 of 10 complete".
- Segments need 3:1 contrast with each other and the background. Don't rely on color to tell them apart.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `size`         | `barSize`  |

Figma properties with no direct prop: `items`.

### React

```tsx
import {ProgressBar} from '@primer/react'
```

```tsx
<ProgressBar progress={80} aria-label="Upload" />
```

#### ProgressBar props

| Prop        | Type                              | Default              | Description                                                                               |
| :---------- | :-------------------------------- | :------------------- | :---------------------------------------------------------------------------------------- |
| `animated`  | `boolean`                         | –                    | Whether the filled in area(s) of the progress bar will be animated or not                 |
| `progress`  | `string \| number`                | `0`                  | Used to set the size of the green bar                                                     |
| `barSize`   | `'small' \| 'default' \| 'large'` | `'default'`          | Controls the height of the progress bar. If omitted, height is set to the default height. |
| `inline`    | `boolean`                         | `false`              | Styles the progress bar inline                                                            |
| `bg`        | `string`                          | `'success.emphasis'` | Set the progress bar color                                                                |
| `className` | `string`                          | –                    | Class name for custom styling                                                             |

#### ProgressBar.Item props

| Prop         | Type               | Default              | Description                                             |
| :----------- | :----------------- | :------------------- | :------------------------------------------------------ |
| `aria-label` | `string`           | –                    | Defines a string value that labels the current element. |
| `bg`         | `string`           | `'success.emphasis'` | Set the progress bar color                              |
| `progress`   | `string \| number` | `0`                  | Used to set the size of the green bar                   |
| `className`  | `string`           | –                    | Class name for custom styling                           |

## Related components

- [Spinner](Spinner.md)
- [SkeletonBox](SkeletonBox.md)

## Sources

- **Figma:** Primer Web (Community), ProgressBar `34727:143491`
- **Code:** `packages/react/src/ProgressBar/ProgressBar.tsx`, `packages/react/src/ProgressBar/ProgressBar.module.css`, `packages/react/src/ProgressBar/ProgressBar.figma.tsx`, `packages/react/src/ProgressBar/ProgressBar.docs.json`
- **Guidance:** [ProgressBar on primer.style](https://primer.style/product/components/progress-bar/)
