<script setup>
import { onMounted, onUnmounted } from 'vue'
import { textEditor } from './files/text-editor.js'
import { recentFiles } from './files/recent-files.js'
import { openLaunchedFile } from './files/launch.js'

const page = new AbortController()

onMounted(() => {
  const id = (name) => document.getElementById(name)
  const recent = recentFiles(id('recent-list'), id('recent-clear'), (handle) => editor.open(handle))
  const editor = textEditor(id('text-editor'), { signal: page.signal, onFile: recent.add })
  openLaunchedFile(editor.open)
})

onUnmounted(() => page.abort())
</script>

# Open & Save Files

A web app can open a file from the disk, change it and save it back to the same place, with the file dialogs of the operating system. Nothing is uploaded, the file stays on the computer.

This works in Chromium-based browsers such as Chrome and Edge. Firefox and Safari can open files, but only save them as a download. The examples on this page handle both cases.

| Desktop | Web |
|---|---|
| “Open” dialog | `<input type="file">` or `showOpenFilePicker()` |
| “Save as” dialog | `showSaveFilePicker()`, otherwise a download |
| “Choose folder” dialog | `showDirectoryPicker()` |
| File path | File handle, the page never sees the path |
| File type filter | `accept` |
| Recent files | File handles in IndexedDB |
| File type association | `file_handlers` in the manifest of the installed app |
| “Save changes before closing?” | `beforeunload` event |

## Open a file

If your app only reads files, a file input is all you need. It opens the file dialog and gives you a `File` with name, size and content. It also accepts files that are [dropped onto it](./drag-drop#accept-files).

<Baseline id="input-file" />
<Baseline id="file" />

<!--@include: @/guides/files/open-input.md-->
::: code-group
<<< @/guides/files/open-input.md{html}[HTML]
<<< @/styles/files.css#file-viewer[CSS]
:::

`accept` is a filter in the dialog, not a check. The user can switch it off, so your code has to cope with any file.

## Open, save and save as

To write to the file as well, you need a **file handle**. It is a reference to the file on the disk, similar to a path. You get one from `showOpenFilePicker()` or `showSaveFilePicker()`, but only after a click or a key press, and only for files the user has chosen.

Open a text file, change it and press <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>⌘ Cmd</kbd>+<kbd>S</kbd> on macOS, see [Shortcuts](./shortcuts)). A dot in front of the name marks unsaved changes.

<Baseline id="file-system-access" />
<Baseline id="beforeunload" />

<!--@include: @/guides/files/text-editor.md-->
::: code-group
<<< @/guides/files/text-editor.md{html}[HTML]
<<< @/styles/files.css#text-editor[CSS]
<<< @/guides/files/text-editor.js#editor{js}[JS (editor)]
<<< @/guides/files/file-access.js{js}[JS (file access)]
:::

What a desktop developer should know about it:

- **The first save asks for permission.** Choosing a file in the open dialog only allows reading. The browser asks before the page writes to it for the first time. A file from the save dialog can be written right away.
- **Saving is safe.** `createWritable()` writes to a temporary copy, and `close()` replaces the original. If something fails in between, the old file is still intact.
- **Canceling is an exception.** When the user closes the dialog, the promise rejects with an `AbortError`. Catch it and do nothing.
- **Some folders are off limits.** The browser refuses system folders and asks the user to choose a different one.
- **Other programs can change the file.** `(await handle.getFile()).lastModified` tells you when it was last written. Compare it before you overwrite somebody else's changes.
- **`file.text()` always reads UTF-8.** For other encodings, use `new TextDecoder('windows-1252').decode(await file.arrayBuffer())`. Writing text always produces UTF-8.

`beforeunload` shows a warning when the user closes the tab with unsaved changes. The browser determines the text. For everything inside your app, use your own [dialog with “Save” and “Don't save”](../components/overlays). The example uses `confirm()` to stay short.

## Recent files

File handles can be stored in IndexedDB and still work after a restart of the browser. Files that you open or save in the editor above appear here. Reload the page and click one: it opens without a file dialog. In browsers without file handles, the list stays empty.

<Baseline id="file-system-access" />
<Baseline id="indexeddb" />

<!--@include: @/guides/files/recent-files.md-->
::: code-group
<<< @/guides/files/recent-files.md{html}[HTML]
<<< @/styles/files.css#recent-files[CSS]
<<< @/guides/files/recent-files.js#recent-files{js}[JS]
<<< @/guides/files/recent-files.js#store{js}[JS (IndexedDB)]
:::

The handle survives, the permission may not. `requestPermission()` asks again if necessary. When the user returns to the page, Chrome also offers “Allow on every visit”. In an installed app, permissions persist without this question.

A handle only knows the name of the file, not its folder. If the file was moved or deleted, `getFile()` fails with a `NotFoundError`, and the editor shows the message.

## Open a folder

An editor or a photo manager often works with a whole folder. `showDirectoryPicker()` returns a handle for it, and the files and subfolders can be listed and changed without more dialogs:

```js
const folder = await showDirectoryPicker({ mode: 'readwrite' })

for await (const [name, handle] of folder) {
  console.log(handle.kind, name) // "file" or "directory"
}

const file = await folder.getFileHandle('notes.txt', { create: true })
```

To only read a folder, `<input type="file" webkitdirectory>` works in all browsers. It delivers a flat list of all files, including those in subfolders.

<Baseline id="input-file-webkitdirectory" />

## Open files with the installed app

An [installed app](./installation) can register for file types. It then appears under *Open with* in the file manager, and the user can make it the default for a double-click. This works on desktop systems, not on phones.

<Baseline id="app-file-handlers" />

This site is registered for the made-up type `.ncnote`. This is the entry in its manifest:

```json
"file_handlers": [
  {
    "action": "/native-controls/guides/files",
    "accept": { "application/x-native-controls-note": [".ncnote"] }
  }
]
```

`action` is the page that opens. It receives the files through the launch queue, as the same kind of handles the file dialog returns:

<<< @/guides/files/launch.js#launch{js}

To try it out:

1. [Install this site](./installation#install-button) with Chrome or Edge.
2. Save a text from the editor above as `hello.ncnote`.
3. Double-click the file in the file manager, or choose *Open with → Native Controls*.

The browser asks once whether the app may open this type of file. Then the file appears in the editor, and <kbd>Ctrl</kbd>+<kbd>S</kbd> writes it back.

- Give your own format its own extension and MIME type. Registering for `text/plain` makes your app a candidate for all kinds of text files.
- Several selected files arrive together in `files`. With `"launch_type": "multiple-clients"`, each one gets its own window.
- If `file_handlers` changes in an update of the app, the browser asks the user again.

## Accessibility

- The file dialogs belong to the operating system and are accessible without your help. A drop zone alone is not, always offer a button as well.
- Report the result in an `<output>`, as the editor does with “Saved notes.txt”. Screen readers announce it.
- Show errors in the page instead of only in the console. A full disk or a missing permission is nothing the user can guess.

## Further reading

- [The File System Access API](https://developer.chrome.com/articles/file-system-access/) (Chrome for Developers)
- [Persistent permissions for the File System Access API](https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api) (Chrome for Developers)
- [Associate files with your PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Associate_files_with_your_PWA) (MDN)
- [browser-fs-access](https://github.com/GoogleChromeLabs/browser-fs-access): a small library with the same fallbacks for all browsers
