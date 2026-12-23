// Temporary: how soon after a mouse selection does a key open the select again?
import { test } from '@playwright/test'

test('key right after mouse selection', async ({ page, browserName }) => {
  test.setTimeout(120_000)
  if (!['webkit', 'chromium'].includes(browserName)) return
  for (const css of ['select.custom-select', 'select.item-wheel']) {
    for (const [settle, pause] of [[0, 0], [0, 0], [1000, 0], [1000, 0], [1000, 30], [1000, 100], [1000, 300], [0, 300]]) {
      const steps = []
      try {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.goto(css.includes('wheel') ? 'showcase/item-wheel' : 'components/inputs')
        const sel = page.locator(css)
        await sel.evaluate((e) => {
          e.scrollIntoView({ block: 'center' })
          window.log = []
          const t0 = performance.now()
          for (const type of ['keydown', 'keyup', 'click', 'mousedown', 'focusin', 'focusout', 'change'])
            document.addEventListener(type, (ev) => window.log.push(`${Math.round(performance.now() - t0)}:${type}@${ev.target.tagName}`), true)
          new MutationObserver((l) => window.log.push(`${Math.round(performance.now() - t0)}:dom(${l.map((m) => m.target.tagName)})`))
            .observe(e.parentNode, { childList: true, subtree: true })
        })
        await page.waitForTimeout(settle)
        const state = () => sel.evaluate((e) => `${e.matches(':open') ? 'open' : 'closed'}/${document.activeElement.tagName}/=${e.value}`)
        const b = await sel.boundingBox()
        const [x, y] = [b.x + b.width / 2, b.y + b.height / 2]
        await page.mouse.click(x, y)
        await sel.locator('option').nth(2).waitFor()
        const o = await sel.locator('option').nth(2).boundingBox()
        if (css.includes('wheel')) await page.mouse.click(x + 100, y)
        else await page.mouse.click(o.x + o.width / 2, o.y + o.height / 2)
        await sel.locator('option').nth(2).waitFor({ state: 'hidden' })
        await page.waitForTimeout(pause)
        await sel.press('Space')
        for (const wait of [0, 100, 500]) {
          await page.waitForTimeout(wait)
          steps.push(await state())
        }
      } catch (error) {
        steps.push(`ERROR ${error.message.split('\n')[0]}`)
      }
      const events = await page.evaluate(() => (window.log ?? []).join(' '))
      console.log(`MATRIX ${browserName} ${css} settle=${settle} pause=${pause}: ${steps.join(' | ')} || ${events}`)
    }
  }
})
