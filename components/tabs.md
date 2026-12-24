# Tabs

<Baseline id="details-name" />
<Baseline id="details-content" />

A tab bar is an exclusive selection of pages. An [exclusive accordion](./collapsible#accordion-exclusive) already has the behavior: `<details>` elements with the same `name`, only one open at a time. CSS lays it out as tabs: `display: contents` on `<details>` makes summaries and contents items of one grid, the summaries go into the first row, and `::details-content` fills the second.

> This is a disclosure widget that looks like tabs. Screen readers announce the headers as expandable buttons, and the arrow keys do not switch tabs. A full [ARIA tab pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) needs a little JavaScript for that.

<!--@include: @/components/tabs/tab-view.md-->
::: code-group
<<< @/components/tabs/tab-view.md{html}[HTML]
<<< @/styles/tabs.css#tab-view[CSS]
:::
