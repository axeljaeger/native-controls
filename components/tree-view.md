# Tree View

<Baseline id="details" />

A tree is a nested list. Every folder is a `<details>` element: the `<summary>` is the folder row, and the nested list is its content. Expanding and collapsing, the open state for screen readers and the keyboard (<kbd>Enter</kbd> / <kbd>Space</kbd>) come for free. CSS draws the guide lines and turns the arrow.

> This is a set of nested disclosure widgets, not the full [ARIA tree pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/). Arrow-key navigation between the rows and a selected item need JavaScript.

<!--@include: @/components/tree-view/tree-view.md-->
::: code-group
<<< @/components/tree-view/tree-view.md{html}[HTML]
<<< @/styles/tree-view.css#tree-view[CSS]
:::
