// #region file-actions
export function fileActions(list, menu, status) {
  let file

  // Remember which row the shared menu belongs to
  const choose = (event) => {
    const row = event.target.closest('.file-list__row')
    if (row) file = row.querySelector('span').textContent
    return row
  }

  list.addEventListener('click', choose)
  menu.addEventListener('click', (event) => {
    const item = event.target.closest('button')
    if (item) status.value = `${item.textContent}: ${file}`
  })
  return choose
}
// #endregion file-actions

// #region context-menu
export function contextMenu(list, menu, choose) {
  list.addEventListener('contextmenu', (event) => {
    const row = choose(event)
    if (!row) return // Not on a file: keep the menu of the browser
    event.preventDefault()

    const button = row.querySelector('button')
    const open = () => {
      button.focus() // Closing the menu returns the focus to this button
      menu.showPopover({ source: button })

      // At the pointer instead of the button, but never outside of the window
      menu.style.positionArea = 'none'
      menu.style.left = `${Math.min(event.clientX, innerWidth - menu.offsetWidth)}px`
      menu.style.top = `${Math.min(event.clientY, innerHeight - menu.offsetHeight)}px`
    }

    // On macOS and Linux, the event fires while the mouse button is still down.
    // Firefox and Safari would treat its release as a click outside of the menu
    // and close it again, so wait for the release.
    if (event.buttons) addEventListener('pointerup', () => setTimeout(open), { once: true })
    else open()
  })

  // The next click on ⋮ shows the menu at the button again
  menu.addEventListener('toggle', (event) => {
    if (event.newState === 'closed') menu.removeAttribute('style')
  })
}
// #endregion context-menu
