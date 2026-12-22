<script setup>
import { onMounted } from 'vue'
import { makeDraggable } from './windows/drag-window.js'
import { ownWindow } from './windows/own-window.js'

onMounted(() => {
  makeDraggable(document.getElementById('color-window'))
  ownWindow(document.getElementById('clock-panel'), document.getElementById('clock-window-button'))
})
</script>

# Windows & Panels

Desktop applications are built from panes that the user arranges: splitters between them, floating tool windows, and sometimes separate top-level windows. A web page is a single window, but CSS and a few APIs get surprisingly close.

| Desktop | Web |
|---|---|
| Splitter | Flexbox + CSS `resize` |
| Floating tool window, undocked panel | `popover="manual"` + `resize` + a small drag script |
| Separate always-on-top window | Document Picture-in-Picture |

## Splitter

The CSS `resize` property gives an element a resize grip in its bottom right corner. Combined with Flexbox, that is a splitter: the sidebar can be resized horizontally, the editor vertically, and the console takes the space that is left. `min-width` / `max-width` limit how far the user can drag, like the minimum sizes of a desktop splitter.

The grip can only grow an element to the right and down. That is why the panes before the divider carry it, the sidebar and the editor, and not the console: on the console, the grip would sit at the bottom edge of the window, and dragging it toward the divider would make the console smaller.

<Baseline id="resize" />

<!--@include: @/components/windows/splitter.md-->
::: code-group
<<< @/components/windows/splitter.md{html}[HTML]
<<< @/styles/windows.css#splitter[CSS]
:::

> [!NOTE]
> `resize` only offers a grip in the corner, not a draggable bar along the whole edge, and it does not work on touch screens. For a full-height splitter bar, a few lines of JavaScript with pointer events are needed, as in the next example.

## Floating tool window

A tool window floats above the page and stays open while the user works with the rest of the page, like the color or layer panels in an image editor. `popover="manual"` puts it in the top layer and keeps it open until it is closed explicitly. `resize: both` makes it resizable. Moving it by its title bar needs a small script: pointer events and `setPointerCapture()` work with mouse, pen and touch.

<Baseline id="popover" />
<Baseline id="pointer-events" />

<!--@include: @/components/windows/tool-window.md-->
::: code-group
<<< @/components/windows/tool-window.md{html}[HTML]
<<< @/styles/windows.css#tool-window[CSS]
<<< @/components/windows/drag-window.js[JS]
:::

## Own window

The Document Picture-in-Picture API opens a real, always-on-top window that can contain any HTML, not only video. The page moves an element into it, and the element keeps working, because it is the same element with the same event listeners. When the user closes the window, the element moves back. Useful for a timer, a call control or a palette that should stay visible while the user works in another application.

<Baseline id="document-picture-in-picture" />

<!--@include: @/components/windows/own-window.md-->
::: code-group
<<< @/components/windows/own-window.md{html}[HTML]
<<< @/styles/windows.css#own-window[CSS]
<<< @/components/windows/own-window.js[JS]
:::
