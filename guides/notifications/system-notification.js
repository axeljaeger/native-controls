// Shows a system notification after a click. The first click asks for permission.
export function systemNotification(button, output) {
  if (!('Notification' in window)) {
    button.disabled = true
    output.value = 'Not supported in this browser'
    return
  }

  button.addEventListener('click', async () => {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') {
      // 'denied': the user said no. 'default': the prompt was closed without an answer
      output.value = permission === 'denied' ? 'Notifications are blocked' : 'No permission yet'
      return
    }

    try {
      const notification = new Notification('Backup finished', {
        body: '1,204 files copied to the external drive.',
        icon: '../icon-192.png',
        tag: 'backup' // replaces the previous one instead of piling up
      })
      notification.addEventListener('click', () => {
        window.focus() // bring this tab to the front
        notification.close()
        output.value = 'You clicked the notification'
      })
      output.value = 'Sent'
    } catch {
      // Mobile browsers only allow notifications from a service worker, see below
      output.value = 'This browser needs a service worker'
    }
  })
}
