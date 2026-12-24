---
title: SelectPanel
description: 'This experimental SelectPanel builds a filterable selection panel from separate parts.'
category: components
status: deprecated
source: packages/react/src/experimental/SelectPanel2/SelectPanel.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SelectPanel

This experimental SelectPanel builds a filterable selection panel from separate parts.

> **Deprecated.** Use SelectPanel from `@primer/react`. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                     |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-attention-muted`, `bgColor-danger-muted`, `borderColor-attention-muted`, `borderColor-danger-muted`, `borderColor-default`, `fgColor-attention`, `fgColor-danger`, `fgColor-default`, `fgColor-muted`, `overlay-backdrop-bgColor` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-24`, `base-size-4`, `base-size-8`, `stack-gap-condensed`, `stack-gap-normal`                                                                                                                    |
| Text              | `base-text-weight-medium`, `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`                                                                                                                                    |
| Border and shadow | `borderWidth-thin`                                                                                                                                                                                                                         |

## Accessibility

- See the current SelectPanel for accessibility rules.

## Platform mapping

### React

```tsx
import {ActionList} from '@primer/react'
import {SelectPanel} from '@primer/react/experimental'
```

```tsx
<SelectPanel title="Select labels" onSubmit={() => {}}>
  <SelectPanel.Button>Labels</SelectPanel.Button>
  <ActionList>
    <ActionList.Item>bug</ActionList.Item>
  </ActionList>
</SelectPanel>
```

#### SelectPanel props

| Prop                       | Type                                                                                               | Default                                        | Description                                                                                                                                                                                                                                                                  |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`                    | `string`                                                                                           | –                                              | **Required.** A descriptive title for the panel.                                                                                                                                                                                                                             |
| `description`              | `string`                                                                                           | –                                              | When provided, a description is displayed below the title.                                                                                                                                                                                                                   |
| `children`                 | `React.ReactNode`                                                                                  | –                                              | **Required.** The panel contents. Recommended: `SelectPanel.Button`, `SelectPanel.Header`, `ActionList`, `SelectPanel.Loading`, `SelectPanel.Message`, `SelectPanel.Footer`.                                                                                                 |
| `defaultOpen`              | `boolean`                                                                                          | `false`                                        | Whether the panel is open on first render, when `open` is not set.                                                                                                                                                                                                           |
| `open`                     | `boolean`                                                                                          | –                                              | Controls whether the panel is open. When omitted, the panel manages its open state internally.                                                                                                                                                                               |
| `onSubmit`                 | `(event?: React.FormEvent<HTMLFormElement>) => void`                                               | –                                              | Called when the selection is submitted. The panel closes on submit.                                                                                                                                                                                                          |
| `onCancel`                 | `() => void`                                                                                       | –                                              | Called when the panel is closed without submitting, for example by the cancel or close button or by clicking outside.                                                                                                                                                        |
| `onClearSelection`         | `undefined \| (() => void)`                                                                        | –                                              | When provided, a clear selection button is shown in the header, and this is called when it is pressed.                                                                                                                                                                       |
| `variant`                  | `'anchored' \| 'modal' \| ResponsiveValue<'anchored' \| 'modal', 'full-screen' \| 'bottom-sheet'>` | `{regular: 'anchored', narrow: 'full-screen'}` | How the panel is displayed. Pass a responsive value to use a different variant on narrow viewports.                                                                                                                                                                          |
| `selectionVariant`         | `'single' \| 'multiple' \| 'instant'`                                                              | `'multiple'`                                   | How items are selected. With `instant`, selecting an item submits and closes the panel, and the footer's save and cancel buttons are hidden.                                                                                                                                 |
| `anchorRef`                | `React.RefObject<HTMLButtonElement \| null>`                                                       | –                                              | A ref to the element the panel is anchored to. Use it to anchor the panel to an element outside of `SelectPanel`.                                                                                                                                                            |
| `anchoredPositionSettings` | `Partial<PositionSettings>`                                                                        | –                                              | Settings passed to the anchored positioning of the panel.                                                                                                                                                                                                                    |
| `width`                    | `"auto" \| "large" \| "medium" \| "small" \| "xlarge" \| "xxlarge"`                                | `'medium'`                                     | Sets the width of the panel, pick from our set list of widths, or pass `auto` to size it to its content. `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `480px`, `xlarge` corresponds to `640px`, `xxlarge` corresponds to `960px`. |
| `maxHeight`                | `"fit-content" \| "large" \| "medium" \| "small" \| "xlarge"`                                      | `'large'`                                      | Sets the maximum height of the panel, pick from our set list of heights, or pass `fit-content` to size it to its content. `small` corresponds to `256px`, `medium` corresponds to `320px`, `large` corresponds to `432px`, `xlarge` corresponds to `600px`.                  |
| `height`                   | `'fit-content'`                                                                                    | –                                              | Not used. Kept for backward compatibility; the panel height always fits its content up to `maxHeight`.                                                                                                                                                                       |
| `id`                       | `string`                                                                                           | –                                              | Base id for the panel's title and description elements. Generated when omitted.                                                                                                                                                                                              |
| `className`                | `string`                                                                                           | –                                              | Class name applied to the panel overlay.                                                                                                                                                                                                                                     |

