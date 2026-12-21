# Collapsible & Accordion

Sections the user can expand and collapse, like an expander in GTK, a collapsible group box, or the sections of a settings dialog. HTML has a native element for that: `<details>` with a `<summary>` as its always visible header. Opening, closing, keyboard handling (<kbd>Enter</kbd> / <kbd>Space</kbd> on the summary) and the expanded state for screen readers come for free.

## Collapsible

Without any CSS, the browser draws a small triangle in front of the summary.

<!--@include: @/components/collapsible/collapsible-basic.md-->
::: code-group
<<< @/components/collapsible/collapsible-basic.md{html}[HTML]
:::

Add the `open` attribute to show the content initially. The browser keeps the attribute in sync, so `details[open]` can be used in CSS and the `toggle` event tells JavaScript about changes.

## Styling

The summary is a normal element. Hide the default marker with `list-style: none` and draw your own, for example a chevron that rotates when the section opens.

<!--@include: @/components/collapsible/collapsible-styled.md-->
::: code-group
<<< @/components/collapsible/collapsible-styled.md{html}[HTML]
<<< @/styles/collapsible.css#expander[CSS]
:::

## Accordion (exclusive)

Give several `<details>` elements the same `name`, and only one of them can be open at a time: opening one closes the others, like radio buttons. No JavaScript is needed.

<!--@include: @/components/collapsible/accordion-exclusive.md-->
::: code-group
<<< @/components/collapsible/accordion-exclusive.md{html}[HTML]
<<< @/styles/collapsible.css#accordion[CSS]
<<< @/styles/collapsible.css#expander[CSS (expander)]
:::

## Animation

The hidden part of a `<details>` element can be selected with the `::details-content` pseudo element. Animating its height from `0` to `auto` used to be impossible in CSS. `interpolate-size: allow-keywords` allows it. `content-visibility … allow-discrete` keeps the content visible until the closing transition has finished.

<!--@include: @/components/collapsible/accordion-animated.md-->
::: code-group
<<< @/components/collapsible/accordion-animated.md{html}[HTML]
<<< @/styles/collapsible.css#accordion-animated[CSS]
<<< @/styles/collapsible.css#accordion[CSS (accordion)]
<<< @/styles/collapsible.css#expander[CSS (expander)]
:::

> [!NOTE]
> This is a progressive enhancement. Where `interpolate-size` is not supported yet (currently Firefox and Safari), the content fades in and out without the height animation. Where `::details-content` is not supported, the sections simply open and close.

## Browser support

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| `<details>`, `<summary>` | yes | yes | yes |
| `name` (exclusive accordion) | 120 | 130 | 17.2 |
| `::details-content` | 131 | 143 | 18.4 |
| `interpolate-size` | 129 | – | – |

Versions from [MDN browser compatibility data](https://github.com/mdn/browser-compat-data).
