import { fitCanvas } from './fit-canvas.js'

// #region chart-labels
export function chartLabels(canvas) {
  const ctx = canvas.getContext('2d')
  const title = canvas.querySelector('.chart__title')
  const labels = [...canvas.querySelectorAll('li[drawable]')]
  const max = Math.max(...labels.map(label => Number(label.dataset.value)))

  canvas.onpaint = () => {
    ctx.reset()
    ctx.scale(devicePixelRatio, devicePixelRatio)
    const width = canvas.clientWidth
    const labelWidth = Math.max(...labels.map(label => label.offsetWidth)) + 16

    ctx.drawElementImage(title, 0, 0, title.offsetWidth, title.offsetHeight)

    let y = title.offsetHeight + 8
    for (const label of labels) {
      // The label is real HTML: wrapped text, bold, icons
      ctx.drawElementImage(label, 0, y, label.offsetWidth, label.offsetHeight)
      // The bar is drawn by the canvas
      const barWidth = (width - labelWidth) * Number(label.dataset.value) / max
      ctx.fillStyle = '#3b82f6'
      ctx.beginPath()
      ctx.roundRect(labelWidth, y + label.offsetHeight / 2 - 16, barWidth, 32, 6)
      ctx.fill()
      y += label.offsetHeight + 16
    }
  }
  fitCanvas(canvas)
}
// #endregion chart-labels
