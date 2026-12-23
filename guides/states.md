# Control States

A desktop control draws itself differently when the mouse is over it, when it has the focus or when it is disabled. On the web, the browser keeps track of these states for you, and CSS has a selector for each of them, a *pseudo-class*. Most people know `:hover`, but there are many more.

> [!IMPORTANT]
> You never need JavaScript to change the look of a control because of its state. No event handler that sets a color, no `classList.add('error')`. Describe in CSS how each state looks, and the browser switches between them.

## See the states

<Baseline id="user-action-pseudos" />
<Baseline id="has" />

Move the mouse over the field, click it, type something, leave it. The list shows which pseudo-classes match right now. It works without a script: `:has()` lets the list react to the state of the field.

<!--@include: @/guides/states/state-view.md-->
::: code-group
<<< @/guides/states/state-view.md{html}[HTML]
<<< @/styles/states.css#state-view[CSS]
<<< @/styles/states.css#state-field[CSS (field)]
:::

Usually several states apply at once. Note that the empty field is already `:invalid` before you touch it, while `:user-invalid` waits until you have made a mistake.

## Hover, pressed, disabled

<Baseline id="user-action-pseudos" />
<Baseline id="input-selectors" />

The classic states of a button. `:active` matches while the button is pressed.

<!--@include: @/guides/states/button-states.md-->
::: code-group
<<< @/guides/states/button-states.md{html}[HTML]
<<< @/styles/states.css#button-states[CSS]
:::

- **The order matters.** A pressed button is also hovered. If both rules are equally specific, the last one wins, so write `:active` after `:hover`.
- **Touch screens have no hover.** After a tap, the hover look can stick to the button. `@media (hover: hover)` limits it to devices with a mouse or a similar pointer. For the same reason, never hide a function behind `:hover` alone.
- **Labels count too.** Hovering a `<label>` also puts its field into the `:hover` state.

## Focus

<Baseline id="focus-visible" />
<Baseline id="focus-within" />

The focus is the most important state, because without it nobody can use the keyboard. There are three pseudo-classes for it. Click the two buttons, then reach them with <kbd>Tab</kbd>:

<!--@include: @/guides/states/focus-states.md-->
::: code-group
<<< @/guides/states/focus-states.md{html}[HTML]
<<< @/styles/states.css#focus-states[CSS]
<<< @/styles/states.css#button-states[CSS (button)]
:::

| Pseudo-class | Matches |
|---|---|
| `:focus` | whenever the control has the focus, also after a mouse click |
| `:focus-visible` | when the user needs to see the focus: after <kbd>Tab</kbd>, and in text fields always |
| `:focus-within` | on every element around the focused control |

