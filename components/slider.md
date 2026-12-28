# Slider

A slider lets the user pick a value on a scale by dragging or with the keyboard. To only show a value, use a [progress bar or meter](./progress).

| Desktop | Web |
|---|---|
| Slider, track bar | `<input type="range">` |
| Tick marks | `<datalist>` connected with `list` |
| Vertical slider | `writing-mode: vertical-lr` |

## Native slider

<Baseline id="input-range" />
<Baseline id="datalist" />

`<input type="range">` is the slider. `min`, `max` and `step` define the scale, and the arrow keys, <kbd>Page Up</kbd>/<kbd>Page Down</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> work out of the box. A `<datalist>` connected with `list` adds tick marks in Chromium and Safari. `<output>` shows the current value; the form's `input` event updates it, and the progress bar below, while dragging.

<!--@include: @/components/slider/range-native.md-->
::: code-group
<<< @/components/slider/range-native.md{html}[HTML]
<<< @/styles/progress.css#progress-demo[CSS]
:::

## Styling the slider

The quickest change is [`accent-color`](../guides/accent-color), which recolors the native slider. For a completely own look, `appearance: none` removes the native drawing, and the track and thumb are styled through pseudo-elements, again per engine: `::-webkit-slider-runnable-track` and `::-webkit-slider-thumb`, or `::-moz-range-track` and `::-moz-range-thumb`. Firefox also colors the part left of the thumb with `::-moz-range-progress`. Chromium and Safari have no such part, so a one-line `oninput` passes the position to CSS as `--fill`.

<!--@include: @/components/slider/range-styled.md-->
::: code-group
<<< @/components/slider/range-styled.md{html}[HTML]
<<< @/styles/slider.css#slider[CSS]
<<< @/styles/slider.css#accent-range[CSS (accent)]
<<< @/styles/progress.css#progress-demo[CSS (layout)]
:::

## Vertical slider

<Baseline id="vertical-form-controls" />

A vertical slider, like in a mixer, is the same element in vertical writing mode. `writing-mode: vertical-lr` turns it, and `direction: rtl` puts the minimum at the bottom. The keyboard follows: the up arrow raises the value.

<!--@include: @/components/slider/range-vertical.md-->
::: code-group
<<< @/components/slider/range-vertical.md{html}[HTML]
<<< @/styles/slider.css#vertical[CSS]
:::
