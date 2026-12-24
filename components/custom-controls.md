<script setup>
import { onMounted } from 'vue'

// Custom elements only exist in the browser, so load the definitions there
onMounted(() => {
  import('./custom-controls/zoom-control.js')
  import('./custom-controls/dial-gauge.js')
})
</script>

# Custom Controls

Every desktop toolkit lets you subclass its widget class when the built-in controls are not enough. The browser has the same mechanism built in: **web components**. You write a class that extends `HTMLElement`, register it under a tag name, and from then on use it in HTML like `<button>` or `<input>`. No framework or build step is needed.

| Desktop | Web |
|---|---|
| Subclass of the toolkit's widget class | `class … extends HTMLElement` |
| Registering the control for the UI designer | `customElements.define('zoom-control', …)` |
| Private child widgets | Shadow DOM |
| Placeholder for content from outside | `<slot>` |
| Properties | Attributes in HTML, getters and setters in JavaScript |
| Signals, events | `dispatchEvent()` |
| Paint handler | SVG, or a `<canvas>` in the shadow DOM |
| Style hooks | `::part()` and `:state()` |

## When to build your own

Check the native elements first. They come with keyboard handling, focus and accessibility, which a custom control has to provide itself. Many former reasons for custom controls are gone: see the [switch](./switch), the [customizable select](./dropdown#customizable-select) or the [dialog and popover](./overlays) chapters.

If only the look is different, a CSS class on a native element is enough. A custom control pays off when a piece of UI has its own state and behavior and is used in several places.

## Combining existing controls

<Baseline id="autonomous-custom-elements" />
<Baseline id="shadow-dom" />
<Baseline id="slot" />
<Baseline id="shadow-parts" />

The most common kind of custom control puts a few existing controls together. `<zoom-control>` consists of two buttons and a readout. From outside it is a single control with a `value` and a `change` event.

<!--@include: @/components/custom-controls/zoom-control.md-->
::: code-group
<<< @/components/custom-controls/zoom-control.md{html}[HTML]
<<< @/components/custom-controls/zoom-control.js[JS]
<<< @/styles/custom-controls.css#zoom-control[CSS]
<<< @/styles/custom-controls.css#zoom-demo[CSS (layout)]
:::

- **The tag name** must contain a hyphen, so that it never collides with a future HTML element. The closing tag is required.
- **The shadow DOM** holds the private parts. CSS from the page does not reach them, and the `<style>` inside does not leak out. `:host` is the control itself.
- **`<slot>`** shows what is written between the tags, here the caption *Zoom*.
- **Attributes** are always strings and can be written in HTML. The `value` property reads and writes the attribute, and `attributeChangedCallback()` updates the control, so it does not matter which of the two is changed.
- **Events:** the control fires `change` only when the user changes the value, not when a script does, like native controls.
- **Keyboard and focus** work without extra code, because the buttons inside are native.

## Drawing it yourself

<Baseline id="autonomous-custom-elements" />
<Baseline id="shadow-parts" />
<Baseline id="state" />

Other controls draw themselves completely, like a widget with its own paint handler. With SVG there is no paint handler: the control changes the drawing, and the browser repaints it, sharp at every zoom level. Move the slider past 100 to see the gauge change its state.

<!--@include: @/components/custom-controls/dial-gauge.md-->
::: code-group
<<< @/components/custom-controls/dial-gauge.md{html}[HTML]
<<< @/components/custom-controls/dial-gauge.js[JS]
<<< @/styles/custom-controls.css#dial-gauge[CSS]
:::

- **`attachInternals()`** gives the control access to things that native elements have built in. `role` and the `aria…` properties tell screen readers that this drawing is a meter with a name and a value.
- **`internals.states`** holds custom states. The control only says *that* the value is high; the CSS of the page decides with `:state(high)` what that looks like.

For a plain bar, the native [`<meter>`](./progress) does the same job without any script. If a drawing has thousands of elements, use a `<canvas>` in the shadow DOM instead of SVG.

## Controls for forms

If the control is an input field, it should also submit its value with the form, take part in validation and work with `<label>`. The next chapter, [Custom Form Controls](./web-components), shows how.

## Less boilerplate with Lit

Everything above is plain browser API, and for a few controls that is all you need. If you write many of them, creating the HTML and keeping it up to date by hand becomes repetitive. [Lit](https://lit.dev/) is a small library that takes over this part: you declare the properties and a template, and Lit updates the shadow DOM when a property changes.

This is the zoom control from above, written with Lit:

<<< @/components/custom-controls/zoom-control-lit.js[JS (Lit)]

The result is still a normal custom element. The HTML and CSS that use it stay the same, so you can start without Lit and switch single controls later.
