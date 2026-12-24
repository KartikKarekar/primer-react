---
title: DataTable
description: 'DataTable shows data in rows and columns. Each row is an item, and each column is a fact about it.'
category: components
status: alpha
figma: https://www.figma.com/design/ff0wNELMnZwlXjXGNhSjES/Primer-Web--Community-?node-id=28591-24975
source: packages/react/src/DataTable/DataTable.tsx
package: '@primer/react/experimental'
packageVersion: 38.50.0
lastUpdated: 2026-12-25
---

# DataTable

DataTable shows data in rows and columns. Each row is an item, and each column is a fact about it.

The sections up to [Accessibility](#accessibility) apply to any platform. Names specific to Figma or React are in [Platform mapping](#platform-mapping).

## When to use

- Use it to scan or compare many items.

**Use something else:**

- For content with headings, long text or many empty cells, use a list.
- For cells people edit, like a spreadsheet, use a data grid.

## Anatomy

| Part               | Purpose                                                          |
| :----------------- | :--------------------------------------------------------------- |
| Title and subtitle | Name and describe the table                                      |
| Table actions      | Buttons that act on the whole table                              |
| Column headers     | Name each column, and sort it if allowed                         |
| Rows and cells     | The data                                                         |
| Row actions        | In the last column. Show one at most, and put the rest in a menu |
| Pagination         | Splits a large set into pages                                    |

## Design tokens

Use the token, not the hex value. Hex values are for the light theme only. In CSS, write a token as `--token-name`.

### Colors in the design

**DataTable**

| Applies to | Text                    |
| :--------- | :---------------------- |
| All        | `fgColor-muted` #59636E |

**DataTable/Header**

| Subtitle | Actions | Filter | Text                      |
| :------- | :------ | :----- | :------------------------ |
| false    | false   | false  | `fgColor-default` #1F2328 |
| true     | false   | false  | `fgColor-default` #1F2328 |
| true     | true    | false  | `fgColor-default` #1F2328 |
| true     | true    | true   | `fgColor-default` #1F2328 |
| false    | false   | true   | `fgColor-default` #1F2328 |
| false    | true    | true   | `fgColor-default` #1F2328 |
| false    | true    | false  | –                         |

**DataTable/ColumnHeaderCell**

| Sort    | Type     | Background              | Border                        | Text                      |
| :------ | :------- | :---------------------- | :---------------------------- | :------------------------ |
| none    | label    | `bgColor-muted` #F6F8FA | `borderColor-default` #D1D9E0 | `fgColor-muted` #59636E   |
| ⬆️ asc  | label    | `bgColor-muted` #F6F8FA | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |
| ⬇️ desc | label    | `bgColor-muted` #F6F8FA | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |
| none    | empty    | `bgColor-muted` #F6F8FA | `borderColor-default` #D1D9E0 | `fgColor-muted` #59636E   |
| none    | checkbox | `bgColor-muted` #F6F8FA | `borderColor-default` #D1D9E0 | –                         |

**DataTable/TextCell**

| Loading | Placeholder | Border                        | Text                       |
| :------ | :---------- | :---------------------------- | :------------------------- |
| false   | false       | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328  |
| false   | true        | `borderColor-default` #D1D9E0 | `fgColor-disabled` #818B98 |
| true    | false       | `borderColor-default` #D1D9E0 | –                          |

**DataTable/LabelCell**

| Loading | Border                        | Text                      |
| :------ | :---------------------------- | :------------------------ |
| false   | `borderColor-default` #D1D9E0 | `fgColor-default` #1F2328 |
| true    | `borderColor-default` #D1D9E0 | –                         |

**DataTable/RowActionsCell**

| Applies to | Border                        |
| :--------- | :---------------------------- |
| All        | `borderColor-default` #D1D9E0 |

These are the outer layer and first text of each variant. A color without a token name has no matching token in `@primer/primitives`.

### Tokens in the code

| Type              | Tokens                                                                                                                                                      |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color             | `bgColor-default`, `bgColor-muted`, `bgColor-neutral-muted`, `borderColor-default`, `control-transparent-bgColor-hover`, `fgColor-default`, `fgColor-muted` |
| Size and spacing  | `base-size-12`, `base-size-16`, `base-size-2`, `base-size-24`, `base-size-4`, `base-size-8`                                                                 |
| Text              | `base-text-weight-normal`, `base-text-weight-semibold`, `text-body-size-medium`, `text-body-size-small`, `text-title-lineHeight-small`                      |
| Border and shadow | `borderRadius-small`, `borderWidth-thin`                                                                                                                    |

## Content and layout

**Do**

- Sort by something sensible from the start, such as newest first
- Align numbers to the end of the cell, so they are easy to compare
- Keep headers and cells short, with one fact per column
- Start with about 20 rows per page
- Show Blankslate when there is no data, and skeletons while loading

**Don't**

- Fill empty cells with "x" or "-"
- Truncate text if it can wrap

## Accessibility

- Always give the table an accessible name, normally its title.
- Mark the column that identifies each row as the row header.
- Name row actions after their row, such as "Delete test repository".
- Sorting, page changes and loading are announced automatically.

## Platform mapping

### Figma and React names

The Figma component has no properties. Edit its layers instead.

Related Figma components: DataTable/Header (`28509:38091`), DataTable/ColumnHeaderCell (`28503:10079`), DataTable/TextCell (`28242:7395`), DataTable/LabelCell (`28459:16318`), DataTable/RowActionsCell (`28459:16729`), DataTable/Footer (`28511:38532`).

### React

```tsx
import {DataTable, Table} from '@primer/react/experimental'
```

```tsx
<Table.Container>
  <Table.Title as="h2" id="repos">
    Repositories
  </Table.Title>
  <DataTable
    aria-labelledby="repos"
    data={[{id: 1, name: 'primer'}]}
    columns={[{header: 'Name', field: 'name', rowHeader: true}]}
  />
</Table.Container>
```

#### DataTable props

| Prop                        | Type                                                                                    | Default    | Description                                                                                                                                                                                                                                                                                        |
| :-------------------------- | :-------------------------------------------------------------------------------------- | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-describedby`          | `string`                                                                                | –          | Provide an id to an element which uniquely describes this table                                                                                                                                                                                                                                    |
| `aria-labelledby`           | `string`                                                                                | –          | Provide an id to an element which uniquely labels this table                                                                                                                                                                                                                                       |
| `data`                      | `Array<Data \| DataTableRowGroup<Data>>`                                                | –          | **Required.** Provide rows, row groups, or a mixture of both to render in the table, in display order.                                                                                                                                                                                             |
| `columns`                   | `Array<Column<Data>>`                                                                   | –          | **Required.** Provide the columns for the table and the fields in `data` to which they correspond                                                                                                                                                                                                  |
| `getRowId`                  | `(rowData: Data) => DataTableRowId`                                                     | –          | Provide a function to determine the unique identifier for each row. This function allows you to customize the key used for the row. By default, the table uses the `id` field from the data.                                                                                                       |
| `rowSelection`              | `boolean`                                                                               | `false`    | Render row checkboxes and a select-all checkbox for the current page. Collapsible groups also get a checkbox for their selectable members.                                                                                                                                                         |
| `selectedRows`              | `ReadonlySet<DataTableRowId>`                                                           | –          | Control selection using stable IDs from `getRowId`. Missing or non-selectable IDs stay stored but do not count as selected.                                                                                                                                                                        |
| `defaultSelectedRows`       | `ReadonlySet<DataTableRowId>`                                                           | –          | Set the initial selection for an uncontrolled table. Uncontrolled selection is intended for static, single-page data.                                                                                                                                                                              |
| `onSelectionChange`         | `({ selectedRows }: { selectedRows: Set<DataTableRowId>; }) => void`                    | –          | Receive a new selection set when a checkbox is toggled. Data changes alone do not trigger this callback.                                                                                                                                                                                           |
| `isRowSelectable`           | `(row: Data) => boolean`                                                                | –          | Determine which rows can be selected and counted by select-all.                                                                                                                                                                                                                                    |
| `collapsibleGroups`         | `boolean`                                                                               | `false`    | Enable group disclosures. Collapsing only hides members; selection and select-all still include them.                                                                                                                                                                                              |
| `getGroupRowCountLabel`     | `(rowCount: number) => string`                                                          | –          | Localize the description shared by each group checkbox and disclosure. The count includes all members, including non-selectable rows, and defaults to "1 row" or "N rows".                                                                                                                         |
| `expandedGroups`            | `ReadonlySet<DataTableRowId>`                                                           | –          | Control expanded groups by stable `groupId`. String and numeric IDs remain distinct.                                                                                                                                                                                                               |
| `defaultExpandedGroups`     | `ReadonlySet<DataTableRowId>`                                                           | –          | Initially expanded group IDs. Defaults to all groups in the initial data; groups introduced later start collapsed.                                                                                                                                                                                 |
| `onExpandedGroupsChange`    | `({ expandedGroups }: { expandedGroups: Set<DataTableRowId>; }) => void`                | –          | Receive a new expansion set on a disclosure request. Sorting and data replacement do not emit this callback or clear stored IDs.                                                                                                                                                                   |
| `renderBulkActions`         | `(context: DataTableBulkActionsContext) => ReactNode`                                   | –          | Render actions in place of the visible column labels when `rowSelection` is enabled and selectable rows are selected. The context excludes missing and non-selectable rows.                                                                                                                        |
| `getSelectionAnnouncement`  | `(context: DataTableSelectionAnnouncementContext) => string`                            | –          | Localize the live announcement after the selected row count changes. Receives selectedCount and whether the active bulk-action toolbar contains rendered content.                                                                                                                                  |
| `bulkActionsProps`          | `Pick<TableBulkActionsProps, 'aria-label' \| 'getSelectedCountLabel'>`                  | –          | Localize the bulk-action group name and visible selected count.                                                                                                                                                                                                                                    |
| `bulkActionsReturnFocusRef` | `RefObject<HTMLElement \| null>`                                                        | –          | Override where focus returns when a focused bulk action disappears. Defaults to the select-all checkbox, or the table when no selectable rows remain. Focus the consumer already moved is left alone.                                                                                              |
| `cellPadding`               | `'condensed' \| 'normal' \| 'spacious'`                                                 | `'normal'` | Specify the amount of space that should be available around the contents of a cell                                                                                                                                                                                                                 |
| `initialSortColumn`         | `ObjectPaths<Data> \| string \| number`                                                 | –          | Provide the id or field of the column by which the table is sorted. The rows are sorted by this column on the first render, so the input data does not need to be sorted beforehand. With `externalSorting`, the table does not sort the rows, and the input data must arrive in the desired order |
| `initialSortDirection`      | `'ASC' \| 'DESC'`                                                                       | –          | Provide the sort direction that the table should be sorted by on the currently sorted column                                                                                                                                                                                                       |
| `externalSorting`           | `boolean`                                                                               | `false`    | When true, disables client-side sorting for all sortable columns in the table. Use this when sorting is handled server-side. The `onToggleSort` callback will still be fired when a sortable column header is clicked.                                                                             |
| `onToggleSort`              | `(columnId: ObjectPaths<Data> \| string \| number, direction: 'ASC' \| 'DESC') => void` | –          | Fires every time the user clicks a sortable column header. It reports the column id that is now sorted and the direction after the toggle (never `"NONE"`).                                                                                                                                        |

#### Table.BulkActions props

| Prop                    | Type                                | Default          | Description                                                                                                                                  |
| :---------------------- | :---------------------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `selectedCount`         | `number`                            | –                | **Required.** The effectively selected row count. Keep the component mounted at zero so count announcements and focus recovery can complete. |
| `onFocusReturn`         | `() => void`                        | –                | Choose the recovery destination when a focused action disappears and focus has not moved elsewhere.                                          |
| `getSelectedCountLabel` | `(selectedCount: number) => string` | –                | Localize the visible and announced selected count, including zero. Defaults to "N selected".                                                 |
| `aria-label`            | `string`                            | `'Bulk actions'` | Name the action group.                                                                                                                       |
| `children`              | `React.ReactNode`                   | –                | Consumer-owned action elements in native Tab order, rendered only when selectedCount is positive.                                            |

#### Table props

| Prop                  | Type                                         | Default    | Description                                                                        |
| :-------------------- | :------------------------------------------- | :--------- | :--------------------------------------------------------------------------------- |
| `aria-describedby`    | `string`                                     | –          | Provide an id to an element which uniquely describes this table                    |
| `aria-labelledby`     | `string`                                     | –          | Provide an id to an element which uniquely labels this table                       |
| `children`            | `React.ReactNode`                            | –          | Content                                                                            |
| `cellPadding`         | `'condensed' \| 'normal' \| 'spacious'`      | `'normal'` | Specify the amount of space that should be available around the contents of a cell |
| `gridTemplateColumns` | `React.CSSProperties['gridTemplateColumns']` | –          | Column width definitions                                                           |

#### Table.Head props

| Prop       | Type              | Default | Description |
| :--------- | :---------------- | :------ | :---------- |
| `children` | `React.ReactNode` | –       | Content     |

#### Table.Actions props

| Prop       | Type              | Default | Description |
| :--------- | :---------------- | :------ | :---------- |
| `children` | `React.ReactNode` | –       | Content     |

#### Table.Body props

| Prop       | Type              | Default | Description |
| :--------- | :---------------- | :------ | :---------- |
| `children` | `React.ReactNode` | –       | Content     |

#### Table.Group props

| Prop                | Type                                             | Default | Description                                                                                                                                                                                                                                                      |
| :------------------ | :----------------------------------------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `collapsible`       | `boolean`                                        | `false` | Render a disclosure controlling the member body. Without this prop members are always visible.                                                                                                                                                                   |
| `expanded`          | `boolean`                                        | –       | Control whether the member body is visible.                                                                                                                                                                                                                      |
| `defaultExpanded`   | `boolean`                                        | `true`  | Initial expanded state for an uncontrolled group.                                                                                                                                                                                                                |
| `onExpandedChange`  | `({ expanded }: { expanded: boolean; }) => void` | –       | Handle a disclosure request. Controlled groups wait for the `expanded` prop to update.                                                                                                                                                                           |
| `selection`         | `'all' \| 'some' \| 'none'`                      | –       | Render a group checkbox with the given selection state.                                                                                                                                                                                                          |
| `selectionDisabled` | `boolean`                                        | –       | Disable the group checkbox without disabling its disclosure.                                                                                                                                                                                                     |
| `onToggleSelect`    | `() => void`                                     | –       | Handle group checkbox activation. Consumers own member selection. When omitted, the group checkbox is disabled.                                                                                                                                                  |
| `id`                | `string \| number`                               | –       | **Required.** Provide a stable identifier exposed on both group sections as `data-group-id`. The group header's DOM id is generated separately so it is safe for use in `headers`.                                                                               |
| `label`             | `string`                                         | –       | **Required.** The visible label for the group, shown in the group header and included in its accessible name along with the row count.                                                                                                                           |
| `rowCount`          | `number`                                         | –       | **Required.** The total number of member rows, including non-selectable rows. Shown in the header and described separately on the checkbox and disclosure.                                                                                                       |
| `getRowCountLabel`  | `(rowCount: number) => string`                   | –       | Localize the count description shared by the checkbox and disclosure. Defaults to "1 row" or "N rows".                                                                                                                                                           |
| `aria-label`        | `string`                                         | –       | Override the group name used by the header, checkbox, and disclosure. Use `getRowCountLabel` to localize the controls' separate count description.                                                                                                               |
| `colSpan`           | `number`                                         | –       | **Required.** Specify the number of columns spanned by the group header                                                                                                                                                                                          |
| `children`          | `React.ReactNode`                                | –       | The group's member rows, typically a list of `Table.Row` elements. When composing a grouped table directly, use each `Table.Cell`'s native `headers` prop to reference the corresponding `Table.Header` id. The group header association is added automatically. |
| `className`         | `string`                                         | –       | Provide a custom class name for the group header section                                                                                                                                                                                                         |

#### Table.Row props

| Prop       | Type              | Default | Description |
| :--------- | :---------------- | :------ | :---------- |
| `children` | `React.ReactNode` | –       | Content     |

#### Table.Header props

| Prop       | Type              | Default | Description                                    |
| :--------- | :---------------- | :------ | :--------------------------------------------- |
| `align`    | `CellAlignment`   | –       | The horizontal alignment of the cell's content |
| `children` | `React.ReactNode` | –       | Content                                        |

#### Table.SelectionHeader props

| Prop               | Type                          | Default         | Description                                                                                  |
| :----------------- | :---------------------------- | :-------------- | :------------------------------------------------------------------------------------------- |
| `selection`        | `'all' \| 'some' \| 'none'`   | –               | **Required.** Whether all, some, or none of the selectable rows are selected.                |
| `disabled`         | `boolean`                     | –               | Whether row selection is unavailable.                                                        |
| `onToggleSelect`   | `() => void`                  | –               | Requests toggling selection for all selectable rows.                                         |
| `checkboxRef`      | `React.Ref<HTMLInputElement>` | –               | Forwards a ref to the selection checkbox.                                                    |
| `aria-label`       | `string`                      | `'Select rows'` | Provides an accessible name for the selection checkbox.                                      |
| `aria-description` | `string`                      | –               | Describes the select-all scope for the selection checkbox, for example "Select all 10 rows". |

#### Table.RowSelection props

| Prop              | Type                          | Default        | Description                                                                                                                             |
| :---------------- | :---------------------------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| `selected`        | `boolean`                     | –              | **Required.** Whether the row is selected.                                                                                              |
| `disabled`        | `boolean`                     | –              | Whether the row cannot be selected.                                                                                                     |
| `onToggleSelect`  | `() => void`                  | –              | Requests toggling selection for the row.                                                                                                |
| `checkboxRef`     | `React.Ref<HTMLInputElement>` | –              | Forwards a ref to the row selection checkbox.                                                                                           |
| `aria-label`      | `string`                      | `'Select row'` | Names the row checkbox when `aria-labelledby` is not provided.                                                                          |
| `aria-labelledby` | `string`                      | –              | References the row header or headers that label the checkbox. The selection action is automatically prepended to the referenced labels. |

#### Table.Cell props

| Prop       | Type              | Default | Description                                                                              |
| :--------- | :---------------- | :------ | :--------------------------------------------------------------------------------------- |
| `align`    | `CellAlignment`   | –       | The horizontal alignment of the cell's content                                           |
| `children` | `React.ReactNode` | –       | Content                                                                                  |
| `scope`    | `'row'`           | –       | Provide the scope for a table cell, useful for defining a row header using `scope="row"` |

#### Table.Container props

| Prop       | Type              | Default | Description |
| :--------- | :---------------- | :------ | :---------- |
| `children` | `React.ReactNode` | –       | Content     |

#### Table.Title props

| Prop       | Type                                           | Default | Description                                                                                                                                                                               |
| :--------- | :--------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode`                              | –       | Content                                                                                                                                                                                   |
| `id`       | `string`                                       | –       | **Required.** Provide a unique id for the table title. This should be used along with `aria-labelledby` on `DataTable`                                                                    |
| `as`       | `ComponentType<{}> \| keyof IntrinsicElements` | `'h2'`  | Provide an alternate element or component to use as the container for `TableTitle`. This is useful when specifying markup that is more semantic for your use-case, such as a heading tag. |

#### Table.Subtitle props

| Prop       | Type                                           | Default | Description                                                                                                                                                          |
| :--------- | :--------------------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children` | `React.ReactNode`                              | –       | Content                                                                                                                                                              |
| `id`       | `string`                                       | –       | **Required.** Provide a unique id for the table subtitle. This should be used along with `aria-describedby` on `DataTable`                                           |
| `as`       | `ComponentType<{}> \| keyof IntrinsicElements` | `'div'` | Provide an alternate element or component to use as the container for `TableSubtitle`. This is useful when specifying markup that is more semantic for your use-case |

#### Table.Skeleton props

| Prop          | Type                                    | Default    | Description                                                                                               |
| :------------ | :-------------------------------------- | :--------- | :-------------------------------------------------------------------------------------------------------- |
| `cellPadding` | `'condensed' \| 'normal' \| 'spacious'` | `'normal'` | Specify the amount of space that should be available around the contents of a cell                        |
| `columns`     | `Array<Column<Data>>`                   | –          | **Required.** Provide an array of columns for the table. Columns will render as the headers of the table. |
| `rows`        | `number`                                | `10`       | Optionally specify the number of rows which should be included in the skeleton state of the component     |

#### Table.Pagination props

| Prop               | Type                                      | Default           | Description                                                                                     |
| :----------------- | :---------------------------------------- | :---------------- | :---------------------------------------------------------------------------------------------- |
| `aria-label`       | `string`                                  | –                 | **Required.** Provide a label for the navigation landmark rendered by this component            |
| `defaultPageIndex` | `number`                                  | `0`               | Provide an optional index to specify the default selected page                                  |
| `id`               | `string`                                  | –                 | Optionally provide an `id` that is placed on the navigation landmark rendered by this component |
| `onChange`         | `(state: { pageIndex: number; }) => void` | –                 | Optionally provide a handler that is called whenever the pagination state is updated            |
| `pageSize`         | `number`                                  | `25`              | Optionally specify the number of items within a page                                            |
| `totalCount`       | `number`                                  | –                 | **Required.** Specify the total number of items within the collection                           |
| `showPages`        | `boolean \| ResponsiveValue<boolean>`     | `{narrow: false}` | Whether to show the page numbers                                                                |

#### Table.ErrorDialog props

| Prop        | Type              | Default   | Description                                                                |
| :---------- | :---------------- | :-------- | :------------------------------------------------------------------------- |
| `children`  | `React.ReactNode` | –         | The content of the dialog. This is usually a message explaining the error. |
| `title`     | `string`          | `'Error'` | The title of the dialog. This is usually a short description of the error. |
| `onRetry`   | `() => void`      | –         | Event handler called when the user clicks the retry button.                |
| `onDismiss` | `() => void`      | –         | Event handler called when the dialog is dismissed.                         |

#### Column options props

| Prop         | Type                                                                                 | Default  | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :----------- | :----------------------------------------------------------------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `align`      | `'start' \| 'end'`                                                                   | –        | The horizontal alignment of the column's content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `field`      | `ObjectPaths<Data>`                                                                  | –        | Optionally provide a field to render for this column. This may be the key of the object or a string that accesses nested objects through `.`. For example: `field: a.b.c` Alternatively, you may provide a `renderCell` for this column to render the field in a row                                                                                                                                                                                                                                                                                                                     |
| `header`     | `string \| (() => React.ReactNode)`                                                  | –        | **Required.** Provide the name of the column. This will be rendered as a table header within the table itself                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `maxWidth`   | `React.CSSProperties['maxWidth']`                                                    | –        | The maximum width the column can grow to                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `minWidth`   | `React.CSSProperties['minWidth']`                                                    | –        | The minimum width the column can shrink to                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `renderCell` | `(data: Data) => React.ReactNode`                                                    | –        | Provide a custom component or render prop to render the data for this column in a row                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `rowHeader`  | `boolean`                                                                            | –        | Specify if the value of this column for a row should be treated as a row header                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `sortBy`     | `boolean \| 'alphanumeric' \| 'basic' \| 'datetime' \| (a: Data, b: Data) => number` | –        | Specify if the table should sort by this column and, if applicable, a specific sort strategy or custom sort strategy                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `width`      | `'grow' \| 'growCollapse' \| 'auto' \| React.CSSProperties['width']`                 | `'grow'` | Controls the width of the column. - 'grow': Stretch to fill available space, and min width is the width of the widest cell in the column - 'growCollapse': Stretch to fill available space or shrink to fit in the available space. Allows the column to shrink smaller than the cell content's width. - 'auto': The column is the width of it’s widest cell. Not intended for use with columns who’s content length varies a lot because a layout shift will occur when the content changes - explicit width: Will be exactly that width and will not grow or shrink to fill the parent |

No props are documented for `Table.CellPlaceholder`, `Table.Divider`.

## Related components

- [Pagination](Pagination.md)
- [Blankslate](Blankslate.md)
- [ActionMenu](ActionMenu.md)

## Sources

- **Figma:** Primer Web (Community), DataTable `28591:24975`
- **Code:** `packages/react/src/DataTable/DataTable.tsx`, `packages/react/src/DataTable/TableBulkActions.module.css`, `packages/react/src/DataTable/Table.module.css`, `packages/react/src/DataTable/DataTable.figma.tsx`, `packages/react/src/DataTable/DataTable.docs.json`
- **Guidance:** [DataTable on primer.style](https://primer.style/product/components/data-table/)
