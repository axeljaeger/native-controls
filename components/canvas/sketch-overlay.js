// #region sketch-overlay
export function sketchOverlay(canvas) {
  const ctx = canvas.getContext('2d')
  const color = () => document.querySelector('[name="sketch-color"]:checked').value

  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId)
    ctx.beginPath()
    ctx.moveTo(event.offsetX * canvas.width / canvas.clientWidth,
               event.offsetY * canvas.height / canvas.clientHeight)
  })

  canvas.addEventListener('pointermove', (event) => {
    if (!canvas.hasPointerCapture(event.pointerId)) return
    ctx.lineTo(event.offsetX * canvas.width / canvas.clientWidth,
               event.offsetY * canvas.height / canvas.clientHeight)
    ctx.strokeStyle = color()
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.stroke()
  })

  document.getElementById('sketch-clear').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  })
}
// #endregion sketch-overlay
