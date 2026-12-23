<script setup>
import { onMounted, ref } from 'vue'
import { fileActions, contextMenu } from './context-menus/context-menu.js'
import { submenuKeys, submenuHover, menubarKeys } from './context-menus/menu-keys.js'

const nativeMenus = ref(false)

onMounted(() => {
  const id = (name) => document.getElementById(name)
  const choose = fileActions(id('file-list'), id('file-actions'), id('file-status'))
  contextMenu(id('file-list'), id('file-actions'), choose)
  submenuKeys(id('document-menu'))
  submenuHover(id('document-menu'))
  submenuKeys(id('app-menubar'))
  submenuHover(id('app-menubar'))
  menubarKeys(id('app-menubar'))
  nativeMenus.value = 'HTMLSubMenuElement' in window
})
</script>

# Context Menus & Menu Bars

In a desktop application, the right mouse button belongs to you. On the web, it belongs to the browser. You can replace its menu with your own, and this guide shows how, but in most cases you should not. A visible button with a menu does the same job and works for everyone.

The second half goes one step further: with popovers, you can build submenus and even a complete menu bar.

| Desktop | Web | Recommendation |
|---|---|---|
| Context menu | `contextmenu` event + `popover` | Avoid, or only as a shortcut |
| Menu button | `popovertarget` + `popover` | Yes, no script needed |
| Submenu | `popover` inside a `popover` | Works, needs a small script for keys and hover |
| Menu bar | A row of menu buttons | Only for large, application-like pages |

## Why not to replace the context menu

**You take something away.** The menu of the browser is more than Copy and Paste. Users open links in a new tab with it, save images, correct spelling, translate, look up words and fill in passwords. Extensions add their own entries. Your menu replaces all of that, and a web page cannot add single entries to the menu of the browser.

**Not everyone can open it.** Safari on the iPhone does not send the `contextmenu` event on a long press. A function that only exists in your context menu does not exist there.

**Nobody knows that it is there.** Users do not expect their right click to do something special on a web page, and nothing on the screen tells them.

**You do not have the last word.** In Firefox, <kbd>Shift</kbd> + right click always shows the menu of the browser. So blocking the menu does not protect images or text either.

It can be worth it where users work with your own objects instead of text, links and images: files in a file manager, cells of a spreadsheet, shapes on a canvas. Even there, treat it as a shortcut for something that is also reachable in another way.

## Better: a visible menu button

<Baseline id="popover" />
<Baseline id="anchor-positioning" />

Every row has a <kbd>⋮</kbd> button. It can be seen, tapped and reached with <kbd>Tab</kbd>. All rows share a single menu, which opens next to the button that was pressed.

<!--@include: @/guides/context-menus/more-button.md-->
::: code-group
<<< @/guides/context-menus/more-button.md{html}[HTML]
<<< @/styles/context-menus.css#menu-popup[CSS (menu)]
<<< @/styles/context-menus.css#file-list[CSS (list)]
<<< @/guides/context-menus/context-menu.js#file-actions{js}[JS]
:::

