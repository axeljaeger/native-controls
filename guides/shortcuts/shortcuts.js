// #region shortcut-of
// Describes a key press like aria-keyshortcuts does, e.g. "Control+Shift+Z"
export function shortcutOf(event) {
  let key = event.key
  // Keyboards without Latin letters (Greek, Cyrillic, …): use the position of the key
  if (/[^\x00-\x7f]/.test(key) && event.code.startsWith('Key')) key = event.code.slice(3)
  if (key.length === 1) key = key.toUpperCase()

  // Whether "?" needs Shift depends on the keyboard, so only letters and named keys mention it
  const isSymbol = key.length === 1 && key !== ' ' && !/[A-Z]/.test(key)
  const parts = [
    event.ctrlKey && key !== 'Control' && 'Control',
    event.metaKey && key !== 'Meta' && 'Meta',
    event.altKey && key !== 'Alt' && 'Alt',
    event.shiftKey && key !== 'Shift' && !isSymbol && 'Shift',
    { ' ': 'Space', '+': 'Plus' }[key] ?? key,
  ]
  return parts.filter(Boolean).join('+')
}
// #endregion shortcut-of

// #region connect-shortcuts
const isMac = () => navigator.platform.startsWith('Mac')

// What the user sees: "Ctrl+Shift+Z", or "⇧⌘Z" on a Mac
function label(shortcut) {
  if (!isMac()) return shortcut.replace('Control', 'Ctrl').replace('Delete', 'Del')
  const symbols = { Control: '⌃', Alt: '⌥', Shift: '⇧', Meta: '⌘', Delete: '⌦', Backspace: '⌫' }
  const order = Object.keys(symbols) // The usual order on a Mac, the key itself comes last
  const parts = shortcut.split('+')
  const modifiers = parts.slice(0, -1).sort((a, b) => order.indexOf(a) - order.indexOf(b))
  return [...modifiers, parts.at(-1)].map((part) => symbols[part] ?? part).join('')
}

// Keys that a text field needs for itself: typing, deleting, clipboard, undo
const isTextKey = (shortcut) =>
  /^((Shift\+)?(.|Space|Plus|Delete|Backspace)|(Control|Meta)\+(Shift\+)?[ACVXYZ])$/.test(shortcut)
const isTextField = (element) =>
  element.isContentEditable || element.matches('textarea, input:not([type=radio], [type=checkbox])')

// Pressing a shortcut inside of root clicks the button that declares it
export function connectShortcuts(root) {
  for (const button of root.querySelectorAll('[aria-keyshortcuts]')) {
    if (isMac()) button.ariaKeyShortcuts = button.ariaKeyShortcuts.replaceAll('Control', 'Meta')
    const text = label(button.ariaKeyShortcuts.split(' ')[0])
    const hint = button.querySelector('kbd')
    if (hint) hint.textContent = text
    else button.title += ` (${text})`
  }

  root.addEventListener('keydown', (event) => {
    if (!event.key || event.isComposing) return // Autofill, or typing Chinese, Japanese, …
    const shortcut = shortcutOf(event)
    if (isTextField(event.target) && isTextKey(shortcut)) return
    const button = root.querySelector(`[aria-keyshortcuts~="${CSS.escape(shortcut)}"]`)
    if (!button) return
    event.preventDefault()
    button.click() // Does nothing if the button is disabled
  })
}
// #endregion connect-shortcuts
