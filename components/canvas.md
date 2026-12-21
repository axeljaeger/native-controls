<script setup>
import { onMounted } from 'vue'
import { sketchOverlay } from './canvas/sketch-overlay.js'
import { chartLabels } from './canvas/chart-labels.js'
import { rotatedCard } from './canvas/rotated-card.js'
import { nodeEditor } from './canvas/node-editor.js'

onMounted(() => {
  sketchOverlay(document.getElementById('sketch-canvas'))

  const examples = {
    'chart-canvas': chartLabels,
    'card-canvas': rotatedCard,
    'nodes-canvas': nodeEditor,
    // three.js is large: load it only here, and only where it can be used
    'solar-canvas': async (canvas) => (await import('./canvas/solar-system.js')).solarSystem(canvas),
  }
  const supported = 'drawElementImage' in CanvasRenderingContext2D.prototype
  for (const [id, setup] of Object.entries(examples)) {
    const canvas = document.getElementById(id)
    if (supported) {
      setup(canvas)
    } else {
      // Without HTML-in-Canvas the HTML inside the canvas is not shown at all
      const ctx = canvas.getContext('2d')
      ctx.font = '16px sans-serif'
      ctx.fillStyle = 'gray'
      ctx.fillText('This example needs HTML-in-Canvas (Chrome or Edge 157+).', 16, 32)
    }
  }
})
</script>

# Canvas & Overlays

A `<canvas>` is a blank bitmap you draw on with JavaScript, the web counterpart of a custom paint widget: a `QWidget` with its own `paintEvent()`, a WinForms `OnPaint`, or an OpenGL view. Desktop toolkits let you put real widgets on such a surface, for example with `QGraphicsProxyWidget` in a `QGraphicsView`. This chapter shows two ways to do the same on the web.

| Desktop | Web |
|---|---|
| Widgets floating over a paint widget or `QOpenGLWidget` | HTML stacked on top of the canvas with CSS Grid |
| `QGraphicsProxyWidget`, controls inside a `QGraphicsScene` | HTML-in-Canvas: `<canvas content="drawable">` and `drawElementImage()` |
| `paintEvent()` | the canvas `paint` event |
| `update()` | `canvas.requestPaint()` |

Unlike the other chapters, every example here needs a few lines of JavaScript, because drawing on a canvas is always done by script. The JavaScript is shown in its own tab.

## Overlay on a canvas

<Baseline id="canvas-2d" />