Opening, closing and positioning need no script. It only remembers the row, so that the menu knows which file is meant. In browsers with [`focusgroup`](https://open-ui.org/components/scoped-focusgroup.explainer/), <kbd>↑</kbd> and <kbd>↓</kbd> move through the menu. In all others, <kbd>Tab</kbd> does.

## If you still want one: the same menu on right click

The list above already has a context menu. Right-click a file: the menu opens at the pointer. Right-click anywhere else on the page, and you get the menu of the browser as usual.

<<< @/guides/context-menus/context-menu.js#context-menu{js}

If you build one, stick to these rules:

- **Add, never replace.** Everything in the menu is also available without it, here with the <kbd>⋮</kbd> button.
- **Only on your own objects.** Call `preventDefault()` for the element that has a menu, never for the whole page. Leave text, links, images and form fields alone.
- **Use the `contextmenu` event,** not a `mousedown` with the right button. The event also covers the menu key, <kbd>Shift</kbd>+<kbd>F10</kbd>, <kbd>Ctrl</kbd> + click on macOS and a long press on Android.
- **Return the focus.** The script focuses the <kbd>⋮</kbd> button before it opens the menu. When the menu closes, the browser moves the focus back there.

## Submenus

<Baseline id="popover" />
<Baseline id="anchor-positioning" />

A popover normally closes all others. A popover *inside* of another one is the exception: the outer one stays open. That is all it takes for hierarchical menus, to any depth.

<!--@include: @/guides/context-menus/submenu.md-->
::: code-group
<<< @/guides/context-menus/submenu.md{html}[HTML]
<<< @/styles/context-menus.css#submenu[CSS (submenu)]
<<< @/styles/context-menus.css#menu-popup[CSS (menu)]
<<< @/guides/context-menus/menu-keys.js#submenu-keys{js}[JS (keys)]
<<< @/guides/context-menus/menu-keys.js#submenu-hover{js}[JS (hover)]
<<< @/guides/context-menus/menu-keys.js#open-menu{js}[JS (helper)]
:::

HTML and CSS do most of the work:

- A click on *Export as* opens the submenu. `popovertargetaction="show"` makes sure that a second click does not close it.
- `position-area: right span-bottom` puts it next to its item. If there is no room, `position-try-fallbacks` moves it to the left side.
- The final items point at the outermost menu with `popovertargetaction="hide"`. Closing it closes all submenus as well.

The script adds what desktop users expect: <kbd>→</kbd> and <kbd>←</kbd> to go in and out, and opening on hover. Without it, the menu can still be used by click and with the keyboard.

> [!NOTE]
> `interestfor` looks like a way to open submenus on hover without a script. It does not fit here, because it also reacts to keyboard focus: a submenu opens as soon as you pause on its item, and opens again right after you closed it.

Still, keep it flat. Submenus are hard to hit with the mouse and there is no room for them on a phone. A separator (`<hr>`) or a dialog is often the better choice.

## A menu bar

<Baseline id="popover" />
<Baseline id="focusgroup" />

A menu bar is a row of menu buttons, so it is possible with the same parts. Open *File* and move the pointer to *Edit*, or use the arrow keys:

<!--@include: @/guides/context-menus/menubar.md-->
::: code-group
<<< @/guides/context-menus/menubar.md{html}[HTML]
<<< @/styles/context-menus.css#menubar[CSS (menu bar)]
<<< @/styles/context-menus.css#submenu[CSS (submenu)]
<<< @/styles/context-menus.css#menu-popup[CSS (menu)]
<<< @/guides/context-menus/menu-keys.js#menubar-keys{js}[JS (menu bar)]
<<< @/guides/context-menus/menu-keys.js#submenu-keys{js}[JS (submenu keys)]
<<< @/guides/context-menus/menu-keys.js#submenu-hover{js}[JS (submenu hover)]
<<< @/guides/context-menus/menu-keys.js#open-menu{js}[JS (helper)]
:::

`focusgroup` makes the bar a single tab stop and moves the focus with the arrow keys. The script connects the menus with each other: <kbd>↓</kbd> opens a menu, <kbd>←</kbd> and <kbd>→</kbd> switch to the next one, and so does the mouse while a menu is open. Without `focusgroup`, each button of the bar is its own tab stop.

Before you build one, consider:

- **Does your page need it?** A menu bar pays off with dozens of commands, as in an editor. For fewer, a [toolbar](./layouts) with one *More* menu is easier to find and works on small screens.
- **It is not for navigation.** Menus contain commands. For links to other pages, use a `<nav>` with a list of links.
- **Some shortcuts are taken.** In a browser tab, <kbd>Ctrl</kbd>+<kbd>N</kbd>, <kbd>Ctrl</kbd>+<kbd>T</kbd> and <kbd>Ctrl</kbd>+<kbd>W</kbd> belong to the browser. Do not promise them in a menu.

## Soon: native menu elements

All of this may become much simpler. New elements for exactly this purpose are being designed: `<menubar>`, `<submenu>`, `<menulist>` and `<menuitem>`, plus items with a check mark. Roles, arrow keys, positioning and submenus are built in, without any script:

<!-- z-index: the preview in Chrome does not put open menus into the top layer yet -->
<div v-if="nativeMenus" style="position: relative; z-index: 2">

<!--@include: @/guides/context-menus/native-menubar.md-->

</div>
<div v-else class="tip custom-block">
  <p>Your browser does not know these elements yet, so only the code is shown here. In current versions of Chrome, you can try them by enabling “Experimental Web Platform features” on the page <code>chrome://flags</code>.</p>
</div>

<<< @/guides/context-menus/native-menubar.md{html}

As of December 2026, the Chrome team has asked for permission to ship them and plans to do so in version 162. Mozilla and Apple have not taken a position yet, and details of the specification can still change. Do not use them in production yet: browsers without support show the items as plain text in a row.

They will not change the advice above. The [proposal](https://open-ui.org/components/menu.explainer/) itself discourages using the new elements for custom context menus.

## References

- Open UI: [Menu elements](https://open-ui.org/components/menu.explainer/), [focusgroup](https://open-ui.org/components/scoped-focusgroup.explainer/)
- Chromium: [Intent to Ship: Menu elements](http://www.mail-archive.com/blink-dev@chromium.org/msg18130.html)
- MDN: [contextmenu event](https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event), [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- WebKit: [Safari on iOS does not fire contextmenu events](https://bugs.webkit.org/show_bug.cgi?id=213953)
- WAI-ARIA Authoring Practices: [Menu and menu bar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/)
- Adrian Roselli: [Don't use ARIA menu roles for site navigation](https://adrianroselli.com/2017/10/dont-use-aria-menu-roles-for-site-nav.html)
