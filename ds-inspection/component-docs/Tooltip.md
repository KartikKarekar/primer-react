---
title: Tooltip
description: 'Tooltip shows a short label or description when people hover over or focus on a control.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=25702-1394
source: packages/react/src/TooltipV2/Tooltip.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Tooltip

Tooltip shows a short label or description when people hover over or focus on a control.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it mainly to show the name of an icon button. IconButton does this automatically.

**Use something else:**

- For anything essential, show the text on the page.
- For more than a sentence, use Dialog or Details.

## Variants

| Variant     | Meaning                                              |
| :---------- | :--------------------------------------------------- |
| Description | Adds to the control's own label. This is the default |
| Label       | Is the control's only name                           |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Background                 | Text                         |
| :--------- | :------------------------- | :--------------------------- |
| All        | `bgColor-emphasis` #25292E | `fgColor-onEmphasis` #FFFFFF |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                        |
| :---------------- | :------------------------------------------------------------------------------------------------------------ |
| Color             | `tooltip-bgColor`, `tooltip-fgColor`                                                                          |
| Size and spacing  | `base-size-6`, `base-size-8`, `overlay-offset`, `overlay-padding-condensed`, `overlay-paddingBlock-condensed` |
| Text              | `text-body-shorthand-small`                                                                                   |
| Border and shadow | `borderRadius-medium`                                                                                         |

## Content and layout

**Do**

- Keep the text short

**Don't**

- Repeat text that is already visible
- Put it on plain text or a disabled control
- Put links, lists or formatting inside it

## Accessibility

- Use it only on something people can activate, such as a button or link.
- It appears on focus and hover, stays while the pointer is over it, and closes with Escape.
- Don't use the label type on a control with a visible label.

## Platform mapping

### Figma and React names

| Figma property | React prop |
| :------------- | :--------- |
| `text`         | `text`     |

### React

```tsx
import {Button, Tooltip} from '@primer/react'
```

```tsx
<Tooltip text="Opens in a new tab">
  <Button>View report</Button>
</Tooltip>
```

#### Tooltip props

| Prop             | Type                            | Default         | Description                                                                                                                                                                                                                                                                                                               |
| :--------------- | :------------------------------ | :-------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `direction`      | `TooltipDirection`              | `'s'`           | Preferred placement relative to the trigger.                                                                                                                                                                                                                                                                              |
| `text`           | `string`                        | –               | **Required.** Use `&lt;Tooltip text="…">` for plain text around one interactive child. The ref goes to the trigger; other DOM props go to the `span` popup. Without text or a shortcut, the tooltip does not open or label or describe its trigger. Use parts for shared triggers, custom content, or open-state control. |
| `type`           | `'label' \| 'description'`      | `'description'` | Whether the tooltip labels the trigger or provides a supplementary description.                                                                                                                                                                                                                                           |
| `keybindingHint` | `string \| string[]`            | –               | Keyboard shortcut to display alongside the text. An array shows alternatives joined with "or".                                                                                                                                                                                                                            |
| `delay`          | `'short' \| 'medium' \| 'long'` | `'short'`       | Hover delay: 50 ms for `short`, 400 ms for `medium`, or 1200 ms for `long`.                                                                                                                                                                                                                                               |

#### Tooltip.Root props

