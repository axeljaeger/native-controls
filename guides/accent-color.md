# Accent Color

Desktop systems have an accent color: one color that marks what is checked, filled or active in all controls. On the web, the browser has such a color too, usually blue. `accent-color` replaces it with your own.

## One line for all controls

<Baseline id="accent-color" />

The property is inherited. Set it once on `:root` and every native control of your app follows, or set it on a form or a panel to limit it to that part. Pick another color to see which parts change:

<!--@include: @/guides/accent-color/all-controls.md-->
::: code-group
<<< @/guides/accent-color/all-controls.md{html}[HTML]
<<< @/styles/accent-color.css#all-controls[CSS]
:::

The controls stay native. Size, shape, keyboard and focus do not change, and you do not have to redraw anything.

## Which controls use it

| Control | What gets the color |
|---|---|
| [Checkbox](../components/checkbox) | the box, when checked |
| [Radio button](../components/radio) | the ring and dot, when selected |
| [Slider](../components/slider) | the thumb and the filled part of the track |
| [Progress bar](../components/progress) | the filled part, or the moving part of a busy indicator |
| [Native switch](../components/switch#native-switch) | the track, when on. Browsers without native switches color the checkbox they show instead |

These controls ignore it:

- **Buttons, text fields, drop-down lists and list boxes.** They have no accent color. Style them with ordinary CSS.
- **[Meter](../components/progress#meter).** Its green, yellow and red carry a meaning.
- **Disabled and unchecked controls.** Browsers draw them in gray.
- **Controls with `appearance: none`.** You draw them yourself, so the browser has nothing left to color. See [below](#your-own-controls) how they can follow the accent color anyway.

## Readable with every color

A white check mark would be invisible on a yellow box. The browser takes care of that and switches to a dark check mark, and the slider gets a darker track:

<!--@include: @/guides/accent-color/contrast.md-->
::: code-group
<<< @/guides/accent-color/contrast.md{html}[HTML]
<<< @/styles/accent-color.css#contrast[CSS]
:::

Do not rely on it alone. Chrome on Android and Safari before version 26.2 do not adapt the check mark, and no browser checks whether the accent color stands out from your page background. A color that works on white can be too dark in dark mode. [`light-dark()`](./dark-light#your-own-colors-light-dark) sets one for each:

```css
:root {
  color-scheme: light dark;
  accent-color: light-dark(#6d28d9, #a78bfa);
}
```

## Your own controls

<Baseline id="system-color-accentcolor" />

A primary button or a selected chip should have the same color as the checkbox next to it. The system color `AccentColor` stands for the accent color of the element, and `AccentColorText` for a text color that is readable on it. So `accent-color` stays the only place where the color is written down:

<!--@include: @/guides/accent-color/own-controls.md-->
::: code-group
<<< @/guides/accent-color/own-controls.md{html}[HTML]
<<< @/styles/accent-color.css#own-controls[CSS]
:::

> [!WARNING]
> That `AccentColor` follows `accent-color` is new and first shipped in Chrome 159. Safari has it in its Technology Preview. Other browsers know the keyword, but use the color of the system or a fixed blue, so the checkbox and the button above may differ. The badge does not show this difference. Until all browsers agree, keep the color in a custom property and use it in both places:
>
> ```css
> :root {
>   --accent: #6d28d9;
>   accent-color: var(--accent);
> }
>
> .accent-button {
>   background: var(--accent);
>   color: white;
> }
> ```

## The accent color of the system

Many users have chosen an accent color in their system settings. With `accent-color: auto`, the default, a browser may use it. But the color also helps to recognize a user across websites, so browsers are careful with it:

| Browser | `AccentColor` without your own `accent-color` |
|---|---|
| Chrome, Edge | the system color only in [installed apps](./installation), and only in the first browser profile. Otherwise a fixed blue |
| Firefox | the system color on macOS, Linux and Android, a fixed blue on Windows |
| Safari | a fixed blue |

For an app that should feel like part of the system, leave `accent-color` alone and use `AccentColor` for your own controls. For an app with its own brand, set `accent-color`.

## References

- MDN: [accent-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color), [system colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color)
- Specification: [accent-color](https://drafts.csswg.org/css-ui-4/#widget-accent), [AccentColor](https://drafts.csswg.org/css-color-4/#valdef-color-accentcolor)
