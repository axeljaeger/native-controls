import { fitCanvas } from './fit-canvas.js'

// #region node-editor
export function nodeEditor(canvas) {
  const ctx = canvas.getContext('2d')
  const nodes = [...canvas.querySelectorAll('.node')]
  const position = new Map(nodes.map(node => [node, { x: +node.dataset.x, y: +node.dataset.y }]))

  // Keep every node inside the canvas, also when the canvas is narrow
  const place = (node) => {
    const { x, y } = position.get(node)
    return {
      x: Math.max(0, Math.min(x, canvas.clientWidth - node.offsetWidth)),
      y: Math.max(0, Math.min(y, canvas.clientHeight - node.offsetHeight))
    }
  }

  canvas.onpaint = () => {
    ctx.reset()
    ctx.scale(devicePixelRatio, devicePixelRatio)
    // Connection from the right edge of the first node to the left edge of the second
    const [a, b] = nodes.map(place)
    const start = { x: a.x + nodes[0].offsetWidth, y: a.y + nodes[0].offsetHeight / 2 }
    const end = { x: b.x, y: b.y + nodes[1].offsetHeight / 2 }
    ctx.strokeStyle = '#9ca3af'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(start.x, start.y)
    ctx.bezierCurveTo(start.x + 80, start.y, end.x - 80, end.y, end.x, end.y)
    ctx.stroke()

    for (const node of nodes) {
      const { x, y } = place(node)
      ctx.drawElementImage(node, x, y, node.offsetWidth, node.offsetHeight)
    }
  }

  // Drag a node by its title
  for (const node of nodes) {
    node.querySelector('.node__title').addEventListener('pointerdown', (event) => {
      const title = event.currentTarget
      title.setPointerCapture(event.pointerId)
      const move = (event) => {
        // Start from where the node is drawn, so dragging works right away after clamping
        const p = place(node)
        position.set(node, { x: p.x + event.movementX, y: p.y + event.movementY })
        canvas.requestPaint()
      }
      title.addEventListener('pointermove', move)
      title.addEventListener('lostpointercapture', () => title.removeEventListener('pointermove', move), { once: true })
    })
  }

  // The menus act on the node whose ⋮ button opened them
  let current
  for (const menu of document.querySelectorAll('.node-menu')) {
    menu.addEventListener('toggle', (event) => {
      if (event.newState === 'open') current = nodes.find(node => node.querySelector(`[popovertarget="${menu.id}"]`))
    })
    menu.querySelector('[data-reset]').addEventListener('click', () => {
      position.set(current, { x: +current.dataset.x, y: +current.dataset.y })
      canvas.requestPaint()
    })
  }

  const dialog = document.getElementById('node-rename')
  dialog.addEventListener('command', () => {
    document.querySelector('.node-menu:popover-open')?.hidePopover()
    dialog.querySelector('input').value = current.querySelector('.node__title').textContent
  })
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'ok') {
      current.querySelector('.node__title').textContent = new FormData(dialog.querySelector('form')).get('name')
    }
    dialog.returnValue = ''
  })

  fitCanvas(canvas)
}
// #endregion node-editor
