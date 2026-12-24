---
title: SegmentedControl
description: 'SegmentedControl lets people pick one of a few related options, and applies it at once.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=16122-79604
source: packages/react/src/SegmentedControl/SegmentedControl.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# SegmentedControl

SegmentedControl lets people pick one of a few related options, and applies it at once.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to switch how content is shown, sorted or filtered.

**Use something else:**

- If the choice changes the URL, use UnderlineNav.
- For a choice saved with a form, or more options, use RadioGroup or ActionMenu.

## Anatomy

| Part    | Purpose                                |
| :------ | :------------------------------------- |
| Segment | One option, with text, an icon or both |

## Options in the design

| Option | Values        | Default |
| :----- | :------------ | :------ |
| Items  | 2, 3, 4, 5, 6 | 2       |
| Size   | medium, small | medium  |

### Sizes

| Size   | Height | Corner radius | Text size |
| :----- | :----- | :------------ | :-------- |
| medium | 32px   | 6px           | 14px      |
| small  | 28px   | 6px           | 12px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Icononly | Background                          | Border                        | Text                      |
| :------- | :---------------------------------- | :---------------------------- | :------------------------ |
| false    | `controlTrack-bgColor-rest` #E6EAEF | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |
| true     | `controlTrack-bgColor-rest` #E6EAEF | `borderColor-default` #D1D9E0 | –                         |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                                                                                                                                    |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-muted`, `borderColor-default`, `button-invisible-bgColor-hover`, `controlKnob-bgColor-rest`, `controlKnob-borderColor-rest`, `controlTrack-bgColor-active`, `controlTrack-bgColor-hover`, `controlTrack-bgColor-rest`, `controlTrack-borderColor-rest`, `fgColor-accent`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-2`, `base-size-4`, `base-size-8`                                                                                                                                                                                                                                                                               |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`                                                                                                                                                                                                                                   |
| Border and shadow | `borderRadius-large`, `borderRadius-medium`, `borderWidth-thin`                                                                                                                                                                                                                                                                           |
| Motion            | `base-duration-200`, `base-easing-easeInOut`                                                                                                                                                                                                                                                                                              |

## Content and layout

**Do**

- Use 2 to 5 text segments, or up to 6 icon segments
- Label segments with nouns or short phrases
- On narrow screens, show icons only or switch to a menu

**Don't**

- Mix icon-only and text-only segments
- Change an icon to show that it is selected

## Accessibility

- Give the group an accessible name, visible or not.
- Each segment is a tab stop, and Enter or Space selects it. Arrow keys do nothing.
- Icon-only segments need an accessible name.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `size`         | `size`     |

Figma properties with no direct prop: `(unnamed)`, `iconOnly?`.

### React

```tsx
import {SegmentedControl} from '@primer/react'
```

```tsx
<SegmentedControl aria-label="File view">
  <SegmentedControl.Button defaultSelected>Preview</SegmentedControl.Button>
  <SegmentedControl.Button>Raw</SegmentedControl.Button>
</SegmentedControl>
```

#### SegmentedControl props

| Prop               | Type                                                                                                                             | Default     | Description                                                                              |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------------------- |
| `aria-label`       | `string`                                                                                                                         | –           | Accessible name for the control. Prefer `aria-labelledby` when there is a visible label. |
| `aria-labelledby`  | `string`                                                                                                                         | –           | The id of the visible label element that names the control                               |
| `aria-describedby` | `string`                                                                                                                         | –           | The id of an element that describes the control                                          |
| `fullWidth`        | `boolean \| ResponsiveValue<boolean>`                                                                                            | –           | Whether the control fills the width of its parent                                        |
| `onChange`         | `(selectedIndex: number) => void`                                                                                                | –           | The handler that gets called when a segment is selected                                  |
| `variant`          | `'default' \| 'subtle' \| Partial<Record<"narrow" \| "regular" \| "wide", 'hideLabels' \| 'dropdown' \| 'default' \| 'subtle'>>` | `'default'` | Configure the control's visual treatment or responsive behavior in tight spaces.         |
| `size`             | `'small' \| 'medium'`                                                                                                            | –           | The size of the buttons                                                                  |
| `className`        | `string`                                                                                                                         | –           | Class name(s) for custom styling.                                                        |

