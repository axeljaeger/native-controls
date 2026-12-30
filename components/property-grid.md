<script setup>
import { onMounted } from 'vue'
import { calcInput } from './property-grid/calc-input.js'

onMounted(() => document.querySelectorAll('#part-form input').forEach(calcInput))
</script>

# Property Grid

<Baseline id="subgrid" />
<Baseline id="details-content" />

A property grid lists the properties of an object in two columns, grouped into sections that can be collapsed. Every property is a normal form field with a `<label>`. The form is a two-column grid, and with `grid-template-columns: subgrid` each group, and the content of each `<details>`, takes part in it. So the name column has the same width in every group, sized by the longest name.

<!--@include: @/components/property-grid/property-grid.md-->
::: code-group
<<< @/components/property-grid/property-grid.md{html}[HTML]
<<< @/styles/property-grid.css#property-grid[CSS]
:::

## Fields that calculate

<Baseline id="constraint-validation" />
<Baseline id="user-pseudos" />

In CAD programs, a field for a length is also a small calculator: type `2 * (10mm + 1in)`, and the part becomes 70.8 mm wide. While you edit, the field shows the formula. When you leave it or press <kbd>Enter</kbd>, it shows the result. Click into *Width* to see its formula again, or point at it with the mouse.

The fields know `+`, `-`, `*`, `/`, parentheses and the units mm, cm, m, in and ft. A number without a unit is in millimeters.

<!--@include: @/components/property-grid/calc-input.md-->
::: code-group
<<< @/components/property-grid/calc-input.md{html}[HTML]
<<< @/components/property-grid/calc-input.js#calc-input{js}[JS]
<<< @/components/property-grid/calc-input.js#calculate{js}[JS (calculate)]
<<< @/styles/property-grid.css#calc-input[CSS]
<<< @/styles/property-grid.css#property-grid[CSS (property grid)]
<<< @/styles/buttons.css#styled-button[CSS (button)]
:::

- **A text field, not `type="number"`.** A number field only accepts a finished number, so it cannot hold a formula or a unit. In return, `min` has no effect here, and the script checks `data-min` instead.
- **No `eval()`.** It would run any code that somebody types or pastes. The small parser only knows numbers, operators and units.
- **Units are part of the calculation.** `10mm * 10mm` is an area and `5 / 10mm` is not a length either, so both are errors.
- **Errors use the normal form validation.** The script calls `setCustomValidity()`, `:user-invalid` highlights the field, and *Apply* shows the message. Try `2 * (10mm`. See [Forms & Validation](./forms#rules-between-fields).
- **The form gets the result.** The `formdata` event replaces the formula, even if the form is submitted while a field is being edited. To keep the formula as well, add it there under a second name.

> [!NOTE]
> A comma is read as a decimal separator, so `1,5` is 1.5 and `1,000` is 1. The result is rounded to three decimal places.

The idea comes from Bramus Van Damme's article [`<calc-input>`, a custom input element that accepts mathematical formulas](https://www.bram.us/2026/10/08/calc-input-a-custom-input-element-that-accepts-mathematical-formulas/). His [custom element](https://github.com/bramus/calc-input) can be installed from npm and also knows functions such as `sqrt()` and `min()`, but no units. The code on this page is written independently of it.
