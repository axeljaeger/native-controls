// Lets the user move a window by dragging its title bar, like a desktop
// tool window. Resizing is done by CSS (resize: both).
export function makeDraggable(win, handle = win.querySelector('.tool-window__title')) {
  handle.addEventListener('pointerdown', start => {
    // Clicks on buttons in the title bar (e.g. close) are not drags
    if (start.target.closest('button')) return
    // No text selection or native drag while moving the window
    start.preventDefault()
    const offsetX = start.clientX - win.offsetLeft
    const offsetY = start.clientY - win.offsetTop
    // Keep receiving pointer events even when the pointer leaves the title bar
    handle.setPointerCapture(start.pointerId)

    const move = e => {
      win.style.left = `${Math.max(0, Math.min(innerWidth - 40, e.clientX - offsetX))}px`
      win.style.top = `${Math.max(0, Math.min(innerHeight - 40, e.clientY - offsetY))}px`
    }
    const stop = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', stop)
      handle.removeEventListener('pointercancel', stop)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', stop)
    handle.addEventListener('pointercancel', stop)
  })
}
