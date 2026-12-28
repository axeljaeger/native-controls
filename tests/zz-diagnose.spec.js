// Temporary: finds out when WebKit keeps the closed wheel visible
import { test } from './fixtures.js'
const slow = '.item-wheel::picker(select) { transition-duration: 2s !important }'
const split = '.item-wheel:open::picker(select) { transition-property: scale, rotate, opacity !important }'
const noOverlay = '.item-wheel::picker(select) { transition-property: scale, rotate, opacity, display !important }'
const variants = {
  normalDone: ['', 800, 'Escape'],
  normalEarly: ['', 0, 'Escape'],
  normalMid: ['', 120, 'Escape'],
  normalMidEnter: ['', 120, 'Enter'],
  slowDone: [slow, 2600, 'Escape'],
  slowEarly: [slow, 0, 'Escape'],
  slowMid: [slow, 700, 'Escape'],
  splitNormalMid: [split, 120, 'Escape'],
  splitSlowEarly: [slow + split, 0, 'Escape'],
  splitSlowMid: [slow + split, 700, 'Escape'],
  noOverlaySlowMid: [slow + noOverlay, 700, 'Escape'],
  noOverlayNormalMid: [noOverlay, 120, 'Escape'],
}
for (const [name, [content, wait, key]] of Object.entries(variants)) {
  test(name, async ({ page, browserName }) => {
    await page.goto('showcase/item-wheel')
    if (!await page.evaluate(() => CSS.supports('(appearance: base-select) and (rotate: calc(1deg * sibling-index()))'))) return
    if (content) await page.addStyleTag({ content })
    const select = page.locator('select.item-wheel')
    await select.press('Space')
    await page.waitForTimeout(wait)
    const look = () => select.evaluate((el) => {
      const s = getComputedStyle(el, '::picker(select)')
      return [el.matches(':open') ? 'open' : 'closed', s.display, (+s.opacity).toFixed(2), (+s.scale || 1).toFixed(2),
        el.querySelector('option').checkVisibility() ? 'VIS' : 'hid', Math.round(el.querySelector('option').getBoundingClientRect().width)].join(' ')
    })
    const log = [await look()]
    await page.keyboard.press(key)
    for (const t of [0, 100, 300, 600, 1500, 3000]) {
      await page.waitForTimeout(t)
      log.push(await look())
    }
    console.log(`DIAG ${browserName} ${name}: ${log.join(' | ')}`)
  })
}
