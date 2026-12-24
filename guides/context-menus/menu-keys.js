// #region open-menu
// The menu that a button opens. Items that only close a menu have none.
const menuOf = (button) =>
  button?.popoverTargetAction === 'hide' ? null : button?.popoverTargetElement

function open(button) {
  button.focus() // Esc returns the focus to this button
  menuOf(button).showPopover({ source: button })
  menuOf(button).querySelector('button').focus()
}
// #endregion open-menu

// #region submenu-keys
// → opens a submenu, ← and Esc close it
export function submenuKeys(root) {
  root.addEventListener('keydown', (event) => {
    const item = event.target.closest('.menu-popup button')
    const submenu = item?.closest('.menu-popup--sub')
    if (event.key === 'ArrowRight' && menuOf(item)) {
      open(item)
    } else if (submenu && ['ArrowLeft', 'Escape'].includes(event.key)) {
      submenu.hidePopover()
      // The browser only restores the focus for the first menu, not for submenus
      submenu.previousElementSibling.focus()
    } else return
    event.preventDefault()
  })
}
// #endregion submenu-keys

// #region submenu-hover
// Resting on an item opens its submenu and closes the one of its neighbor
export function submenuHover(root) {
  let timer, waiting
  // Not pointerover: it also fires when a menu opens below a resting pointer
  root.addEventListener('pointermove', (event) => {
    const item = event.target.closest('.menu-popup button')
    if (event.pointerType !== 'mouse' || item === waiting) return
    clearTimeout(timer)
    waiting = item
    if (!item) return
    // The delay lets the pointer cross other items on its way to the submenu
    timer = setTimeout(() => {
      waiting = null
      const menu = item.closest('.menu-popup')
      if (!menu.matches(':popover-open')) return
      for (const other of menu.querySelectorAll(':scope > :popover-open')) {
        if (other !== menuOf(item)) other.hidePopover()
      }
      menuOf(item)?.showPopover({ source: item })
      item.focus()
    }, 200)
  })
}
// #endregion submenu-hover

// #region menubar-keys
// ↓ opens a menu of the bar, ← and → switch to its neighbor
export function menubarKeys(bar) {
  const buttons = [...bar.querySelectorAll(':scope > button')]
  const opened = () => buttons.findIndex((button) => menuOf(button).matches(':popover-open'))

  bar.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return // Already used by a submenu
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (event.key === 'ArrowDown' && buttons.includes(event.target)) {
      open(event.target)
    } else if (step && opened() >= 0) {
      open(buttons.at((opened() + step) % buttons.length))
    } else return
    event.preventDefault()
  })

  // While one menu is open, pointing at another one is enough
  bar.addEventListener('pointermove', (event) => {
    const index = buttons.indexOf(event.target)
    if (event.pointerType === 'mouse' && index >= 0 && opened() >= 0 && opened() !== index) {
      open(event.target)
    }
  })
}
// #endregion menubar-keys
