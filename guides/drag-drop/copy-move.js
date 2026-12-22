// Drag files between folders: move by default, copy with Ctrl (macOS: Option)
export function copyOrMove(folders, status) {
  let dragged = null

  // What a drop on this folder would do
  function effectFor(event, folder) {
    if (event.ctrlKey || event.altKey) return 'copy'
    return folder.contains(dragged) ? 'none' : 'move'
  }

  function transfer(file, folder, effect) {
    const item = effect === 'copy' ? file.cloneNode(true) : file
    folder.querySelector('ul').append(item)
    const name = file.querySelector('.folder__name').textContent
    const target = folder.querySelector('strong').textContent
    status.value = `${name} ${effect === 'copy' ? 'copied' : 'moved'} to ${target}`
  }

  folders.addEventListener('dragstart', (event) => {
    dragged = event.target.closest('.folder__file')
    event.dataTransfer.setData('text/plain', dragged.querySelector('.folder__name').textContent)
    event.dataTransfer.effectAllowed = 'copyMove'
  })

  folders.addEventListener('dragend', () => { dragged = null })

  for (const folder of folders.querySelectorAll('.folder')) {
    folder.addEventListener('dragover', (event) => {
      if (!dragged) return
      event.preventDefault()
      // The browser shows the effect at the pointer, e.g. a plus sign for "copy"
      const effect = effectFor(event, folder)
      event.dataTransfer.dropEffect = effect
      folder.classList.toggle('folder--over', effect !== 'none')
    })

    folder.addEventListener('dragleave', (event) => {
      if (!folder.contains(event.relatedTarget)) folder.classList.remove('folder--over')
    })

    folder.addEventListener('drop', (event) => {
      if (!dragged) return
      event.preventDefault()
      folder.classList.remove('folder--over')
      const effect = effectFor(event, folder)
      if (effect !== 'none') transfer(dragged, folder, effect)
    })
  }

  // The way without dragging
  folders.addEventListener('click', (event) => {
    const button = event.target.closest('[data-effect]')
    if (!button) return
    const file = button.closest('.folder__file')
    const other = [...folders.querySelectorAll('.folder')].find((folder) => !folder.contains(file))
    transfer(file, other, button.dataset.effect)
    button.focus()
  })
}
