import { fitCanvas } from './fit-canvas.js'

// #region rotated-card
export function rotatedCard(canvas) {
  const ctx = canvas.getContext('2d')
  const card = canvas.querySelector('.note-card')
  const angle = document.getElementById('card-angle')

  canvas.onpaint = () => {
    ctx.reset()
    ctx.scale(devicePixelRatio, devicePixelRatio)
    // Rotate around the center of the canvas
    ctx.translate(canvas.clientWidth / 2, canvas.clientHeight / 2)
    ctx.rotate(angle.value * Math.PI / 180)
    const { offsetWidth: w, offsetHeight: h } = card
    ctx.drawElementImage(card, -w / 2, -h / 2, w, h)
  }

  // Not a change inside the canvas, so ask for a new paint event
  angle.addEventListener('input', () => canvas.requestPaint())
  fitCanvas(canvas)
}
// #endregion rotated-card
