# Tables

A table view, like the details view of a file manager: rows with several columns under a header.

## Details view

<Baseline id="sticky-positioning" />

Tabular data belongs in a `<table>`: screen readers announce rows, columns and headers, and the browser sizes the columns to their content. Put the table in a container with `overflow: auto` and a maximum height, and `position: sticky` keeps the header row visible while scrolling, like the column headers of a file manager.

- `scope="col"` marks header cells, numbers are right-aligned with `tabular-nums`.
- A check box per row selects it, and `tr:has(:checked)` highlights the selected rows.
- The scroll container has `tabindex="0"` and a label, so keyboard users can scroll it, too.

<!--@include: @/components/tables/details-view.md-->
::: code-group
<<< @/components/tables/details-view.md{html}[HTML]
<<< @/styles/tables.css#details-view[CSS]
:::
