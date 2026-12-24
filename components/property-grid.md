# Property Grid

<Baseline id="subgrid" />
<Baseline id="details-content" />

A property grid lists the properties of an object in two columns, grouped into sections that can be collapsed. Every property is a normal form field with a `<label>`. The form is a two-column grid, and with `grid-template-columns: subgrid` each group, and the content of each `<details>`, takes part in it. So the name column has the same width in every group, sized by the longest name.

<!--@include: @/components/property-grid/property-grid.md-->
::: code-group
<<< @/components/property-grid/property-grid.md{html}[HTML]
<<< @/styles/property-grid.css#property-grid[CSS]
:::
