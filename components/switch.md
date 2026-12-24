# Switch

An on/off switch like the toggles in system settings or the switch control of a desktop toolkit. Semantically it is a [checkbox](./checkbox) whose change takes effect immediately.

## Native switch

<Baseline id="switch-control" />

Adding the `switch` attribute to a checkbox turns it into a native switch. Browsers that do not know the attribute yet show a normal checkbox, which works the same way.

<!--@include: @/components/switch/switch-native.md-->
::: code-group
<<< @/components/switch/switch-native.md{html}[HTML]
:::

> [!WARNING]
> The `switch` attribute is currently only supported in Safari (17.4 or newer). Other browsers show a checkbox. The proposal is being discussed at the WHATWG. [^native-switch]

## Switch with CSS

<Baseline id="appearance" />

Until the native switch is available everywhere, a checkbox with `appearance: none` can be drawn as a switch. It keeps everything a checkbox does: clicking the label, <kbd>Space</kbd>, form submission and the `:checked` state. `role="switch"` tells screen readers to announce it as a switch ("on" / "off") instead of a checkbox.

<!--@include: @/components/switch/switch-css.md-->
::: code-group
<<< @/components/switch/switch-css.md{html}[HTML]
<<< @/styles/switch.css#switch-css[CSS]
:::

## References

[^native-switch]: Native switch at WHATWG: [Proposal](https://github.com/whatwg/html/pull/9546) and [Bugreport](https://github.com/whatwg/html/issues/4180), and in WebKit: [Blog article](https://webkit.org/blog/15054/an-html-switch-control/)
