# Cube Toolbar

Every button of this toolbar is a cube. At rest you only see its front, a plain square. A click makes it turn by a quarter. The "on" side of a check box is on top and turns down to the front. A button turns the other way. The radio buttons sit on one axle, so the whole group turns together.

Try it: press the cubes, then move the light and press them again. The toolbar itself is only for show.

<Baseline id="transforms3d" />
<Baseline id="trig-functions" />
<Baseline id="registered-custom-properties" />
<Baseline id="has" />
<Baseline id="focusgroup" />

<!--@include: @/showcase/cube-toolbar/cube-toolbar.md-->
::: code-group
<<< @/showcase/cube-toolbar/cube-toolbar.md{html}[HTML]
<<< @/styles/showcase-cube-toolbar.css#cube[CSS (cube)]
<<< @/styles/showcase-cube-toolbar.css#cube-states[CSS (states)]
<<< @/styles/showcase-cube-toolbar.css#cube-light[CSS (light)]
<<< @/styles/showcase-cube-toolbar.css#cube-toolbar[CSS (toolbar)]
:::

## How it works

- **Two or three faces are enough.** The cubes turn around a horizontal axis, and their left and right sides stay hidden. Sides that never come to the front do not exist either.
- **`perspective` decides what belongs together.** A button or check box has its own, so you see it straight from the front. The radio group has a single one with the vanishing point in its middle, so the three cubes look like one solid bar.
- **One angle is animated.** `--turn` moves the cube and also sets its shading. `@property` tells the browser that it is an angle, otherwise it would jump instead of running smoothly.
- **One movement per click.** Nothing moves on hover or while the mouse button is held down. A cube that tips a little first and turns later seems to stutter.
- **The button cheats.** Its two sides are the same, so while it is pressed, it jumps ahead by a quarter turn without anyone seeing it. On release, a normal transition turns it back.
- **The radio buttons share one angle.** The first cube has its "on" side in front, the second on top, the third on the back. The angle of the axle decides which one shows it. A cube has four sides, so this works for up to four choices.
- **A turning cube is always on top.** It comes closer to the viewer and covers the edges of its neighbors. `z-index` is calculated from the same angle, so this works for mouse and keyboard.
- **The click area does not turn.** The `<button>` or `<input>` stays in place, and only the faces inside it move. No click gets lost while a cube is turning.
- **No JavaScript in the toolbar.** Only the slider for the light has one line, because CSS cannot read the value of a slider.

## The light

The shading is not painted, it is calculated. This is called flat shading: each face has one brightness, which depends on the angle between the light and the *normal*, the direction the face points to.

For a face that is tilted by the angle *a* and light that comes from the angle *l*, both are arrows of length 1:

- normal: (0, sin *a*, cos *a*)
- light: (0, sin *l*, cos *l*)

The brightness is their dot product, sin *a* · sin *l* + cos *a* · cos *l*. That is the same as cos(*a* − *l*), so a single `cos()` [^cos] is left in the CSS. `max(0, …)` keeps faces that point away from the light from getting darker than dark, and a bit of ambient light keeps them visible.

## What stays native

<kbd>Space</kbd> turns the cubes like the mouse does, and the arrow keys switch between the three alignments. Screen readers find ordinary buttons, check boxes and radio buttons, since the faces are hidden from them. With reduced motion turned on in the operating system, the cubes show their new side at once, and a pressed button only gets darker.

Where `focusgroup` is supported, the arrow keys also move through the rest of the toolbar.

## Should you use it?

In a game or a toy, yes. In an application, a toolbar should not draw attention away from the document, and a cube hides its other state until it is turned. For a quiet toolbar, see [Layouts](../guides/layouts).

## References

[^cos]: MDN: [`cos()`](https://developer.mozilla.org/en-US/docs/Web/CSS/cos)
