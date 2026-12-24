---
title: Timeline
description: 'Timeline shows a series of events in order, joined by a vertical line.'
category: components
status: alpha
source: packages/react/src/Timeline/Timeline.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Timeline

Timeline shows a series of events in order, joined by a vertical line.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for history, such as the activity on an issue.

**Use something else:**

- For steps people need to complete, use a list.

## Anatomy

| Part               | Purpose                           |
| :----------------- | :-------------------------------- |
| Item               | One event                         |
| Badge              | Icon that marks the type of event |
| Body               | What happened                     |
| Break              | Separates parts of the timeline   |
| Avatar and actions | Optional extras on an event       |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                             |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-emphasis`, `bgColor-attention-emphasis`, `bgColor-closed-emphasis`, `bgColor-danger-emphasis`, `bgColor-default`, `bgColor-done-emphasis`, `bgColor-open-emphasis`, `bgColor-severe-emphasis`, `bgColor-sponsors-emphasis`, `bgColor-success-emphasis`, `borderColor-default`, `borderColor-muted`, `fgColor-muted`, `fgColor-onEmphasis`, `timelineBadge-bgColor` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-24`, `base-size-32`, `base-size-4`, `base-size-40`, `base-size-8`                                                                                                                                                                                                                                                                       |
| Text              | `text-body-size-medium`                                                                                                                                                                                                                                                                                                                                                            |
| Border and shadow | `borderWidth-thick`, `borderWidth-thicker`                                                                                                                                                                                                                                                                                                                                         |

## Content and layout

**Do**

- Keep events in time order
- Use the same icon for the same type of event
- Keep each event short

**Don't**

- Rely on the icon or color to explain an event

## Accessibility

- By default, it isn't announced as a list. Turn on the `primer_react_timeline_list_semantics` flag, then name the list.
- Give a badge icon a text alternative if it carries meaning.
- When more events load, announce how many and keep focus where people expect.

## Platform mapping

### React

```tsx
import {Timeline} from '@primer/react'
import {GitCommitIcon} from '@primer/octicons-react'
```

```tsx
<Timeline>
  <Timeline.Item>
    <Timeline.Badge>
      <GitCommitIcon />
    </Timeline.Badge>
    <Timeline.Body>Mona pushed a commit</Timeline.Body>
  </Timeline.Item>
</Timeline>
```

#### Timeline props

| Prop                    | Type                                    | Default | Description                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------- | :-------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `clipSidebar`           | `boolean \| 'start' \| 'end' \| 'both'` | –       | Clips the start, end, or both ends (`true` or `'both'`) of the timeline. When `showTrailingConnector` is set, the line already starts at the first badge, so `start` has no extra effect, and `end` removes the space and line below the last badge even if `showTrailingConnector` is `true`.                                                                                                        |
| `showTrailingConnector` | `boolean`                               | –       | Draws each item's line from its badge to the next badge, past any comments. Before a `Timeline.Break` the line runs down to the separator, then starts again at the next badge. Also controls the line after the last badge: `true` extends it past the last item's comment to the bottom of that item, `false` stops it at the last badge. When omitted, the line runs through every item as before. |
| `className`             | `string`                                | –       | Class name for custom styling                                                                                                                                                                                                                                                                                                                                                                         |

#### Timeline.Item props

| Prop        | Type      | Default | Description                                                           |
| :---------- | :-------- | :------ | :-------------------------------------------------------------------- |
| `condensed` | `boolean` | –       | Reduces vertical padding and removes background from an item's badge. |
| `className` | `string`  | –       | Class name for custom styling                                         |

#### Timeline.Badge props

| Prop        | Type                                                                                                         | Default | Description                                   |
| :---------- | :----------------------------------------------------------------------------------------------------------- | :------ | :-------------------------------------------- |
| `variant`   | `'accent' \| 'success' \| 'attention' \| 'severe' \| 'danger' \| 'done' \| 'open' \| 'closed' \| 'sponsors'` | –       | The color variant of the badge                |
| `children`  | `React.ReactNode`                                                                                            | –       | Content of the badge, typically an `Octicon`. |
| `className` | `string`                                                                                                     | –       | Class name for custom styling                 |

#### Timeline.Body props

| Prop        | Type     | Default | Description                   |
| :---------- | :------- | :------ | :---------------------------- |
| `className` | `string` | –       | Class name for custom styling |

#### Timeline.Break props

| Prop        | Type     | Default | Description                   |
| :---------- | :------- | :------ | :---------------------------- |
| `className` | `string` | –       | Class name for custom styling |

#### Timeline.Actions props

| Prop        | Type     | Default | Description                   |
| :---------- | :------- | :------ | :---------------------------- |
| `className` | `string` | –       | Class name for custom styling |

#### Timeline.Avatar props

| Prop        | Type     | Default | Description                   |
| :---------- | :------- | :------ | :---------------------------- |
| `className` | `string` | –       | Class name for custom styling |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [RelativeTime](RelativeTime.md)
- [FeatureFlags](FeatureFlags.md)

## Sources

- **Code:** `packages/react/src/Timeline/Timeline.tsx`, `packages/react/src/Timeline/Timeline.module.css`, `packages/react/src/Timeline/Timeline.docs.json`
- **Guidance:** [Timeline on primer.style](https://primer.style/product/components/timeline/)