#### SegmentedControl.Button props

| Prop              | Type                                                                                     | Default | Description                                                                                                                                                     |
| :---------------- | :--------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`        | `string`                                                                                 | –       | **Required.** The visible label rendered in the button                                                                                                          |
| `leadingVisual`   | `React.FunctionComponent<React.PropsWithChildren<IconProps>> \| React.ReactElement<any>` | –       | The leading visual comes before item label                                                                                                                      |
| `leadingIcon`     | `React.FunctionComponent<React.PropsWithChildren<IconProps>> \| React.ReactElement<any>` | –       | **Deprecated.** The leading icon comes before item label                                                                                                        |
| `selected`        | `boolean`                                                                                | –       | Whether the segment is selected. This is used for controlled `SegmentedControls`, and needs to be updated using the `onChange` handler on `SegmentedControl`.   |
| `defaultSelected` | `boolean`                                                                                | –       | Whether the segment is selected. This is used for uncontrolled `SegmentedControls` to pick one `SegmentedControlButton` that is selected on the initial render. |
| `count`           | `number \| string`                                                                       | –       | Optional counter to display on the right side of the button                                                                                                     |
| `disabled`        | `boolean`                                                                                | –       | Applies `aria-disabled` to the button. This will disable certain functionality, such as `onClick` events.                                                       |

#### SegmentedControl.IconButton props

| Prop               | Type                                                                                     | Default | Description                                                                                                                                                 |
| :----------------- | :--------------------------------------------------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`       | `string`                                                                                 | –       | **Required.** Accessible label for the button. It is also shown in the tooltip unless `description` is set.                                                 |
| `icon`             | `React.FunctionComponent<React.PropsWithChildren<IconProps>> \| React.ReactElement<any>` | –       | **Required.** The icon that represents the segmented control item                                                                                           |
| `selected`         | `boolean`                                                                                | –       | Whether the segment is selected. This is used for controlled SegmentedControls, and needs to be updated using the onChange handler on SegmentedControl.     |
| `defaultSelected`  | `boolean`                                                                                | –       | Whether the segment is selected. This is used for uncontrolled SegmentedControls to pick one SegmentedControlButton that is selected on the initial render. |
| `tooltipDirection` | `TooltipDirection`                                                                       | `'s'`   | The direction for the tooltip.                                                                                                                              |
| `description`      | `string`                                                                                 | –       | Supplementary description that renders inside tooltip in place of the label.                                                                                |
| `disabled`         | `boolean`                                                                                | –       | Whether the button is disabled.                                                                                                                             |

#### SegmentedControl.Divider props

| Prop        | Type                  | Default | Description                                   |
| :---------- | :-------------------- | :------ | :-------------------------------------------- |
| `className` | `string`              | –       | Class name(s) for custom styling.             |
| `style`     | `React.CSSProperties` | –       | Inline styles applied to the divider element. |

#### SegmentedControl.Action props

| Prop       | Type          | Default | Description                                                     |
| :--------- | :------------ | :------ | :-------------------------------------------------------------- |
| `label`    | `string`      | –       | **Required.** Accessible label for the action icon button.      |
| `icon`     | `ElementType` | –       | **Required.** The icon rendered by the action button.           |
| `onClick`  | `() => void`  | –       | The handler that gets called when the action button is clicked. |
| `disabled` | `boolean`     | –       | Whether the action is disabled.                                 |
| `loading`  | `boolean`     | –       | Whether the action is in a loading state.                       |

## Related components

- [UnderlineNav](UnderlineNav.md)
- [RadioGroup](RadioGroup.md)
- [ActionMenu](ActionMenu.md)
- [ButtonGroup](ButtonGroup.md)

## Sources

- **Figma:** Primer Web (Community), SegmentedControl `16122:79604`
- **Code:** `packages/react/src/SegmentedControl/SegmentedControl.tsx`, `packages/react/src/SegmentedControl/SegmentedControl.module.css`, `packages/react/src/SegmentedControl/SegmentedControl.figma.tsx`, `packages/react/src/SegmentedControl/SegmentedControl.docs.json`
- **Guidance:** [SegmentedControl on primer.style](https://primer.style/product/components/segmented-control/)
