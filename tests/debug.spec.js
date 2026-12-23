// Temporary: records what happens after an option was chosen with the mouse
import { test } from '@playwright/test'

test('after mouse selection', async ({ page, browserName }) => {
  test.setTimeout(90_000)
  const state = (sel) => sel.evaluate((e) =>
    `${e.matches(':open') ? 'open' : 'closed'}/${document.activeElement.tagName}:${document.activeElement.value ?? ''}/=${e.value}`)
  const out = []
  for (const [path, css] of [['components/inputs', 'select.custom-select'], ['showcase/item-wheel', 'select.item-wheel']]) {
    if (!['webkit', 'chromium'].includes(browserName)) continue
    for (const variant of ['plain', 'wait', 'nolabel', 'mouseaway', 'blur', 'motion']) {
      await page.emulateMedia({ reducedMotion: variant === 'motion' ? 'no-preference' : 'reduce' })
      await page.goto(path)
      await page.waitForLoadState('load')
      const sel = page.locator(css)
      await sel.evaluate((e, variant) => {
        if (variant === 'nolabel') e.closest('label').after(e)
        e.scrollIntoView({ block: 'center' })
        window.log = []
        const t0 = performance.now()
        for (const type of ['keydown', 'keyup', 'click', 'mousedown', 'mouseup', 'focusin', 'focusout', 'change'])
          document.addEventListener(type, (ev) => window.log.push(
            `${Math.round(performance.now() - t0)}:${type}${ev.key ? `(${ev.key})` : ''}@${ev.target.tagName}${ev.defaultPrevented ? '!' : ''}`), true)
      }, variant)
      const b = await sel.boundingBox()
      await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2)
      await page.waitForTimeout(500)
      const steps = [`opened ${await state(sel)}`]
      const o = await sel.locator('option').nth(2).boundingBox()
      if (css.includes('wheel')) await page.mouse.click(b.x + b.width / 2 + 100, b.y + b.height / 2)
      else await page.mouse.click(o.x + o.width / 2, o.y + o.height / 2)
      if (variant !== 'plain') await page.waitForTimeout(500)
      steps.push(`chosen ${await state(sel)}`)
      if (variant === 'mouseaway') await page.mouse.move(2, 2)
      if (variant === 'blur') await sel.evaluate((e) => e.blur())
      await sel.focus()
      for (const key of ['Space', 'Space', 'Enter']) {
        await page.keyboard.press(key)
        await page.waitForTimeout(150)
        steps.push(`${key} ${await state(sel)}`)
      }
      out.push(`MATRIX ${browserName} ${css} ${variant}: ${steps.join(' | ')}\nMATRIX ${browserName}   events ${await page.evaluate(() => window.log.join(' '))}`)
    }
  }
  console.log(out.join('\n'))
})
