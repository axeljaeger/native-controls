# Dialogs & Overlays

Everything that appears on top of the page: dialogs, popovers, tool tips and menus. On the desktop these are separate top-level windows. On the web, the browser draws them in the **top layer**, above everything else on the page, so you never have to fight with `z-index` or `overflow: hidden`.

| Desktop | Web |
|---|---|
| Modal dialog | `<dialog>` opened with `showModal()` |
| Non-modal window, popup | `popover` |
| Status bar message, notification | `popover="manual"` |
| Tool tip | `popover="hint"` + `interestfor`, or `title` |
| Popup menu | `popover` containing a list of buttons |
| Context menu | Better avoided, see [Context Menus & Menu Bars](../guides/context-menus) |

The buttons in the examples use the `fancy-button` styles from [Buttons & Selection](./buttons-select#styling-buttons).

## Modal dialog

<Baseline id="dialog" />
<Baseline id="invoker-commands" />
<Baseline id="dialog-closedby" />

A dialog that blocks the rest of the application until the user answers, like a message box asking a question.

- **Opening without JavaScript:** a button with `commandfor` and `command="show-modal"` opens the dialog (Invoker Commands).
- **Answering:** a `<form method="dialog">` inside the dialog closes it when one of its buttons is pressed. Nothing is sent to a server. The `value` of the pressed button ends up in `dialog.returnValue`.
- **Reading the result:** the dialog fires a `close` event. That is the web counterpart of a modal dialog call returning on the desktop: JavaScript cannot block and wait, but it can react when the dialog closes.
- **Default button:** pressing <kbd>Enter</kbd> triggers the first submit button in the source, like the default button of a desktop dialog. The example puts *Save* first and reverses the visual order with CSS.
- **Dismissing:** <kbd>Esc</kbd> always closes a modal dialog. With `closedby="any"`, a click on the backdrop does too. In both cases no button was pressed, so `returnValue` stays empty. Reset it after reading, because the browser keeps the old value for the next time the dialog opens.

<!--@include: @/components/overlays/dialog-modal.md-->
::: code-group
<<< @/components/overlays/dialog-modal.md{html}[HTML]
<<< @/styles/overlays.css#dialog[CSS]
:::

## Input dialog

<Baseline id="dialog" />

Since the dialog contains a normal form, it can hold any form fields, like an input dialog or a custom settings dialog. With `method="dialog"` the form is not submitted anywhere, so its fields keep their values. In the `close` event, `new FormData(form)` collects all of them at once, keyed by their `name`.

Form validation works as usual: *Rename* does nothing while the required name is empty. *Cancel* has `formnovalidate`, so it closes the dialog even when the form is invalid.

<!--@include: @/components/overlays/dialog-input.md-->
::: code-group
<<< @/components/overlays/dialog-input.md{html}[HTML]
<<< @/styles/overlays.css#dialog[CSS]
:::

If you prefer something closer to a blocking dialog call, you can wrap the `close` event in a promise and `await` it:

```js
function showModalAsync(dialog) {
  dialog.showModal()
  return new Promise(resolve =>
    dialog.addEventListener('close', () => resolve(dialog.returnValue), { once: true }))
}

if (await showModalAsync(renameDialog) === 'ok') { /* … */ }
```

## Popover

<Baseline id="popover" />
<Baseline id="anchor-positioning" />

A popover is a non-modal overlay. A button with `popovertarget` opens and closes it, no JavaScript needed. By default (`popover` or `popover="auto"`) it closes again when the user clicks somewhere else or presses <kbd>Esc</kbd>, and only one such popover is open at a time.

The button that opened the popover becomes its anchor, so `position-area` can place the popover right below it (see [Split button with menu](./buttons-select#split-button-with-menu)).

<!--@include: @/components/overlays/popover-basic.md-->
::: code-group
<<< @/components/overlays/popover-basic.md{html}[HTML]
<<< @/styles/overlays.css#popover[CSS]
:::

## Notification (manual popover)

<Baseline id="popover" />

With `popover="manual"`, the popover stays open until it is closed explicitly, by a button or by `hidePopover()` in JavaScript. Clicking elsewhere does not close it, and it does not close other popovers. That fits notifications and status messages. `role="status"` makes screen readers announce the text. The guide [Notifications](../guides/notifications) shows several messages at once, and notifications of the operating system.

<!--@include: @/components/overlays/popover-manual.md-->
::: code-group
<<< @/components/overlays/popover-manual.md{html}[HTML]
<<< @/styles/overlays.css#toast[CSS]
:::

## Tool tip

<Baseline id="popover-hint" />
<Baseline id="interest-invokers" />

`popover="hint"` is made for tool tips: opening it does not close other popovers, such as an open menu. With `interestfor`, the browser shows the hint when the user hovers over or focuses the button, after a short delay, and hides it again afterwards. No JavaScript is involved.

The second button uses the `title` attribute, the classic tool tip. It works everywhere, but you cannot style it, and it does not appear on keyboard focus or on touch screens.

<!--@include: @/components/overlays/tooltip.md-->
::: code-group
<<< @/components/overlays/tooltip.md{html}[HTML]
<<< @/styles/overlays.css#tooltip[CSS]
<<< @/styles/buttons-select.css#tool-button[CSS (tool button)]
:::

> [!WARNING]
> `interestfor` is currently only available in Chromium-based browsers such as Chrome and Edge. In other browsers, the first button shows no tool tip. Use `title` as well if the hint matters.

## Menu

<Baseline id="popover" />
<Baseline id="anchor-positioning" />

A menu is a popover with a list of buttons. Each menu item can close the menu again with `popovertargetaction="hide"`. The styling is the same as in the [split button](./buttons-select#split-button-with-menu), except that this menu starts at the left edge of its button, like a menu in a menu bar.

<!--@include: @/components/overlays/menu-button.md-->
::: code-group
<<< @/components/overlays/menu-button.md{html}[HTML]
<<< @/styles/buttons-select.css#split-button[CSS]
<<< @/styles/overlays.css#menu-button[CSS (left aligned)]
:::

> [!NOTE]
> Desktop menus can be navigated with the arrow keys. This menu is navigated with <kbd>Tab</kbd>. For arrow keys, see the [menu bar](../guides/focus#menu-bar) with the new `focusgroup` attribute.

## Accessibility

- `<dialog>` opened with `showModal()` makes the rest of the page inert and moves focus into the dialog. `autofocus` chooses which element gets it. When the dialog closes, focus returns to the button that opened it.
- Popovers opened with `popovertarget` expose their open state on the button automatically. Do not add a static `aria-expanded`.
