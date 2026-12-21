# Progress, Slider & Meter

Controls that show or set a value on a scale: a progress bar for a running task, a level indicator for a measured value, and a slider to pick a value. HTML has a native element for each of them.

| Desktop | Web |
|---|---|
| Progress bar | `<progress value max>` |
| Busy indicator, progress without a known end | `<progress>` without `value` |
| Level indicator, capacity bar | `<meter>` with `low`, `high` and `optimum` |
| Slider, track bar | `<input type="range">` |
| Tick marks | `<datalist>` connected with `list` |
| Vertical slider | `writing-mode: vertical-lr` |

## Progress bar

<Baseline id="progress" />

`<progress>` shows how much of a task is done. With `value` and `max` it is determinate. Without `value` it is indeterminate: the browser shows an animation that says "working on it", like a busy indicator. Screen readers announce it as a progress bar with its percentage. The text inside is only a fallback.

<!--@include: @/components/progress/progress-native.md-->
::: code-group
<<< @/components/progress/progress-native.md{html}[HTML]
<<< @/styles/progress.css#progress-demo[CSS]
:::

### Styling the progress bar

With `appearance: none` the bar can be styled freely. The filled part is a pseudo-element, and here the engines differ: Chromium and Safari use `::-webkit-progress-bar` and `::-webkit-progress-value`, Firefox uses `::-moz-progress-bar`. The `:indeterminate` pseudo-class styles the bar without a value; here a block slides back and forth.

<!--@include: @/components/progress/progress-styled.md-->
::: code-group
<<< @/components/progress/progress-styled.md{html}[HTML]
<<< @/styles/progress.css#progress[CSS]
<<< @/styles/progress.css#progress-demo[CSS (layout)]
:::

## Meter

<Baseline id="meter" />

`<meter>` shows a measured value within a known range, such as the fill level of a disk. It is not a progress bar: nothing is "done" when it is full. `low`, `high` and `optimum` split the range into zones, and the browser colors the bar by the zone the value is in. Here `optimum="0"` says that low is good, so the bar turns yellow above `low` and red above `high`. The styled version keeps that logic and only changes the colors.

<!--@include: @/components/progress/meter.md-->
::: code-group
<<< @/components/progress/meter.md{html}[HTML]
<<< @/styles/progress.css#meter[CSS]
<<< @/styles/progress.css#progress-demo[CSS (layout)]
:::

## Slider

<Baseline id="input-range" />
<Baseline id="datalist" />

`<input type="range">` is the slider. `min`, `max` and `step` define the scale, and the arrow keys, <kbd>Page Up</kbd>/<kbd>Page Down</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> work out of the box. A `<datalist>` connected with `list` adds tick marks in Chromium and Safari. `<output>` shows the current value; the form's `input` event updates it, and the progress bar below, while dragging.

<!--@include: @/components/progress/range-native.md-->
::: code-group
<<< @/components/progress/range-native.md{html}[HTML]
<<< @/styles/progress.css#progress-demo[CSS]
:::

### Styling the slider

The quickest change is `accent-color`, which recolors the native slider. For a completely own look, `appearance: none` removes the native drawing, and the track and thumb are styled through pseudo-elements, again per engine: `::-webkit-slider-runnable-track` and `::-webkit-slider-thumb`, or `::-moz-range-track` and `::-moz-range-thumb`. Firefox also colors the part left of the thumb with `::-moz-range-progress`. Chromium and Safari have no such part, so a one-line `oninput` passes the position to CSS as `--fill`.

<!--@include: @/components/progress/range-styled.md-->
::: code-group
<<< @/components/progress/range-styled.md{html}[HTML]
<<< @/styles/progress.css#slider[CSS]
<<< @/styles/progress.css#accent-range[CSS (accent)]
<<< @/styles/progress.css#progress-demo[CSS (layout)]
:::

### Vertical slider

<Baseline id="vertical-form-controls" />

A vertical slider, like in a mixer, is the same element in vertical writing mode. `writing-mode: vertical-lr` turns it, and `direction: rtl` puts the minimum at the bottom. The keyboard follows: the up arrow raises the value.

<!--@include: @/components/progress/range-vertical.md-->
::: code-group
<<< @/components/progress/range-vertical.md{html}[HTML]
<<< @/styles/progress.css#vertical[CSS]
:::
