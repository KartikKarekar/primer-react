---
title: PageHeader
description: 'PageHeader shows the title of a page with its actions, description and navigation.'
category: components
status: beta
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=40002-2161
source: packages/react/src/PageHeader/PageHeader.tsx
package: '@primer/react'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# PageHeader

PageHeader shows the title of a page with its actions, description and navigation.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it at the top of a page or main section.

**Use something else:**

- For the bar at the top of the whole product, use Header.

## Anatomy

| Part            | Purpose                                                          |
| :-------------- | :--------------------------------------------------------------- |
| Context area    | Link to the parent page. Shown on narrow screens only by default |
| Title area      | The title, with optional visuals before and after                |
| Leading action  | Such as a back button                                            |
| Trailing action | A quiet action beside the title                                  |
| Actions         | The main page actions                                            |
| Description     | Extra details below the title                                    |
| Navigation      | Tabs for the page                                                |

## Variants

| Variant      | Meaning                                 |
| :----------- | :-------------------------------------- |
| Medium title | Most pages. This is the default         |
| Large title  | Titles written by users, such as issues |
| Subtitle     | When the page already has a title       |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| Applies to | Background                | Text                    |
| :--------- | :------------------------ | :---------------------- |
| All        | `bgColor-default` #FFFFFF | `fgColor-muted` #59636E |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                                                                                           |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `borderColor-default`                                                                                                                                                                                                            |
| Size and spacing  | `base-size-8`, `stack-gap-condensed`                                                                                                                                                                                             |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-lineHeight-medium`, `text-body-size-medium`, `text-title-lineHeight-large`, `text-title-lineHeight-medium`, `text-title-size-large`, `text-title-size-medium` |
| Border and shadow | `borderWidth-thin`                                                                                                                                                                                                               |

## Content and layout

**Do**

- On narrow screens, use the parent link instead of a back button
- On narrow screens, move the trailing action into a menu

## Accessibility

- The title is a level 2 heading by default. Change it to fit the page outline.
- Use the banner role on one header per page, and not inside the main region.
- Name each navigation region. Don't add one around UnderlineNav, which already is one.

## Platform mapping

### Figma and React names

| Figma property   | React prop                       |
| :--------------- | :------------------------------- |
| `hasContextArea` | Include `PageHeader.ContextArea` |
| `hasBorder?`     | `hasBorder`                      |
| `hasDescription` | Include `PageHeader.Description` |
| `hasNavigation`  | Include `PageHeader.Navigation`  |

### React

```tsx
import {Button, PageHeader} from '@primer/react'
```

```tsx
<PageHeader>
  <PageHeader.TitleArea>
    <PageHeader.Title as="h1">Pull requests</PageHeader.Title>
  </PageHeader.TitleArea>
  <PageHeader.Actions>
    <Button variant="primary">New pull request</Button>
  </PageHeader.Actions>
</PageHeader>
```

#### PageHeader props

| Prop         | Type                                                                                                                                                                          | Default | Description                                                                                                                                                                     |
| :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label` | `string`                                                                                                                                                                      | –       | A unique label for the rendered landmark.                                                                                                                                       |
| `className`  | `string`                                                                                                                                                                      | –       | Class name for custom styling.                                                                                                                                                  |
| `role`       | `'alert' \| 'alertdialog' \| 'application' \| 'article' \| 'banner' \| 'button' \| 'cell' \| 'checkbox' \| 'columnheader' \| 'combobox' \| 'complementary' \| 'contentinf...` | –       | The ARIA role to assign to the top-level node of this component.                                                                                                                |
| `as`         | `React.ElementType`                                                                                                                                                           | `'div'` | Change the root node to another HTML element or custom component.                                                                                                               |
| `hasBorder`  | `boolean`                                                                                                                                                                     | –       | Whether to render a border below the PageHeader. The border is not rendered if the PageHeader has a `PageHeader.Navigation` child that is not hidden at the current breakpoint. |

#### PageHeader.ContextArea props

