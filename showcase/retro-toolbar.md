# Retro Toolbar

The toolbars of a word processor, as they looked on Windows 98: gray, flat and pixelated. The buttons rise under the mouse and sink in when pressed. Behind the looks are ordinary buttons, check boxes, radio buttons and selects.

Try it: the lower toolbar and the zoom format the page, and **New** starts over. The other buttons are only for show.

<Baseline id="has" />
<Baseline id="customizable-select" />
<Baseline id="focusgroup" />

<!--@include: @/showcase/retro-toolbar/retro-toolbar.md-->
::: code-group
<<< @/showcase/retro-toolbar/retro-toolbar.md{html}[HTML]
<<< @/styles/showcase-retro-toolbar.css#retro-toolbar[CSS (toolbar)]
<<< @/styles/showcase-retro-toolbar.css#retro-select[CSS (select)]
<<< @/styles/showcase-retro-toolbar.css#retro-formatting[CSS (formatting)]
<<< @/styles/showcase-retro-toolbar.css#retro-window[CSS (window)]
:::

## How it works

- **A bevel is two shadows.** One light and one dark `inset` shadow without blur make a button stand out. Swap the two colors, and it is pressed in.
- **The check box is the button.** `appearance: none` removes the native look of a check box or radio button, and then it can be styled like any `<button>`. No label or hidden input is needed.
- **`:has()` replaces the event handlers.** `.retro-window:has([name="bold"]:checked)` matches while Bold is on, and sets the font of the page.
- **New is a reset button.** `<button type="reset">` brings the text and every control of the form back to its first state.
- **All icons share one image**, a strip of 16 × 16 pixel drawings made for this page. A CSS variable moves the strip to the right icon, and `image-rendering: pixelated` keeps the pixels sharp on every screen.

![The icon strip, enlarged](./retro-toolbar/icons.png){.retro-strip}

## What stays native

Bold, Italic and Underline toggle with <kbd>Space</kbd>, the arrow keys switch between the four alignments, and typing a letter in the font list jumps to that font. Screen readers announce a check box as checked and Paste as unavailable. Browsers without the customizable select keep the arrow and the list of the system.

Where `focusgroup` is supported, the arrow keys also move through the rest of each toolbar. In other browsers, <kbd>Tab</kbd> goes through the buttons one by one.

## Should you use it?

As the look of a new application: only for fun. Two of the ideas are worth keeping, though. Check boxes and radio buttons make good toolbar toggles, and `:has()` can connect a control to its effect without a script. For a toolbar in a modern look, see [Layouts](../guides/layouts).
