// Moves an element into an always-on-top window (Document Picture-in-Picture)
// and back when that window is closed.
export function ownWindow(panel, button) {
  // Something live to show that it is the same element, not a copy
  const time = panel.querySelector('output')
  const tick = () => (time.value = new Date().toLocaleTimeString())
  tick()
  setInterval(tick, 1000)

  if (!('documentPictureInPicture' in window)) {
    button.disabled = true
    button.textContent = 'Not supported in this browser'
    return
  }

  button.addEventListener('click', async () => {
    const placeholder = document.createComment('panel')
    const pip = await documentPictureInPicture.requestWindow({
      width: panel.offsetWidth,
      height: panel.offsetHeight
    })

    // The new window starts empty: copy the page's styles into it
    for (const sheet of document.styleSheets) {
      try {
        const style = pip.document.createElement('style')
        style.textContent = [...sheet.cssRules].map(rule => rule.cssText).join('\n')
        pip.document.head.append(style)
      } catch {
        // Cross-origin style sheets cannot be read: link them instead
        const link = pip.document.createElement('link')
        link.rel = 'stylesheet'
        link.href = sheet.href
        pip.document.head.append(link)
      }
    }
    pip.document.documentElement.className = document.documentElement.className

    panel.replaceWith(placeholder)
    pip.document.body.append(panel)
    button.disabled = true

    // When the user closes the window, put the panel back
    pip.addEventListener('pagehide', () => {
      placeholder.replaceWith(panel)
      button.disabled = false
    })
  })
}
