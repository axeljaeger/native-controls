# Inputs

Form controls for entering or choosing a value. This chapter covers controls whose look has long been hard to change on the web: the on/off switch and the drop-down list. Both are getting native, stylable versions, and both degrade to the classic control where those are not supported yet.

## Switch

An on/off switch like the toggles in system settings, `QCheckBox` drawn as a switch, or `GtkSwitch`. Semantically it is a checkbox whose change takes effect immediately.

### Native switch

Adding the `switch` attribute to a checkbox turns it into a native switch. Browsers that do not know the attribute yet show a normal checkbox, which works the same way.

<!--@include: @/components/inputs/switch-native.md-->
::: code-group
<<< @/components/inputs/switch-native.md{html}[HTML]
:::

> [!WARNING]
> The `switch` attribute is currently only supported in Safari (17.4 or newer). Other browsers show a checkbox. The proposal is being discussed at the WHATWG. [^native-switch]

### Switch with CSS

Until the native switch is available everywhere, a checkbox with `appearance: none` can be drawn as a switch. It keeps everything a checkbox does: clicking the label, <kbd>Space</kbd>, form submission and the `:checked` state. `role="switch"` tells screen readers to announce it as a switch ("on" / "off") instead of a checkbox.

<!--@include: @/components/inputs/switch-css.md-->
::: code-group
<<< @/components/inputs/switch-css.md{html}[HTML]
<<< @/styles/inputs.css#switch-css[CSS]
:::

## Drop-down list

The web counterpart of a `QComboBox` or `GtkDropDown` without editing is `<select>`.

### Native select

Without CSS, the browser draws the select and its list in the style of the operating system. The list can even extend beyond the browser window.

<!--@include: @/components/inputs/select-native.md-->
::: code-group
<<< @/components/inputs/select-native.md{html}[HTML]
:::

### Customizable select

With `appearance: base-select` on the select and on its `::picker(select)`, the select becomes fully stylable, and options may contain any content, such as icons. A `<button>` as the first child replaces the closed select's face, and `<selectedcontent>` inside it mirrors the content of the selected option, icon included.

Keyboard handling, form submission and accessibility stay native. Browsers without support ignore `appearance: base-select` and the extra markup, and show a normal select with the option texts.

<!--@include: @/components/inputs/select-custom.md-->
::: code-group
<<< @/components/inputs/select-custom.md{html}[HTML]
<<< @/styles/inputs.css#select-custom[CSS]
:::

The new parts can be styled individually:

| Selector | Part |
|---|---|
| `::picker(select)` | the drop-down list |
| `::picker-icon` | the arrow of the closed select |
| `option::checkmark` | the check mark in front of the selected option |
| `:open` | the select while its list is open |

## Browser support

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| `<input type="checkbox" switch>` | – | – | 17.4 |
| `appearance: none` on checkboxes | yes | yes | yes |
| `appearance: base-select` | 135 | 149 | 27 |
| `<selectedcontent>`, `::picker(select)` | 135 | – | 27 |

Versions from [MDN browser compatibility data](https://github.com/mdn/browser-compat-data).

## References

[^native-switch]: Native switch at WHATWG: [Proposal](https://github.com/whatwg/html/pull/9546) and [Bugreport](https://github.com/whatwg/html/issues/4180), and in WebKit: [Blog article](https://webkit.org/blog/15054/an-html-switch-control/)
