# Lists

A list shows several items and lets the user select one or more of them. Which element fits depends on what a row contains:

| Rows | One item | Several items |
|---|---|---|
| Plain text | `<select size="5">` | `<select multiple>`, see [List box](#list-box) |
| Icons, several lines, any content | Radio buttons, see [List view](#list-view) | The same markup with check boxes |

For rows with columns, see [Tables](./tables). For nested items, see [Tree View](./tree-view).

## List box

<Baseline id="select" />

A `<select>` with a `size` attribute is a list box for plain text items. With `multiple`, the user can select several of them: <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + click adds single items, <kbd>Shift</kbd> + click selects a range. `size` sets the number of visible rows. `option:checked` styles the selected items.

<!--@include: @/components/lists/list-box.md-->
::: code-group
<<< @/components/lists/list-box.md{html}[HTML]
<<< @/styles/lists.css#list-box[CSS]
:::

These shortcuts are easy to miss. For a short list of options, a [checkbox group](./checkbox#checkbox-group) is easier to understand.

## List view

<Baseline id="has" />

A list where exactly one row is selected is a radio group. Each row is a `<label>` with a hidden radio button and two lines of text. The icon comes from its `data-icon` attribute. `label:has(:checked)` highlights the selected row. Because the rows are real radio buttons, the arrow keys move the selection, <kbd>Tab</kbd> enters and leaves the list as one stop, and the value goes with a form. With check boxes instead of radio buttons, the same markup becomes a multi-selection list.

<!--@include: @/components/lists/list-view.md-->
::: code-group
<<< @/components/lists/list-view.md{html}[HTML]
<<< @/styles/lists.css#list-view[CSS]
:::
