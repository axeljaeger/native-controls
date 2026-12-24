// Deletes at once and offers to undo it, instead of asking "Are you sure?"
export function undoToast(list, stack, template) {
  // Always open, but invisible while empty. Screen readers only announce
  // changes in a status region that already exists.
  stack.showPopover()

  list.addEventListener('click', (event) => {
    const item = event.target.closest('button')?.closest('li')
    if (!item) return

    const toast = template.content.cloneNode(true).firstElementChild
    toast.querySelector('span').textContent = `${item.querySelector('span').textContent} deleted`

    // Hide the item for now. The next button gets the focus.
    item.hidden = true
    list.querySelector('li:not([hidden]) button')?.focus()

    toast.querySelector('button').addEventListener('click', () => {
      item.hidden = false
      item.querySelector('button').focus()
      toast.remove()
    })

    // The CSS animation is the timer. This is the place to really delete the file.
    toast.addEventListener('animationend', () => {
      item.remove()
      toast.remove()
    })
    stack.append(toast)
  })
}