The classic approach works in every browser: the canvas does the drawing, and normal HTML controls sit on top of it. Instead of `position: absolute`, the canvas and the toolbar share one cell of a CSS grid (`grid-area: 1 / 1`). The toolbar reuses the [tool buttons](./buttons-select#toolbar-button) and stays a separate element, so it is not part of the drawing.

<!--@include: @/components/canvas/sketch-overlay.md-->
::: code-group
<<< @/components/canvas/sketch-overlay.md{html}[HTML]
<<< @/components/canvas/sketch-overlay.js#sketch-overlay{js}[JS]
<<< @/styles/canvas.css#sketch-overlay[CSS]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
<<< @/styles/buttons-select.css#toolbar-toggle[CSS (toggle)]
:::

The limit of this approach: the HTML can only sit *above* the drawing, axis-aligned, in its own layer. It cannot be rotated with a scene, drawn behind other shapes, or follow an object that the canvas animates. That is what HTML-in-Canvas is for.

## HTML-in-Canvas

<Baseline id="canvas-html" />

HTML-in-Canvas lets a canvas draw its own child elements like images, while they stay real HTML: laid out with CSS, focusable, clickable, and read by screen readers. It takes three steps:

1. `content="drawable"` on the `<canvas>`: its children are laid out like normal content instead of being ignored as fallback content.
2. `drawable` on each child that you want to draw.
3. A `paint` event handler that draws them with `ctx.drawElementImage(element, x, y)`. The browser fires `paint` whenever a drawable child looks different, for example after typing into an input or a hover style. If something else changes, such as a slider outside the canvas or the time in an animation, call `canvas.requestPaint()`.

`drawElementImage()` also tells the browser where the element ended up, including any rotation or scaling. Clicks, focus rings, text carets, `getBoundingClientRect()` and anchored popovers all follow the drawn position.

All examples use this helper to keep the canvas sharp on high-resolution screens: it gives the canvas one pixel per device pixel. The `paint` handlers then scale by `devicePixelRatio`, so that they can draw in CSS pixels, and pass each element's CSS size to `drawElementImage(element, x, y, width, height)`. Without the size, the element is drawn at its size in device pixels, which the scaling would double.

<<< @/components/canvas/fit-canvas.js#fit-canvas{js}

> [!WARNING]
> HTML-in-Canvas is available in Chrome and Edge 157 or newer. Safari is working on it, Firefox has not decided yet. In other browsers the following examples show only a note, because the HTML inside the canvas is not displayed at all.

## Rich labels in a chart

<Baseline id="canvas-html" />

Text in a canvas used to mean `fillText()`: one line, one font, no wrapping, no icons, invisible to screen readers. Here the chart title and the row labels are HTML with bold text, a line break and an icon font. The canvas draws only the bars. The values come from `data-value` attributes, so the HTML is the single source of the data.

<!--@include: @/components/canvas/chart-labels.md-->
::: code-group
<<< @/components/canvas/chart-labels.md{html}[HTML]
<<< @/components/canvas/chart-labels.js#chart-labels{js}[JS]
<<< @/styles/canvas.css#chart-labels[CSS]
:::

## Controls inside a canvas

<Baseline id="canvas-html" />

A form drawn rotated, like a widget in a rotated `QGraphicsView`. You can still click into the text field, type, tick the check box and move between them with <kbd>Tab</kbd>. The browser maps every click back through the rotation. Typing changes how the form looks, so the browser fires `paint` by itself. The slider sits outside the canvas, so it calls `requestPaint()`.

<!--@include: @/components/canvas/rotated-card.md-->
::: code-group
<<< @/components/canvas/rotated-card.md{html}[HTML]
<<< @/components/canvas/rotated-card.js#rotated-card{js}[JS]
<<< @/styles/canvas.css#rotated-card[CSS]
:::

## Menus and dialogs from a canvas

<Baseline id="canvas-html" />
<Baseline id="anchor-positioning" />
<Baseline id="interest-invokers" />

A small node editor: the connection is drawn by the canvas, the nodes are HTML. Drag a node by its title. Its <span class="material-icons" style="font-size: 1em; vertical-align: middle">more_vert</span> button shows a tool tip on hover and opens a menu with `popovertarget`. *Rename…* opens a modal dialog with `commandfor`, as in [Dialogs & Overlays](./overlays#modal-dialog).

Menus, tool tips and dialogs live outside the canvas, in the top layer. Anchor positioning still places each menu right below the button that opened it, wherever the canvas has drawn that button.

<!--@include: @/components/canvas/node-editor.md-->
::: code-group
<<< @/components/canvas/node-editor.md{html}[HTML]
<<< @/components/canvas/node-editor.js#node-editor{js}[JS]
<<< @/styles/canvas.css#node-editor[CSS]
<<< @/styles/buttons-select.css#split-button[CSS (menu)]
<<< @/styles/overlays.css#menu-button[CSS (left aligned)]
<<< @/styles/overlays.css#tooltip[CSS (tool tip)]
<<< @/styles/overlays.css#dialog[CSS (dialog)]
:::

## Solar system with labeled planets

<Baseline id="canvas-html" />
<Baseline id="anchor-positioning" />

A 3D scene with [three.js](https://threejs.org/): the planets are WebGL spheres, and each label is a `<button>` that floats above its planet. Click a label (or <kbd>Tab</kbd> to it and press <kbd>Enter</kbd>) to open a fact sheet, a popover anchored to the moving label.

In WebGL, HTML is drawn as a texture instead of with `drawElementImage()`. three.js (0.188 or newer) wraps this:

- `new THREE.HTMLTexture(button)` turns the button into a texture and updates it whenever the button changes, for example on hover or focus. Under the hood it uses `texElementSubImage2D()`.
- A 2D context knows where it drew an element, WebGL does not. `InteractionManager` computes where each label plane ends up on screen and passes that to `canvas.updateElementGeometry()`. Clicks, focus and the anchored popover then follow the label through the 3D scene.

*Pause* stops the orbits; with reduced motion enabled in the system, the scene starts paused.

<!--@include: @/components/canvas/solar-system.md-->
::: code-group
<<< @/components/canvas/solar-system.md{html}[HTML]
<<< @/components/canvas/solar-system.js#solar-system{js}[JS]
<<< @/styles/canvas.css#solar-system[CSS]
:::

## Accessibility

- Drawable elements stay in the accessibility tree, with the position where they are drawn. Screen readers read the chart labels and can operate the controls.
- A canvas without drawable children is an image to assistive technology. Give it an `aria-label`, as the sketch pad does, and keep controls outside of it.
- Elements that are not drawn at the moment are still in the DOM. Hide them with `hidden` or `inert`, so that they cannot be reached with <kbd>Tab</kbd>.

## Limits

- For privacy, the browser leaves some things out of the drawing: images and fonts from other origins without CORS, spelling markers, and the styling of visited links.
- The `paint` event is only available as a property (`canvas.onpaint = …`) or with `addEventListener('paint', …)`. An inline `onpaint="…"` attribute does not work.
- In WebGPU, `drawElementImageToTexture()` puts HTML on a texture, like `texElementSubImage2D()` in WebGL. See the [WICG demos](https://github.com/WICG/html-in-canvas#demos).
