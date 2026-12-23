<script setup>
import { onMounted } from 'vue'
import { saveNote } from './shortcuts/save-note.js'
import { keyTester } from './shortcuts/key-tester.js'
import { cardBoard } from './shortcuts/card-board.js'

onMounted(() => {
  const id = (name) => document.getElementById(name)
  saveNote(id('note'), id('note-status'))
  keyTester(id('key-tester'), {
    shortcut: id('key-tester-shortcut'),
    key: id('key-tester-key'),
    code: id('key-tester-code'),
  })
  cardBoard(id('board'), id('board-cards'), id('board-form'), id('board-status'))
})
</script>

# Shortcuts & Commands

Desktop toolkits have an object for a command such as “Save”. The menu item, the toolbar button and the shortcut all point to it, and disabling it disables all three. The web has no such object, but the parts are there: a button can name the command it triggers, and a small script adds the keys.

| Desktop | Web |
|---|---|
| Command or action object | `command` attribute on the buttons, one `command` event handler |
| Shortcut, accelerator | `keydown` event |
| Shortcut text in the menu | `<kbd>` and `aria-keyshortcuts` |
| Shortcut for one window or one control | The element that listens to `keydown` |
| Disabled command | `disabled` on all of its buttons |
| Mnemonic, the underlined letter | `accesskey`, but [better not](#mnemonics) |
| Undo stack | Built into text fields, your own for everything else |
| System-wide hotkey | Not available |

## A single shortcut

<Baseline id="keyboard-events" />

Put the cursor into the note and press <kbd>Ctrl</kbd>+<kbd>S</kbd>, or <kbd>⌘</kbd>+<kbd>S</kbd> on a Mac:

<!--@include: @/guides/shortcuts/save-note.md-->
::: code-group
<<< @/guides/shortcuts/save-note.md{html}[HTML]
<<< @/styles/shortcuts.css#save-note[CSS]
<<< @/styles/shortcuts.css#command-button[CSS (button)]
<<< @/guides/shortcuts/save-note.js#save-note{js}[JS]
:::

- **`preventDefault()` replaces the action of the browser.** Without it, the note is saved and the “Save page as” dialog opens as well.
- **The element decides where the shortcut works.** This one listens on the form, so it only works while the focus is inside. For the whole window, listen on `document`.
- **The shortcut presses the button.** `requestSubmit()` runs the same validation and the same handler as a click. There is no second way to save that could behave differently.
- **Check the other modifiers too.** Otherwise <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> would also save.
- **`repeat` is true while a key is held down.** That is useful for Undo, but not for Save.

## Which shortcuts are free?

Most browser shortcuts reach the page first, and `preventDefault()` cancels them. A few never reach it, so that no page can stop the user from closing it. This is what applies to a normal tab in Chrome, Edge and Firefox. On a Mac, read <kbd>⌘</kbd> for <kbd>Ctrl</kbd>.

| Shortcut | In a browser tab |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>N</kbd>, <kbd>Ctrl</kbd>+<kbd>T</kbd>, <kbd>Ctrl</kbd>+<kbd>W</kbd> | Belongs to the browser. In Chrome and Edge also with <kbd>Shift</kbd> |
| <kbd>Ctrl</kbd>+<kbd>S</kbd>, <kbd>Ctrl</kbd>+<kbd>O</kbd>, <kbd>Ctrl</kbd>+<kbd>P</kbd> | Yours. Users expect them to work on their document |
| <kbd>Ctrl</kbd>+<kbd>D</kbd>, <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>Ctrl</kbd>+<kbd>B</kbd> | Yours, if the command fits. Many web apps use them |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Only with a search that is better than the built-in one, for example in a long virtual list |
| <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>X</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> | Use the `copy`, `cut` and `paste` events. They also cover the browser menu |
| <kbd>Ctrl</kbd>+<kbd>L</kbd>, <kbd>Ctrl</kbd>+<kbd>R</kbd>, <kbd>F5</kbd>, <kbd>F12</kbd>, <kbd>Ctrl</kbd>+<kbd>+</kbd> and <kbd>Ctrl</kbd>+<kbd>-</kbd> | Leave them alone, even where you could take them |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+ letter | Avoid. On Windows, <kbd>AltGr</kbd> counts as <kbd>Ctrl</kbd>+<kbd>Alt</kbd>, and many keyboards need it to type characters such as `@` and `€` |

Shortcuts of the operating system, such as <kbd>Alt</kbd>+<kbd>Tab</kbd>, never arrive either. So offer “New document” as a button, and do not print <kbd>Ctrl</kbd>+<kbd>N</kbd> next to it unless it works.

### More keys for installed apps and full screen

An app window has no tabs, so there is less to protect. If the user has [installed your app](./installation), Chrome and Edge reserve nothing in its window: <kbd>Ctrl</kbd>+<kbd>N</kbd> and even <kbd>Ctrl</kbd>+<kbd>W</kbd> reach the page. Show those shortcuts only there, for example with the [`display-mode` media query](./installation#the-app-window).

In full screen, a page can ask for more keys. This is meant for games and remote desktops. There are two ways to do it, and you need both:

<Baseline id="keyboard-lock" />

```js
// Firefox and Safari on the desktop
await element.requestFullscreen({ keyboardLock: 'browser' })
// Chrome and Edge
await navigator.keyboard?.lock?.()
```

To leave full screen, users then have to hold <kbd>Esc</kbd> instead of pressing it.

## Read the right key

A key press has two names. `event.key` is the character it types, `event.code` is the position of the key, named after the US keyboard. On a German keyboard, the key for <kbd>Z</kbd> has the code `KeyY`. Try it, also with <kbd>Ctrl</kbd> and <kbd>Shift</kbd>:

<!--@include: @/guides/shortcuts/key-tester.md-->
::: code-group
<<< @/guides/shortcuts/key-tester.md{html}[HTML]
<<< @/styles/shortcuts.css#key-tester[CSS]
<<< @/guides/shortcuts/key-tester.js#key-tester{js}[JS]
<<< @/guides/shortcuts/shortcuts.js#shortcut-of{js}[JS (shortcutOf)]
:::

- **Use `key` for shortcuts.** <kbd>Ctrl</kbd>+<kbd>Z</kbd> should be on the key labeled Z.
- **Use `code` where the position counts,** such as <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> in a game.
- **Think of other alphabets.** On a Russian keyboard, the same key types `я`. `shortcutOf()` falls back to the position there.
- **Avoid symbols with modifiers.** <kbd>Ctrl</kbd>+<kbd>/</kbd> is one press on a US keyboard, but on a German one the slash itself already needs <kbd>Shift</kbd>.

## One command for button, menu and shortcut

<Baseline id="invoker-commands" />
<Baseline id="popover" />
<Baseline id="anchor-positioning" />

Select a card, then delete it with the menu, the toolbar or <kbd>Del</kbd>. Undo and Redo work in the same three ways:

<!--@include: @/guides/shortcuts/card-board.md-->
::: code-group
<<< @/guides/shortcuts/card-board.md{html}[HTML]
<<< @/styles/shortcuts.css#card-board[CSS]
<<< @/styles/shortcuts.css#command-button[CSS (button)]
<<< @/guides/shortcuts/card-board.js#card-board{js}[JS]
<<< @/guides/shortcuts/shortcuts.js#connect-shortcuts{js}[JS (shortcuts)]
<<< @/guides/shortcuts/shortcuts.js#shortcut-of{js}[JS (shortcutOf)]
<<< @/guides/shortcuts/undo-history.js#undo-history{js}[JS (undo)]
:::

**The buttons name their command.** `command="--delete"` with `commandfor="board"` sends a `command` event to the board. Names of your own start with two dashes, all others are reserved for the browser, such as [`show-modal`](../components/overlays). One handler receives everything, and `event.source` is the button that was pressed.

**The shortcut is declared once, in the HTML.** `aria-keyshortcuts` tells screen readers about the shortcut, but does not make it work. The script uses the same attribute to find the button for a key press, and clicks it. The text in the menu and the tooltips comes from there as well. So what users read is always what works, and a disabled button also disables its shortcut.

**On a Mac, Control becomes Command.** The script replaces it at the start and shows the usual symbols, for example <kbd>⇧⌘Z</kbd>.

**The focus has to stay inside.** Key presses go to the focused element, and a deleted card or a disabled button loses the focus. The script then moves it to the selected card. `tabindex="-1"` lets the board itself take the focus when the user clicks between the controls.

For a complete menu bar with arrow keys, see [Context Menus & Menu Bars](https://axeljaeger.github.io/native-controls/guides/context-menus). How to make the toolbar a single tab stop is described in [Tab Focus](https://axeljaeger.github.io/native-controls/guides/focus).

## Undo and Redo

**Text fields can do it already.** Every `<input>` and `<textarea>` has its own undo stack, with <kbd>Ctrl</kbd>+<kbd>Z</kbd> and an entry in the browser menu. Do not get in its way: type something into “New card” above and press <kbd>Ctrl</kbd>+<kbd>Z</kbd>. It undoes your typing and not the last change to the cards. The script skips all keys that a text field needs for itself.

One thing breaks the built-in undo: setting `value` from a script clears the stack in most browsers.

**For everything else, you keep the stack.** There are two common ways:

| | Save the state | Save the steps |
|---|---|---|
| An entry contains | The whole state before the change | A function to undo the change and one to repeat it |
| Good for | Forms, lists, small documents | Large documents, images, shared editing |
| Risk | Memory, if the state is large | Every command needs a correct opposite |

The example saves the state. Unchanged parts can be shared between the entries, so this costs less than it sounds, as long as you always create new arrays and objects instead of modifying the old ones.

- **Say what will be undone.** The example reports “Undone: Delete Plan”. Many desktop programs even write it into the menu.
- **Selecting and scrolling are not changes.** Do not add them to the stack.
- **Undo is better than a question.** With a working Undo, “Do you really want to delete this?” is not needed.
- **Both keys for Redo.** Windows users know <kbd>Ctrl</kbd>+<kbd>Y</kbd>, Mac users <kbd>⇧⌘Z</kbd>. `aria-keyshortcuts` accepts several shortcuts, separated by spaces.

> [!NOTE]
> The Undo entry in the menu of the browser only knows about text. There have been [proposals](https://github.com/w3c/editing/issues/509) for years to let a page add its own steps, but no browser has shipped one.

## Mnemonics

<Baseline id="accesskey" />

In desktop menus, <kbd>Alt</kbd> and an underlined letter reach every command. The `accesskey` attribute looks like the same thing, but it is rarely a good choice. The keys to press differ between browsers and systems: <kbd>Alt</kbd>, <kbd>Alt</kbd>+<kbd>Shift</kbd> or <kbd>Control</kbd>+<kbd>Option</kbd>. The browser does not show the letter, and it can collide with the keys of a screen reader. Use a few real shortcuts for frequent commands and let <kbd>Tab</kbd> and the arrow keys do the rest.

## Accessibility

- **A shortcut is never the only way.** Touch screens have no <kbd>Ctrl</kbd> key, and nobody finds a shortcut that is not shown. Every command also needs a button.
- **Be careful with single keys.** Users of speech input trigger them by accident. WCAG requires that shortcuts without a modifier [can be turned off or changed, or only work while a control has the focus](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html).
- **Never block <kbd>Tab</kbd>,** and keep <kbd>Esc</kbd> for closing and canceling.
- **Report the result** in an `<output>`, as in the example. After a shortcut, the focus does not move, so a screen reader would stay silent otherwise.

## Further reading

- MDN: [KeyboardEvent](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent), [Invoker Commands API](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API), [aria-keyshortcuts](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-keyshortcuts)
- Chrome for Developers: [Introducing command and commandfor](https://developer.chrome.com/blog/command-and-commandfor), [Keyboard Lock](https://developer.chrome.com/docs/capabilities/web-apis/keyboard-lock)
- Mozilla Hacks: [Internationalize your keyboard controls](https://hacks.mozilla.org/2017/03/internationalize-your-keyboard-controls/)
- WAI-ARIA Authoring Practices: [Developing a keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
