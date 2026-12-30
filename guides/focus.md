# Tab Focus

Desktop toolkits give every control a tab stop and let you set the tab order, often in a visual editor. Toolbars, menus and radio groups are a single stop, and the arrow keys move inside them. On the web the browser builds the tab order from the HTML. Since 2026, it can also do the second part: the new `focusgroup` attribute turns a set of controls into one tab stop with arrow keys, and these groups can be nested.

| Desktop | Web |
|---|---|
| Tab order | Order of the elements in the HTML |
| Control accepts focus | Native control, or `tabindex="0"` |
| Focus only from code | `tabindex="-1"` |
| Default focus of a dialog | `autofocus` |
| Disabled container | `<fieldset disabled>` or `inert` |
| One tab stop with arrow keys | `focusgroup` |

## The tab order

<Baseline id="tabindex" />

Links with an `href`, buttons and form fields are tab stops from the start. If the HTML is in a sensible order, there is nothing to configure. `tabindex` is only needed for the exceptions:

- `tabindex="0"` adds an element to the tab order, at its place in the HTML. Custom elements need it, a `<button>` does not.
- `tabindex="-1"` removes an element from the tab order. Scripts and mouse clicks can still focus it.
- A positive number such as `tabindex="3"` puts the element before everything without a number, on the whole page. Avoid it and change the order of the HTML instead.

> [!NOTE]
> Safari on macOS skips links, and depending on the keyboard settings of macOS also buttons, when you press <kbd>Tab</kbd>. <kbd>Option</kbd>+<kbd>Tab</kbd> reaches the links. Users can swap the two in the Safari settings under Advanced, with "Press Tab to highlight each item on a webpage". Keep this in mind when you test, it is not a bug in your page.

## Show the focus

<Baseline id="focus-visible" />
<Baseline id="focus-within" />

Browsers draw a focus ring around the focused control. If you style it, use `:focus-visible` instead of `:focus`. It matches when the user needs to see the focus: for a button after <kbd>Tab</kbd>, but not after a click, and for a text field always. `:focus-within` matches every element around the focused one, here the row of the form:

<!--@include: @/guides/focus/focus-ring.md-->
::: code-group
<<< @/guides/focus/focus-ring.md{html}[HTML]
<<< @/styles/focus.css#focus-ring[CSS]
<<< @/styles/focus.css#focus-button[CSS (button)]
:::

Never remove the ring with `outline: none` unless you replace it with something at least as visible.

## Skip a part of the window

<Baseline id="inert" />

`inert` takes a whole part of the page out of the tab order. It also blocks clicks and hides the content from screen readers. Use it for panels that are visible but not available right now. `<fieldset disabled>` does something similar, but only for form controls: a link inside it still works.

<!--@include: @/guides/focus/inert-panel.md-->
::: code-group
<<< @/guides/focus/inert-panel.md{html}[HTML]
<<< @/styles/focus.css#inert-panel[CSS]
<<< @/styles/focus.css#focus-button[CSS (button)]
:::

You do not need `inert` for a modal dialog. `showModal()` keeps the focus inside the dialog, and closing it returns the focus to where it was. Put `autofocus` on the control that should have the focus when the dialog opens. See [Dialogs & Overlays](../components/overlays).

## When the visual order is different

<Baseline id="reading-flow" />

`order`, `row-reverse` and grid placement move elements on the screen, but not in the tab order. The focus then jumps around. The CSS property `reading-flow` on the container fixes that. In this example, OK is the first button in the HTML and the last one on the screen. With `reading-flow: flex-visual`, <kbd>Tab</kbd> goes from left to right:

<!--@include: @/guides/focus/reading-flow.md-->
::: code-group
<<< @/guides/focus/reading-flow.md{html}[HTML]
<<< @/styles/focus.css#reading-flow[CSS]
<<< @/styles/focus.css#focus-button[CSS (button)]
:::

Browsers without `reading-flow` use the order of the HTML, here from right to left. So write the HTML in the order that matters, and only rearrange it visually when you have a reason to.

## One tab stop for a toolbar

<Baseline id="focusgroup" />

