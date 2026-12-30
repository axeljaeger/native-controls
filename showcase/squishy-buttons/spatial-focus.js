// #region spatial-focus
// The free space between two boxes, seen in the direction of the move.
// Negative if the other box is not on that side.
const gaps = {
  up: (from, to) => from.top - to.bottom,
  down: (from, to) => to.top - from.bottom,
  left: (from, to) => from.left - to.right,
  right: (from, to) => to.left - from.right,
}

const centerX = (box) => box.left + box.width / 2

// Focuses the nearest button in a direction: 'up', 'down', 'left' or 'right'.
// Returns false if there is none.
export function moveFocus(container, direction) {
  const buttons = [...container.querySelectorAll('button:enabled')]
  const current = document.activeElement
  let target

  if (buttons.includes(current)) {
    const from = current.getBoundingClientRect()
    const vertical = direction === 'up' || direction === 'down'
    target = buttons
      .map((button) => {
        const to = button.getBoundingClientRect()
        return {
          button,
          gap: Math.round(gaps[direction](from, to)),
          offset: vertical ? Math.abs(centerX(to) - centerX(from)) : 0,
          sameRow: to.top < from.bottom && to.bottom > from.top,
        }
      })
      // Left and right stay in the row
      .filter(({ gap, sameRow }) => gap >= 0 && (vertical || sameRow))
      // The nearest row first, then the button that is most in line
      .sort((a, b) => a.gap - b.gap || a.offset - b.offset)[0]?.button
  } else {
    // Coming from somewhere else: start with the first button
    target = buttons[0]
  }

  // Show the focus ring, even if the mouse was used before
  target?.focus({ focusVisible: true })
  return Boolean(target)
}

export function arrowKeys(container) {
  container.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
    const direction = {
      ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    }[event.key]
    // At the edge, the arrow keys scroll the page as usual
    if (direction && moveFocus(container, direction)) event.preventDefault()
  })
}
// #endregion spatial-focus
