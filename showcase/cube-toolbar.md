# Cube Toolbar

Every button of this toolbar is a cube. At rest you only see its front, a plain square. A button makes half a turn when clicked. A check box makes a quarter turn, because its "on" side is on top. A radio button does the same, but keeps turning in the same direction when another one is chosen.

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

- **Four faces are enough.** The cubes only turn around their horizontal axis, and each one is seen straight from the front. Its left and right side can never be seen, so they do not exist.
- **Every cube has its own `perspective`.** If the property were set on the whole toolbar, you would look at the outer cubes from the side.
- **One number is animated.** `--cube-on` goes from 0 to 1, and the angle is calculated from it. `@property` tells the browser that it is a number, otherwise it would jump instead of running smoothly.
- **One movement per click.** Nothing moves on hover or while the mouse button is held down. A cube that tips a little first and turns later seems to stutter.
- **The button cheats.** All its sides are the same, so while it is pressed, it jumps back by half a turn without anyone seeing it. On release, a normal transition brings it forward again. No script has to start an animation.
- **The radio button cheats, too.** It has two "off" and two "on" sides. After half a turn it looks the same as at the start, so its angle can jump back as well. The old and the new choice turn in sync.
- **A turning cube is always on top.** It comes closer to the viewer and covers the edges of its neighbors. `z-index` is calculated from the same angle, so this works for mouse, keyboard and the radio button that turns away.
- **The click area does not turn.** The `<button>` or `<input>` stays in place, and only the faces inside it move. No click gets lost while a cube is turning.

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
