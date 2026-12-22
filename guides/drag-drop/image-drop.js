// #region image-drop
export function imageDrop(zone, list, status) {
  const input = zone.querySelector('input')

  zone.addEventListener('dragover', (event) => {
    if (!event.dataTransfer.types.includes('Files')) return
    event.preventDefault() // "Yes, you can drop here"
    event.dataTransfer.dropEffect = 'copy'
    zone.classList.add('image-drop--over')
  })

  zone.addEventListener('dragleave', (event) => {
    // Also fires when the pointer moves onto a child of the zone
    if (!zone.contains(event.relatedTarget)) zone.classList.remove('image-drop--over')
  })

  zone.addEventListener('drop', (event) => {
    event.preventDefault() // Do not open the file in the browser
    zone.classList.remove('image-drop--over')
    addImages(event.dataTransfer.files)
  })

  // The same for files from the file dialog
  input.addEventListener('change', () => {
    addImages(input.files)
    input.value = '' // Allows choosing the same file again
  })

  function addImages(files) {
    const images = [...files].filter((file) => file.type.startsWith('image/'))
    for (const file of images) {
      const image = new Image()
      image.src = URL.createObjectURL(file)
      image.alt = ''
      image.onload = image.onerror = () => URL.revokeObjectURL(image.src)
      const item = document.createElement('li')
      item.append(image, file.name)
      list.append(item)
    }
    const skipped = files.length - images.length
    status.value = `Added: ${images.length}` + (skipped ? `, not an image: ${skipped}` : '')
  }
}
// #endregion image-drop

// #region ignore-stray-files
// A file that misses the drop zone would replace the page. Prevent that.
export function ignoreStrayFiles(signal) {
  const ignore = (event) => {
    // Handled by a drop zone, or a file input that accepts drops by itself
    if (event.defaultPrevented || event.target.closest?.('input[type="file"]')) return
    // Leave dragged text alone, text fields accept it
    if (!event.dataTransfer.types.includes('Files')) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'none'
  }
  window.addEventListener('dragover', ignore, { signal })
  window.addEventListener('drop', ignore, { signal })
}
// #endregion ignore-stray-files
