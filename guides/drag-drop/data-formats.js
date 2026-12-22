// The source offers the same content in several formats
export function dragContact(card) {
  card.addEventListener('dragstart', (event) => {
    const data = event.dataTransfer
    data.setData('text/plain', 'Ada Lovelace <ada@example.com>')
    data.setData('text/html', '<a href="mailto:ada@example.com">Ada Lovelace</a>')
    data.setData('text/uri-list', 'mailto:ada@example.com')
    data.effectAllowed = 'copy'
  })
}

// The target lists everything it receives
export function dataInspector(target) {
  const result = target.querySelector('dl')

  function show(data) {
    result.replaceChildren()
    for (const type of data.types) {
      const content = type === 'Files'
        ? [...data.files].map((file) => `${file.name} (${file.type || 'unknown type'}, ${file.size} bytes)`).join('\n')
        : data.getData(type)
      const term = document.createElement('dt')
      const details = document.createElement('dd')
      term.textContent = type
      details.textContent = content // Never insert foreign data as HTML
      result.append(term, details)
    }
  }

  target.addEventListener('dragover', (event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
    target.classList.add('inspector--over')
  })
  target.addEventListener('dragleave', (event) => {
    if (!target.contains(event.relatedTarget)) target.classList.remove('inspector--over')
  })
  target.addEventListener('drop', (event) => {
    event.preventDefault()
    target.classList.remove('inspector--over')
    show(event.dataTransfer)
  })

  // The clipboard uses the same kind of object
  target.addEventListener('paste', (event) => {
    event.preventDefault()
    show(event.clipboardData)
  })
}
