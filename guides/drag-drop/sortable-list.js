// Lets the user sort a list by dragging its items or with their buttons
export function sortableList(list, status) {
  let dragged = null

  // The item in front of which the dragged one would land, null: at the end
  const itemBelow = (y) =>
    [...list.children].find((item) => {
      const box = item.getBoundingClientRect()
      return y < box.top + box.height / 2
    }) ?? null

  function mark(before) {
    for (const item of list.children) {
      item.classList.toggle('sortable__item--drop-before', item === before)
    }
    list.classList.toggle('sortable--drop-end', before === null)
  }

  function clearMark() {
    mark(undefined)
  }

  function move(item, before) {
    list.insertBefore(item, before)
    const position = [...list.children].indexOf(item) + 1
    const label = item.querySelector('.sortable__label').textContent
    status.value = `${label}: position ${position} of ${list.children.length}`
  }

  list.addEventListener('dragstart', (event) => {
    dragged = event.target.closest('.sortable__item')
    event.dataTransfer.effectAllowed = 'move'
    // What other applications get, e.g. a text editor
    event.dataTransfer.setData('text/plain', dragged.querySelector('.sortable__label').textContent)
    // Later, so that the picture at the pointer is not faded as well
    const item = dragged
    setTimeout(() => {
      // A very short drag can already be over
      if (dragged === item) item.classList.add('sortable__item--dragged')
    })
  })

  list.addEventListener('dragover', (event) => {
    if (!dragged) return // Something else, e.g. a file
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    mark(itemBelow(event.clientY))
  })

  list.addEventListener('dragleave', (event) => {
    if (!list.contains(event.relatedTarget)) clearMark()
  })

  list.addEventListener('drop', (event) => {
    if (!dragged) return
    event.preventDefault()
    move(dragged, itemBelow(event.clientY))
  })

  // Always fires at the end, also after Escape
  list.addEventListener('dragend', (event) => {
    event.target.classList.remove('sortable__item--dragged')
    clearMark()
    dragged = null
  })

  // The way without dragging
  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-move]')
    if (!button) return
    const item = button.closest('.sortable__item')
    if (button.dataset.move === 'up' && item.previousElementSibling) {
      move(item, item.previousElementSibling)
    } else if (button.dataset.move === 'down' && item.nextElementSibling) {
      move(item, item.nextElementSibling.nextElementSibling)
    }
    button.focus() // Moving an element in the document takes its focus away
  })
}
