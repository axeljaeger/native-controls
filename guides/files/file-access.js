// #region pick
const types = [{
  description: 'Text files',
  accept: { 'text/plain': ['.txt', '.md', '.ncnote'] }
}]

export const canSaveInPlace = 'showSaveFilePicker' in globalThis

// Both dialogs remember their last folder under this id
export async function pickFileToOpen() {
  const [handle] = await showOpenFilePicker({ id: 'notes', types })
  return handle
}

export function pickFileToSave(suggestedName) {
  return showSaveFilePicker({ id: 'notes', types, suggestedName })
}
// #endregion pick

// #region write
export async function writeFile(handle, text) {
  const stream = await handle.createWritable() // May ask for permission
  await stream.write(text)
  await stream.close() // The file on disk changes only now
}
// #endregion write

// #region fallback
// For browsers without the pickers: a file input and a download
export function chooseFile(input) {
  return new Promise((resolve, reject) => {
    input.value = '' // Allows choosing the same file again
    input.onchange = () => resolve(input.files[0])
    input.oncancel = () => reject(new DOMException('Canceled', 'AbortError'))
    input.click()
  })
}

export function downloadFile(name, text) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
}
// #endregion fallback
