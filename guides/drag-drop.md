<script setup>
import { onMounted, onUnmounted } from 'vue'
import { imageDrop, ignoreStrayFiles } from './drag-drop/image-drop.js'
import { sortableList } from './drag-drop/sortable-list.js'
import { trashBin } from './drag-drop/trash.js'
import { copyOrMove } from './drag-drop/copy-move.js'
import { dragContact, dataInspector } from './drag-drop/data-formats.js'

const page = new AbortController()

onMounted(() => {
  const id = (name) => document.getElementById(name)
  imageDrop(id('image-drop'), id('image-list'), id('image-status'))
  ignoreStrayFiles(page.signal)
  sortableList(id('build-steps'), id('build-steps-status'))
  trashBin(id('desk-files'), id('trash'), id('trash-files'), id('trash-count'), id('trash-status'))
  copyOrMove(id('folders'), id('folders-status'))
  dragContact(id('contact'))
  dataInspector(id('inspector'))
})

onUnmounted(() => page.abort())
</script>

# Drag & Drop

Dragging works on the web much like in a desktop application, and across its borders: users can drag files from the file manager into the page, and text or links from the page into other programs. The browser draws the picture at the pointer and handles <kbd>Esc</kbd>. The page decides what can be dragged, where it can be dropped and what happens then.

<Baseline id="draganddrop" />

| Desktop | Web |
|---|---|
| Start a drag | `draggable="true"` and the `dragstart` event |
| Data object with several formats | `event.dataTransfer` with MIME types |
| “Can I drop here?” | `dragover` event, `preventDefault()` means yes |
| Copy, move or link cursor | `dropEffect` |
| Receive the data | `drop` event |
| Drag finished or canceled | `dragend` event on the source |

The rule that surprises everyone: **an element rejects drops unless its `dragover` handler calls `preventDefault()`**. Without it, the `drop` event never fires.

## Accept files

A file input is already a drop target. Give it some padding and a border, and the user can drop files on the whole area, click it or use the keyboard. This needs no JavaScript, and the files are sent with the form.

<Baseline id="input-file-multiple" />
<Baseline id="file-selector-button" />

<!--@include: @/guides/drag-drop/file-input.md-->
::: code-group
<<< @/guides/drag-drop/file-input.md{html}[HTML]
<<< @/styles/drag-drop.css#file-input[CSS]
:::

CSS cannot tell that a file is above the input, though. For a highlight, a preview or your own handling of the files, you need a drop zone with a script.

## Drop zone with preview

The zone is a `<label>` around a file input. A click or the keyboard opens the file dialog, and a drop delivers the same kind of `File` objects. They stay in the browser, nothing is uploaded here.

<Baseline id="file" />

<!--@include: @/guides/drag-drop/image-drop.md-->
::: code-group
<<< @/guides/drag-drop/image-drop.md{html}[HTML]
<<< @/styles/drag-drop.css#image-drop[CSS]
<<< @/guides/drag-drop/image-drop.js#image-drop{js}[JS]
:::

`accept="image/*"` is only a filter for the file dialog. Dropped files can have any type, so the script checks them again, and a server has to check them once more.

If the user misses the zone, the browser opens the file and your app is gone. Reject files everywhere else on the page:

<<< @/guides/drag-drop/image-drop.js#ignore-stray-files{js}

## Sort a list

Drag an item to a new place. A line shows where it will land, and the list only changes on the drop, so <kbd>Esc</kbd> cancels without any extra code. The arrow buttons do the same without dragging.

<!--@include: @/guides/drag-drop/sortable-list.md-->
::: code-group
<<< @/guides/drag-drop/sortable-list.md{html}[HTML]
<<< @/styles/drag-drop.css#sortable-list[CSS]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
<<< @/guides/drag-drop/sortable-list.js{js}[JS]
:::

The list handles `dragover` itself instead of every single item. That way the gaps between the items are part of the drop target, too.

## Drag to the trash

The trash lights up as soon as a file is dragged, so the user sees where it can go. It is also a button: a click shows its content, and *Put back* restores a file. Being able to undo is better than asking for confirmation.

<Baseline id="popover" />
<Baseline id="anchor-positioning" />

<!--@include: @/guides/drag-drop/trash.md-->
::: code-group
<<< @/guides/drag-drop/trash.md{html}[HTML]
<<< @/styles/drag-drop.css#trash[CSS]
<<< @/guides/drag-drop/trash.js{js}[JS]
:::

The files carry a private MIME type. During `dragover`, a page can read the types but not the data, because the user may only be passing by on the way to another window. The type is therefore the way to recognize what is being dragged. Text or a file from the desktop does not have it, and the trash rejects it.

## Copy or move

File managers move by default and copy while a modifier key is held. Drag a file to the other folder, then try it again with <kbd>Ctrl</kbd> (<kbd>⌥ Option</kbd> on macOS) and watch the pointer.

<!--@include: @/guides/drag-drop/copy-move.md-->
::: code-group
<<< @/guides/drag-drop/copy-move.md{html}[HTML]
<<< @/styles/drag-drop.css#copy-move[CSS]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
<<< @/guides/drag-drop/copy-move.js{js}[JS]
:::

The source lists the allowed effects in `effectAllowed`, the target picks one in `dropEffect`. If they do not match, the drop is rejected. Neither moves anything by itself, that is up to your code.

## Exchange data with other applications

Like the clipboard, a drag can carry the same content in several formats, and the target takes the one it understands best. Drag the contact into the field below, then into a text editor or a mail. The field shows everything it receives, so also try a file, a link or selected text from another program.

<!--@include: @/guides/drag-drop/data-formats.md-->
::: code-group
<<< @/guides/drag-drop/data-formats.md{html}[HTML]
<<< @/styles/drag-drop.css#data-formats[CSS]
<<< @/guides/drag-drop/data-formats.js{js}[JS]
:::

- `text/plain`: works nearly everywhere, always provide it.
- `text/html`: formatted text for word processors and mail programs.
- `text/uri-list`: links, for example for the bookmarks bar.

## Touch screens

On phones and tablets, a long press starts the drag. This works in Chrome on Android and in Safari on iOS and iPadOS, but Firefox on Android does not start drags by touch. If dragging is essential on touch screens, use [pointer events](../components/windows#floating-tool-window) instead. They work the same with mouse, pen and finger, but only inside your page, and you have to draw the dragged element and find the drop target yourself.

## Accessibility

- Dragging is impossible with a keyboard and hard for many people with a mouse. Every example here has a second way: a file dialog, buttons or the clipboard. WCAG requires an [alternative with single clicks](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html).
- Report the result in an `<output>`. Screen readers announce it, for example “Compile: position 1 of 5”.
- Keep the focus on the button when its item moves, so that it can be pressed several times.
- Do not mark the drop target with color alone. Here, the border or the icon changes as well.

## Further reading

- [HTML Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API) (MDN)
- [File drag and drop](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop) (MDN)
- [Drag and drop](https://html.spec.whatwg.org/multipage/dnd.html) (HTML Standard)
