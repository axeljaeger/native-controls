// Shows a number on the app icon and in the title of the tab
export function appBadge(input) {
  const title = document.title

  input.addEventListener('input', () => {
    const count = input.valueAsNumber || 0
    document.title = count ? `(${count}) ${title}` : title
    // 0 removes the badge. Only visible if the app is installed.
    navigator.setAppBadge?.(count).catch(() => {})
  })
}
