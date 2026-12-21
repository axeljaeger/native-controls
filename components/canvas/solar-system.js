import { fitCanvas } from './fit-canvas.js'

// #region solar-system
export function solarSystem(canvas) {
  const ctx = canvas.getContext('2d')
  const planets = [...canvas.querySelectorAll('.planet-label')]
  const pause = document.getElementById('solar-pause')
  let running = !matchMedia('(prefers-reduced-motion: reduce)').matches
  let day = 100 // simulated time, in Earth days

  canvas.onpaint = () => {
    ctx.reset()
    ctx.scale(devicePixelRatio, devicePixelRatio)
    const cx = canvas.clientWidth / 2
    const cy = canvas.clientHeight / 2
    // Tilted orbits: ellipses that use the full width of the canvas
    const rx = cx - 72
    const ry = cy - 16

    // Sun
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.arc(cx, cy, 10, 0, 2 * Math.PI)
    ctx.fill()

    for (const planet of planets) {
      const orbit = Number(planet.dataset.orbit)
      const angle = 2 * Math.PI * day / planet.dataset.days
      const x = cx + rx * orbit * Math.cos(angle)
      const y = cy - ry * orbit * Math.sin(angle)

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)'
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * orbit, ry * orbit, 0, 0, 2 * Math.PI)
      ctx.stroke()

      ctx.fillStyle = planet.dataset.color
      ctx.beginPath()
      ctx.arc(x, y, Number(planet.dataset.size), 0, 2 * Math.PI)
      ctx.fill()

      // The label is a real button that travels with its planet
      const { offsetWidth: w, offsetHeight: h } = planet
      ctx.drawElementImage(planet, x + 8, y - h / 2, w, h)
    }

    if (running) {
      day += 1
      canvas.requestPaint() // ask for the next frame
    }
  }

  const showState = () => {
    pause.lastChild.textContent = running ? ' Pause' : ' Play'
    pause.querySelector('.material-icons').textContent = running ? 'pause' : 'play_arrow'
  }
  pause.addEventListener('click', () => {
    running = !running
    showState()
    canvas.requestPaint()
  })
  showState()

  fitCanvas(canvas)
}
// #endregion solar-system
