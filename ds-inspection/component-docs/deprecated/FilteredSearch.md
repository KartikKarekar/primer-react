---
title: FilteredSearch
description: 'FilteredSearch joins a filter menu and a search field.'
category: components
status: deprecated
source: packages/react/src/deprecated/FilteredSearch/FilteredSearch.tsx
package: '@primer/react/deprecated'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# FilteredSearch

FilteredSearch joins a filter menu and a search field.

> **Deprecated.** Build this with ActionMenu and TextInput. Don't use this component in new work.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to React are in [Platform mapping](#platform-mapping).

## Design tokens

Use the token, not the hex value. In CSS, write a token as `--token-name`.

### Tokens in the code

| Type              | Tokens                |
| :---------------- | :-------------------- |
| Border and shadow | `borderRadius-medium` |

## Accessibility

- Label the search field and the menu separately.

## Platform mapping

### React

```tsx
import {TextInput} from '@primer/react'
import {FilteredSearch} from '@primer/react/deprecated'
```

```tsx
<FilteredSearch>
  <TextInput aria-label="Search" />
</FilteredSearch>
```

#### FilteredSearch props

| Prop       | Type              | Default | Description                                                                      |
| :--------- | :---------------- | :------ | :------------------------------------------------------------------------------- |
| `children` | `React.ReactNode` | –       | FilteredSearch is expected to contain an `ActionMenu` followed by a `TextInput`. |

## Related components

- [TextInput](../TextInput.md)
- [ActionMenu](../ActionMenu.md)

## Sources

- **Code:** `packages/react/src/deprecated/FilteredSearch/FilteredSearch.tsx`, `packages/react/src/deprecated/FilteredSearch/FilteredSearch.module.css`, `packages/react/src/deprecated/FilteredSearch/FilteredSearch.docs.json`
- **Guidance:** no published Primer page for this version, so the advice here is based on the code
