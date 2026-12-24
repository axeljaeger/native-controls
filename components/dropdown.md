# Dropdown & Combo Box

A drop-down list shows the current choice and opens a list of options. The web counterpart is `<select>`. A combo box that also accepts typed text is an `<input>` with a `<datalist>`.

## Native select

<Baseline id="select" />

Without CSS, the browser draws the select and its list in the style of the operating system. The list can even extend beyond the browser window.

<!--@include: @/components/dropdown/select-native.md-->
::: code-group
<<< @/components/dropdown/select-native.md{html}[HTML]
:::

## Customizable select

<Baseline id="customizable-select" />

With `appearance: base-select` on the select and on its `::picker(select)`, the select becomes fully stylable, and options may contain any content, such as icons. A `<button>` as the first child replaces the closed select's face, and `<selectedcontent>` inside it mirrors the content of the selected option, icon included.

Keyboard handling, form submission and accessibility stay native. Browsers without support ignore `appearance: base-select` and the extra markup, and show a normal select with the option texts. The name of the icon is in a `data-icon` attribute and drawn with `::before`: as normal text it would show up in that fallback, and typing the first letters of an option would not find it.

<!--@include: @/components/dropdown/select-custom.md-->
::: code-group
<<< @/components/dropdown/select-custom.md{html}[HTML]
<<< @/styles/dropdown.css#select-custom[CSS]
:::

The new parts can be styled individually:

| Selector | Part |
|---|---|
| `::picker(select)` | the drop-down list |
| `::picker-icon` | the arrow of the closed select |
| `option::checkmark` | the check mark in front of the selected option |
| `:open` | the select while its list is open |

How far this can go shows the [Item Wheel](../showcase/item-wheel) in the Showcase: a `<select>` that opens as a round wheel.

## Editable combo box

<Baseline id="datalist" />

A combo box that also accepts text the user types: an `<input>` with a `list` attribute pointing at a `<datalist>`. The browser shows the options as suggestions and filters them while typing, but any value is allowed. For a choice from a fixed list, use `<select>` instead, see [Native select](#native-select).

<!--@include: @/components/dropdown/combo-box.md-->
::: code-group
<<< @/components/dropdown/combo-box.md{html}[HTML]
<<< @/styles/dropdown.css#combo-box[CSS]
:::

## Related topics

- [List box](./lists#list-box): the same `<select>` with all options visible
- [Radio Group](./radio): a few options, all visible at once
