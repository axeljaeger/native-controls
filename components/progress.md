# Progress & Meter

Controls that show a value on a scale: a progress bar for a running task, and a level indicator for a measured value. To let the user set a value, use a [slider](./slider).

| Desktop | Web |
|---|---|
| Progress bar | `<progress value max>` |
| Busy indicator, progress without a known end | `<progress>` without `value` |
| Level indicator, capacity bar | `<meter>` with `low`, `high` and `optimum` |

## Progress bar

<Baseline id="progress" />

`<progress>` shows how much of a task is done. With `value` and `max` it is determinate. Without `value` it is indeterminate: the browser shows an animation that says "working on it", like a busy indicator. Screen readers announce it as a progress bar with its percentage. The text inside is only a fallback.

<!--@include: @/components/progress/progress-native.md-->
::: code-group
<<< @/components/progress/progress-native.md{html}[HTML]
<<< @/styles/progress.css#progress-demo[CSS]
:::

### Styling the progress bar

To change only the color, [`accent-color`](../guides/accent-color) is enough. With `appearance: none` the bar can be styled freely. The filled part is a pseudo-element, and here the engines differ: Chromium and Safari use `::-webkit-progress-bar` and `::-webkit-progress-value`, Firefox uses `::-moz-progress-bar`. The `:indeterminate` pseudo-class styles the bar without a value; here a block slides back and forth.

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
