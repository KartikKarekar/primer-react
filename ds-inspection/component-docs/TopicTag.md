---
title: TopicTag
description: 'TopicTag links to a topic, such as the subject of a repository.'
category: components
status: draft
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=18959-64965
source: packages/react/src/TopicTag/TopicTag.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# TopicTag

TopicTag links to a topic, such as the subject of a repository.

> **Draft.** This component is experimental and may change.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it for topics people can browse.

**Use something else:**

- For metadata that isn't a link, use Label.

## States

| State | What it means          |
| :---- | :--------------------- |
| Rest  | Ready to use           |
| Hover | The pointer is over it |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

| State | Background                        | Text                         |
| :---- | :-------------------------------- | :--------------------------- |
| rest  | `bgColor-accent-muted` #DDF4FF    | `fgColor-accent` #0969DA     |
| hover | `bgColor-accent-emphasis` #0969DA | `fgColor-onEmphasis` #FFFFFF |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                            |
| :---------------- | :---------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-accent-emphasis`, `bgColor-accent-muted`, `fgColor-accent`, `fgColor-onEmphasis`, `topicTag-borderColor` |
| Size and spacing  | `base-size-12`, `base-size-2`                                                                                     |
| Text              | `base-text-weight-semibold`, `text-body-lineHeight-small`, `text-body-size-small`                                 |
| Border and shadow | `borderRadius-full`, `borderWidth-thin`                                                                           |

## Content and layout

**Do**

- Put several together in a group

## Accessibility

- It is a link by default, so it needs somewhere to go.

## Platform mapping

### Figma and React names

| Figma property | React prop       |
| :------------- | :--------------- |
| `state`        | Mostly automatic |

Figma properties with no direct prop: `text`.

### React

```tsx
import {TopicTag} from '@primer/react/experimental'
```

```tsx
<TopicTag href="/topics/react">react</TopicTag>
```

#### TopicTag props

| Prop        | Type          | Default | Description                                                       |
| :---------- | :------------ | :------ | :---------------------------------------------------------------- |
| `as`        | `ElementType` | `'a'`   | The HTML element or React component to render as the root element |
| `className` | `string`      | –       | Provide a class name for styling on the outermost element         |

#### TopicTag.Group props

| Prop        | Type     | Default | Description                                               |
| :---------- | :------- | :------ | :-------------------------------------------------------- |
| `className` | `string` | –       | Provide a class name for styling on the outermost element |

## Design and code differences

- It has no Code Connect file, so the names above are matched by hand.

## Related components

- [Label](Label.md)
- [IssueLabel](IssueLabel.md)
- [Token](Token.md)

## Sources

- **Figma:** Primer Web (Community), TopicTag `18959:64965`
- **Code:** `packages/react/src/TopicTag/TopicTag.tsx`, `packages/react/src/TopicTag/TopicTag.module.css`, `packages/react/src/TopicTag/TopicTag.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
