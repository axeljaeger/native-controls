<script setup>
import { onMounted } from 'vue'

// Lottie only runs in the browser
onMounted(async () => {
  const { lottieCheckboxes } = await import('./checkbox/lottie-checkbox.js')
  lottieCheckboxes()
})
</script>

# Checkbox

On the web, a checkbox is `<input type="checkbox">`, ideally wrapped in a `<label>` so the text is clickable too. Its look can be changed in several steps, from one CSS line to a designer's animation. In every step, the real checkbox stays in the page: it keeps keyboard handling, focus, the checked state and form submission. Only its drawing changes.

## Check box with label

<Baseline id="input-checkbox" />

A check box switches one option on or off. Wrap it in a `<label>`, so the text is clickable too and names the check box for screen readers.

<!--@include: @/components/checkbox/checkbox-label.md-->
::: code-group
<<< @/components/checkbox/checkbox-label.md{html}[HTML]
:::

## Checkbox group

Several check boxes in a `<fieldset>` let the user choose any number of options, and the `<legend>` names the group. Every option shows its state, so this is easier to discover than a [list box](./lists#list-box) with multiple selection. It uses the same styles as the [radio group](./radio).

<!--@include: @/components/checkbox/checkbox-group.md-->
::: code-group
<<< @/components/checkbox/checkbox-group.md{html}[HTML]
<<< @/styles/radio.css#radio-group[CSS (radio group)]
:::

## Accent color

`accent-color` recolors the native checkbox without redrawing it. The browser still picks a check mark color with enough contrast.

<Baseline id="accent-color" />

<!--@include: @/components/checkbox/checkbox-accent.md-->
::: code-group
<<< @/components/checkbox/checkbox-accent.md{html}[HTML]
<<< @/styles/checkbox.css#checkbox-accent[CSS]
:::

## Animated check mark

To draw the box yourself, hide the native checkbox visually (it stays focusable and clickable through the label) and draw the box next to it. Here the check mark is an SVG path that is "drawn" by animating `stroke-dashoffset`. `input:checked + svg` connects the state to the drawing.

<Baseline id="svg" />

<!--@include: @/components/checkbox/checkbox-css-animated.md-->
::: code-group
<<< @/components/checkbox/checkbox-css-animated.md{html}[HTML]
<<< @/styles/checkbox.css#checkbox-css-animated[CSS]
:::

## Icon toggle

An icon-only checkbox, like the eye that shows and hides a layer in an image editor. Both icons sit in the same grid cell, and the checked state decides which one is visible. A short slide makes the change noticeable. `aria-label` names the checkbox, because there is no visible text.

<Baseline id="has" />

<!--@include: @/components/checkbox/checkbox-icon-toggle.md-->
::: code-group
<<< @/components/checkbox/checkbox-icon-toggle.md{html}[HTML]
<<< @/styles/checkbox.css#checkbox-icon-toggle[CSS]
:::

## Lottie animation

When a designer delivers an animation from After Effects or a tool like LottieFiles, [Lottie](https://airbnb.io/lottie/) plays it in the browser. The animation is a JSON file. A few lines of JavaScript play it forward when the checkbox gets checked and backward when it gets unchecked. The native checkbox stays in charge, so keyboard, focus and forms keep working, and the state is correct even before the script has loaded.

The animation used here (`checkmark.lottie.json`, 0.5 s) is made for this page: the box shrinks a little, fills, and the check mark is drawn. With *reduce motion* enabled in the system settings, it jumps straight to the end state.

<!--@include: @/components/checkbox/checkbox-lottie.md-->
::: code-group
<<< @/components/checkbox/checkbox-lottie.md{html}[HTML]
<<< @/styles/checkbox.css#checkbox-lottie[CSS]
<<< @/components/checkbox/lottie-checkbox.js[JS]
:::

> [!NOTE]
> Lottie needs a JavaScript library ([lottie-web](https://github.com/airbnb/lottie-web), about 150 KB for the SVG-only build), so it is a trade-off. For simple transitions, the CSS versions above are lighter. Use Lottie when the animation is designed elsewhere and should be played back exactly.

## Soon: style the check mark directly

The examples above hide the native checkbox or add an animation library, because CSS cannot reach the check mark itself. A [W3C draft](https://www.w3.org/TR/css-forms-1/#checkmark) wants to change that: `appearance: base` gives the checkbox a simple look that is the same in every browser, and the `::checkmark` pseudo-element is its check mark. No extra markup is needed:

<!--@include: @/components/checkbox/checkbox-checkmark.md-->
::: code-group
<<< @/components/checkbox/checkbox-checkmark.md{html}[HTML]
<<< @/styles/checkbox.css#checkbox-checkmark[CSS]
:::

The draft also gives radio buttons a `::checkmark`. For the options of a [customizable select](./dropdown#customizable-select), it already works today.

> [!NOTE]
> As of December 2026, no browser supports this for checkboxes by default, and details of the draft can still change. Chrome has a [preview](https://chromestatus.com/feature/5104958101913600) behind “Experimental Web Platform features” on the page `chrome://flags`. Without support, the example is a normal native checkbox.

## Related topics

- [Switch](./switch): an on/off switch, which is a checkbox in disguise
- [Toggle button](./buttons#toggle-button): a checkbox that looks like a tool button
- [Radio Group](./radio): choose exactly one of several options
