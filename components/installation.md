<script setup>
import { onMounted } from 'vue'
import { installButton } from './installation/install-button.js'

onMounted(() => {
  installButton(document.getElementById('install-app'), document.getElementById('install-result'))
})
</script>

# Installation

A desktop application ships with an installer. A web application needs none: a small JSON file describes the app, and the browser does the rest. An installed web app, also called a progressive web app (PWA), has its own icon, its own window and its own entry in the operating system's list of applications.

This site is such an app. The screenshots on this page show its installation in Chrome on Linux, and the buttons really install it.

| Desktop | Web |
|---|---|
| Application name, icon and version resource | Web app manifest |
| Setup wizard | Install dialog of the browser |
| “Download” button on the product page | `<install>` element or `navigator.install()` |
| Main window | `"display": "standalone"` |
| Start menu, dock or launcher entry | Created by the browser |
| Updater | Not needed, the app loads from the server |
| Uninstaller | Menu of the app window |

## The manifest

The manifest contains what an installer would ask for or show: name, description, icons and the page to start with. This is the manifest of this site:

<Baseline id="manifest" />

::: code-group
<<< @/public/manifest.webmanifest{json}[manifest.webmanifest]
```html [HTML head]
<link rel="manifest" href="/native-controls/manifest.webmanifest">

<!-- Color of the title bar, overrides theme_color of the manifest -->
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1b1b1f" media="(prefers-color-scheme: dark)">
```
:::

Chrome offers the installation when the page is served over HTTPS (or from `localhost`) and the manifest has

- a `name` or `short_name`,
- icons with 192 and 512 pixels,
- a `start_url`,
- a `display` value other than `browser`.

Add an `id` as well. It identifies the app even if `start_url` changes later, and the install element below relies on it. A service worker is not required. You only need one if the app should work offline.

As soon as the criteria are met, an install button appears in the address bar:

![Chrome's address bar with an Install button on the right](./installation/address-bar.webp)

## The install dialog

What the dialog looks like depends on the manifest. With only the required entries, Chrome shows a short confirmation:

![Small install dialog with the app's icon, name and origin](./installation/dialog-simple.webp)

If the manifest also contains `screenshots`, Chrome shows a detailed dialog instead, similar to a page in an app store. The `description` appears above the pictures:

![Detailed install dialog with icon, name, description and a row of screenshots](./installation/dialog-detailed.webp)

This is the closest thing to the welcome page of a setup wizard, and the only part of the dialog you can design. The rules for the pictures:

- `form_factor: "wide"` is used on desktop, `"narrow"` on phones. Provide at least one of each.
- PNG or JPEG, each side between 320 and 3840 pixels, the longer side at most 2.3 times the shorter one.
- All pictures of one form factor have the same aspect ratio. Chrome shows up to eight.
- Keep the description below about 300 characters, longer text is cut off.

> [!TIP]
> The **Application → Manifest** panel in Chrome's developer tools lists everything that prevents the installation or the detailed dialog.

## Install button

The button in the address bar is easy to miss. The `<install>` element puts one into the page, without JavaScript. The browser provides label, icon and translation, and opens the same dialog. Browsers that do not know the element show its content instead.

<Baseline id="install" />

<!--@include: @/components/installation/install-element.md-->
::: code-group
<<< @/components/installation/install-element.md{html}[HTML]
<<< @/styles/installation.css#install-element[CSS]
:::

Because a click on it has consequences outside the page, the browser makes sure that the user can recognize the button. Colors, border and padding can be styled within limits. If the contrast is below 3:1, the text is too small or something covers the button, it does not react.

With a `manifest` attribute, the element installs a different app than the current page, for example from a list of all tools of a company: `<install manifest="https://example.com/app/manifest.json"></install>`.

## Your own install button

If the button has to look like the others in your app, or if you want to react to the result, call `navigator.install()` from a click handler. It is available in the same browsers as the `<install>` element. The promise resolves after the installation and rejects when the user cancels.

<!--@include: @/components/installation/install-button.md-->
::: code-group
<<< @/components/installation/install-button.md{html}[HTML]
<<< @/styles/installation.css#install-button[CSS]
<<< @/styles/buttons-select.css#styled-button[CSS (button)]
<<< @/components/installation/install-button.js{js}[JS]
:::

Older versions of Chrome and Edge only know the `beforeinstallprompt` event. The browser fires it when the app can be installed, and the page keeps it until the user clicks:

```js
let installPrompt

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  installPrompt = event
  button.hidden = false
})

button.addEventListener('click', () => installPrompt.prompt())
```

## The app window

Chrome confirms the installation and offers to move the current tab into the app:

![Chrome's confirmation “Successfully installed” with the button “Open tab in app”](./installation/dialog-installed.webp)

The app has its own window, without tabs and address bar:

![The installed app in its own window with a title bar, without address bar and tabs](./installation/app-window.webp)

CSS can tell the difference with the `display-mode` media query, for example to hide the install button in the installed app. A back button in the page is also useful there, because the window may not have one.

<Baseline id="display-mode" />

<!--@include: @/components/installation/display-mode.md-->
::: code-group
<<< @/components/installation/display-mode.md{html}[HTML]
<<< @/styles/installation.css#display-mode[CSS]
:::

The menu in the title bar replaces the uninstaller. The app also appears in the application list of the operating system, like any other program.

![Menu of the app window with the entry Uninstall Native Controls](./installation/app-menu.webp)

## Other browsers

Not every browser uses the manifest in the same way, and only Chromium-based browsers let a page start the installation. Offer installation as an extra and keep the app fully usable in a tab.

- **Edge** also supports the manifest, the install element and `navigator.install()`.
- **Safari on macOS** installs any page with *File → Add to Dock…*, on **iOS and iPadOS** with *Share → Add to Home Screen*.
- **Firefox on Windows** adds a page to the taskbar with a button in the address bar. Firefox on macOS and Linux cannot install web apps.

## Accessibility

- `<install>` is announced as a button and can be used with the keyboard. Its label is translated by the browser.
- Mention in the text what the button installs. The label only says “Install”.
- Write a `label` for every screenshot in the manifest. It is the alternative text in the install dialog.

## Further reading

- [What does it take to be installable?](https://web.dev/articles/install-criteria) (web.dev)
- [Richer install UI](https://web.dev/patterns/web-apps/richer-install-ui) (web.dev)
- [`<install>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/install) and [permission elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Permission_elements) (MDN)
- [Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) (MDN)
