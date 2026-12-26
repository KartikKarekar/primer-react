# Earthy Light

A light theme for Primer React. It has the same two layers as the Figma files:

| File        | What it holds                                             | In Figma                                       |
| :---------- | :-------------------------------------------------------- | :--------------------------------------------- |
| `base.css`  | The real values: colors, fonts, text sizes and corners    | The "Earthy Light - Base Tokens" library       |
| `theme.css` | Primer's variables, each pointing to a base value         | The "Earthy Light" mode in the Primer Web file |
| `fonts.css` | Loads Tiro Devanagari Marathi and Mukta from Google Fonts | –                                              |
| `index.css` | Imports `base.css` and `theme.css`                        | –                                              |

## Use it

Import Primer's own CSS first, then the theme:

```css
@import '@primer/primitives/dist/css/primitives.css';
@import '@primer/primitives/dist/css/functional/themes/light.css';
@import '@primer/react/themes/earthy-light/fonts.css';
@import '@primer/react/themes/earthy-light.css';
```

Then turn it on:

```jsx
<ThemeProvider colorMode="day" dayScheme="earthy_light">
```

Dialogs and menus can render outside `ThemeProvider`, so also set `data-color-mode="light"` and `data-light-theme="earthy_light"` on the `<html>` element.

## Change it

- To change a color, font, text size or corner, edit `base.css`. Everything that uses it follows.
- See-through colors, in the `alpha` group, and the `state` shades are separate values. Update them when you change the color they come from.
- Shadow sizes are in `theme.css`, because Figma also keeps them outside the base library.
- Make the same change in the Figma library, so the two stay the same.
- `Heading` without a variant and `PageHeader.Title` get the heading font from a rule at the end of `theme.css`, because Primer gives them only a size.

Use it as a light theme only. It has no dark version, so prefer `colorMode="day"` over `colorMode="auto"`.
