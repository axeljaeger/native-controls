# Buttons

Push buttons, split buttons, tool buttons and toggle buttons: the controls that trigger an action.

## Push button

<Baseline id="button" />

`<button>` is the push button. It is focusable, reacts to <kbd>Enter</kbd> and <kbd>Space</kbd>, and screen readers announce it as a button, all without extra code. Never use a clickable `<div>` instead: it gets none of that.

VitePress resets the look of buttons, so the plain examples on this page bring the browser's own style back with `all: revert`.

<!--@include: @/components/buttons/button-simple.md-->
::: code-group
<<< @/components/buttons/button-simple.md{html}[HTML]
<<< @/styles/buttons.css#native-button[CSS]
:::

## Button types in a form

Inside a `<form>`, the `type` attribute decides what a button does, like the default and reset buttons of a desktop dialog:

- `type="submit"` (the default) sends the form. <kbd>Enter</kbd> in a text field presses the first submit button.
- `type="reset"` restores the initial values of all fields.
- `type="button"` does nothing on its own. Use it for buttons that only run your own code, so they never submit the form by accident.

Change the text, then try *Reset* and *Submit*.

<!--@include: @/components/buttons/button-roles.md-->
::: code-group
<<< @/components/buttons/button-roles.md{html}[HTML]
<<< @/styles/buttons.css#native-button[CSS]
:::

## Styling buttons

A button can be styled completely with CSS. Keep the states visible: `:hover` for the mouse, `:active` while pressed, and `:focus-visible` for keyboard focus. `:focus-visible` shows the focus ring only when the user navigates with the keyboard, not after every click.

<!--@include: @/components/buttons/button-styled.md-->
::: code-group
<<< @/components/buttons/button-styled.md{html}[HTML]
<<< @/styles/buttons.css#styled-button[CSS]
:::

## Button with icon

The icon needs no element of its own: its name is in the `data-icon` attribute, and `::before` draws it with an icon font. Flexbox with `gap` keeps icon and text aligned and spaced. The empty text after the slash in `content` hides the icon from screen readers, because the text already names the button. See [Icons](../guides/icons) for other ways to add icons.

<!--@include: @/components/buttons/button-styled-icon.md-->
::: code-group
<<< @/components/buttons/button-styled-icon.md{html}[HTML]
<<< @/styles/buttons.css#styled-button-icon[CSS]
<<< @/styles/buttons.css#styled-button[CSS (button)]
:::

## Visual roles

Primary, secondary and destructive actions get their own color, so the main action of a dialog stands out and a dangerous one is easy to recognize. The color is only a hint: the button text must still say what happens.

<!--@include: @/components/buttons/button-styled-visual-roles.md-->
::: code-group
<<< @/components/buttons/button-styled-visual-roles.md{html}[HTML]
<<< @/styles/buttons.css#role-buttons[CSS]
<<< @/styles/buttons.css#native-button[CSS (row)]
:::

## Split button with menu

<Baseline id="popover" />
<Baseline id="anchor-positioning" />
A split button with menu can be implemented using two buttons styled in a way
so that they form one visual entity.

<!--@include: @/components/buttons/button-styled-split.md-->

::: code-group
<<< @/components/buttons/button-styled-split.md{html}[HTML]
<<< @/styles/buttons.css#split-button[CSS]
:::

The menu is a popover. Its toggle button, the one with `popovertarget`, automatically becomes the menu's anchor, so CSS Anchor Positioning can place the menu right below it without giving the button an `anchor-name`. That way several split buttons on one page each keep their own menu.

> [!WARNING]
> Positioning the menu relative to its button needs CSS Anchor Positioning with implicit anchors (Chrome 133, Firefox 147, Safari 26 or newer). In older browsers the menu still opens, but in the browser's default popover position.

## Toolbar button

A tool button shows only an icon. Without visible text it needs an accessible name: `aria-label` names it for screen readers, `title` shows the same text as a tool tip. How to arrange several of them in a toolbar is described in the guide [Layouts](../guides/layouts#toolbar-with-a-spacer).

<!--@include: @/components/buttons/button-toolbutton.md-->

::: code-group
<<< @/components/buttons/button-toolbutton.md{html}[HTML]
<<< @/styles/buttons.css#tool-button[CSS]
:::

## Toggle button

A toggle button stays pressed until it is clicked again, like *Bold* in a word processor. A bare checkbox can look like that: `appearance: none` removes the box with the check mark, and `::before` draws the icon. Clicks, keyboard and the checked state stay native.

<!--@include: @/components/buttons/toolbar-toggle.md-->
::: code-group
<<< @/components/buttons/toolbar-toggle.md{html}[HTML]
<<< @/styles/buttons.css#toolbar-toggle[CSS]
:::

For toggles where only one of several can be pressed, use a [segmented control](./radio#segmented-control).

## Accessibility

- Use `<button>`, not a clickable `<div>`.
- Give every button a visible text or an `aria-label`.
- Keep the focus ring visible for keyboard users.

## Related topics

- [Dialogs & Overlays](./overlays): menus and popovers
- [Layouts](../guides/layouts): toolbars
- [Icons](../guides/icons): icon fonts, inline SVG and masks
