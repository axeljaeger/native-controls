
# Buttons & Selection

## Buttons
Elements that trigger an immediate action. Styles are reset to the browser's default style.

<!--@include: @/components/buttons-select/button-simple.md-->
::: code-group
<<< @/components/buttons-select/button-simple.md{html}[HTML]
:::

### Predefines roles
Buttons can have predefined actions for forms.

<!--@include: @/components/buttons-select/button-roles.md-->
::: code-group
<<< @/components/buttons-select/button-roles.md{html}[HTML]
:::

### Styling buttons

<!--@include: @/components/buttons-select/button-styled.md-->
::: code-group
<<< @/components/buttons-select/button-styled.md{html}[HTML]
<<< @/styles/buttons-select.css#styled-button[CSS]
:::

### Button with icon
You can put arbitrary HTML elements inside the button, such das icons. Make sure to adjust the spacing, for example using flex-box.

Here, an icon from an icon font is used, see [Icons](../guides/icons).

<!--@include: @/components/buttons-select/button-styled-icon.md-->

::: code-group
<<< @/components/buttons-select/button-styled-icon.md{html}[HTML]
<<< @/styles/buttons-select.css#styled-button-icon[CSS]
:::

### Different visual roles

<!--@include: @/components/buttons-select/button-styled-visual-roles.md-->

::: code-group
<<< @/components/buttons-select/button-styled-visual-roles.md{html}[HTML]
<<< @/styles/buttons-select.css#role-buttons[CSS]
:::

### Split button with menu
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
<!--@include: @/components/buttons-select/button-toolbutton.md-->

::: code-group
<<< @/components/buttons-select/button-toolbutton.md{html}[HTML]
<<< @/styles/buttons-select.css#tool-button[CSS]
:::


## Toggle Controls (On/Off, Many-of-Many)
Allow toggling of states or selecting multiple options:

<!--@include: @/components/buttons-select/checkbox-label.md-->
::: code-group
<<< @/components/buttons-select/checkbox-label.md{html}[HTML]
:::

HTML label element ensures that the label is also clickable

### Toggle button in a toolbar
A checkbox wrapped in a label can look like a checkable tool button. The checkbox itself is hidden, but still handles clicks, keyboard and the checked state.

<!--@include: @/components/buttons-select/toolbar-toggle.md-->
::: code-group
<<< @/components/buttons-select/toolbar-toggle.md{html}[HTML]
<<< @/styles/buttons-select.css#toolbar-toggle[CSS]
:::

### Styling checkbox
Change tickbox using emoji

Icon only: Ex: Photoshop layer view

Animations for transitioning
- Up down
- Only down
  - Maybe without clip but fade?
- Same for horizontal
- 90 degree rotate with fade
- Cube transition
- Zoom in/out
- Flip
- Fade
Without clip:
- Zoom out fade / reveal


Lottie animation?
- Opening Eye?
- 




### Mobile style switcher

You can do it with CSS [^css-switcher], but there is also a native version on the horizon [^native-switcher]. WebKit already has support [^native-switcher-webkit]




## Exclusive Selection (One-of-Many)
Choose one option among several:

- `<input type="radio">`
- `<select>` (single mode)
- Tab group (via ARIA)

<!--@include: @/components/buttons-select/radio-group.md-->
::: code-group
<<< @/components/buttons-select/radio-group.md{html}[HTML]
:::

---

### Multi-Selection
Choose multiple options from a list:

- `<select multiple>`
- Checkbox groups

<!--@include: @/components/buttons-select/select-multiple.md-->
::: code-group
<<< @/components/buttons-select/select-multiple.md{html}[HTML]
:::

---

## Accessibility Considerations

- Use semantic HTML whenever possible
- Provide visible labels or use `aria-label`
- Maintain keyboard operability (`tab`, `space`, `enter`)
- Avoid `div`-based buttons unless roles and interactions are fully replicated

## Related Topics

- [Icons](../guides/icons) – for visual enhancement of controls

## References

[^css-switcher]: https://www.w3schools.com/howto/howto_css_switch.asp
[^native-switcher]: Native switch at WHATWG: [Proposal](https://github.com/whatwg/html/pull/9546) and [Bugreport](https://github.com/whatwg/html/issues/4180)
[^native-switcher-webkit]: Native switcher in Webkit: [Blog article](https://webkit.org/blog/15054/an-html-switch-control/)