# Radio Group

Choose one option among several. On the web this is a group of `<input type="radio">` with the same `name`: checking one unchecks the others, and the arrow keys move between them.

## Radio buttons

<Baseline id="input-radio" />

Wrap the group in a `<fieldset>`, so its `<legend>` names the group for screen readers, like the title of a group box. [`accent-color`](../guides/accent-color) colors the radio buttons without replacing them.

<!--@include: @/components/radio/radio-group.md-->
::: code-group
<<< @/components/radio/radio-group.md{html}[HTML]
<<< @/styles/radio.css#radio-group[CSS]
:::

## Segmented control

The same radio group, drawn as a row of joined buttons, like the alignment buttons in a word processor. The radio buttons stay in the page but are invisible; `label:has(:checked)` highlights the chosen one. Keyboard, focus and form value work as before. The legend is only hidden visually, so the group keeps its name.

<!--@include: @/components/radio/segmented.md-->
::: code-group
<<< @/components/radio/segmented.md{html}[HTML]
<<< @/styles/radio.css#segmented[CSS]
:::

## Related topics

- [Dropdown & Combo Box](./dropdown): the same choice in less space
- [List view](./lists#list-view): radio buttons styled as rows of a list
- [Tabs](./tabs): choose one of several pages
- [Checkbox group](./checkbox#checkbox-group): choose any number of options