#### SelectPanel.Button props

| Prop       | Type              | Default | Description                |
| :--------- | :---------------- | :------ | :------------------------- |
| `children` | `React.ReactNode` | –       | The content of the button. |

#### SelectPanel.Header props

| Prop       | Type              | Default | Description                                                                                    |
| :--------- | :---------------- | :------ | :--------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | Rendered before the list. Recommended: `SelectPanel.SearchInput`                               |
| `onBack`   | `() => void`      | –       | When provided, a back button is shown before the title, and this is called when it is pressed. |

#### SelectPanel.SearchInput props

| Prop       | Type                                         | Default | Description                                                  |
| :--------- | :------------------------------------------- | :------ | :----------------------------------------------------------- |
| `onChange` | `React.ChangeEventHandler<HTMLInputElement>` | –       | Callback when input text changes, use this for search/filter |
| `loading`  | `boolean`                                    | –       | Whether to show a loading indicator in the input             |

#### SelectPanel.Footer props

| Prop       | Type              | Default | Description                             |
| :--------- | :---------------- | :------ | :-------------------------------------- |
| `children` | `React.ReactNode` | –       | Optional: `SelectPanel.SecondaryAction` |

#### SelectPanel.SecondaryAction props

| Prop       | Type                               | Default | Description                                                                  |
| :--------- | :--------------------------------- | :------ | :--------------------------------------------------------------------------- |
| `variant`  | `"button" \| "checkbox" \| "link"` | –       | **Required.** The kind of secondary action: a button, a link, or a checkbox. |
| `children` | `React.ReactNode`                  | –       | **Required.** The label of the secondary action.                             |
| `id`       | `string`                           | –       | The `id` of the checkbox. Generated when omitted.                            |

#### SelectPanel.Loading props

| Prop       | Type              | Default               | Description       |
| :--------- | :---------------- | :-------------------- | :---------------- |
| `children` | `React.ReactNode` | `'Fetching items...'` | The loading text. |

#### SelectPanel.Message props

| Prop       | Type                              | Default | Description                                                                                                                                                |
| :--------- | :-------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`  | `"empty" \| "error" \| "warning"` | –       | **Required.** The kind of message. `error` and `warning` show an alert icon, and `empty` is only valid with `size="full"`.                                 |
| `size`     | `"full" \| "inline"`              | –       | `full` shows a title and body, and `inline` shows a compact message with an alert icon. Defaults to `full` for the `empty` variant and `inline` otherwise. |
| `title`    | `string`                          | –       | Title of the message. Required with `size="full"`; the `inline` size does not accept `title`.                                                              |
| `children` | `React.ReactNode`                 | –       | **Required.** The message body.                                                                                                                            |

## Related components

- [SelectPanel](../SelectPanel.md)

## Sources

- **Code:** `packages/react/src/experimental/SelectPanel2/SelectPanel.tsx`, `packages/react/src/experimental/SelectPanel2/SelectPanel.module.css`, `packages/react/src/experimental/SelectPanel2/SelectPanel.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