A toolbar with twenty buttons should not cost twenty presses of <kbd>Tab</kbd>. Until this year, that needed a script which moved `tabindex="0"` from button to button (a "roving tabindex"). Now one attribute is enough:

<!--@include: @/guides/focus/toolbar.md-->
::: code-group
<<< @/guides/focus/toolbar.md{html}[HTML]
<<< @/styles/focus.css#focus-toolbar[CSS]
<<< @/styles/buttons.css#tool-button[CSS (tool button)]
:::

- <kbd>Tab</kbd> enters the toolbar, and the next <kbd>Tab</kbd> leaves it.
- <kbd>←</kbd> and <kbd>→</kbd> move between the buttons, <kbd>Home</kbd> and <kbd>End</kbd> jump to the first and the last one.
- The toolbar remembers its last button. When the focus comes back, it continues there.
- The `<div>` gets the role `toolbar` automatically. The `aria-label` is still your job.

The first word of the attribute names the kind of widget. It sets the roles and the keys:

| `focusgroup=` | Role of the items | Arrow keys |
|---|---|---|
| `"toolbar"` | unchanged | <kbd>←</kbd> <kbd>→</kbd> |
| `"tablist"` | `tab` | <kbd>←</kbd> <kbd>→</kbd>, starts over at the end |
| `"radiogroup"` | `radio` | all four, starts over at the end |
| `"listbox"` | `option` | <kbd>↑</kbd> <kbd>↓</kbd> |
| `"menu"` | `menuitem` | <kbd>↑</kbd> <kbd>↓</kbd>, starts over at the end |
| `"menubar"` | `menuitem` | <kbd>←</kbd> <kbd>→</kbd>, starts over at the end |

More words change these defaults: `inline` or `block` for the direction, `wrap` or `nowrap` for the behavior at the end, and `nomemory` to forget the last position. A vertical tool palette is `focusgroup="toolbar block"`. The separate attribute `focusgroupstart` marks the item that gets the focus first.

`focusgroup` only moves the focus. Selecting a tab or an option, and keeping `aria-selected` up to date, remains your job. If a native control fits, such as [radio buttons](../components/radio), prefer it.

## Nested groups

<Baseline id="focusgroup" />

A `focusgroup` inside another one is independent: it has its own arrow keys, its own memory and its own tab stop. The outer group skips it. This suits long toolbars, because <kbd>Tab</kbd> then jumps from section to section and the arrow keys do the short distances.

<!--@include: @/guides/focus/toolbar-nested.md-->
::: code-group
<<< @/guides/focus/toolbar-nested.md{html}[HTML]
<<< @/styles/focus.css#focus-toolbar-group[CSS (group)]
<<< @/styles/focus.css#focus-toolbar[CSS (toolbar)]
<<< @/styles/buttons.css#tool-button[CSS (tool button)]
:::

Try it with the keyboard:

- <kbd>→</kbd> goes Undo, Redo, Insert link, Insert image. It passes over the text style group.
- <kbd>Tab</kbd> goes Undo, Bold, Insert link, and then out of the toolbar. The nested group splits the outer one into a part before and a part after it, and each part is a tab stop.
- Inside the group, <kbd>→</kbd> moves from Bold to Underline and stops there.

The inner element is a `<fieldset>`, because it is a part of the toolbar and not a second toolbar. A fieldset has the role `group`, and the native role wins over the one from `focusgroup`.

### Make the group reachable with the arrow keys

Someone who only uses the arrow keys does not notice that the group was skipped. With `tabindex="0"`, the group itself becomes an item of the outer toolbar. The arrow keys now stop at its frame, and <kbd>Tab</kbd> goes inside:

<!--@include: @/guides/focus/toolbar-nested-stop.md-->
::: code-group
<<< @/guides/focus/toolbar-nested-stop.md{html}[HTML]
<<< @/styles/focus.css#focus-toolbar-group[CSS (group)]
<<< @/styles/focus.css#focus-toolbar[CSS (toolbar)]
<<< @/styles/buttons.css#tool-button[CSS (tool button)]
:::

