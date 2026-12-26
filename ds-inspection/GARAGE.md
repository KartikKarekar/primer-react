# GARAGE.md: Primer (Product UI)

Checked in: 2026-12-23 (short intake for Station 1) · Access checked again: 2026-12-24 (Station 4)

## Vehicle

- System: Primer, GitHub's public design system, inspected as a course exercise (not by its own team)
- Reason for service: learn how the token foundations line up across Figma, code and docs

## Assets

- Code: this repo, `@primer/react` 38.50.0, commit 4dca8fd23
- Tokens: `@primer/primitives` 11.5.1, installed in `node_modules`
- Design: [Primer Web (Community)](https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/) and [Octicons (Community)](https://www.figma.com/design/oGJIEvTl1ymH7DqOCZ3lmx/)
- Docs: https://primer.style/product

## Evidence access map

| Asset               | Access  | Verified how                                                                                                                            |
| ------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Code and tokens     | live    | Read from the local clone and installed package                                                                                         |
| Primer Web (Figma)  | live    | Variables and styles exported through the Figma connector; on 2026-12-24 every component property read through the Figma console bridge |
| Octicons (Figma)    | partial | Page list only                                                                                                                          |
| Base colors (Figma) | partial | 533 read through the links in Primer Web. The older Primer Primitives file is reported as deprecated by the user; not opened            |
| Docs                | live    | 16 public pages read; 14 more searched for the missing color names                                                                      |

## Vocabulary

| Course term         | Primer term         |
| ------------------- | ------------------- |
| Tier 1, definitions | base                |
| Tier 2, usage       | functional          |
| Tier 3, component   | component / pattern |

## Scope & frame

- Stations so far: 1 (2026-12-23, deepened on tokens), 4 and 6 (2026-12-24), 9 and 10 (2026-12-25) · Skipped for now by the owner: 7 and 8 · Scoring frame: platform-scale public system
- The Figma file is a community copy. GitHub's internal library may be newer.
