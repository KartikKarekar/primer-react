---
title: Blankslate
description: 'Blankslate fills an empty area and tells people why content is missing.'
category: components
status: draft
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=4398-2383
source: packages/react/src/Blankslate/Blankslate.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# Blankslate

Blankslate fills an empty area and tells people why content is missing.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it when a list, table or page has nothing to show yet.
- Use it to introduce a feature the first time someone sees it.

## Anatomy

| Part             | Purpose                                    |
| :--------------- | :----------------------------------------- |
| Visual           | Optional icon or illustration              |
| Heading          | Says what is missing, or welcomes the user |
| Description      | Explains the feature or what to do next    |
| Primary action   | The main next step                         |
| Secondary action | A link to learn more                       |

## Options in the design

| Option | Values               | Default |
| :----- | :------------------- | :------ |
| Size   | small, medium, large | medium  |

### Sizes

| Size   | Height         | Side padding | Corner radius | Text size |
| :----- | :------------- | :----------- | :------------ | :-------- |
| medium | 264px to 360px | 32px to 40px | 6px           | 20px      |
| large  | 288px to 384px | 32px to 40px | 6px           | 32px      |
| small  | 232px to 336px | 20px to 28px | 6px           | 16px      |

Measured in Figma. A range means the value depends on the other options.

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Background                | Text                      |
| :--------- | :------------------------ | :------------------------ |
| All        | `bgColor-default` #FFFFFF | `fgColor-default` #1F2328 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                       |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-default`, `fgColor-muted`                                                                                                                                       |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-20`, `base-size-24`, `base-size-28`, `base-size-32`, `base-size-4`, `base-size-40`, `base-size-44`, `base-size-8`, `base-size-80` |
| Text              | `text-body-shorthand-large`, `text-body-shorthand-medium`, `text-title-shorthand-large`, `text-title-shorthand-medium`, `text-title-shorthand-small`                         |
| Border and shadow | `borderRadius-medium`, `borderWidth-thin`                                                                                                                                    |

## Content and layout

**Do**

- Explain the feature, not only that it is empty
- Use simple, non-technical language for first-time users

## Accessibility

- Use a heading level that fits the page outline.
- Text and spacing shrink automatically in a narrow container.

## Platform mapping

### Figma and React names

| Figma property     | React prop                         |
| :----------------- | :--------------------------------- |
| `secondaryAction?` | Content or a part of the component |
| `border`           | `border`                           |
| `size`             | `size`                             |
| `spacious`         | `spacious`                         |

Figma properties with no direct prop: `primaryAction?`.

### React

```tsx
import {Blankslate} from '@primer/react/experimental'
```

```tsx
<Blankslate>
  <Blankslate.Heading>Welcome to the wiki</Blankslate.Heading>
  <Blankslate.Description>Wikis are a place to document your project.</Blankslate.Description>
  <Blankslate.PrimaryAction href="#">Create the first page</Blankslate.PrimaryAction>
</Blankslate>
```

#### Blankslate props

| Prop        | Type                             | Default    | Description                                                         |
| :---------- | :------------------------------- | :--------- | :------------------------------------------------------------------ |
| `border`    | `boolean`                        | –          | Add a border around this component                                  |
| `narrow`    | `boolean`                        | –          | Constrain the maximum width of this component                       |
| `spacious`  | `boolean`                        | –          | Increase the padding of this component                              |
| `className` | `string`                         | –          | Class name(s) for custom styling, applied to the blankslate element |
| `size`      | `'small' \| 'medium' \| 'large'` | `'medium'` | Specify the size of this component                                  |

#### Blankslate.Heading props

| Prop | Type                                           | Default | Description                 |
| :--- | :--------------------------------------------- | :------ | :-------------------------- |
| `as` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h2'`  | The heading level to render |

#### Blankslate.PrimaryAction props

| Prop   | Type     | Default | Description                                                                           |
| :----- | :------- | :------ | :------------------------------------------------------------------------------------ |
| `href` | `string` | –       | Destination for the action. If defined, will render as an anchor instead of a button. |

#### Blankslate.DefaultAction props

| Prop   | Type     | Default | Description                                                                           |
| :----- | :------- | :------ | :------------------------------------------------------------------------------------ |
| `href` | `string` | –       | Destination for the action. If defined, will render as an anchor instead of a button. |

#### Blankslate.Link props

| Prop   | Type     | Default | Description                            |
| :----- | :------- | :------ | :------------------------------------- |
| `href` | `string` | –       | **Required.** Destination for the link |

#### Blankslate.SecondaryAction props

| Prop   | Type     | Default | Description                            |
| :----- | :------- | :------ | :------------------------------------- |
| `href` | `string` | –       | **Required.** Destination for the link |

No props are documented for `Blankslate.Visual`, `Blankslate.Description`, `Blankslate.Actions`.

## Related components

- [Banner](Banner.md)
- [DataTable](DataTable.md)

## Sources

- **Figma:** Primer Web (Community), Blankslate `4398:2383`
- **Code:** `packages/react/src/Blankslate/Blankslate.tsx`, `packages/react/src/Blankslate/Blankslate.module.css`, `packages/react/src/Blankslate/Blankslate.figma.tsx`, `packages/react/src/Blankslate/Blankslate.docs.json`
- **Guidance:** [Blankslate on primer.style](https://primer.style/product/components/blankslate/)
