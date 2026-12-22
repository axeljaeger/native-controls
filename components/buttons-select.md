
# Buttons & Selection

Push buttons, tool buttons, check boxes, radio buttons and lists: the controls that trigger an action or choose between options.

## Buttons

<Baseline id="button" />

`<button>` is the push button. It is focusable, reacts to <kbd>Enter</kbd> and <kbd>Space</kbd>, and screen readers announce it as a button, all without extra code. Never use a clickable `<div>` instead: it gets none of that.

VitePress resets the look of buttons, so the plain examples on this page bring the browser's own style back with `all: revert`.

<!--@include: @/components/buttons-select/button-simple.md-->
::: code-group
<<< @/components/buttons-select/button-simple.md{html}[HTML]
<<< @/styles/buttons-select.css#native-button[CSS]
:::

### Button types in a form

Inside a `<form>`, the `type` attribute decides what a button does, like the default and reset buttons of a desktop dialog:

- `type="submit"` (the default) sends the form. <kbd>Enter</kbd> in a text field presses the first submit button.
- `type="reset"` restores the initial values of all fields.
- `type="button"` does nothing on its own. Use it for buttons that only run your own code, so they never submit the form by accident.

Change the text, then try *Reset* and *Submit*.

<!--@include: @/components/buttons-select/button-roles.md-->
::: code-group
<<< @/components/buttons-select/button-roles.md{html}[HTML]
<<< @/styles/buttons-select.css#native-button[CSS]
:::

### Styling buttons

A button can be styled completely with CSS. Keep the states visible: `:hover` for the mouse, `:active` while pressed, and `:focus-visible` for keyboard focus. `:focus-visible` shows the focus ring only when the user navigates with the keyboard, not after every click.

<!--@include: @/components/buttons-select/button-styled.md-->
::: code-group
<<< @/components/buttons-select/button-styled.md{html}[HTML]
<<< @/styles/buttons-select.css#styled-button[CSS]
:::

### Button with icon

A button can contain any inline content, such as an icon next to the text. Flexbox with `gap` keeps icon and text aligned and spaced. The icon comes from an icon font and is marked `aria-hidden="true"`, because the text already names the button. See [Icons](../guides/icons) for other ways to add icons.

<!--@include: @/components/buttons-select/button-styled-icon.md-->
::: code-group
<<< @/components/buttons-select/button-styled-icon.md{html}[HTML]
<<< @/styles/buttons-select.css#styled-button-icon[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

### Visual roles

Primary, secondary and destructive actions get their own color, so the main action of a dialog stands out and a dangerous one is easy to recognize. The color is only a hint: the button text must still say what happens.

<!--@include: @/components/buttons-select/button-styled-visual-roles.md-->
::: code-group
<<< @/components/buttons-select/button-styled-visual-roles.md{html}[HTML]
<<< @/styles/buttons-select.css#role-buttons[CSS]
<<< @/styles/buttons-select.css#native-button[CSS (row)]
:::

### Split button with menu

<Baseline id="popover" />
<Baseline id="anchor-positioning" />
A split button with menu can be implemented using two buttons styled in a way
so that they form one visual entity.

<!--@include: @/components/buttons-select/button-styled-split.md-->

::: code-group
<<< @/components/buttons-select/button-styled-split.md{html}[HTML]
<<< @/styles/buttons-select.css#split-button[CSS]
:::

The menu is a popover. Its toggle button, the one with `popovertarget`, automatically becomes the menu's anchor, so CSS Anchor Positioning can place the menu right below it without giving the button an `anchor-name`. That way several split buttons on one page each keep their own menu.

> [!WARNING]
> Positioning the menu relative to its button needs CSS Anchor Positioning with implicit anchors (Chrome 133, Firefox 147, Safari 26 or newer). In older browsers the menu still opens, but in the browser's default popover position.


### Toolbar button

