// A private type: only drags that carry it can be dropped on the trash
const FILE_TYPE = 'application/x-desk-file'

export function trashBin(files, trash, content, count, status) {
  function moveTo(list, item) {
    list.append(item)
    const deleted = list === content
    item.draggable = !deleted
    const name = item.querySelector('.desk__name').textContent
    const button = item.querySelector('button')
    button.textContent = deleted ? 'Put back' : 'Delete'
    button.ariaLabel = `${button.textContent} ${name}`
    count.textContent = content.children.length
    status.value = deleted ? `${name} moved to the trash` : `${name} put back`
  }

  files.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData(FILE_TYPE, event.target.id)
    event.dataTransfer.effectAllowed = 'move'
    trash.classList.add('trash--ready')
    // On the file itself: after the drop, it is no longer inside of "files"
    event.target.addEventListener('dragend', () => trash.classList.remove('trash--ready'), { once: true })
  })

  trash.addEventListener('dragover', (event) => {
    // The data itself is secret until the drop, only its types are visible
    if (!event.dataTransfer.types.includes(FILE_TYPE)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    trash.classList.add('trash--over')
  })

  trash.addEventListener('dragleave', (event) => {
    if (!trash.contains(event.relatedTarget)) trash.classList.remove('trash--over')
  })

  trash.addEventListener('drop', (event) => {
    event.preventDefault()
    trash.classList.remove('trash--over')
    const item = document.getElementById(event.dataTransfer.getData(FILE_TYPE))
    if (files.contains(item)) moveTo(content, item)
  })

  // The way without dragging, and the way back
  files.addEventListener('click', (event) => {
    if (!event.target.closest('button')) return
    moveTo(content, event.target.closest('li'))
    trash.focus() // The clicked button is hidden in the trash now
  })
  content.addEventListener('click', (event) => {
    if (!event.target.closest('button')) return
    moveTo(files, event.target.closest('li'))
    trash.focus()
  })
}
