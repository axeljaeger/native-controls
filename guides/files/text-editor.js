import {
  canSaveInPlace, pickFileToOpen, pickFileToSave, writeFile, chooseFile, downloadFile
} from './file-access.js'

// #region editor
export function textEditor(form, { signal, onFile = () => {} }) {
  const { text, title, status, fallback, ...buttons } = Object.fromEntries(
    [...form.elements].map((element) => [element.name, element]))
  let handle = null // The file on disk, null for a new document
  let name = 'Untitled.txt'
  let saved = '' // Text at the time of the last save
  let lineEnd = '\n'

  const isModified = () => text.value !== saved
  const showTitle = () => { title.value = (isModified() ? '• ' : '') + name }
  const mayDiscard = () => !isModified() || confirm(`Discard the changes in ${name}?`)

  function show(content, file) {
    // A <textarea> only knows \n. Remember what the file uses.
    lineEnd = content.includes('\r\n') ? '\r\n' : '\n'
    text.value = content
    saved = text.value
    name = file?.name ?? 'Untitled.txt'
    status.value = file ? `Opened ${name}` : 'New document'
    showTitle()
    text.focus()
  }

  async function openHandle(newHandle) {
    const file = await newHandle.getFile()
    const content = await file.text()
    if (!mayDiscard()) return
    handle = newHandle
    show(content, file)
    onFile(handle)
  }

  async function open() {
    if (canSaveInPlace) return openHandle(await pickFileToOpen())
    const file = await chooseFile(fallback)
    const content = await file.text()
    if (mayDiscard()) show(content, file)
  }

  async function save({ as = false } = {}) {
    // The user can keep typing while the file is written
    const value = text.value
    const content = value.replaceAll('\n', lineEnd)
    if (canSaveInPlace) {
      const target = as || !handle ? await pickFileToSave(name) : handle
      await writeFile(target, content)
      handle = target
      name = handle.name
      status.value = `Saved ${name}`
    } else {
      downloadFile(name, content)
      status.value = `Downloaded ${name}`
    }
    saved = value
    showTitle()
    if (handle) onFile(handle)
  }

  const saveAs = () => save({ as: true })

  function create() {
    if (!mayDiscard()) return
    handle = null
    show('')
  }

  // Runs one command after the other and reports what went wrong
  let queue = Promise.resolve()
  let latest = null
  function run(command) {
    if (command === latest) return // A double-click opens only one dialog
    latest = command
    queue = queue.then(command).catch((error) => {
      // AbortError: the user closed the file dialog, that is not a failure
      if (error.name !== 'AbortError') status.value = `Failed: ${error.message}`
    }).finally(() => {
      if (latest === command) latest = null
    })
  }

  buttons.new.onclick = () => run(create)
  buttons.open.onclick = () => run(open)
  buttons.save.onclick = () => run(save)
  buttons['save-as'].onclick = () => run(saveAs)
  if (!canSaveInPlace) {
    buttons.save.textContent = 'Download'
    buttons['save-as'].hidden = true
  }

  form.onkeydown = (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 's') return
    event.preventDefault() // Do not save the web page
    run(event.shiftKey ? saveAs : save)
  }

  text.oninput = showTitle

  // "Leave site?" when the tab or the window is closed
  window.addEventListener('beforeunload', (event) => {
    if (isModified()) event.preventDefault()
  }, { signal })

  return { open: (handle) => run(() => openHandle(handle)) }
}
// #endregion editor
