---
title: Spinner
description: "Spinner shows that something is loading when you can't tell how long it will take."
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=11025-38126
source: packages/react/src/Spinner/Spinner.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Spinner

Spinner shows that something is loading when you can't tell how long it will take.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a short wait of unknown length.

**Use something else:**

- If you know the progress, use ProgressBar. If you know the layout, use a skeleton.
- For a button that is working, use Button's loading state.

## Options in the design

| Option | Values               | Default |
| :----- | :------------------- | :------ |
| Size   | small, medium, large | medium  |

### Sizes

| Size   | Height |
| :----- | :----- |
| medium | 32px   |
| large  | 64px   |
| small  | 16px   |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type   | Tokens                                     |
| :----- | :----------------------------------------- |
| Motion | `base-duration-1000`, `base-easing-linear` |

## Content and layout

**Do**

- Place it where the content will appear

## Accessibility

- It has a hidden label, "Loading". Change it to say what is loading.
- The label isn't announced when the spinner appears. Use a live region for that.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `size`         | `size`     |

### React

```tsx
import {Spinner} from '@primer/react'
```

```tsx
<Spinner srText="Loading comments" />
```

#### Spinner props

| Prop         | Type                                     | Default     | Description                                                                                                                                                                                           |
| :----------- | :--------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`       | `"large" \| "medium" \| "small"`         | `'medium'`  | Sets the width and height of the spinner.                                                                                                                                                             |
| `srText`     | `string \| null`                         | `'Loading'` | Sets the text conveyed by assistive technologies such as screen readers. Set to `null` if the loading state is displayed in a text node somewhere else on the page.                                   |
| `aria-label` | `string`                                 | –           | **Deprecated.** Sets the text conveyed by assistive technologies such as screen readers.                                                                                                              |
| `className`  | `string`                                 | –           | Class name applied to the spinner's SVG element.                                                                                                                                                      |
| `style`      | `React.CSSProperties`                    | –           | Inline styles applied to the spinner's SVG element.                                                                                                                                                   |
| `data-*`     | `string`                                 | –           | –                                                                                                                                                                                                     |
| `delay`      | `boolean \| 'short' \| 'long' \| number` | `false`     | Controls whether and how long to delay rendering the spinner. Set to `true` to delay by 1000ms, `'short'` to delay by 300ms, `'long'` to delay by 1000ms, or provide a custom number of milliseconds. |

## Design and code differences

- Primer's accessibility page says the spinner isn't exposed to screen readers. The code gives it a hidden "Loading" label by default.

## Related components

- [ProgressBar](ProgressBar.md)
- [SkeletonBox](SkeletonBox.md)
- [Button](Button.md)

## Sources

- **Figma:** Primer Web (Community), Spinner `11025:38126`
- **Code:** `packages/react/src/Spinner/Spinner.tsx`, `packages/react/src/Spinner/Spinner.module.css`, `packages/react/src/Spinner/Spinner.figma.tsx`, `packages/react/src/Spinner/Spinner.docs.json`
- **Guidance:** [Spinner on primer.style](https://primer.style/product/components/spinner/)
