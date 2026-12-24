---
title: Card
description: 'Card is a container that groups related content and actions.'
category: components
status: draft
source: packages/react/src/Card/Card.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Card

Card is a container that groups related content and actions.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to present one item, or a set of similar items, as a block.

**Use something else:**

- For data that people compare in rows and columns, use DataTable.

## Anatomy

| Part                | Purpose                                                     |
| :------------------ | :---------------------------------------------------------- |
| Icon or image       | Optional visual, decorative by default                      |
| Heading             | Names the card                                              |
| Description         | Short summary                                               |
| Metadata            | Extra details, such as counts or dates                      |
| Action              | One control in the top corner, usually an icon button       |
| Main link or button | The primary action. Its click area can cover the whole card |

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                 |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-muted`, `borderColor-accent-emphasis`, `borderColor-default`, `fgColor-default`, `fgColor-disabled`, `fgColor-muted`, `focus-outlineColor` |
| Size and spacing  | `base-size-16`, `base-size-32`, `base-size-4`, `stack-gap-condensed`, `stack-gap-normal`, `stack-padding-condensed`, `stack-padding-normal`, `stack-padding-spacious`  |
| Text              | `text-body-shorthand-medium`, `text-body-shorthand-small`, `text-body-size-medium`, `text-title-shorthand-small`                                                       |
| Border and shadow | `borderRadius-large`, `borderRadius-medium`, `borderWidth-thick`, `borderWidth-thin`, `shadow-resting-small`                                                           |

## Content and layout

**Do**

- Give every card a clear, distinct label
- Use one main action per card at most

**Don't**

- Make the card container itself clickable
- Put a button or link inside another one
- Extend the click area when people need to select the card's text

## Accessibility

- Standalone card: render it as a section with an accessible name. A heading provides the name automatically.
- Cards in a collection: put each in a list item, and don't use headings inside them.
- Name repeated controls after their card, such as "More options for Project Alpha".

## Platform mapping

### React

```tsx
import {Card} from '@primer/react/experimental'
```

```tsx
<Card>
  <Card.Heading>
    <Card.Link href="/primer">Primer</Card.Link>
  </Card.Heading>
  <Card.Description>GitHub's design system</Card.Description>
</Card>
```

#### Card props

| Prop           | Type                                                           | Default     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :------------- | :------------------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`     | `React.ReactNode`                                              | –           | **Required.** The contents of the card. Provide either direct `Card.*` subcomponents (for example `Card.Heading`, `Card.Description`, `Card.Metadata`) for the predefined layout or a custom wrapper for free-form composition. A custom wrapper fills the available card height, allowing a flex-column body with margin-top: auto on footer actions. Grid parents stretch cards by default; when cards are wrapped in list items, consumers must also make the cards fill those items. A card with no children will not render. |
| `className`    | `string`                                                       | –           | Optional className for the root element.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `padding`      | `'none' \| 'condensed' \| 'regular' \| 'spacious' \| 'normal'` | `'normal'`  | Internal padding: none (0px), condensed (8px), regular (16px), spacious (24px), normal (24px, or 16px in compact layout).                                                                                                                                                                                                                                                                                                                                                                                                         |
| `shadow`       | `boolean`                                                      | `true`      | Whether to show the Card shadow. Set to false for a bordered, shadowless card in dense dashboards.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `layout`       | `'default' \| 'compact'`                                       | `'default'` | Layout of the card. `compact` places the icon beside the content, removes its background container, and uses a smaller heading and tighter spacing.                                                                                                                                                                                                                                                                                                                                                                               |
| `borderRadius` | `'medium' \| 'large'`                                          | `'large'`   | Controls the border radius of the Card.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `as`           | `'div' \| 'section'`                                           | `'div'`     | The HTML element to render. Use `'section'` for **standalone** Cards (not inside a list of cards) so screen readers announce the Card as a labelled region. When `Card.Heading` is present, `aria-labelledby` is automatically wired. Use the default `'div'` when the Card is inside an `&lt;li>` of a list of cards.                                                                                                                                                                                                            |

#### Card.Icon props

