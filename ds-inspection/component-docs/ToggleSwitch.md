---
title: ToggleSwitch
description: 'ToggleSwitch turns a setting on or off at once.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=13518-50189
source: packages/react/src/ToggleSwitch/ToggleSwitch.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# ToggleSwitch

ToggleSwitch turns a setting on or off at once.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for a single setting that saves immediately.

**Use something else:**

- If people must press Save, use Checkbox.

## Anatomy

| Part        | Purpose              |
| :---------- | :------------------- |
| Label       | Names the setting    |
| Caption     | Optional explanation |
| Status text | Says "On" or "Off"   |
| Switch      | The control          |

## Options in the design

| Option         | Values        | Default |
| :------------- | :------------ | :------ |
| Size           | medium, small | medium  |
| Label position | start, end    | start   |

### Sizes

| Size   | Height | Gap        | Corner radius | Text size |
| :----- | :----- | :--------- | :------------ | :-------- |
| medium | 32px   | 8px        | 0px to 6px    | 14px      |
| small  | 24px   | 7px to 8px | 0px to 6px    | 12px      |

Measured in Figma. A range means the value depends on the other options.

## States

| State    | What it means                   |
| :------- | :------------------------------ |
| Rest     | Ready to use                    |
| Hover    | The pointer is over it          |
| Pressed  | Being activated                 |
| Disabled | Can't be used                   |
| Loading  | Waiting for something to finish |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| State   | Text                      |
| :------ | :------------------------ |
| rest    | `fgColor-default` #1F2328 |
| hover   | `fgColor-default` #1F2328 |
| pressed | `fgColor-default` #1F2328 |
| loading | `fgColor-muted` #59636E   |

The text color is the label's. For the control itself, see the code tokens below. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `control-checked-bgColor-active`, `control-checked-bgColor-hover`, `control-checked-bgColor-rest`, `control-checked-borderColor-rest`, `control-checked-fgColor-disabled`, `control-checked-fgColor-rest`, `controlKnob-bgColor-disabled`, `controlKnob-bgColor-rest`, `controlKnob-borderColor-checked`, `controlKnob-borderColor-rest`, `controlTrack-bgColor-active`, `controlTrack-bgColor-disabled`, `controlTrack-bgColor-hover`, `controlTrack-bgColor-rest`, `controlTrack-borderColor-rest`, `controlTrack-fgColor-disabled`, `controlTrack-fgColor-rest`, `fgColor-default`, `fgColor-muted` |
| Size and spacing  | `base-size-8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Text              | `text-body-size-medium`, `text-body-size-small`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Border and shadow | `borderRadius-default`, `borderWidth-thick`, `borderWidth-thin`, `focus-outline`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

## Content and layout

**Do**

- Name the setting, such as "Discussions"
- Place revealed content after the switch

**Don't**

- Describe the state in the label
- Use it for mixed values

## Accessibility

- Connect a visible label, and any caption, to the switch.
- Screen readers announce it as a toggle button that is on or off.
- The loading state is announced after a short delay, as "Loading" by default.

## Platform mapping

### Figma and React names

| Figma property   | React prop                       |
| :--------------- | :------------------------------- |
| `focused`        | Automatic                        |
| `size`           | `size`                           |
| `state`          | `loading`. The rest is automatic |
| `checked`        | `checked`                        |
| `label position` | `statusLabelPosition`            |

### React

```tsx
import {ToggleSwitch} from '@primer/react'
```

```tsx
<>
  <span id="discussions-label">Discussions</span>
  <ToggleSwitch aria-labelledby="discussions-label" />
</>
```

#### ToggleSwitch props

| Prop                  | Type                              | Default     | Description                                                                                                                                                                                                                                                                 |
| :-------------------- | :-------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-describedby`    | `string`                          | –           | The id of the DOM node that describes the switch                                                                                                                                                                                                                            |
| `aria-labelledby`     | `string`                          | –           | **Required.** The id of the DOM node that labels the switch                                                                                                                                                                                                                 |
| `defaultChecked`      | `boolean`                         | –           | Uncontrolled - whether the switch is turned on                                                                                                                                                                                                                              |
| `disabled`            | `boolean`                         | –           | Whether the switch is ready for user input                                                                                                                                                                                                                                  |
| `loading`             | `boolean`                         | –           | Whether the switch's value is being calculated                                                                                                                                                                                                                              |
| `checked`             | `boolean`                         | –           | Whether the switch is turned on                                                                                                                                                                                                                                             |
| `onChange`            | `(checked: boolean) => void`      | –           | The callback that is called when the switch is toggled on or off                                                                                                                                                                                                            |
| `onClick`             | `MouseEventHandler`               | –           | The callback that is called when the switch is clicked                                                                                                                                                                                                                      |
| `size`                | `'small' \| 'medium'`             | `'medium'`  | Size of the switch                                                                                                                                                                                                                                                          |
| `statusLabelPosition` | `'start' \| 'end'`                | `'start'`   | Whether the "on" and "off" labels should appear before or after the switch. **This should only be changed when the switch's alignment needs to be adjusted.** For example: It needs to be left-aligned because the label appears above it and the caption appears below it. |
| `loadingLabelDelay`   | `number`                          | `2000`      | If the switch is in the loading state, this value controls the amount of delay in milliseconds before the `loadingLabel` is announced to screen readers.                                                                                                                    |
| `loadingLabel`        | `string`                          | `'Loading'` | The text to describe what is loading. It should be descriptive and not verbose. This is primarily used for AT (screen readers) to convey what is currently loading.                                                                                                         |
| `buttonType`          | `'button' \| 'submit' \| 'reset'` | `'button'`  | Controls whether the button is of type `button`, `submit`, or `reset`, which determines its behavior inside a form.                                                                                                                                                         |
| `buttonLabelOn`       | `string`                          | `'On'`      | Text to display when the toggle switch is in the 'on' position. Only customize this label if there is a more specific label for the context. For example, you might use 'Show' if the setting is 'Show images'.                                                             |
| `buttonLabelOff`      | `string`                          | `'Off'`     | Text to display when the toggle switch is in the 'off' position. Only customize this label if there is a more specific label for the context. For example, you might use 'Hide' if the setting is 'Show images'.                                                            |

## Design and code differences

- Primer's accessibility page says loading isn't conveyed to screen readers. The code announces it.

## Related components

- [Checkbox](Checkbox.md)
- [SegmentedControl](SegmentedControl.md)

## Sources

- **Figma:** Primer Web (Community), ToggleSwitch `13518:50189`
- **Code:** `packages/react/src/ToggleSwitch/ToggleSwitch.tsx`, `packages/react/src/ToggleSwitch/ToggleSwitch.module.css`, `packages/react/src/ToggleSwitch/ToggleSwitch.figma.tsx`, `packages/react/src/ToggleSwitch/ToggleSwitch.docs.json`
- **Guidance:** [ToggleSwitch on primer.style](https://primer.style/product/components/toggle-switch/)