> [!TIP]
> Do not nest just to draw a separator. For a short toolbar, a single `focusgroup` with an `<hr>` between the buttons is easier to use: all buttons are on one line of arrow keys. `focusgroup` finds its items at any depth, so plain wrapper elements do no harm.

### Menu bar

A menu bar is a nested group too. The bar moves with <kbd>←</kbd> and <kbd>→</kbd>, each menu inside it with <kbd>↑</kbd> and <kbd>↓</kbd>. The menus are popovers, so <kbd>Esc</kbd> closes them and returns the focus to the bar. `autofocus` puts the focus on the first item when a menu opens.

<!--@include: @/guides/focus/menubar.md-->
::: code-group
<<< @/guides/focus/menubar.md{html}[HTML]
<<< @/styles/focus.css#focus-menubar[CSS]
:::

Two things of a desktop menu bar are still missing and need a script: <kbd>↓</kbd> on the bar does not open the menu, press <kbd>Enter</kbd> or <kbd>Space</kbd> instead. And <kbd>→</kbd> in an open menu does not switch to the next one. [Context Menus & Menu Bars](./context-menus#a-menu-bar) shows a menu bar with that script.

## Text fields in a toolbar

A text field needs the arrow keys for its own cursor. `focusgroup` respects that: the arrow keys enter the field, but only <kbd>Tab</kbd> leaves it. The same is true for a `<select>`. In the middle of a toolbar this feels like a dead end. `focusgroup="none"` takes the field out of the group, so that the arrow keys pass over it and <kbd>Tab</kbd> still reaches it:

<!--@include: @/guides/focus/toolbar-search.md-->
::: code-group
<<< @/guides/focus/toolbar-search.md{html}[HTML]
<<< @/styles/focus.css#focus-toolbar-search[CSS (search field)]
<<< @/styles/focus.css#focus-toolbar[CSS (toolbar)]
<<< @/styles/buttons.css#tool-button[CSS (tool button)]
:::

## Arrow keys in two directions

`focusgroup` follows the order of the HTML. It does not know what is above or below on the screen, so it cannot move the focus like the menu of a game console. No browser offers this to pages yet. [Squishy Buttons](../showcase/squishy-buttons#up-down-left-right) shows a small script for it, which also works with a gamepad.

## Browsers without `focusgroup`

If the items are real buttons, nothing breaks: every button is its own tab stop, as it always was. The roles from `focusgroup` are missing as well, which is correct, since a `toolbar` or `menu` role promises arrow keys. So do not add `role="toolbar"` by hand unless a script provides the keys.

To check for support, for example to load a script only where it is needed:

```js
if (!('focusGroup' in HTMLElement.prototype)) {
  // Add your own arrow key handling here
}
```

The attribute is written `focusgroup`, the property `focusGroup`.

## What changed in 2026

- **`focusgroup` shipped.** After a trial phase in spring, it is available in Chrome and Edge since version 150. Mozilla supports the idea, but neither Firefox nor Safari has it yet, and the text for the HTML standard is still under review.
- **Version 2 is being designed.** A proposal from August adds `grid` for tables with arrow keys in two directions, `feed` for long lists of posts, and `itemcontrols` for buttons inside an item, such as the close button of a tab. None of it works without experimental settings yet, and the names may change.
- **Embedded pages can no longer steal the focus.** In Chrome and Edge 158 and later, `allow="focus-without-user-activation 'none'"` on an `<iframe>` stops its scripts from taking the focus while the user types elsewhere.

## References

- Open UI: [focusgroup](https://open-ui.org/components/scoped-focusgroup.explainer/), [focusgroup version 2](https://open-ui.org/components/focusgroup-v2.explainer/)
- Chrome for Developers: [Request for developer feedback: focusgroup](https://developer.chrome.com/blog/focusgroup-rfc)
- Microsoft Edge: [focusgroup demos](https://microsoftedge.github.io/Demos/focusgroup/additional-concepts.html), [More control over focus](https://blogs.windows.com/msedgedev/2026/12/14/more-control-for-developers-over-focus-media-and-performance-in-complex-web-apps/)
- MDN: [tabindex](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex), [inert](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert), [:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)
- WAI-ARIA Authoring Practices: [Developing a keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
