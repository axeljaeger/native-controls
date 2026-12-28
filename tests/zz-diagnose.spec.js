// Temporary: finds out which element can carry the closing wheel in WebKit
import { test } from './fixtures.js'
const look = 'background: radial-gradient(circle, #1e293b 40%, #475569) !important; mask: radial-gradient(closest-side, transparent 42%, black 42.5%), repeating-conic-gradient(from -21.5deg, black 0 43deg, transparent 43deg 45deg) !important; mask-composite: intersect !important;'
const ghost = (extra = look) => `content: ""; position: absolute; inset: calc(50% - 9rem); z-index: 1; border-radius: 50%; pointer-events: none; transition: scale 3s, rotate 3s, opacity 3s !important; ${extra}`
const gone = 'scale: .4; rotate: -120deg; opacity: 0;'
const off = '.item-wheel::after { content: none !important } .item-wheel { position: relative }'
const anchored = 'inset: auto; width: 18rem; height: 18rem; position-anchor: --w; position-area: center;'
const variants = {
  shipped: '.item-wheel::after { transition-duration: 3s !important }',
  selectNoMask: `.item-wheel::after { transition-duration: 3s !important; mask: none !important; background: red !important }`,
  button: `${off} .item-wheel button::after { ${ghost()} } .item-wheel:not(:open) button::after { ${gone} }`,
  buttonNoMask: `${off} .item-wheel button::after { ${ghost('background: red')} } .item-wheel:not(:open) button::after { ${gone} }`,
  scene: `${off} .item-wheel { anchor-name: --w } .game-scene { position: relative } .game-scene::after { ${ghost()} ${anchored} } .game-scene:not(:has(.item-wheel:open))::after { ${gone} }`,
  sceneNoMask: `${off} .item-wheel { anchor-name: --w } .game-scene { position: relative } .game-scene::after { ${ghost('background: red')} ${anchored} } .game-scene:not(:has(.item-wheel:open))::after { ${gone} }`,
}
for (const [name, content] of Object.entries(variants)) {
  test(name, async ({ page, browserName }) => {
    await page.goto('showcase/item-wheel')
    if (browserName === 'firefox') return
    await page.addStyleTag({ content })
    const select = page.locator('select.item-wheel')
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const { x, y } = await select.boundingBox()
    const shot = () => page.screenshot({ clip: { x: x - 90, y: y + 24, width: 40, height: 40 } })
    const closed = await shot()
    await page.mouse.click(x + 44, y + 44)
    await page.waitForTimeout(3200)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(100)
    const info = await select.evaluate((el) => {
      const d = (e, p) => { const s = getComputedStyle(e, p); return [s.content, s.display, s.opacity, s.width, s.maskComposite].join(' ') }
      return [CSS.supports('overlay: auto'), el.matches(':open'), 'select: ' + d(el, '::after'), 'button: ' + d(el.querySelector('button'), '::after'), 'scene: ' + d(el.closest('.game-scene'), '::after'), 'overflow ' + getComputedStyle(el).overflow, 'contain ' + getComputedStyle(el).contain].join(' | ')
    })
    const during = !(await shot()).equals(closed)
    await page.waitForTimeout(3500)
    const after = !(await shot()).equals(closed)
    console.log(`DIAG ${browserName} ${name}: during ${during} after ${after} | ${info}`)
  })
}