A tool button shows only an icon. Without visible text it needs an accessible name: `aria-label` names it for screen readers, `title` shows the same text as a tool tip. How to arrange several of them in a toolbar is described in the guide [Layouts](../guides/layouts#toolbar-with-a-spacer).

<!--@include: @/components/buttons-select/button-toolbutton.md-->

::: code-group
<<< @/components/buttons-select/button-toolbutton.md{html}[HTML]
<<< @/styles/buttons-select.css#tool-button[CSS]
:::


## Toggle Controls (On/Off)

<Baseline id="input-checkbox" />

A check box switches one option on or off. Wrap it in a `<label>`, so the text is clickable too and names the check box for screen readers.

<!--@include: @/components/buttons-select/checkbox-label.md-->
::: code-group
<<< @/components/buttons-select/checkbox-label.md{html}[HTML]
:::

### Toggle button in a toolbar
A checkbox wrapped in a label can look like a checkable tool button. The checkbox itself is hidden, but still handles clicks, keyboard and the checked state.

<!--@include: @/components/buttons-select/toolbar-toggle.md-->
::: code-group
<<< @/components/buttons-select/toolbar-toggle.md{html}[HTML]
<<< @/styles/buttons-select.css#toolbar-toggle[CSS]
:::

### Styling check boxes

Recoloring, an animated check mark, icon toggles and Lottie animations are shown in the [Checkbox](./checkbox) chapter.

### Switch

An on/off switch is a checkbox in disguise. See [Switch](./inputs#switch) for a native and a CSS version.

## Exclusive Selection (One-of-Many)
Choose one option among several. On the web this is a group of `<input type="radio">` with the same `name`: checking one unchecks the others, and the arrow keys move between them. A `<select>` and a tab bar are exclusive selections too.

### Radio group

<Baseline id="input-radio" />

Wrap the group in a `<fieldset>`, so its `<legend>` names the group for screen readers, like the title of a group box. `accent-color` colors the radio buttons without replacing them.

<!--@include: @/components/buttons-select/radio-group.md-->
::: code-group
<<< @/components/buttons-select/radio-group.md{html}[HTML]
<<< @/styles/buttons-select.css#radio-group[CSS]
:::

### Segmented control

The same radio group, drawn as a row of joined buttons, like the alignment buttons in a word processor. The radio buttons stay in the page but are invisible; `label:has(:checked)` highlights the chosen one. Keyboard, focus and form value work as before. The legend is only hidden visually, so the group keeps its name.

<!--@include: @/components/buttons-select/segmented.md-->
::: code-group
<<< @/components/buttons-select/segmented.md{html}[HTML]
<<< @/styles/buttons-select.css#segmented[CSS]
:::

### Tabs

<Baseline id="details-name" />
<Baseline id="details-content" />

A tab bar is an exclusive selection of pages. An [exclusive accordion](./collapsible#accordion-exclusive) already has the behavior: `<details>` elements with the same `name`, only one open at a time. CSS lays it out as tabs: `display: contents` on `<details>` makes summaries and contents items of one grid, the summaries go into the first row, and `::details-content` fills the second.

> This is a disclosure widget that looks like tabs. Screen readers announce the headers as expandable buttons, and the arrow keys do not switch tabs. A full [ARIA tab pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) needs a little JavaScript for that.

<!--@include: @/components/buttons-select/tab-view.md-->
::: code-group
<<< @/components/buttons-select/tab-view.md{html}[HTML]
<<< @/styles/buttons-select.css#tab-view[CSS]
:::

### Editable combo box

<Baseline id="datalist" />

A combo box that also accepts text the user types: an `<input>` with a `list` attribute pointing at a `<datalist>`. The browser shows the options as suggestions and filters them while typing, but any value is allowed. For a choice from a fixed list, use `<select>` instead, see [Drop-down list](./inputs#drop-down-list).

<!--@include: @/components/buttons-select/combo-box.md-->
::: code-group
<<< @/components/buttons-select/combo-box.md{html}[HTML]
<<< @/styles/buttons-select.css#combo-box[CSS]
:::

## Multi-Selection (Many-of-Many)
Choose multiple options at once.

### List box

<Baseline id="select" />

`<select multiple>` is a list box: <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + click adds single items, <kbd>Shift</kbd> + click selects a range. `size` sets the number of visible rows. `option:checked` styles the selected items.

<!--@include: @/components/buttons-select/select-multiple.md-->
::: code-group
<<< @/components/buttons-select/select-multiple.md{html}[HTML]
<<< @/styles/buttons-select.css#list-box[CSS]
:::

### Checkbox group

Easier to discover than a list box, because every option shows its state. It uses the same styles as the radio group.

<!--@include: @/components/buttons-select/checkbox-group.md-->
::: code-group
<<< @/components/buttons-select/checkbox-group.md{html}[HTML]
<<< @/styles/buttons-select.css#radio-group[CSS (radio group)]
:::

## Accessibility Considerations

- Use semantic HTML whenever possible
- Provide visible labels or use `aria-label`
- Maintain keyboard operability (`tab`, `space`, `enter`)
- Avoid `div`-based buttons unless roles and interactions are fully replicated

## Related Topics

- [Checkbox](./checkbox): recolored, animated and icon check boxes
- [Inputs](./inputs): switch and drop-down list
- [Dialogs & Overlays](./overlays): menus and popovers
- [Icons](../guides/icons): icon fonts, inline SVG and masks
