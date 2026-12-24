// Runs in the background, without a page. Reacts to clicks on notifications.
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  // action is empty for a click next to the buttons
  event.waitUntil(handleClick(event.action, event.notification.data))
})

async function handleClick(action, { task, url }) {
  const pages = await clients.matchAll({ type: 'window', includeUncontrolled: true })
  for (const page of pages) page.postMessage({ action, task })

  // "Done" and "Snooze" need no window. A click on the notification itself opens the app.
  if (action) return
  if (pages.length) await pages[0].focus()
  else await clients.openWindow(url)
}
