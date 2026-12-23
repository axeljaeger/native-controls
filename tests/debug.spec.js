// Temporary: records how each browser opens a customizable select by keyboard
import { test } from '@playwright/test'

test('keyboard matrix', async ({ page, browserName }) => {
  test.setTimeout(90_000)
  const state = (sel) => sel.evaluate((e) => {
    let open = null
    try { open = e.matches(':open') } catch {}
    return `${open ? 'open' : 'closed'}/${document.activeElement.tagName}:${document.activeElement.value ?? ''}/=${e.value}`
  })
  const out = []
  for (const [path, css] of [['components/inputs', 'select.custom-select'], ['showcase/item-wheel', 'select.item-wheel']]) {
    for (const mouseFirst of [false, true]) {
      for (const key of ['Enter', 'Space', 'ArrowDown', 'ArrowUp']) {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.goto(path)
        await page.waitForLoadState('load')
        const sel = page.locator(css)
        if (mouseFirst) {
          await sel.click()
          await page.waitForTimeout(100)
          await page.keyboard.press('Escape')
          await page.waitForTimeout(100)
        }
        await sel.focus()
        const steps = [`focus ${await state(sel)}`]
        const step = async (name, action) => {
          await action()
          await page.waitForTimeout(100)
          steps.push(`${name} ${await state(sel)}`)
        }
        await step('down', () => page.keyboard.down(key))
        await step('up', () => page.keyboard.up(key))
        await step('ArrowDown', () => page.keyboard.press('ArrowDown'))
        await step('Enter', () => page.keyboard.press('Enter'))
        out.push(`MATRIX ${browserName} ${css} mouseFirst=${mouseFirst} ${key}: ${steps.join(' | ')}`)
      }
    }
  }
  console.log(out.join('\n'))
})
