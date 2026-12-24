---
title: Tabs
description: 'Tabs provides the behavior of a tabbed interface, without any styling.'
category: components
status: draft
source: packages/react/src/experimental/Tabs/Tabs.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Tabs

Tabs provides the behavior of a tabbed interface, without any styling.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to build a custom tab design.

**Use something else:**

- For Primer's standard tabs, use UnderlinePanels. For links between pages, use UnderlineNav.

**Note:** You build the tab list, tabs and panels yourself, with the `useTabList`, `useTab` and `useTabPanel` hooks. In the example, `ViewTabs` is a component you write.

## Anatomy

| Part      | Purpose                 |
| :-------- | :---------------------- |
| Tab list  | Holds the tabs          |
| Tab       | Selects a panel         |
| Tab panel | The content for one tab |

## Variants

| Variant   | Meaning                               |
| :-------- | :------------------------------------ |
| Automatic | Moving focus to a tab selects it      |
| Manual    | People press Enter or Space to select |

## Content and layout

**Do**

- Use manual selection if a panel is slow to load

## Accessibility

- The hooks provide roles, selection and arrow keys. Name the tab list.
- You provide the styling, so include a clear focus style and selected state.

## Platform mapping

### React

```tsx
import {ViewTabs} from './ViewTabs'
import {Tabs} from '@primer/react/experimental'
```

```tsx
<Tabs defaultValue="code">
  <ViewTabs />
</Tabs>
```

#### Tabs props

| Prop             | Type                                 | Default | Description                                                                                                                                                                                                                                              |
| :--------------- | :----------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`          | `string`                             | –       | Specify the selected tab                                                                                                                                                                                                                                 |
| `defaultValue`   | `string`                             | –       | `defaultValue` can only be used in the uncontrolled variant of the component If you need to use `defaultValue`, please switch to the uncontrolled variant by removing the `value` prop.                                                                  |
| `onValueChange`  | `({value}: {value: string}) => void` | –       | Provide an optional callback that is called when the selected tab changes                                                                                                                                                                                |
| `id`             | `string`                             | –       | Optional id used as the base for generated tab and panel ids. If omitted, a unique id is generated automatically.                                                                                                                                        |
| `activationMode` | `'automatic' \| 'manual'`            | –       | `'automatic'` (default) selects on focus, so Arrow/Home/End keys select immediately. `'manual'` only moves focus; selection commits on Enter/Space/click. Prefer `'manual'` when displaying a panel is not instant (e.g. it triggers a network request). |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [UnderlinePanels](UnderlinePanels.md)
- [UnderlineNav](UnderlineNav.md)

## Sources

- **Code:** `packages/react/src/experimental/Tabs/Tabs.tsx`, `packages/react/src/experimental/Tabs/Tabs.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
