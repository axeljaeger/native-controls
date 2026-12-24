<script setup>
import { withBase } from 'vitepress'
</script>

# Layouts

Desktop toolkits arrange widgets with layout objects: horizontal and vertical boxes, grids, stretchable spacers. On the web the layout is a property of the container. Two CSS layouts cover almost everything: **Flexbox** for one row or column, **Grid** for areas in two directions.

| Desktop | Web |
|---|---|
| Horizontal or vertical box | `display: flex`, with `flex-direction: column` for vertical |
| Grid or form layout | `display: grid` |
| Spacing between widgets | `gap` |
| Content margins | `padding` |
| Spacer, stretch | `margin-inline-start: auto` or an element with `flex: 1` |
| Stretch factor | The number in `flex: 2` or `2fr` |
| Main window with toolbar, central area and status bar | Grid with `height: 100dvh` |
| Scroll area | `overflow: auto` |

For panes that the user can resize, see [Splitter](../components/windows#splitter).

## Toolbar with a spacer

<Baseline id="flexbox" />
<Baseline id="focusgroup" />

A toolbar is a flex container. In a flex row, an automatic margin takes all the free space, so no extra element is needed: `margin-inline-start: auto` on the Share button pushes it and everything after it to the right edge.

<!--@include: @/guides/layouts/toolbar-push.md-->
::: code-group
<<< @/guides/layouts/toolbar-push.md{html}[HTML]
<<< @/styles/layouts.css#toolbar-push[CSS]
<<< @/styles/layouts.css#toolbar[CSS (toolbar)]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
<<< @/styles/buttons-select.css#toolbar-toggle[CSS (toggle)]
:::

The `focusgroup` attribute adds the keyboard behavior of a desktop toolbar: the whole bar is one stop for <kbd>Tab</kbd>, and the arrow keys move between the buttons. In browsers without it, every button is its own <kbd>Tab</kbd> stop, so the toolbar remains usable. See [Tab Focus](./focus#one-tab-stop-for-a-toolbar) for details and nested groups.

### Several spacers

With more than one gap, a spacer element is easier to read. It works like the spacer item of a desktop toolbar: all elements with `flex: 1` share the free space equally, and one with `flex: 2` gets twice as much.

<!--@include: @/guides/layouts/toolbar-spacer.md-->
::: code-group
<<< @/guides/layouts/toolbar-spacer.md{html}[HTML]
<<< @/styles/layouts.css#toolbar-spacer[CSS]
<<< @/styles/layouts.css#toolbar[CSS (toolbar)]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
:::

### Centered title

<Baseline id="grid" />

Two equal spacers only center the middle part if the left and right groups have the same width. A title bar usually has different ones. A grid with the columns `1fr auto 1fr` solves this: both sides get the same width, whatever they contain. `minmax(0, auto)` also allows the title to shrink, so a long one ends with an ellipsis.

<!--@include: @/guides/layouts/toolbar-title.md-->
::: code-group
<<< @/guides/layouts/toolbar-title.md{html}[HTML]
<<< @/styles/layouts.css#toolbar-title[CSS]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
:::

## Styling a toolbar

The toolbar above is docked: it has a slightly different background than the content and a line along the edge where the content begins. Most of the look comes from a few properties:

- `gap` sets the distance between the buttons, `padding` the distance to the edge.
- The buttons have no border or background of their own and only show one on hover.
- `<hr>` is a real separator. Inside a flex row it only needs a width of one pixel and `align-self: stretch`.
- To keep a toolbar visible while the page scrolls, add `position: sticky; top: 0`.

### Floating toolbars

With a border on all sides, round corners and a shadow, the same toolbar floats above the content. `flex-direction: column` turns it into a vertical tool palette. All parts of the workspace share one grid cell, and `place-self` picks the edge, so no coordinates are needed.

<!--@include: @/guides/layouts/toolbar-floating.md-->
::: code-group
<<< @/guides/layouts/toolbar-floating.md{html}[HTML]
<<< @/styles/layouts.css#toolbar-floating[CSS]
<<< @/styles/layouts.css#toolbar[CSS (toolbar)]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
:::

### Labels only when there is room

<Baseline id="container-queries" />

Many desktop toolbars can show icons with or without text. A container query makes that choice automatically. It checks the width of the pane around the toolbar, not of the window, so it also works in a narrow sidebar. Drag the lower right corner to try it:

<!--@include: @/guides/layouts/toolbar-adaptive.md-->
::: code-group
<<< @/guides/layouts/toolbar-adaptive.md{html}[HTML]
<<< @/styles/layouts.css#toolbar-adaptive[CSS]
<<< @/styles/layouts.css#toolbar-push[CSS (push)]
<<< @/styles/layouts.css#toolbar[CSS (toolbar)]
:::

## Centering

<Baseline id="align-content-block" />

Vertical centering used to be famously difficult in CSS. Today it is one line, and which one depends on what you want to center:

- **Only vertically:** `align-content: center` works on any block with a height.
- **In both directions:** `display: grid` with `place-content: center`.
- **One item in the remaining space:** `margin: auto` on an item in a flex container.

<!--@include: @/guides/layouts/centering.md-->
::: code-group
<<< @/guides/layouts/centering.md{html}[HTML]
<<< @/styles/layouts.css#centering[CSS]
<<< @/styles/layouts.css#centering-boxes[CSS (boxes)]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

> [!TIP]
> If nothing moves vertically, the container is probably only as high as its content. A block fills the available width by itself, but not the height. Give it a `height` or `min-height`.

## Filling the window

<Baseline id="viewport-unit-variants" />

A page that is centered in the window needs a container as high as the window. `100dvh` is 100 % of the *dynamic viewport height*: on phones it follows the address bar as it appears and disappears. The older `100vh` ignores the address bar there, so the bottom of the page can be hidden behind it.

Use `min-height`, not `height`: if the window is too small for the content, the page grows and scrolls instead of cutting something off. The frame below is a window of its own. Resize it at the lower right corner, or [open the page in a new tab](./layouts/demo/welcome){target="_blank"}.

<div class="page-frame">
  <iframe :src="withBase('/guides/layouts/demo/welcome.html')" title="Welcome page example" loading="lazy"></iframe>
</div>

::: code-group
<<< @/guides/layouts/welcome.md{html}[HTML]
<<< @/styles/layouts.css#welcome[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
<<< @/styles/buttons-select.css#role-buttons[CSS (button roles)]
:::

## App layout

A desktop main window does not scroll as a whole. Toolbar and status bar stay in place, and each pane has its own scroll bar. Three things make a page behave this way:

1. The container has `height: 100dvh`, this time not `min-height`, because it must not grow.
2. The middle row is `minmax(0, 1fr)`. It takes the remaining height and, thanks to the `0`, may be smaller than its content.
3. The panes have `overflow: auto`.

`grid-template` draws the window as a small map of named areas. In a narrow window, a media query replaces the map, and the sidebar moves above the content. Resize the frame to see it, or [open the page in a new tab](./layouts/demo/app-shell){target="_blank"}.

<div class="page-frame">
  <iframe :src="withBase('/guides/layouts/demo/app-shell.html')" title="App layout example" loading="lazy"></iframe>
</div>

::: code-group
<<< @/guides/layouts/app-shell.md{html}[HTML]
<<< @/styles/layouts.css#app-shell[CSS]
<<< @/styles/layouts.css#toolbar[CSS (toolbar)]
<<< @/styles/layouts.css#toolbar-push[CSS (push)]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
:::

> [!NOTE]
> If a pane refuses to scroll and pushes the status bar out of the window, look for a missing `0`. Grid rows with a plain `1fr` and flex items never get smaller than their content unless you write `minmax(0, 1fr)` or `min-height: 0`.

Together with an [installed app](./installation), which has no address bar and no tabs, this layout looks like a classic main window.

## Real full screen

<Baseline id="fullscreen" />

For a presentation, a video or a kiosk display, `requestFullscreen()` shows a single element on the whole screen, without any browser controls. It has to be called from a user action such as a click. The user can always leave with <kbd>Esc</kbd>. The `:fullscreen` pseudo-class adapts the styling, and the centering needs no change.

<!--@include: @/guides/layouts/fullscreen.md-->
::: code-group
<<< @/guides/layouts/fullscreen.md{html}[HTML]
<<< @/styles/layouts.css#fullscreen[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

## Accessibility

- Give every toolbar an `aria-label`, and every button without text one as well.
- The order in the HTML is the order for the keyboard and for screen readers. Do not rearrange items with `order` or grid areas in a way that contradicts it.
- A pane that scrolls but contains nothing focusable needs `tabindex="0"`, so that it can be scrolled with the keyboard in every browser.
- Use `<header>`, `<nav>`, `<main>` and `<footer>` for the areas of the window. Screen readers offer them as jump targets.
- Prefer `rem` over `px` for the size of panes, so that they grow with the user's font size.

## Further reading

- [Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox) and [Grid](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids) (MDN)
- [The large, small, and dynamic viewport units](https://web.dev/blog/viewport-units) (web.dev)
- [Request for developer feedback: focusgroup](https://developer.chrome.com/blog/focusgroup-rfc) (Chrome for Developers)