Use `:focus-visible` for the focus ring. Never remove the ring without a replacement. The [Tab Focus guide](https://axeljaeger.github.io/native-controls/guides/focus) explains how the focus moves.

> [!NOTE]
> Safari does not focus a button when it is clicked, so there the first button shows no ring after a click either.

## Filled in by the browser

<Baseline id="autofill" />

When the browser fills in a saved address or password, it changes the color of the field. This surprises many developers, because the color appears nowhere in their own CSS. It is a state like any other, `:autofill`, and it ends as soon as the user edits the text.

| Browser | Color of autofilled fields |
|---|---|
| Chrome, Edge | <span class="autofill-swatch" style="background: #e8f0fe"></span> light blue, a muted dark blue in dark mode |
| Safari | <span class="autofill-swatch" style="background: #faffbd"></span> yellow with black text, also in dark mode |
| Firefox | <span class="autofill-swatch" style="background: #fffcc8"></span> light yellow |

The color tells users which values they did not type themselves and should check. So keep a visible difference, but adapt it if it clashes with your design. The browsers protect `background-color`, `background-image` and `color` with `!important` in their own stylesheet, and your CSS cannot override that. `border`, `outline` and `box-shadow` are free. An inner shadow that is large enough covers the whole background, and `-webkit-text-fill-color` replaces the text color in all browsers, despite its name.

<picture>
  <source srcset="./states/autofill-dark.webp" media="(prefers-color-scheme: dark)">
  <img src="./states/autofill-light.webp" width="720" alt="The same form twice after autofill in Chrome. Left: the light blue default of the browser. Right: violet fields with a violet border and the note “filled in by the browser” next to each label.">
</picture>

Left the default of Chrome, right the CSS below. Click a field and choose one of the suggestions of your browser to see it live:

<!--@include: @/guides/states/autofill.md-->
::: code-group
<<< @/guides/states/autofill.md{html}[HTML]
<<< @/styles/states.css#autofill[CSS]
<<< @/styles/states.css#state-field[CSS (field)]
:::

- The `autocomplete` attribute tells the browser what belongs into the field. Without it, the browser has to guess.
- If your browser has no saved address, use the developer tools of Chrome or Edge: select the `<input>` under *Elements*, open `:hov` in the *Styles* tab and check `:autofill` under *Force specific element state*. This works for most states in this guide.
- In Firefox, `:autofill` only matches saved user names and passwords so far, not addresses.

## Errors

<Baseline id="user-pseudos" />
<Baseline id="constraint-validation" />

The error state is where scripts are most often used without need. The typical code listens to an event, checks the value and paints the field red:

```js
// Don't do this
field.addEventListener('blur', () => {
  field.style.borderColor = field.value === '' ? 'red' : ''
})
```

It has to repeat this for every field, forgets cases such as *Reset* or autofill, and the browser does not know about the error, so it submits the form anyway. Instead, declare the rule in HTML and the look in CSS:

```html
<input required>
```

```css
input:user-invalid {
  border-color: red;
}
```

`:user-invalid` matches when the value breaks a rule and the user had a chance to enter something: after they have edited and left the field, or tried to submit the form. It ends when the value is correct.

Some rules need code, for example because only the server knows which names are taken. Even then, the script does not touch the look. It reports the problem with `setCustomValidity()`, and the field gets the same state as with a built-in rule. Leave the field empty and press *Create*, or type "demo" and leave the field:

<!--@include: @/guides/states/error.md-->
::: code-group
<<< @/guides/states/error.md{html}[HTML]
<<< @/styles/states.css#error[CSS]
<<< @/styles/states.css#state-field[CSS (field)]
<<< @/styles/states.css#button-states[CSS (button)]
:::

One rule of thumb covers it: **a script may decide whether a value is wrong, but never what wrong looks like.** All rules and your own error messages are covered in [Forms & Validation](https://axeljaeger.github.io/native-controls/components/forms).

## Read-only or disabled?

<Baseline id="read-write-pseudos" />
<Baseline id="input-selectors" />

Both prevent editing, but they mean different things. A read-only field shows a value that is worth reading: it can be focused, selected and copied, and it is submitted with the form. A disabled field is not available at the moment. It cannot be focused and is missing from the form data.

<!--@include: @/guides/states/read-only.md-->
::: code-group
<<< @/guides/states/read-only.md{html}[HTML]
<<< @/styles/states.css#read-only[CSS]
<<< @/styles/states.css#state-field[CSS (field)]
:::

`:read-only` matches everything the user cannot type into, including disabled fields, check boxes and even paragraphs. That is why the example combines it with a class and `:enabled`.

## When states meet

A field can be focused, autofilled and wrong at the same time. If every state changes the background, the last rule wins and the others disappear. Give each state its own property instead, and they can be seen together:

| State | Shown by |
|---|---|
| Focus | `outline` |
| Error | `border-color` and a message |
| Autofill | background, by the browser or with `box-shadow` |
| Disabled | text color and border style |

Do not rely on color alone. Some users cannot tell the colors apart, and in the high contrast mode of the operating system the browser replaces your colors and removes `box-shadow`. An `outline`, a border style, a symbol or a text remains visible.

## All states at a glance

| State | Pseudo-class | See |
|---|---|---|
| Mouse over the control | `:hover` | [above](#hover-pressed-disabled) |
| Pressed | `:active` | [above](#hover-pressed-disabled) |
| Focus | `:focus`, `:focus-visible`, `:focus-within` | [above](#focus) |
| Available or not | `:enabled`, `:disabled` | [above](#read-only-or-disabled) |
| Editable or not | `:read-write`, `:read-only` | [above](#read-only-or-disabled) |
| Checked | `:checked` | [Checkbox](../components/checkbox) |
| Partially checked, or progress unknown | `:indeterminate` | [`indeterminate` on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:indeterminate) |
| Default button or default choice | `:default` | [`:default` on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:default) |
| Still empty, placeholder visible | `:placeholder-shown` | [above](#see-the-states) |
| Filled in by the browser | `:autofill` | [above](#filled-in-by-the-browser) |
| Mandatory or not | `:required`, `:optional` | [Forms & Validation](https://axeljaeger.github.io/native-controls/components/forms) |
| Correct or wrong | `:user-valid`, `:user-invalid`, `:valid`, `:invalid` | [above](#errors) |
| Number inside or outside of `min` and `max` | `:in-range`, `:out-of-range` | [Forms & Validation](https://axeljaeger.github.io/native-controls/components/forms) |
| Opened: dialog, details, drop-down list | `:open` | [Collapsible & Accordion](../components/collapsible) |
| Opened: popover | `:popover-open` | [Dialogs & Overlays](../components/overlays) |
| States of your own controls | `:state()` | [Custom Form Controls](../components/web-components) |

## References

- MDN: [Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes), [:autofill](https://developer.mozilla.org/en-US/docs/Web/CSS/:autofill), [:user-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid), [autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)
- Default autofill colors in the source code: [Chromium](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/html/resources/html.css), [Firefox](https://github.com/mozilla-firefox/firefox/blob/main/layout/style/res/forms.css), [WebKit](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/css/html.css)
