// #region fit-canvas
// Keep the canvas sharp on high-resolution screens: one canvas pixel per device pixel.
export function fitCanvas(canvas) {
  new ResizeObserver(([entry]) => {
    canvas.width = Math.round(entry.contentRect.width * devicePixelRatio)
    canvas.height = Math.round(entry.contentRect.height * devicePixelRatio)
    canvas.requestPaint()
  }).observe(canvas)
}
// #endregion fit-canvas
