<script setup>
import { onMounted } from 'vue'
import { systemNotification } from './notifications/system-notification.js'
import { exportTask } from './notifications/export-task.js'
import { reminder } from './notifications/reminder.js'
import { undoToast } from './notifications/undo-toast.js'
import { appBadge } from './notifications/app-badge.js'

onMounted(() => {
  const byId = (id) => document.getElementById(id)
  systemNotification(byId('notify-send'), byId('notify-result'))
  exportTask(byId('export-task'))
  reminder(byId('reminder'))
  undoToast(byId('file-list'), byId('toast-stack'), byId('undo-toast'))
  appBadge(byId('unread'))
})
</script>

# Notifications

A desktop application can show a message next to the system tray while its window is in the background. A web page can do the same: the browser hands the message to the operating system, which shows it like that of any other program. The difference is that the user has to allow it first.

Not every message belongs there. Pick the quietest place that still reaches the user:

| Desktop | Web | Use it when |
|---|---|---|
| Status bar text | `<output>` or `role="status"` | The user is looking at the page |
| Message that fades out inside the window | [`popover="manual"`](#messages-inside-the-page) | Something happened that can be undone or ignored |
| Message box | [`<dialog>`](../components/overlays#modal-dialog) | Work cannot continue without an answer |
| Notification of the system | [`Notification`](#a-first-notification) | The user is in another window |
| Number on the taskbar or dock icon | [`navigator.setAppBadge()`](#number-on-the-app-icon) | Something is waiting, but not urgent |
| Background service that reports news | [Push message](#when-the-page-is-closed) | The app is closed |

## A first notification

<Baseline id="notifications" />

`Notification.requestPermission()` asks the user, `new Notification()` shows the message. The browser asks only once per site and remembers the answer, so later calls return immediately.

![Chrome's question “localhost wants to show notifications” with the buttons Block and Allow](./notifications/permission-prompt.webp)

<!--@include: @/guides/notifications/system-notification.md-->
::: code-group
<<< @/guides/notifications/system-notification.md{html}[HTML]
<<< @/guides/notifications/system-notification.js{js}[JS]
<<< @/styles/notifications.css#notify-row[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

- **Appearance:** title, text and icon are yours, everything else belongs to the operating system. Notifications cannot be styled with CSS.
- **Replacing:** a notification with the same `tag` replaces the previous one. Use it for anything that gets updated, such as the state of a download.
- **Requirements:** the page has to be served over HTTPS or from `localhost`.

> [!NOTE]
> Nothing appears although the page says “Sent”? Then the operating system holds it back, for example because of a “do not disturb” mode or because notifications of the browser are turned off in the system settings. The page is not told about it. Never make a notification the only place where a message can be found.

## Ask at the right moment

A page that asks for permission as soon as it loads gets a “no” from most people, and that answer is hard to reverse: the page cannot ask again, the user has to find the setting in the browser. Firefox and Safari therefore only show the question after a click or key press.

Ask when the user requests something that needs a notification. In this example, that is the check box. Start the export, switch to another window and wait eight seconds. If you stay here, only the text in the page changes.

<!--@include: @/guides/notifications/export-task.md-->
::: code-group
<<< @/guides/notifications/export-task.md{html}[HTML]
<<< @/guides/notifications/export-task.js{js}[JS]
<<< @/styles/notifications.css#export-task[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

`document.hasFocus()` tells whether the user is working in this window. When the user comes back, the example closes the notification, because it has nothing new to say anymore.

## Buttons in a notification

<Baseline id="notifications-apps" />
<Baseline id="service-workers" />

Notifications with buttons come from a **service worker**, a script that the browser can run without a page. It is the closest thing to a background process of a desktop application. The page calls `showNotification()` on it, and the service worker receives the click, even if the page has been closed in the meantime.

<!--@include: @/guides/notifications/reminder.md-->
::: code-group
<<< @/guides/notifications/reminder.md{html}[HTML]
<<< @/guides/notifications/reminder.js{js}[JS (page)]
<<< @/public/notifications-sw.js{js}[JS (service worker)]
<<< @/styles/notifications.css#notify-row[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
:::

- Safari shows the notification without the buttons. Others show only the first few, `Notification.maxActions` tells how many. Clicking the notification itself should always lead to a place where the same actions are available.
- `requireInteraction` keeps the notification on screen until the user reacts. Chrome and Edge support it. Reserve it for things like alarms and incoming calls.
- Browsers on phones do not have `new Notification()` at all, only this way works there. On iOS and iPadOS, the app must also be [installed](./installation) on the home screen.

> [!WARNING]
> The timer of this example runs in the page. The web has no way to schedule a notification for later, so if the page is closed before the time is up, no reminder appears. A calendar app needs a server that sends a push message.

## When the page is closed

<Baseline id="push" />

A desktop application installs a background service to report news while its window is closed. On the web, the browser takes this role: your server sends a message to the push service of the browser vendor, and the browser wakes up your service worker. This needs a server, so there is no live example here. The two parts in the browser are short:

::: code-group
```js [Page]
// Ask for permission first, then subscribe
const registration = await navigator.serviceWorker.ready
const subscription = await registration.pushManager.subscribe({
  userVisibleOnly: true, // every message shows a notification
  applicationServerKey: 'BEl62iUYgU…' // public key of your server
})

// The server needs the subscription to reach this browser
await fetch('/subscriptions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(subscription)
})
```
```js [Service worker]
self.addEventListener('push', (event) => {
  const { title, body } = event.data.json()
  event.waitUntil(registration.showNotification(title, { body }))
})
```
:::

On the server, use a library for the Web Push protocol. It takes care of encrypting and signing the messages.

Some browsers, Safari first, can also show a push message without running a service worker, if the message has a fixed JSON format with title, text and the address to open. This is called [Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/).

## Messages inside the page

<Baseline id="popover" />

If the user is looking at your app, a message inside the page is enough and needs no permission. The [manual popover](../components/overlays#notification-manual-popover) shows a single one. This example stacks several and uses them for something better than “OK”: deleting happens at once, and the message offers to undo it. That replaces the question “Are you sure?”, which most people confirm without reading.

<!--@include: @/guides/notifications/undo-toast.md-->
::: code-group
<<< @/guides/notifications/undo-toast.md{html}[HTML]
<<< @/guides/notifications/undo-toast.js{js}[JS]
<<< @/styles/notifications.css#undo-toast[CSS]
<<< @/styles/notifications.css#file-list[CSS (list)]
:::

The timer is a CSS animation: when it ends, `animationend` removes the message. That makes pausing easy. While the pointer is over the messages or one of them has the focus, `animation-play-state` stops the clock.

## Number on the app icon

<Baseline id="badging" />

`navigator.setAppBadge()` puts a number on the icon of the [installed app](./installation) in the taskbar or dock. In a browser tab there is no such icon, so the example also writes the number into the title of the tab, as many mail and chat applications do.

<!--@include: @/guides/notifications/app-badge.md-->
::: code-group
<<< @/guides/notifications/app-badge.md{html}[HTML]
<<< @/guides/notifications/app-badge.js{js}[JS]
<<< @/styles/notifications.css#notify-row[CSS]
:::

Without a number, `setAppBadge()` shows only a dot. `clearAppBadge()` removes the badge.

## Accessibility

- Notifications of the system are read by screen readers and follow the user's settings for sound, duration and “do not disturb”. You do not have to do anything for that.
- Messages inside the page need `role="status"`, otherwise screen readers do not notice them. The element has to exist before the text is inserted. Use `role="alert"` only for errors that cannot wait, because it interrupts.
- Do not move the focus into a message that disappears by itself. Give people enough time, and offer the same action somewhere else, such as a trash folder.
- Put the important words first. Systems cut off long titles and texts.

## Further reading

- [Using the Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API) (MDN)
- [Displaying a notification](https://web.dev/articles/push-notifications-display-a-notification) (web.dev): all options with pictures
- [Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) (MDN)
- [Badging API](https://developer.mozilla.org/en-US/docs/Web/API/Badging_API) (MDN)
