<script setup>
import { onMounted } from 'vue'
import { inlineErrors } from './forms/inline-errors.js'

onMounted(() => inlineErrors(document.getElementById('account-form')))
</script>

# Forms & Validation

Settings, login, "New project": many windows of a desktop application are forms. On the web, `<form>` is more than a container for fields. It knows the default button, collects all values, resets them, and refuses to submit as long as a field breaks a rule.

| Desktop | Web |
|---|---|
| Form layout with labels and fields | CSS grid with two columns |
| Group box | `<fieldset>` with `<legend>` |
| Label that belongs to a field | `<label for>`: a click on the label focuses the field |
| Default button, triggered by <kbd>Enter</kbd> | The first submit button of the form |
| Reading every field when *OK* is pressed | `new FormData(form)` |
| Input validator, mandatory field | `required`, `type`, `pattern`, `min`, `max` |
| Validator with custom code | `setCustomValidity()` |
| Error icon next to a field | `:user-invalid` |

The buttons in the examples use the `fancy-button` styles from [Buttons & Selection](./buttons-select).

## Form layout

<Baseline id="grid" />
<Baseline id="fieldset" />
<Baseline id="container-queries" />

The classic arrangement: labels on the left, fields on the right, related fields in a group box. Every `<fieldset>` is a grid with the same column for the labels, so the fields line up across both groups. If the form gets too narrow, a container query moves the labels above the fields.

The form does not send anything to a server here. The `submit` event is the place where a desktop application would handle *OK*: `event.preventDefault()` keeps the page from reloading, and `FormData` contains all fields by their `name`. A check box that is not checked is missing from the data. In a dialog, use [`method="dialog"`](./overlays#input-dialog) instead.

*Reset* returns to the values in the HTML, without any code.

<!--@include: @/components/forms/form-layout.md-->
::: code-group
<<< @/components/forms/form-layout.md{html}[HTML]
<<< @/styles/forms.css#form-layout[CSS]
:::

## Built-in rules

<Baseline id="form-validity-pseudos" />
<Baseline id="input-email-tel-url" />
<Baseline id="has" />

Most rules are attributes. The browser checks them when the form is submitted, focuses the first invalid field and explains the problem in a bubble, in the language of the browser. The `submit` event only fires once everything is fine.

Press *Create* to see it, then fix one field after the other. The star next to *Name* comes from CSS: `label:has(+ :required)` selects the labels that are followed by a required field.

<!--@include: @/components/forms/built-in-rules.md-->
::: code-group
<<< @/components/forms/built-in-rules.md{html}[HTML]
<<< @/styles/forms.css#form-layout[CSS (form)]
:::

| Attribute | Rule |
|---|---|
| `required` | must not be empty, or must be checked |
| `type="email"`, `type="url"` | must look like an address |
| `min`, `max`, `step` | range and step of numbers and dates |
| `minlength`, `maxlength` | length of the text. `maxlength` also stops further typing |
| `pattern` | regular expression that the whole text must match. Describe it in `title`, the bubble shows that text |

> [!NOTE]
> Apart from `required`, the rules ignore empty fields: *Contact* may stay empty, but if there is a text, it must be an email address.

## Highlighting invalid fields

<Baseline id="user-pseudos" />

`:invalid` matches from the start, so an empty form would greet the user with red fields. `:user-invalid` waits until the user has edited and left the field, or has tried to submit the form. That is the moment when a desktop application would show its error icon.

Each hint is visible from the beginning and turns into the error message when the field in front of it is invalid.

<!--@include: @/components/forms/user-invalid.md-->
::: code-group
<<< @/components/forms/user-invalid.md{html}[HTML]
<<< @/styles/forms.css#user-invalid[CSS]
<<< @/styles/forms.css#form-layout[CSS (form)]
:::

## Rules between fields

<Baseline id="constraint-validation" />

Some rules cannot be written as an attribute, for example because they compare two fields. `setCustomValidity()` marks a field as invalid with your own message, and the browser treats it like any other rule. An empty string makes the field valid again, so always call it in both cases.

Set *From page* to a number after *To page* and press *Print*.

<!--@include: @/components/forms/page-range.md-->
::: code-group
<<< @/components/forms/page-range.md{html}[HTML]
<<< @/styles/forms.css#form-layout[CSS (form)]
:::

The same method works for checks that take a while, such as asking a server whether a name is still free. Set the message when the answer arrives and call `field.reportValidity()` to show it. Remember to clear it when the user edits the field, otherwise the form stays blocked.

## Your own error messages

<Baseline id="constraint-validation" />

The bubble of the browser cannot be styled and shows only one problem at a time. If you want all messages next to their fields, keep the rules in the HTML and replace only the display. Whenever a rule blocks the form, each invalid field fires an `invalid` event. `preventDefault()` suppresses the bubble, and a small script writes the text below the field.

The texts are `data-` attributes named after the properties of [`field.validity`](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState), such as `data-value-missing`. *Type* has no text of its own, so it shows the message of the browser.

<!--@include: @/components/forms/inline-errors.md-->
::: code-group
<<< @/components/forms/inline-errors.md{html}[HTML]
<<< @/components/forms/inline-errors.js#inline-errors{js}[JS]
<<< @/styles/forms.css#inline-errors[CSS]
<<< @/styles/forms.css#form-layout[CSS (form)]
:::

## Disable the OK button?

Many desktop dialogs keep *OK* disabled until everything is filled in. This works on the web too, with one line in the form:

```html
<form oninput="this.querySelector('button').disabled = this.matches(':invalid')">
```

It is usually better to leave the button enabled. A disabled button does not say what is missing, while a click on an enabled one leads straight to the first problem. *Cancel* should always work: a button with `type="button"` does not submit at all, and one with `formnovalidate` submits without checking.

## Accessibility

- Every field needs a `<label>`. A `placeholder` is no replacement, it disappears as soon as the user types.
- `aria-describedby` connects a field to its hint or error message, so screen readers read it when the field gets the focus.
- Do not rely on color alone. The examples also show a warning sign and a text.
- Use `autocomplete` for personal data, such as `autocomplete="email"`, so the browser can fill it in. The examples turn it off only to keep your own data out of the demo.

> [!WARNING]
> Validation in the browser helps the user, but it does not protect a server. Anyone can send data without your form, so the server has to check everything again.

If you need a field that does not exist natively, see [Custom Form Controls](./web-components). Custom fields can take part in all of this.
