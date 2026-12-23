// Temporary: records mouse handling of a customizable select over time
import { test } from '@playwright/test'

test('mouse over time', async ({ page, browserName }) => {
  test.setTimeout(120_000)
  if (!['webkit', 'chromium'].includes(browserName)) return
  for (const [path, css] of [['components/inputs', 'select.custom-select'], ['showcase/item-wheel', 'select.item-wheel']]) {
    for (const variant of ['label', 'nolabel', 'motion', 'slowclick']) {
      const steps = []
      try {
        await page.emulateMedia({ reducedMotion: variant === 'motion' ? 'no-preference' : 'reduce' })
        await page.goto(path)
        await page.waitForLoadState('load')
        const sel = page.locator(css)
        await sel.evaluate((e, variant) => {
          if (variant === 'nolabel') e.closest('label').after(e)
          e.scrollIntoView({ block: 'center' })
          window.log = []
          const t0 = performance.now()
          for (const type of ['pointerdown', 'pointerup', 'keydown', 'keyup', 'click', 'mousedown', 'mouseup', 'focusin', 'focusout', 'change', 'toggle'])
            document.addEventListener(type, (ev) => window.log.push(
              `${Math.round(performance.now() - t0)}:${type}${ev.key ? `(${ev.key})` : ''}${ev.newState ?? ''}@${ev.target.tagName}${ev.isTrusted ? '' : '*'}`), true)
        }, variant)
        const state = () => sel.evaluate((e) => {
          const r = e.options[2].getBoundingClientRect()
          return `${e.matches(':open') ? 'open' : 'closed'}/${document.activeElement.tagName}:${document.activeElement.value ?? ''}/=${e.value}/opt3=${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.width)}`
        })
        const watch = async (name) => {
          for (const wait of [0, 60, 200, 400]) {
            await page.waitForTimeout(wait)
            steps.push(`${name}+${wait} ${await state()}`)
          }
        }
        const click = (x, y) => page.mouse.click(x, y, { delay: variant === 'slowclick' ? 150 : 0 })
        const b = await sel.boundingBox()
        const [x, y] = [b.x + b.width / 2, b.y + b.height / 2]
        await click(x, y)
        await watch('click')
        const r = await sel.evaluate((e) => { const r = e.options[2].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width } })
        if (css.includes('wheel')) await click(x + 100, y)
        else if (r.w) await click(r.x, r.y)
        await watch('choose')
        for (const key of ['Space', 'Space', 'Enter']) {
          await page.keyboard.press(key)
          await page.waitForTimeout(150)
          steps.push(`${key} ${await state()}`)
        }
      } catch (error) {
        steps.push(`ERROR ${error.message.split('\n')[0]}`)
      }
      const events = await page.evaluate(() => (window.log ?? []).join(' '))
      console.log(`MATRIX ${browserName} ${css} ${variant}: ${steps.join(' | ')}\nMATRIX ${browserName}   events ${events}`)
    }
  }
})
