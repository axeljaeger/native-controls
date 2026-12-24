// #region save-note
export function saveNote(form, status) {
  const isMac = navigator.platform.startsWith('Mac')

  form.addEventListener('keydown', (event) => {
    const modifier = isMac ? event.metaKey : event.ctrlKey
    if (!modifier || event.shiftKey || event.altKey || event.key?.toLowerCase() !== 's') return
    event.preventDefault() // No "Save page as" dialog
    if (!event.repeat) form.requestSubmit() // The same as a click on Save
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    status.value = `Saved at ${new Date().toLocaleTimeString('en')}`
  })
}
// #endregion save-note
