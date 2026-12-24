// A reminder with buttons. The buttons are handled by the service worker,
// which tells the page about them in a message.
export function reminder(form) {
  const output = form.querySelector('output')

  if (!('serviceWorker' in navigator && 'Notification' in window)) {
    form.querySelector('button').disabled = true
    output.value = 'Not supported in this browser'
    return
  }

  async function remind(task) {
    const registration = await navigator.serviceWorker.ready
    await registration.showNotification('Reminder', {
      body: task,
      icon: '../icon-192.png',
      tag: 'reminder',
      requireInteraction: true, // stay on screen until the user reacts
      data: { task, url: location.href }, // comes back with the click
      actions: [
        { action: 'done', title: 'Done' },
        { action: 'snooze', title: 'Snooze' }
      ]
    })
    output.value = 'Reminder shown'
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const task = form.elements.task.value
    const seconds = form.elements.seconds.valueAsNumber
    if (await Notification.requestPermission() !== 'granted') {
      output.value = 'Notifications are not allowed for this site'
      return
    }
    await navigator.serviceWorker.register('../notifications-sw.js')
    output.value = `Reminder in ${seconds} seconds`
    setTimeout(() => remind(task), seconds * 1000)
  })

  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (data.action === 'snooze') {
      output.value = 'Snoozed for 5 seconds'
      setTimeout(() => remind(data.task), 5000)
    } else {
      output.value = data.action === 'done' ? `Done: ${data.task}` : `Opened: ${data.task}`
    }
  })
}
