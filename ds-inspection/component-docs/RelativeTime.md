---
title: RelativeTime
description: 'RelativeTime shows a date in a readable form, such as "2 days ago".'
category: components
status: alpha
source: packages/react/src/RelativeTime/RelativeTime.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# RelativeTime

RelativeTime shows a date in a readable form, such as "2 days ago".

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when how long ago something happened matters more than the exact time.
- Use the elapsed format for a running task.

**Use something else:**

- If people need the exact time, show the full date.

## Variants

| Variant  | Meaning                                |
| :------- | :------------------------------------- |
| Relative | "3 days ago", for dates within a month |
| Date     | "on Nov 2", for older or later dates   |
| Elapsed  | "2h 5m", for running tasks             |

## Content and layout

**Do**

- Prefer long wording, such as "2 months ago"

**Don't**

- Use the very short format. It can't be translated by browsers, and some screen readers read "1m" as "1 meter"
- Use relative time for a specific future event

## Accessibility

- The exact date is only in a mouse tooltip, so keyboard and screen reader users don't get it. Provide it another way, such as an accessible tooltip on a link.

## Platform mapping

### React

```tsx
import {RelativeTime} from '@primer/react'
```

```tsx
<RelativeTime date={new Date('2026-01-01T00:00:00Z')} />
```

#### RelativeTime props

| Prop                    | Type                                                                                      | Default     | Description                                                                                                                                                                                                                                                                                                                                                                              |
| :---------------------- | :---------------------------------------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `datetime`              | `string`                                                                                  | –           | An ISO8601 time representing the time                                                                                                                                                                                                                                                                                                                                                    |
| `date`                  | `Date \| null`                                                                            | –           | Instead of passing the `datetime`, it is possible to pass a full `Date` object into the `date` prop                                                                                                                                                                                                                                                                                      |
| `format`                | `'auto' \| 'micro' \| 'elapsed' \| 'duration' \| 'relative' \| 'datetime'`                | `'auto'`    | The format with which to display the time                                                                                                                                                                                                                                                                                                                                                |
| `absoluteFormat`        | `'compact'`                                                                               | –           | Controls presentation when absolute output is selected. `compact` shows localized today with 12-hour time, or a localized date with its year and no time. It omits the visible time zone and overrides `prefix`, `formatStyle`, and individual date/time display fields. Locale and display time zone still apply. It does not force absolute output or change the full timestamp title. |
| `formatStyle`           | `'long' \| 'short' \| 'narrow'`                                                           | –           | The width of the units used in the formatted time. Defaults to `'narrow'` for the `elapsed` and `micro` formats, `'short'` for `datetime`, and `'long'` otherwise.                                                                                                                                                                                                                       |
| `tense`                 | `'auto' \| 'past' \| 'future'`                                                            | `'auto'`    | The tense to use when displaying a relative time                                                                                                                                                                                                                                                                                                                                         |
| `precision`             | `"day" \| "hour" \| "millisecond" \| "minute" \| "month" \| "second" \| "week" \| "year"` | `'second'`  | The precision to use when displaying an elapsed time. Defaults to `'minute'` for the `micro` format.                                                                                                                                                                                                                                                                                     |
| `threshold`             | `string`                                                                                  | `'P30D'`    | The threshold (ISO8601 duration) to display relative dates within. Set the threshold explicitly to switch to an absolute date outside this duration in `micro` format.                                                                                                                                                                                                                   |
| `prefix`                | `string`                                                                                  | `'on'`      | The prefix to use when displaying a localised (non relative) date. Defaults to an empty string for the `datetime` format.                                                                                                                                                                                                                                                                |
| `second`                | `'numeric' \| '2-digit'`                                                                  | –           | The format with which to render seconds                                                                                                                                                                                                                                                                                                                                                  |
| `minute`                | `'numeric' \| '2-digit'`                                                                  | –           | The format with which to render minutes                                                                                                                                                                                                                                                                                                                                                  |
| `hour`                  | `'numeric' \| '2-digit'`                                                                  | –           | The format with which to render hours                                                                                                                                                                                                                                                                                                                                                    |
| `hourCycle`             | `"h11" \| "h12" \| "h23" \| "h24"`                                                        | –           | The hour cycle for displayed times and the full timestamp title. It defaults to the `hour-cycle` attribute or the browser preference. The `compact` preset always displays time in a 12-hour format.                                                                                                                                                                                     |
| `weekday`               | `'short' \| 'long' \| 'narrow'`                                                           | –           | The format with which to render weekdays                                                                                                                                                                                                                                                                                                                                                 |
| `day`                   | `'numeric' \| '2-digit'`                                                                  | `'numeric'` | The format with which to render days                                                                                                                                                                                                                                                                                                                                                     |
| `month`                 | `'numeric' \| '2-digit' \| 'short' \| 'long' \| 'narrow'`                                 | `'short'`   | The format with which to render months. Defaults to the `formatStyle` for the `datetime` format.                                                                                                                                                                                                                                                                                         |
| `year`                  | `'numeric' \| '2-digit'`                                                                  | –           | The format with which to render years. Defaults to `'numeric'` when the date is not in the current year.                                                                                                                                                                                                                                                                                 |
| `timeZoneName`          | `'long' \| 'short' \| 'shortOffset' \| 'longOffset' \| 'shortGeneric' \| 'longGeneric'`   | –           | The format with which to render the time zone                                                                                                                                                                                                                                                                                                                                            |
| `noTitle`               | `boolean`                                                                                 | `false`     | Removes the `title` attribute provided on the element by default                                                                                                                                                                                                                                                                                                                         |
| `onRelativeTimeUpdated` | `((event: RelativeTimeUpdatedEvent) => void) \| null`                                     | –           | Called when the displayed text of the element changes                                                                                                                                                                                                                                                                                                                                    |
| `ref`                   | `React.Ref<RelativeTimeElement>`                                                          | –           | Reference to the element                                                                                                                                                                                                                                                                                                                                                                 |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Tooltip](Tooltip.md)
- [Timeline](Timeline.md)

## Sources

- **Code:** `packages/react/src/RelativeTime/RelativeTime.tsx`, `packages/react/src/RelativeTime/RelativeTime.docs.json`
- **Guidance:** [RelativeTime on primer.style](https://primer.style/product/components/relative-time/)
