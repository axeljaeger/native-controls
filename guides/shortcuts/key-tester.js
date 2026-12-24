import { shortcutOf } from './shortcuts.js'

// #region key-tester
export function keyTester(box, { shortcut, key, code }) {
  box.addEventListener('keydown', (event) => {
    // Tab has to leave the box, otherwise keyboard users are trapped
    if (event.key === 'Tab') return
    event.preventDefault()
    shortcut.value = shortcutOf(event)
    key.textContent = event.key
    code.textContent = event.code
  })
}
// #endregion key-tester
