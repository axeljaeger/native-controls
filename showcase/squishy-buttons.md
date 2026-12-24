# Squishy Buttons

Buttons like marshmallows, made for the menu of a party game. They wobble when the mouse comes near, and pressing one squashes it flat while all the others jump. Press and hold to see it, then let go. These are plain `<button>` elements, without any JavaScript.

<Baseline id="linear-easing" />
<Baseline id="has" />
<Baseline id="individual-transforms" />
<Baseline id="corner-shape" />

<!--@include: @/showcase/squishy-buttons/squishy-buttons.md-->
::: code-group
<<< @/showcase/squishy-buttons/squishy-buttons.md{html}[HTML]
<<< @/styles/showcase-squishy-buttons.css#squishy-buttons[CSS]
:::

## How it works

- The softness is only shadow: `box-shadow` with `inset` puts light on the top edge and shade on the belly. The shade is mixed from the text color with `color-mix()`, so a new flavor needs just two colors.
- The wobble is a single `transition`. Its `linear()` easing describes a spring that shoots over its target and swings until it rests [^linear].
- `:active` has its own, much shorter transition. The button goes down in an instant and takes its time to come back.
- `scale: 1.28 .5` makes the button wider while it gets flatter. This is what makes it look soft and not just small.
- `:has(.squishy:active)` lets the stage know that one button is pressed, so the others can react.

::: warning Do not squash the button itself
A click only counts if the mouse button is pressed and released on the same element. If the `<button>` shrinks under the mouse pointer, a click near its upper edge misses it on release and is lost. Here the `<button>` keeps its size, and only the `<span>` inside is squashed.
:::

## What stays native

<kbd>Tab</kbd> moves between the buttons, and holding <kbd>Space</kbd> squashes them like the mouse does. <kbd>Enter</kbd> triggers a button immediately, so there is no pressed state to see. A `disabled` button does not react at all. With reduced motion turned on in the operating system, the buttons stay in place and only their shading changes.

## Should you use it?

In a game, a children's app or on a party invitation: go ahead. In an application that people work with all day, so much movement gets tiring. A small dose works there too: the same spring with `scale: .97` gives a normal button a pleasant click.

## References

[^linear]: MDN: [`linear()` easing function](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear)

The font is [Mochiy Pop One](https://github.com/fontdasu/Mochiypop) by FONTDASU, used under the [SIL Open Font License](https://openfontlicense.org).
