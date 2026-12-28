<script setup>
import { onMounted, onUnmounted } from 'vue'
import { arrowKeys } from './squishy-buttons/spatial-focus.js'
import { gamepadControl } from './squishy-buttons/gamepad.js'

let stopGamepad

onMounted(() => {
  const stage = document.querySelector('.party-stage')
  arrowKeys(stage)
  stopGamepad = gamepadControl(stage)
})

onUnmounted(() => stopGamepad?.())
</script>

# Squishy Buttons

Buttons like marshmallows, made for the menu of a party game. They wobble when the mouse comes near, and pressing one squashes it flat while all the others jump. Press and hold to see it, then let go. These are plain `<button>` elements, and the squashing needs no JavaScript.

The menu also works from the sofa: connect a gamepad, choose a button with the D-pad or the left stick and press <kbd>A</kbd> (<kbd>✕</kbd> on a PlayStation controller). The arrow keys do the same.

<Baseline id="linear-easing" />
<Baseline id="has" />
<Baseline id="individual-transforms" />
<Baseline id="corner-shape" />
<Baseline id="gamepad" />

<!--@include: @/showcase/squishy-buttons/squishy-buttons.md-->
::: code-group
<<< @/showcase/squishy-buttons/squishy-buttons.md{html}[HTML]
<<< @/styles/showcase-squishy-buttons.css#squishy-buttons[CSS]
<<< @/showcase/squishy-buttons/spatial-focus.js#spatial-focus{js}[JS (arrow keys)]
<<< @/showcase/squishy-buttons/gamepad.js#gamepad{js}[JS (gamepad)]
:::

## How it works

- The softness is only shadow: `box-shadow` with `inset` puts light on the top edge and shade on the belly. The shade is mixed from the text color with `color-mix()`, so a new flavor needs just two colors.
- The wobble is a single `transition`. Its `linear()` easing describes a spring that shoots over its target and swings until it rests [^linear].
- `:active` has its own, much shorter transition. The button goes down in an instant and takes its time to come back.
- `scale: 1.28 .5` makes the button wider while it gets flatter. This is what makes it look soft and not just small.
- `:has()` lets the stage know that one button is pressed, so the others can react.

::: warning Do not squash the button itself
A click only counts if the mouse button is pressed and released on the same element. If the `<button>` shrinks under the mouse pointer, a click near its upper edge misses it on release and is lost. Here the `<button>` keeps its size, and only the `<span>` inside is squashed.
:::

## Up, down, left, right

On a game console, the focus moves in two dimensions. The web has no finished answer for that yet:

| | Two dimensions | Available |
|---|---|---|
| `focusgroup` [^focusgroup] | No, the arrow keys follow the order of the HTML | Chrome and Edge |
| `focusgroup="grid"` [^focusgroup2] | Yes, for tables with rows and cells | Only a proposal |
| CSS Spatial Navigation [^spatial] | Yes, the browser finds the nearest element | Only a draft. Chrome can move the focus like this if it is started with `--enable-spatial-navigation`, but a page cannot turn it on |

So a small script does it. `moveFocus()` compares the positions of the buttons on the screen: up and down go to the nearest row and take the button that is most in line, left and right stay in the row. Nothing about the layout is written down, so it still works when the buttons wrap differently on a narrow screen.

## Reading a gamepad

- **It has to be woken up.** For privacy reasons, browsers do not show a gamepad to the page until one of its buttons is pressed there.
- **There are no events for buttons.** The script looks at the state in every frame with `navigator.getGamepads()` [^gamepad]. It only does so while a gamepad is connected.
- **Holding a direction repeats it,** after a short pause, like a key. The browser does this for keys, but not for a gamepad.
- **A gamepad cannot trigger `:active`.** The script sets the class `pressed` while <kbd>A</kbd> is down, and calls `click()` when it is released. Everything that listens to clicks works without changes.
- **Not everything accepts such a click.** Full screen, for example, needs a real user action, and the specification does not say that a gamepad counts as one. Test this in every browser you support.
- **The focus is the real focus.** Screen readers announce it, and you can switch between gamepad, keyboard and mouse at any time.

## What stays native

<kbd>Tab</kbd> moves between the buttons, and holding <kbd>Space</kbd> squashes them like the mouse does. <kbd>Enter</kbd> triggers a button immediately, so there is no pressed state to see. A `disabled` button does not react at all. With reduced motion turned on in the operating system, the buttons stay in place and only their shading changes.

## Should you use it?

In a game, a children's app or on a party invitation: go ahead. In an application that people work with all day, so much movement gets tiring. A small dose works there too: the same spring with `scale: .97` gives a normal button a pleasant click.

## References

[^linear]: MDN: [`linear()` easing function](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear)
[^focusgroup]: [Tab Focus: One tab stop for a toolbar](/guides/focus#one-tab-stop-for-a-toolbar)
[^focusgroup2]: Open UI: [focusgroup version 2](https://open-ui.org/components/focusgroup-v2.explainer/)
[^spatial]: W3C: [CSS Spatial Navigation](https://drafts.csswg.org/css-nav-1/)
[^gamepad]: W3C: [Gamepad](https://w3c.github.io/gamepad/)

The font is [Mochiy Pop One](https://github.com/fontdasu/Mochiypop) by FONTDASU, used under the [SIL Open Font License](https://openfontlicense.org).