| Prop           | Type                            | Default         | Description                                                                                                                                                                                                                                                   |
| :------------- | :------------------------------ | :-------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`     | `React.ReactNode`               | –               | **Required.** Provides state and context for one `Tooltip.Trigger` and one `Tooltip.Popup`. Renders no DOM element and takes no `as`, `render`, or `ref`. Parts may be nested inside other components.                                                        |
| `type`         | `'label' \| 'description'`      | `'description'` | Uses the popup as the trigger's accessible label or supplementary description.                                                                                                                                                                                |
| `id`           | `string`                        | –               | Sets the ID used to associate the parts after mount. Defaults to a generated ID unless supplied by `Tooltip.Popup`.                                                                                                                                           |
| `delay`        | `'short' \| 'medium' \| 'long'` | `'short'`       | Delay before opening on hover: 50 ms for `short`, 400 ms for `medium`, or 1200 ms for `long`.                                                                                                                                                                 |
| `disabled`     | `boolean`                       | `false`         | Hides the popup and prevents opening without disabling the trigger or removing its accessible label or description.                                                                                                                                           |
| `open`         | `boolean`                       | –               | Controls whether the popup is open. The popup stays hidden while disabled or empty.                                                                                                                                                                           |
| `defaultOpen`  | `boolean`                       | `false`         | Initial open state when uncontrolled.                                                                                                                                                                                                                         |
| `onOpenChange` | `TooltipOpenChangeHandler`      | –               | Receives `{open, reason, event, cancel}` for cancelable transitions (`trigger-hover`, `trigger-focus`, `popup-hover`, `escape`, `touch-end`) and `{open: false, reason, event?}` without `cancel` when native `light-dismiss` or `disabled` closes the popup. |

#### Tooltip.Trigger props

| Prop       | Type                                                                                                                                                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                          |
| :--------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`      | `Ref & (HTMLButtonElement extends NonNullable<NoInfer<Ref["current"]>> ? unknown : never)`                                                                            | –       | Reference to the element                                                                                                                                                                                                                                                                                                                                                             |
| `children` | `React.ReactNode`                                                                                                                                                     | –       | Content for the trigger, a `button` with `type="button"` by default. Props and ref go to that element, along with focus and hover behavior. A nonempty popup supplies `aria-describedby` or `aria-labelledby`; the trigger exposes `data-open` while open.                                                                                                                           |
| `as`       | `React.ElementType extends As ? never : As`                                                                                                                           | –       | Render the part as a different element or component. Cannot be combined with `render`. A non-default target type needs a defined `as` value; otherwise the default element renders. Custom targets cannot require their own `as` or `render` props. A value typed as `React.ElementType` must be narrowed to a specific target.                                                      |
| `render`   | `ReactElement<any, string \| JSXElementConstructor<any>> \| ((props: PropsWithRef<RenderProps, DefaultElement>, state: State) => ReactElement<any, string \| JSXE...` | –       | Replace the default element with a custom element or render function receiving merged props and state. The part's native props and ref are typed for its default element. For a different target, set target-specific handlers and refs on the supplied element. Cannot be combined with `as`. Refs on the supplied element must be object or callback refs, not legacy string refs. |

#### Tooltip.Popup props

| Prop             | Type                                                                                                                                                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                          |
| :--------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`            | `Ref & (HTMLSpanElement extends NonNullable<NoInfer<Ref["current"]>> ? unknown : never)`                                                                              | –       | Reference to the element                                                                                                                                                                                                                                                                                                                                                             |
| `children`       | `React.ReactNode`                                                                                                                                                     | –       | Non-interactive tooltip content. Defaults to a `span` with `aria-hidden`, and `role="tooltip"` for descriptions. Empty or whitespace-only content without a shortcut neither opens nor labels or describes the trigger.                                                                                                                                                              |
| `as`             | `React.ElementType extends As ? never : As`                                                                                                                           | –       | Render the part as a different element or component. Cannot be combined with `render`. A non-default target type needs a defined `as` value; otherwise the default element renders. Custom targets cannot require their own `as` or `render` props. A value typed as `React.ElementType` must be narrowed to a specific target.                                                      |
| `render`         | `ReactElement<any, string \| JSXElementConstructor<any>> \| ((props: PropsWithRef<RenderProps, DefaultElement>, state: State) => ReactElement<any, string \| JSXE...` | –       | Replace the default element with a custom element or render function receiving merged props and state. The part's native props and ref are typed for its default element. For a different target, set target-specific handlers and refs on the supplied element. Cannot be combined with `as`. Refs on the supplied element must be object or callback refs, not legacy string refs. |
| `id`             | `string`                                                                                                                                                              | –       | Overrides the generated accessible content ID when `Tooltip.Root` has no explicit ID. With a shortcut, the ID may be on an inner element.                                                                                                                                                                                                                                            |
| `direction`      | `TooltipDirection`                                                                                                                                                    | `'s'`   | Preferred placement relative to the trigger. `data-direction` reflects the resolved placement; `data-open` is present while open.                                                                                                                                                                                                                                                    |
| `keybindingHint` | `string \| string[]`                                                                                                                                                  | –       | Shows a keyboard shortcut alongside the popup content. Multiple shortcuts are combined with "or".                                                                                                                                                                                                                                                                                    |

## Related components

- [IconButton](IconButton.md)
- [Popover](Popover.md)

## Sources

- **Figma:** Primer Web (Community), Tooltip `25702:1394`
- **Code:** `packages/react/src/TooltipV2/Tooltip.tsx`, `packages/react/src/TooltipV2/Tooltip.module.css`, `packages/react/src/TooltipV2/Tooltip.figma.tsx`, `packages/react/src/TooltipV2/Tooltip.docs.json`
- **Guidance:** [Tooltip on primer.style](https://primer.style/product/components/tooltip/)
