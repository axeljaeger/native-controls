# Animation Inspector

The side panel of an animation program: dense, dark, with a pastel color for every section. Drag across a field to change its value, set the diamonds to choose what moves, and press play. Everything in the panel is a native form control.

<Baseline id="has" />
<Baseline id="individual-transforms" />
<Baseline id="nesting" />
<Baseline id="customizable-select" />

<!--@include: @/showcase/inspector/inspector.md-->
::: code-group
<<< @/showcase/inspector/inspector.md{html}[HTML]
<<< @/styles/showcase-inspector.css#inspector-controls[CSS (controls)]
<<< @/styles/showcase-inspector.css#inspector-scrub[CSS (scrub field)]
<<< @/styles/showcase-inspector.css#inspector-key[CSS (key)]
<<< @/styles/showcase-inspector.css#inspector-viewport[CSS (viewport)]
<<< @/styles/showcase-inspector.css#inspector-animation[CSS (animation)]
:::

## What is what

| In the inspector | In HTML |
| --- | --- |
| Section that can be collapsed | `<details>` |
| Field with a bar, dragged to change | `<input type="range">` |
| X, Y and Z | `<input type="number">` |
| Shape | radio buttons |
| Color | `<input type="color">` |
| Diamond, play button | `<input type="checkbox">` |
| Easing | `<select>` with `appearance: base-select` |
| Reset | `<button type="reset">` |

## How it works

- **The bar of the scrub field** is the shadow of the slider's thumb. The thumb is a line of 3 pixels, its shadow is moved far to the left and cut off at the edge of the input. Firefox has `::-moz-range-progress` for this.
- **One color per section.** A section only sets `color`. Bars, captions and icons use `currentColor` and follow.
- **One event handler for the whole form.** `input` events bubble, so the form stores each value in a custom property named after its field: `rotation` becomes `--rotation`. The preview calculates with these properties.
- **Switches need no JavaScript.** The preview asks the form with `:has()`, for example `:has([name="grid"]:not(:checked))`.
- **The animation has no end keyframe.** If `to` is missing, the browser uses the current value. So the object always moves to the values in the inspector, even if they change while it is playing.
- **Reset** is built into the form. It restores the controls and each `<output>`, the handler only has to drop the custom properties.

## What stays native

<kbd>Tab</kbd> walks through the fields, the arrow keys change a value or the shape, <kbd>Space</kbd> toggles a diamond, a section or the preview. Screen readers announce sliders, checkboxes and groups with their names. Nothing moves until you press play.

One habit from animation programs is missing: a scrub field cannot be double-clicked to type a value, because a range input has no text mode. Where exact values matter, use a number field, as for the location.

## Should you use it?

The dense layout and the scrub fields are a good fit for an editor that people work in all day. For a settings page they are too small and too unusual. The [property grid](/components/lists#property-grid) is the plain version of the same idea.

The look is our own. Programs like Blender [^blender] were the inspiration for the way it works.

## References

[^blender]: Blender Manual: [Fields](https://docs.blender.org/manual/en/latest/interface/controls/buttons/fields.html)
