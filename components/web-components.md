<script setup>
import { onMounted } from 'vue'

// Custom elements only exist in the browser, so load the definition there
onMounted(() => import('./web-components/rating-input.js'))
</script>

# Custom Form Controls

Sometimes no native element fits, and you need your own control, the way you would subclass a widget class for a custom editor in a desktop toolkit. On the web, a **custom element** is that subclass: a class that extends `HTMLElement` and gets its own tag. With `static formAssociated = true` and **`ElementInternals`**, it also becomes a real form field: the form submits its value, validates it, resets it, and `<label>` and `<fieldset disabled>` work with it, just like with `<input>`.

| Desktop | Web |
|---|---|
| Subclass of the toolkit's widget class | `class … extends HTMLElement` + `customElements.define()` |
| Internal child widgets | Shadow DOM |
| Property for the value | `value` getter / setter |
| Input validator | `internals.setValidity()` |
| Style hooks for inner parts and states | `::part()`, custom states with `:state()` |

## A rating control

`<rating-input>` is a star rating. It is used like any other form field: it has a `name`, can be `required`, and is labelled with `<label for>`. Try sending the form without choosing stars: the browser blocks it with the component's own validation message. *Reset* restores the default value.

Use the mouse or, after focusing it, the arrow keys, <kbd>Home</kbd> and <kbd>End</kbd>.

<Baseline id="form-associated-custom-elements" />
<Baseline id="shadow-parts" />
<Baseline id="state" />

<!--@include: @/components/web-components/rating-form.md-->
::: code-group
<<< @/components/web-components/rating-form.md{html}[HTML]
<<< @/styles/web-components.css#rating-input[CSS]
<<< @/styles/web-components.css#rating-form[CSS (form)]
<<< @/components/web-components/rating-input.js[JS]
:::

What the component does, and what the browser does for it:

- **`static formAssociated = true`** makes the element a form field: it is part of `form.elements`, and `<label>` can point at it.
- **`attachInternals()`** returns the `ElementInternals` object that connects the element to its form.
- **`setFormValue()`** sets what is submitted. `FormData` contains the rating under the element's `name`.
- **`setValidity()`** marks the field as invalid with a message. The form then refuses to submit, and `:invalid` matches.
- **`formResetCallback()`**, **`formDisabledCallback()`** and **`formStateRestoreCallback()`** are called by the form on reset, when a surrounding `<fieldset>` is disabled, and when the browser restores the page (for example after going back).
- **`internals.role`** and the `aria…` properties tell screen readers that this is a slider with a value, without adding attributes to the element.
- **`internals.states`** sets custom states that outside CSS can select with `:state(empty)`. `::part()` styles the stars inside the shadow DOM.

## Disabled by a fieldset

Native fields inside a disabled `<fieldset>` are disabled automatically. A form-associated custom element gets the same treatment: the browser calls `formDisabledCallback(true)`, and the component ignores clicks and keys. Its value is no longer submitted.

<!--@include: @/components/web-components/rating-disabled.md-->
::: code-group
<<< @/components/web-components/rating-disabled.md{html}[HTML]
<<< @/styles/web-components.css#rating-form[CSS]
:::

## When to build your own

Check the native elements first. A custom control means re-implementing keyboard handling, focus and accessibility that native controls get for free. Many former reasons for custom controls are gone: see the [switch](./switch), the [customizable select](./dropdown#customizable-select) or the [dialog and popover](./overlays) chapters.
