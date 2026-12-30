import { moveFocus } from './spatial-focus.js'

// #region gamepad
// Positions in the "standard" layout of the Gamepad API
const BUTTON_A = 0
const D_PAD = { 12: 'up', 13: 'down', 14: 'left', 15: 'right' }

const isPressed = (pad) => Boolean(pad.buttons[BUTTON_A]?.pressed)

function directionOf(pad) {
  if (pad.mapping === 'standard') {
    for (const index in D_PAD) {
      if (pad.buttons[index]?.pressed) return D_PAD[index]
    }
  }
  // The left stick. It never rests at exactly 0, so ignore small values.
  const [x = 0, y = 0] = pad.axes
  if (Math.max(Math.abs(x), Math.abs(y)) < .5) return null
  if (Math.abs(x) > Math.abs(y)) return x < 0 ? 'left' : 'right'
  return y < 0 ? 'up' : 'down'
}

// Returns a function that stops listening
export function gamepadControl(container) {
  let frame = 0
  let lastDirection = null
  let repeatAt = 0
  let wasPressed = false
  let pressedButton = null

  function release(click) {
    const button = pressedButton
    pressedButton = null
    button?.classList.remove('pressed')
    if (click) button?.click()
  }

  function press(pad) {
    const button = document.activeElement
    if (!container.contains(button) || !button.matches('button:enabled')) {
      // Nothing is selected yet, so the first press only selects
      moveFocus(container, 'down')
      return
    }
    pressedButton = button
    button.classList.add('pressed')
    // A little thump, where the browser and the gamepad can do it
    pad.vibrationActuator?.playEffect?.('dual-rumble', {
      duration: 60, strongMagnitude: .5, weakMagnitude: .5,
    }).catch(() => {})
  }

  // There are no events for buttons and sticks, so look at them in every frame
  function poll(now) {
    const pads = navigator.getGamepads().filter((pad) => pad?.connected)
    // Without a gamepad there is nothing to do until the next one connects
    frame = pads.length ? requestAnimationFrame(poll) : 0

    // Another window has the focus, or the gamepad is gone
    if (!pads.length || !document.hasFocus()) {
      release(false)
      return
    }

    const activePad = pads.find(isPressed)
    if (activePad && !wasPressed) press(activePad)
    if (!activePad && wasPressed) release(true)
    wasPressed = Boolean(activePad)

    // Move once, then repeat while the direction is held, like a key
    const direction = pads.map(directionOf).find(Boolean) ?? null
    if (direction && !pressedButton && (direction !== lastDirection || now >= repeatAt)) {
      moveFocus(container, direction)
      repeatAt = now + (direction === lastDirection ? 130 : 400)
    }
    lastDirection = direction
  }

  function start() {
    if (!frame) frame = requestAnimationFrame(poll)
  }

  // Browsers hide a gamepad until one of its buttons is pressed on the page
  window.addEventListener('gamepadconnected', start)
  start()

  return () => {
    window.removeEventListener('gamepadconnected', start)
    cancelAnimationFrame(frame)
    release(false)
  }
}
// #endregion gamepad
