// Installs the current page's app from an ordinary button
export function installButton(button, output) {
  if (!('install' in navigator)) {
    button.disabled = true
    output.value = 'Not supported in this browser'
    return
  }

  button.addEventListener('click', async () => {
    try {
      await navigator.install()
      output.value = 'Installed'
    } catch (error) {
      // AbortError: the user closed the dialog
      output.value = error.name === 'AbortError' ? 'Canceled' : `Failed: ${error.message}`
    }
  })
}
