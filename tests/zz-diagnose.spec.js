// Temporary: finds out which way of closing the wheel is animated in WebKit
import { test } from './fixtures.js'
const base = '.item-wheel::picker(select) { transition-duration: 2s !important } .game-scene { transition: none !important; color: transparent !important } .item-wheel { outline: none !important }'
const P = '.item-wheel::picker(select)'
const C = '.item-wheel:not(:open)::picker(select)'
const variants = {
  current: '',
  longhand: `${P} { transition: scale 2s, rotate 2s, opacity 2s, display 2s allow-discrete, overlay 2s allow-discrete !important }`,
  noOverlay: `${P} { transition: scale 2s, rotate 2s, opacity 2s, display 2s allow-discrete !important }`,
  onlyOpacityDisplay: `${P} { transition: opacity 2s, display 2s allow-discrete !important }`,
  visibility: `${P} { display: block !important; transition: scale 2s, rotate 2s, opacity 2s, visibility 2s !important } ${C} { visibility: hidden }`,
  visibilityOverlay: `${P} { display: block !important; transition: scale 2s, rotate 2s, opacity 2s, visibility 2s, overlay 2s allow-discrete !important } ${C} { visibility: hidden }`,
  visibilityZ: `${P} { display: block !important; z-index: 10; transition: scale 2s, rotate 2s, opacity 2s, visibility 2s !important } ${C} { visibility: hidden }`,
  alwaysBlock: `${P} { display: block !important; transition: none !important } ${C} { opacity: 1 !important; scale: none !important; rotate: none !important }`,
  keyframes: `@keyframes out { from { display: block; opacity: 1; scale: 1; rotate: 0deg } to { display: block; opacity: 0; scale: .4; rotate: -120deg } } ${P} { transition: none !important } ${C} { animation: out 2s }`,
}
test('plain popover', async ({ page, browserName }) => {
  await page.goto('showcase/item-wheel')
  const log = await page.evaluate(async () => {
    document.body.insertAdjacentHTML('beforeend', '<style>#zz{transition:opacity 2s,display 2s allow-discrete,overlay 2s allow-discrete;opacity:0}#zz:popover-open{opacity:1}</style><div id=zz popover>x</div>')
    const el = document.getElementById('zz'), out = []
    const look = () => { const s = getComputedStyle(el); out.push(`${s.display} ${(+s.opacity).toFixed(2)}`) }
    el.showPopover(); await new Promise(r => setTimeout(r, 2300)); look()
    el.hidePopover(); for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 300)); look() }
    return [navigator.userAgent, ...out].join(' | ')
  })
  console.log(`DIAG ${browserName} popover: ${log}`)
})
for (const [name, content] of Object.entries(variants)) {
  test(name, async ({ page, browserName, context }) => {
    await page.goto('showcase/item-wheel')
    await page.addStyleTag({ content: base + content })
    const helper = await context.newPage()
    const select = page.locator('select.item-wheel')
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const { x, y } = await select.boundingBox()
    const clip = { x: x - 116, y: y - 116, width: 320, height: 320 }
    const shot = async () => (await page.screenshot({ clip })).toString('base64')
    // Share of changed pixels, left half and right half are not told apart
    const diff = (a, b) => helper.evaluate(async ([a, b]) => {
      const px = async (s) => {
        const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode()
        const c = document.createElement('canvas'); c.width = i.width; c.height = i.height
        const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data
      }
      const [p, q] = [await px(a), await px(b)]
      let n = 0
      for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 12) n++
      return Math.round(400 * n / p.length)
    }, [a, b])
    const look = () => select.evaluate((el) => {
      const s = getComputedStyle(el, '::picker(select)')
      return `${s.display}/${s.visibility}/${(+s.opacity).toFixed(2)}`
    })
    await page.waitForTimeout(2200)
    await page.bringToFront()
    const before = await shot()
    const shots = []
    const start = Date.now()
    await select.press('Space')
    await page.waitForTimeout(2300)
    shots.push(['open', await look(), await shot()])
    await page.keyboard.press('Escape')
    const closed = Date.now()
    for (const t of [200, 300, 500, 600, 1500]) {
      await page.waitForTimeout(t)
      shots.push([Date.now() - closed, await look(), await shot()])
    }
    const log = []
    for (const [t, style, png] of shots) log.push(`${t} ${style} ${await diff(before, png)}%`)
    const info = await select.evaluate((el) => { const s = getComputedStyle(el, '::picker(select)'); return `${s.transitionProperty} ${s.transitionBehavior}` })
    console.log(`DIAG ${browserName} ${name}: ${log.join(' | ')} [${info}]`)
  })
}
