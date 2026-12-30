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

The name of the icon is in a `data-icon` attribute of the button, so the icon does not need an element of its own. [How data-icon works](#how-data-icon-works) explains this step by step.

The drawbacks: the whole font is loaded even for three icons, every icon has only one color, and until the font has loaded the user sees the plain words.

<!--@include: @/guides/icons/icon-font.md-->
::: code-group
<<< @/guides/icons/icon-font.md{html}[HTML]
<<< @/styles/icons.css#icon-font[CSS]
<<< @/styles/icons.css#icon-common[CSS (common)]
:::

### How data-icon works

<Baseline id="attr-contents" />
<Baseline id="alt-text-generated-content" />

`data-icon` is not a feature of the browser. It is a name that this site made up, and four standard features turn it into a picture. The three buttons below have the same HTML apart from the class. Each one adds a step in CSS:

<!--@include: @/guides/icons/icon-steps.md-->
::: code-group
<<< @/guides/icons/icon-steps.md{html}[HTML]
<<< @/styles/icons.css#icon-steps[CSS]
<<< @/styles/buttons.css#styled-button[CSS (button)]
:::

1. **The attribute stores the name.** HTML allows any attribute that starts with `data-` on every element. The browser keeps the value and does nothing with it, so the first button looks like any other button.
2. **`::before` shows the name.** This pseudo-element is an additional box inside the button, in front of its text, that exists only in CSS. `content` says what is in it, and `attr(data-icon)` reads the value of the attribute. The second button therefore shows the word "star".
3. **The font turns the name into a picture.** Fonts can contain *ligatures*: one glyph that replaces several letters, originally for pairs such as "fi". Material Icons has a ligature for every icon name, so the letters s-t-a-r become a star. Any name from the [list of icons](https://fonts.google.com/icons?icon.set=Material+Icons) works, spaces are written as underscores: `folder_open`.
4. **The slash hides the name from screen readers.** They read generated text too, and would say "star Rate". The text after the slash in `content` is read instead, and here it is empty. A button without visible text needs an `aria-label`.

The rule needs the font. This line in the `<head>` loads it:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
```

If a word appears instead of the icon:

- The name is misspelled, or the font has not loaded.
- `letter-spacing` or `text-transform: uppercase` is inherited from the button. The first switches ligatures off, the second changes the letters. Reset them on `::before`.

`::before` does not exist everywhere. A text field has none, and `<selectedcontent>` copies only the content of an `<option>`, not its attributes. The [customizable select](../components/dropdown#customizable-select) therefore uses a `<span>` for each icon. With `appearance: none`, check boxes and radio buttons can have a `::before`, see [toggle button](../components/buttons#toggle-button).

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
