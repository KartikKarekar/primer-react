---
title: UnderlinePanels
description: 'UnderlinePanels splits related content into tabs on the same page.'
category: components
status: draft
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=39456-2250
source: packages/react/src/experimental/UnderlinePanels/UnderlinePanels.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# UnderlinePanels

UnderlinePanels splits related content into tabs on the same page.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to switch content without changing the URL.

**Use something else:**

- If each tab has its own URL, use UnderlineNav.

## Anatomy

| Part             | Purpose                  |
| :--------------- | :----------------------- |
| Tab              | Selects a panel          |
| Panel            | The content for one tab  |
| Icon and counter | Optional extras on a tab |

## States

| State | What it means          |
| :---- | :--------------------- |
| Rest  | Ready to use           |
| Hover | The pointer is over it |
| Focus | Reached by keyboard    |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**UnderlinePanels**

| Applies to | Border                        | Text                      |
| :--------- | :---------------------------- | :------------------------ |
| All        | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |

**UnderlinePanels.Tab**

| Selected | Border                                    | Text                      |
| :------- | :---------------------------------------- | :------------------------ |
| false    | –                                         | `fgColor-default` #1F2328 |
| true     | `underlineNav-borderColor-active` #FD8C73 | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

## Content and layout

**Do**

- Keep labels short and specific
- Keep to a few tabs, because they don't wrap on narrow screens

**Don't**

- Use labels such as "Tab 1"
- Show loading counters. Primer's accessibility page advises against it until their contrast and text alternative are fixed

## Accessibility

- Give the tab list an accessible name.
- Tab moves to the selected tab, then into its panel. Left and Right change tabs.
- Icons aren't announced, so the label must be enough.

## Platform mapping

### Figma and React names

The Figma component has no properties. Edit its layers instead.

Related Figma components: UnderlinePanels.Tab (`39456:2213`).

### React

```tsx
import {UnderlinePanels} from '@primer/react/experimental'
```

```tsx
<UnderlinePanels aria-label="Pull request">
  <UnderlinePanels.Tab>Conversation</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>Files</UnderlinePanels.Tab>
  <UnderlinePanels.Panel>Comments</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>Changed files</UnderlinePanels.Panel>
</UnderlinePanels>
```

#### UnderlinePanels props

| Prop              | Type                                      | Default       | Description                                                                                                                                                                                                                                                                                        |
| :---------------- | :---------------------------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`      | `string`                                  | –             | Accessible name for the tab list                                                                                                                                                                                                                                                                   |
| `aria-labelledby` | `string`                                  | –             | ID of the element containing the name for the tab list                                                                                                                                                                                                                                             |
| `value`           | `string`                                  | –             | The value of the selected tab, keyed to each `UnderlinePanels.Tab`/`UnderlinePanels.Panel` `value`. Provide this (with `onChange`) for a controlled component where the selected tab is the single source of truth.                                                                                |
| `defaultValue`    | `string`                                  | –             | The value of the tab that should be selected by default, keyed to each tab's `value`. Use this for an uncontrolled component. Cannot be combined with `value`.                                                                                                                                     |
| `onChange`        | `({ value }: { value: string; }) => void` | –             | Called whenever the selected tab changes, for every selection method: pointer, Enter/Space, and Arrow/Home/End keys. Unlike `UnderlinePanels.Tab`'s `onSelect`, which only fires on click and Enter/Space.                                                                                         |
| `activationMode`  | `'automatic' \| 'manual'`                 | `'automatic'` | Controls how tabs are activated with the keyboard. `'automatic'` selects on focus (Arrow/Home/End select immediately); `'manual'` moves focus only and commits selection on Enter, Space, or click. Prefer `'manual'` when displaying a panel is not instant (e.g. it triggers a network request). |
| `children`        | `React.ReactNode`                         | –             | **Required.** Tabs (UnderlinePanels.Tab) and panels (UnderlinePanels.Panel) to render                                                                                                                                                                                                              |
| `id`              | `string`                                  | –             | Custom string to use when generating the IDs of tabs and `aria-labelledby` for the panels                                                                                                                                                                                                          |
| `loadingCounters` | `boolean`                                 | `false`       | Loading state for all counters. It displays loading animation for individual counters until all are resolved. It is needed to prevent multiple layout shift.                                                                                                                                       |
| `as`              | `React.ElementType`                       | `'div'`       | The HTML element or React component used to render the outermost element.                                                                                                                                                                                                                          |
| `className`       | `string`                                  | –             | Class name for custom styling                                                                                                                                                                                                                                                                      |

#### UnderlinePanels.Tab props

| Prop            | Type                                                                                             | Default | Description                                                                                                                                                                                                                                                                      |
| :-------------- | :----------------------------------------------------------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`         | `string`                                                                                         | –       | A value that uniquely identifies this tab, paired with the `UnderlinePanels.Panel` of the same `value`. Provide this to use domain values (e.g. `'branch'`) with the container's controlled `value`/`onChange` API. When omitted, tabs and panels are paired by their DOM order. |
| `aria-selected` | `boolean`                                                                                        | `false` | Whether this is the selected tab. For more information about `aria-selected`, see [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-selected).                                                                                               |
| `onSelect`      | `(event: React.KeyboardEvent<HTMLButtonElement> \| React.MouseEvent<HTMLButtonElement>) => void` | –       | Called when the tab is selected by click, Enter, or Space. It doesn't fire on arrow-key navigation; use the container's `onChange` for every selection method.                                                                                                                   |
| `counter`       | `number \| string`                                                                               | –       | Content of CounterLabel rendered after tab text label                                                                                                                                                                                                                            |
| `icon`          | `FC<IconProps>`                                                                                  | –       | Icon rendered before the tab text label                                                                                                                                                                                                                                          |

#### UnderlinePanels.Panel props

| Prop    | Type     | Default | Description                                                                                                                                                          |
| :------ | :------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value` | `string` | –       | A value that uniquely identifies this panel, paired with the `UnderlinePanels.Tab` of the same `value`. When omitted, tabs and panels are paired by their DOM order. |

## Related components

- [UnderlineNav](UnderlineNav.md)
- [SegmentedControl](SegmentedControl.md)
- [Tabs](Tabs.md)

## Sources

- **Figma:** Primer Web (Community), UnderlinePanels `39456:2250`
- **Code:** `packages/react/src/experimental/UnderlinePanels/UnderlinePanels.tsx`, `packages/react/src/experimental/UnderlinePanels/UnderlinePanels.module.css`, `packages/react/src/experimental/UnderlinePanels/UnderlinePanels.figma.tsx`, `packages/react/src/experimental/UnderlinePanels/UnderlinePanels.docs.json`
- **Guidance:** [UnderlinePanels on primer.style](https://primer.style/product/components/underline-panels/)