| Prop         | Type                | Default | Description                                                                     |
| :----------- | :------------------ | :------ | :------------------------------------------------------------------------------ |
| `icon`       | `React.ElementType` | –       | **Required.** An Octicon or custom SVG icon to render                           |
| `aria-label` | `string`            | –       | Accessible label for the icon. When omitted, the icon is treated as decorative. |
| `className`  | `string`            | –       | CSS class for custom styling                                                    |

#### Card.Image props

| Prop  | Type     | Default | Description                                                                                   |
| :---- | :------- | :------ | :-------------------------------------------------------------------------------------------- |
| `src` | `string` | –       | **Required.** The image source URL                                                            |
| `alt` | `string` | `''`    | Alt text for accessibility. Defaults to an empty string, which marks the image as decorative. |

#### Card.Heading props

| Prop       | Type                                   | Default | Description                                                                                                                                          |
| :--------- | :------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`       | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h3'`  | The heading level to render. When the parent Card uses `as="section"`, the heading's `id` is automatically wired to the section's `aria-labelledby`. |
| `children` | `React.ReactNode`                      | –       | **Required.** The heading content.                                                                                                                   |

#### Card.Link props

| Prop              | Type              | Default | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :---------------- | :---------------- | :------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fullCardHitArea` | `boolean`         | `false` | Expand the link's hit area over the entire card, with card-wide hover and keyboard focus indicators. By default, only the link itself is clickable and receives a focus ring.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `href`            | `string`          | –       | **Required.** Navigation destination. Place Card.Link inside Card.Heading. The native link supplies keyboard activation, modifier-click, and browser context menus. Set fullCardHitArea to extend its hit area over the card; use only one expanded Card.Link or Card.Button per card. Do not nest interactive controls inside the link. Secondary native controls can be placed in Card.Action, Card.Metadata, or custom headers and footers; Card layers them above the expanded hit area. When fullCardHitArea is enabled, keep wrappers between the link and Card unpositioned, and note that other card text cannot be selected with a pointer. Leave fullCardHitArea disabled when text selection is needed. |
| `children`        | `React.ReactNode` | –       | **Required.** Descriptive link text, used as the accessible name rather than the entire card contents. Accepts native anchor attributes and forwards its ref to the anchor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

#### Card.Button props

| Prop              | Type                              | Default    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| :---------------- | :-------------------------------- | :--------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fullCardHitArea` | `boolean`                         | `false`    | Expand the button's hit area over the entire card, with card-wide hover and keyboard focus indicators. By default, only the button itself is clickable and receives a focus ring.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `children`        | `React.ReactNode`                 | –          | **Required.** Descriptive action text. Place Card.Button inside Card.Heading for an action that does not navigate. The native button supplies Enter/Space activation and disabled behavior. Consumers provide the accessible name and onClick handler. Set fullCardHitArea for a whole-card action; use only one expanded Card.Link or Card.Button per card. Put secondary controls outside the button, in Card.Action, Card.Metadata, or custom headers and footers. When fullCardHitArea is enabled, keep wrappers between the button and Card unpositioned. Accepts native button attributes and forwards its ref to the button. |
| `type`            | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type. Defaults to button to avoid accidentally submitting a surrounding form.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `disabled`        | `boolean`                         | –          | Disables the button, including its expanded hit area when fullCardHitArea is enabled, and removes it from the tab order. Secondary controls remain independent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

#### Card.Description props

| Prop       | Type              | Default | Description                                                                         |
| :--------- | :---------------- | :------ | :---------------------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | **Required.** Card description. Rendered as a `&lt;p>`, so keep it to flowing text. |

#### Card.Action props

| Prop       | Type              | Default | Description                                                             |
| :--------- | :---------------- | :------ | :---------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | **Required.** Interactive control for the top-right corner of the card. |

#### Card.Metadata props

| Prop       | Type              | Default | Description                                                                                                    |
| :--------- | :---------------- | :------ | :------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | **Required.** Metadata row at the bottom of the card. Any content works: text, icons, a `Label`, an `Octicon`. |

## Design and code differences

- It has no component of its own in Primer Web (Community).

## Related components

- [Blankslate](Blankslate.md)
- [DataTable](DataTable.md)
- [Stack](Stack.md)

## Sources

- **Code:** `packages/react/src/Card/Card.tsx`, `packages/react/src/Card/Card.module.css`, `packages/react/src/Card/Card.docs.json`
- **Guidance:** [Card on primer.style](https://primer.style/product/components/card/)
