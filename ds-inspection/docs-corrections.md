# Corrections for primer.style

_Ready to send to Primer's team. Not sent. Pages were read on 2026-12-24, so check each one again before sending._

| Page                 | It says                                 | It should say                                             | Why                                                                      |
| :------------------- | :-------------------------------------- | :-------------------------------------------------------- | :----------------------------------------------------------------------- |
| Button, guidelines   | "we use the secondary variant"          | Add: in code this variant is called `default`             | `variant="secondary"` doesn't exist on Button                            |
| SegmentedControl     | `leadingIcon={EyeIcon}` in the examples | `leadingVisual={EyeIcon}`                                 | The same page marks `leadingIcon` as deprecated                          |
| StateLabel           | `variant="small"` in the examples       | `size="small"`                                            | The same page marks `variant` as deprecated                              |
| Banner               | "Dismissable" and "Dismissible"         | "Dismissible" everywhere                                  | One spelling. The guidelines heading and the example names use the other |
| Degraded experiences | `fg.warning`, twice                     | `fgColor-attention`                                       | `fg.warning` doesn't exist. The color word is `attention`                |
| Token names          | `base-fontWeight-semibold`              | `base-text-weight-semibold`                               | The first is not in `@primer/primitives`                                 |
| Token names          | `text-codeInline-fontSize`              | `text-codeInline-size`                                    | The first is not in `@primer/primitives`                                 |
| Token names          | `control-danger-borderColor-rest`       | For example `button-danger-borderColor-rest`              | The first is not in `@primer/primitives`                                 |
| Token names          | `base-color-green-5`                    | A name that ships, or a note that it isn't a CSS variable | Not found in `@primer/primitives` CSS                                    |

The page's `brand-` examples belong to another package and were not checked.

## Fixed in this fork

- The prop naming guide showed a Banner `error` variant. It is now `critical`, the real one.
- Three SegmentedControl story examples used the deprecated `leadingIcon`. They now use `leadingVisual`.

## Props that break the naming guide

These change the public API, so they need Primer's team, a major version and a codemod. `known-prop-names.json` lists all of them.

| Now                | Suggested  | Where                                            |
| :----------------- | :--------- | :----------------------------------------------- |
| `variant` for size | `size`     | Heading, PageHeader.TitleArea, SelectPanel.Title |
| `isSelected`       | `selected` | Token                                            |
| `normal`           | `medium`   | KeybindingHint `size`                            |
