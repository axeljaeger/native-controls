# Lists, Tables & Trees

Views that show many items: a list to pick from, a table with columns, a tree of folders, and a property grid. The web has no single "list view" widget, but radio buttons, `<table>` and `<details>` cover these patterns with very little CSS.

| Desktop | Web |
|---|---|
| List box with icons, single selection | Radio buttons in a `<fieldset>`, styled as rows |
| Details view, table view | `<table>` in a scroll container, sticky header |
| Tree view | Nested lists with `<details>` for folders |
| Property grid, property editor | Form with CSS Grid and `subgrid` |

For a plain list of text items, the [list box](./buttons-select#list-box) made from `<select multiple>` is often enough.

## List view

<Baseline id="has" />

A list where exactly one row is selected is a radio group. Each row is a `<label>` with a hidden radio button, an icon and two lines of text. `label:has(:checked)` highlights the selected row. Because the rows are real radio buttons, the arrow keys move the selection, <kbd>Tab</kbd> enters and leaves the list as one stop, and the value goes with a form. With check boxes instead of radio buttons, the same markup becomes a multi-selection list.

<!--@include: @/components/lists/list-view.md-->
::: code-group
<<< @/components/lists/list-view.md{html}[HTML]
<<< @/styles/lists.css#list-view[CSS]
:::

## Details view

<Baseline id="sticky-positioning" />

Tabular data belongs in a `<table>`: screen readers announce rows, columns and headers, and the browser sizes the columns to their content. Put the table in a container with `overflow: auto` and a maximum height, and `position: sticky` keeps the header row visible while scrolling, like the column headers of a file manager.

- `scope="col"` marks header cells, numbers are right-aligned with `tabular-nums`.
- A check box per row selects it, and `tr:has(:checked)` highlights the selected rows.
- The scroll container has `tabindex="0"` and a label, so keyboard users can scroll it, too.

<!--@include: @/components/lists/details-view.md-->
::: code-group
<<< @/components/lists/details-view.md{html}[HTML]
<<< @/styles/lists.css#details-view[CSS]
:::

## Tree view

<Baseline id="details" />

A tree is a nested list. Every folder is a `<details>` element: the `<summary>` is the folder row, and the nested list is its content. Expanding and collapsing, the open state for screen readers and the keyboard (<kbd>Enter</kbd> / <kbd>Space</kbd>) come for free. CSS draws the guide lines and turns the arrow.

> This is a set of nested disclosure widgets, not the full [ARIA tree pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/). Arrow-key navigation between the rows and a selected item need JavaScript.

<!--@include: @/components/lists/tree-view.md-->
::: code-group
<<< @/components/lists/tree-view.md{html}[HTML]
<<< @/styles/lists.css#tree-view[CSS]
:::

## Property grid

<Baseline id="subgrid" />
<Baseline id="details-content" />

A property grid lists the properties of an object in two columns, grouped into sections that can be collapsed. Every property is a normal form field with a `<label>`. The form is a two-column grid, and with `grid-template-columns: subgrid` each group, and the content of each `<details>`, takes part in it. So the name column has the same width in every group, sized by the longest name.

<!--@include: @/components/lists/property-grid.md-->
::: code-group
<<< @/components/lists/property-grid.md{html}[HTML]
<<< @/styles/lists.css#property-grid[CSS]
:::