| Prop        | Type                                  | Default                                      | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –                                            | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `{narrow: false, regular: true, wide: true}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.ParentLink props

| Prop         | Type                                  | Default                                      | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :----------- | :------------------------------------ | :------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label` | `string`                              | –                                            | A label for the link.                                                                                                                                                                                                                                                                                                                                                        |
| `className`  | `string`                              | –                                            | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `href`       | `string`                              | –                                            | The URL to link to.                                                                                                                                                                                                                                                                                                                                                          |
| `hidden`     | `boolean \| ResponsiveValue<boolean>` | `{narrow: false, regular: true, wide: true}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |
| `as`         | `React.ElementType`                   | `'a'`                                        | Change the root node to another HTML element or custom component.                                                                                                                                                                                                                                                                                                            |

#### PageHeader.ContextBar props

| Prop        | Type                                  | Default                                      | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –                                            | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `{narrow: false, regular: true, wide: true}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.ContextAreaActions props

| Prop        | Type                                  | Default                                      | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –                                            | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `{narrow: false, regular: true, wide: true}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.TitleArea props

| Prop        | Type                                                                                      | Default    | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :---------------------------------------------------------------------------------------- | :--------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                                                                                  | –          | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>`                                                     | `false`    | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |
| `variant`   | `'subtitle' \| 'medium' \| 'large' \| ResponsiveValue<'subtitle' \| 'medium' \| 'large'>` | `'medium'` | The title size. `'medium'` is the most common page title size and suits static titles in most situations. Use `'large'` for user-generated content such as issues, pull requests, or discussions. Use `'subtitle'` when a `PageHeader.Title` is already present in the page, such as in a `SplitPageLayout`.                                                                 |

#### PageHeader.LeadingAction props

| Prop        | Type                                  | Default                                       | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :-------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –                                             | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `{narrow: true, regular: false, wide: false}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.LeadingVisual props

| Prop        | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.Title props

| Prop        | Type                                           | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :--------------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                                       | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>`          | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |
| `as`        | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h2'`  | Heading level to render. Standard heading attributes are forwarded to the rendered heading.                                                                                                                                                                                                                                                                                  |

#### PageHeader.TrailingVisual props

| Prop        | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.TrailingAction props

| Prop        | Type                                  | Default                                       | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :-------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –                                             | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `{narrow: true, regular: false, wide: false}` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.Actions props

| Prop        | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.Breadcrumbs props

| Prop        | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.Description props

| Prop        | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`    | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

#### PageHeader.Navigation props

| Prop              | Type                                  | Default | Description                                                                                                                                                                                                                                                                                                                                                                  |
| :---------------- | :------------------------------------ | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`      | `string`                              | –       | The `aria-label` for the navigation. Only applied when it is rendered as a `nav` element.                                                                                                                                                                                                                                                                                    |
| `aria-labelledby` | `string`                              | –       | The `aria-labelledby` for the navigation. Only applied when it is rendered as a `nav` element.                                                                                                                                                                                                                                                                               |
| `as`              | `'nav' \| 'div'`                      | `'div'` | The HTML element used to render the navigation.                                                                                                                                                                                                                                                                                                                              |
| `className`       | `string`                              | –       | Class name for custom styling.                                                                                                                                                                                                                                                                                                                                               |
| `hidden`          | `boolean \| ResponsiveValue<boolean>` | `false` | Whether the content is hidden. Accepts a responsive value to hide it at specific viewport widths. `PageHeader.ContextArea`, `PageHeader.ContextBar`, `PageHeader.ContextAreaActions`, and `PageHeader.ParentLink` are hidden on regular and wide viewports by default. `PageHeader.LeadingAction` and `PageHeader.TrailingAction` are hidden on narrow viewports by default. |

## Related components

- [Heading](Heading.md)
- [UnderlineNav](UnderlineNav.md)
- [Breadcrumbs](Breadcrumbs.md)
- [PageLayout](PageLayout.md)

## Sources

- **Figma:** Primer Web (Community), PageHeader `40002:2161`
- **Code:** `packages/react/src/PageHeader/PageHeader.tsx`, `packages/react/src/PageHeader/PageHeader.module.css`, `packages/react/src/PageHeader/PageHeader.figma.tsx`, `packages/react/src/PageHeader/PageHeader.docs.json`
- **Guidance:** [PageHeader on primer.style](https://primer.style/product/components/page-header/)
