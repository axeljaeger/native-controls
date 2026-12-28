# Item Wheel

A drop-down list whose popup is not a list at all: it opens as a wheel around the button, like the weapon or item wheel of a computer game. Under the hood it is still a plain `<select>`, without any JavaScript.

<Baseline id="customizable-select" />
<Baseline id="anchor-positioning" />
<Baseline id="sibling-count" />
<Baseline id="shape-function" />

<!--@include: @/showcase/item-wheel/item-wheel.md-->
::: code-group
<<< @/showcase/item-wheel/item-wheel.md{html}[HTML]
<<< @/styles/showcase-item-wheel.css#item-wheel[CSS]
:::

## How it works

- `appearance: base-select` makes the select and its popup, `::picker(select)`, fully stylable.
- `position-area: center` places the popup over the button instead of below it, so the button becomes the hub of the wheel.
- Every option fills the whole wheel. `clip-path: shape(…)` cuts it to a slice, and only the visible slice reacts to the mouse.
- `sibling-index()` and `sibling-count()` turn each slice to its place. Add or remove an option, and the wheel divides itself again.
- A box shadow would follow the square popup. `filter: drop-shadow(…)` follows the visible slices.
- `@starting-style` lets the wheel spin open. For the way back, `transition-behavior: allow-discrete` keeps the closed popup visible until it has spun out. Safari removes a closed popup at once [^exit-animation], so there a copy of the wheel without its items, drawn with `::after`, spins out instead. Users who prefer reduced motion see it without the animations.

## What stays native

The up and down arrow keys move around the wheel, typing a letter jumps to an item, <kbd>Enter</kbd> selects and <kbd>Esc</kbd> closes. The value is submitted with the form. Browsers that lack one of the features show a normal select with the same options.

## Should you use it?

For a real application: probably not. A normal list is easier to scan, takes less space and has room for more options. This page shows how far a native control can be restyled. In a game or a playful interface it may even fit.

Others have built round popups in their own ways, all worth a look: a "Rounded select" from the time of `<selectlist>`, the experimental predecessor of the customizable select [^selectlist], a radial emoji picker [^abusing-selects] and a radial menu [^radial-menu], both based on today's `<select>`.

## References

[^exit-animation]: WebKit Bugzilla: [Customizable select issues](https://bugs.webkit.org/show_bug.cgi?id=308811)
[^selectlist]: Microsoft Edge: [`<selectlist>` demos](https://microsoftedge.github.io/Demos/selectlist)
[^abusing-selects]: CSS-Tricks: [Abusing Customizable Selects](https://css-tricks.com/abusing-customizable-selects/)
[^radial-menu]: CSS Script: [Pure CSS Radial Menu with Native Select Element](https://www.cssscript.com/radial-menu-native-select/)
