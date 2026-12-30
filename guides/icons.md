# Icons

Desktop toolkits load icons from resource files or an icon theme. On the web there are several ways to put an icon next to a label, and they differ mainly in one point: **can the icon take the text color?** An icon that follows `color` and `font-size` adapts to hover states, dark mode and disabled buttons without extra work.

| Technique | Follows text color | Multi-color | Extra request |
|---|---|---|---|
| Icon font | yes | no | font file |
| Inline SVG | yes (`currentColor`) | yes | none |
| SVG sprite with `<use>` | yes (`currentColor`) | yes | none, or one sprite file |
| CSS mask | yes (`background-color`) | no | one file per icon, or data URL |
| `<img>` | no | yes | one file per icon |

In every technique, a purely decorative icon is hidden from screen readers: with `aria-hidden="true"`, with `alt=""` on an image, or with an empty text after the slash in the CSS `content`. The reason: the text next to it already says what it means. An icon without text, such as a [tool button](../components/buttons#toolbar-button), needs an accessible name on its button instead.

## Icon font

An icon font maps names to glyphs: with ligatures, the text `star` turns into a star. The icon behaves exactly like text, so `font-size` and `color` style it. This site loads [Material Icons](https://fonts.google.com/icons) from Google Fonts in the page head.

The icon does not need an element of its own. Its name is in a `data-icon` attribute of the button, and `::before` draws it with `content: attr(data-icon) / ""`. So the HTML stays a bare `<button>`, a check box or a list item, and CSS decides what the icon looks like. The name must not be normal text of the button: screen readers would read it aloud. All examples of this site use this pattern.

The class `material-icons` that comes with the font is the other way: `<span class="material-icons" aria-hidden="true">star</span>`. Use it where CSS cannot generate content, for example inside an `<option>` whose content is [copied to the closed select](../components/dropdown#customizable-select).

The drawbacks: the whole font is loaded even for three icons, every icon has only one color, and until the font has loaded the user sees the plain words.

<!--@include: @/guides/icons/icon-font.md-->
::: code-group
<<< @/guides/icons/icon-font.md{html}[HTML]
<<< @/styles/icons.css#icon-font[CSS]
<<< @/styles/icons.css#icon-common[CSS (common)]
:::

## Inline SVG

<Baseline id="svg" />

The SVG markup sits right in the HTML. With `fill: currentColor` it takes the text color, and a size of `1em` makes it scale with the font. Because the paths are part of the page, CSS can reach them, for example to draw the same shape as an outline.

<!--@include: @/guides/icons/inline-svg.md-->
::: code-group
<<< @/guides/icons/inline-svg.md{html}[HTML]
<<< @/styles/icons.css#inline-svg[CSS]
<<< @/styles/icons.css#icon-common[CSS (common)]
:::

## SVG sprite

When the same icons appear many times, define each one once as a `<symbol>` in a hidden SVG and reference it with `<use href="#id">`. That is the web counterpart of an icon resource file. The sprite can also be an external file: `<use href="icons.svg#play">`.

<!--@include: @/guides/icons/svg-sprite.md-->
::: code-group
<<< @/guides/icons/svg-sprite.md{html}[HTML]
<<< @/styles/icons.css#svg-sprite[CSS]
<<< @/styles/icons.css#inline-svg[CSS (inline SVG)]
<<< @/styles/buttons.css#tool-button[CSS (tool button)]
:::

## CSS mask

<Baseline id="masks" />

A mask uses an SVG file only as a stencil: the element is filled with `background-color: currentColor`, and the mask cuts out the shape. The icon stays in CSS, keeps the HTML free of paths, and still follows the text color. Here the SVG is a data URL; in a real project it would usually be a file.

<!--@include: @/guides/icons/css-mask.md-->
::: code-group
<<< @/guides/icons/css-mask.md{html}[HTML]
<<< @/styles/icons.css#css-mask[CSS]
<<< @/styles/icons.css#icon-common[CSS (common)]
:::

## Image

An `<img>` with an SVG or PNG is the simplest way, and the only one that keeps the original colors of a multi-color icon or logo. CSS cannot change its colors, so it does not adapt to hover states or dark mode.

<!--@include: @/guides/icons/img-icon.md-->
::: code-group
<<< @/guides/icons/img-icon.md{html}[HTML]
<<< @/styles/icons.css#img-icon[CSS]
:::
