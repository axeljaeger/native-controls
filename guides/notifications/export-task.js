// A long task that reports its end where the user is: in the page or in the system
export function exportTask(form, duration = 8000) {
  const { notify } = form.elements
  const button = form.querySelector('button')
  const progress = form.querySelector('progress')
  const output = form.querySelector('output')

  // Ask for permission at the moment the user asks for notifications
  notify.disabled = !('Notification' in window)
  notify.addEventListener('change', async () => {
    if (notify.checked && await Notification.requestPermission() !== 'granted') {
      notify.checked = false
      output.value = 'Notifications are not allowed for this site'
    }
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    button.disabled = true
    output.value = 'Exporting…'
    const start = Date.now()

    const timer = setInterval(() => {
      progress.value = (Date.now() - start) / duration
      if (progress.value < 1) return
      clearInterval(timer)
      button.disabled = false
      output.value = 'Export finished'
      // Somebody who is looking at the page does not need a second message
      if (notify.checked && !document.hasFocus()) notifyDone()
    }, 200)
  })

  function notifyDone() {
    try {
      const notification = new Notification('Export finished', { body: 'holiday.mp4 is ready.' })
      notification.addEventListener('click', () => window.focus())
      // The message is outdated as soon as the user is back
      window.addEventListener('focus', () => notification.close(), { once: true })
    } catch {
      // No Notification constructor on mobile: the text in the page has to do
    }
  }
}
