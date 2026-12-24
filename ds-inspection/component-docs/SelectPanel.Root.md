---
title: SelectPanel.Root
description: "SelectPanel.Root builds a SelectPanel from separate parts, for layouts the standard version can't do."
category: components
status: alpha
source: packages/react/src/SelectPanel/SelectPanel.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SelectPanel.Root

SelectPanel.Root builds a SelectPanel from separate parts, for layouts the standard version can't do.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when you need control over the panel's header, list or footer.

**Use something else:**

- For a standard filterable list, use SelectPanel.

## Anatomy

| Part                  | Purpose                             |
| :-------------------- | :---------------------------------- |
| Trigger               | Opens the panel                     |
| Overlay and content   | The floating surface and its layout |
| Title and description | Name and explain the panel          |
| Search input          | Filters the list                    |
| List, group and item  | The options                         |
| Footer                | Extra actions                       |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                        |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-muted`, `bgColor-attention-muted`, `bgColor-danger-muted`, `borderColor-accent-muted`, `borderColor-attention-muted`, `borderColor-danger-muted`, `borderColor-default`, `fgColor-accent`, `fgColor-attention`, `fgColor-danger`, `fgColor-muted`, `overlay-backdrop-bgColor` |
| Size and spacing  | `base-size-16`, `base-size-24`, `base-size-4`, `base-size-8`, `stack-gap-condensed`                                                                                                                                                                                                           |
| Text              | `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`                                                                                                                                                                                                                  |
| Border and shadow | `borderWidth-thin`                                                                                                                                                                                                                                                                            |

## Accessibility

- Include a title, because it names the panel.
- The accessibility rules for SelectPanel apply here too.

## Platform mapping

### React

```tsx
import {SelectPanel} from '@primer/react'
```

```tsx
<SelectPanel.Root>
  <SelectPanel.Trigger>Choose labels</SelectPanel.Trigger>
</SelectPanel.Root>
```

#### SelectPanel.Root props

| Prop                 | Type                                                                          | Default               | Description                                                                             |
| :------------------- | :---------------------------------------------------------------------------- | :-------------------- | :-------------------------------------------------------------------------------------- |
| `children`           | `React.ReactNode`                                                             | –                     | Compose Trigger, Overlay and accessible content in consumer-authored order.             |
| `id`                 | `string`                                                                      | –                     | Base ID used to link the trigger and panel.                                             |
| `open`               | `boolean`                                                                     | –                     | Controlled open state. Use defaultOpen for uncontrolled state.                          |
| `defaultOpen`        | `boolean`                                                                     | –                     | Initial open state when uncontrolled.                                                   |
| `selected`           | `SelectPanelValue[]`                                                          | –                     | Controlled selected values, including values outside rendered results.                  |
| `defaultSelected`    | `SelectPanelValue[]`                                                          | –                     | Initial selected values when uncontrolled.                                              |
| `selectionMode`      | `'single' \| 'multiple'`                                                      | `'single'`            | –                                                                                       |
| `closeOnSelect`      | `boolean`                                                                     | `false`               | Close the panel when an option is selected.                                             |
| `focusStrategy`      | `'active-descendant' \| 'roving'`                                             | `'active-descendant'` | Active descendant keeps input focus; roving moves DOM focus between options.            |
| `filterValue`        | `string`                                                                      | –                     | Controlled query. Consumers filter their composed children.                             |
| `defaultFilterValue` | `string`                                                                      | –                     | Initial query when uncontrolled.                                                        |
| `onFilterChange`     | `(value: string, event: React.ChangeEvent<HTMLInputElement> \| null) => void` | –                     | Called when the search query changes.                                                   |
| `onSelectedChange`   | `(selected: SelectPanelValue[]) => void`                                      | –                     | Called with the next selected values.                                                   |
| `onOpenChange`       | `(open: boolean, reason: SelectPanelOpenChangeReason) => void`                | –                     | Called when the panel requests an open state change.                                    |
| `onSubmit`           | `(selected: SelectPanelValue[]) => void`                                      | –                     | Reserved for submit actions. The current SelectPanel parts do not invoke this callback. |
| `onCancel`           | `() => void`                                                                  | –                     | Reserved for cancel actions. The current SelectPanel parts do not invoke this callback. |
| `onDismiss`          | `(reason: SelectPanelDismissReason) => void`                                  | –                     | Called with the reason the panel is dismissed.                                          |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [SelectPanel](SelectPanel.md)
- [FilteredActionList](FilteredActionList.md)

## Sources

- **Code:** `packages/react/src/SelectPanel/SelectPanel.tsx`, `packages/react/src/SelectPanel/SelectPanel.module.css`, `packages/react/src/SelectPanel/SelectPanel.composition.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
