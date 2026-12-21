# Dark & Light

Desktop toolkits follow the system theme on their own: a Qt or GTK app turns dark when the user switches the system to dark mode. On the web you get the same behavior with two small building blocks, `color-scheme` and `light-dark()`.

In general, do not implement your own theme switcher. The operating system already has one, and users expect web apps to follow it.

## Native controls: `color-scheme`

The `color-scheme` property tells the browser which schemes your page supports. The browser then draws native controls, scrollbars and the default page background in the matching colors. No other CSS is needed for that.

```css
:root {
  color-scheme: light dark;
}
```

With `light dark`, the browser picks the scheme the user has chosen in the system settings. You can also set it on a single element. The example below forces one box to light and one to dark, so you can compare them side by side:

<!--@include: @/guides/dark-light/native-schemes.md-->
::: code-group
<<< @/guides/dark-light/native-schemes.md{html}[HTML]
<<< @/styles/dark-light.css#native-schemes[CSS]
:::

The boxes use the system colors `Canvas` and `CanvasText`. Like the controls, they resolve differently depending on the `color-scheme` of the element.

## Your own colors: `light-dark()`

For your own colors, `light-dark(light-value, dark-value)` returns the first value in light mode and the second one in dark mode. It only works where `color-scheme` allows both schemes, so set `color-scheme: light dark` first, as shown above.

<!--@include: @/guides/dark-light/light-dark-card.md-->
::: code-group
<<< @/guides/dark-light/light-dark-card.md{html}[HTML]
<<< @/styles/dark-light.css#light-dark-card[CSS]
:::

All component examples on this site use `light-dark()` wherever they set a background or text color, so they work in both modes.

`light-dark()` is supported in all major browsers since 2024 (Baseline). [^light-dark]

## The older way: `prefers-color-scheme`

Before `light-dark()`, you had to repeat every color inside a media query:

```css
.card {
  background: #eff6ff;
  color: #1e3a8a;
}

@media (prefers-color-scheme: dark) {
  .card {
    background: #172554;
    color: #dbeafe;
  }
}
```

This still works and is useful when more than colors change, for example a different image or shadow. For plain colors, `light-dark()` keeps both values in one place.

## References

[^light-dark]: MDN: [light-dark()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark), [color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme)
