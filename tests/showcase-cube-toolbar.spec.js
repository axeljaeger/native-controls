import { test, expect } from './fixtures.js'

test.describe('Showcase: cube toolbar', () => {
  // The sides of a cube are pseudo-elements: their tilt in degrees, read from
  // the matrix that the browser renders, and their color
  const sides = (control) => control.evaluate((el) =>
    ['::before', '::after'].map((name) => {
      const style = getComputedStyle(el, name)
      const m = new DOMMatrix(style.transform)
      return {
        tilt: Math.round(Math.atan2(m.m23, m.m22) * 180 / Math.PI),
        color: style.backgroundColor,
      }
    }))
  const angle = (control) => control.evaluate((el) =>
    Math.round(parseFloat(getComputedStyle(el).getPropertyValue('--turn'))))
  const front = async (control) => (await sides(control)).find(({ tilt }) => tilt === 0)
  // The brightness of a white side: color(srgb 0.65 0.65 0.65)
  const brightness = ({ color }) => Number(color.match(/srgb ([\d.]+)/)[1])

  test.beforeEach(async ({ page }) => {
    await page.goto('showcase/cube-toolbar')
  })

  // Stops all running turns after some milliseconds
  const holdTurn = (page, time) => page.evaluate((time) => {
    for (const animation of document.getAnimations()) {
      animation.pause()
      animation.currentTime = time
    }
  }, time)
  // Longer transitions, so that a slow test machine does not miss them
  const slowDown = (page) => page.addStyleTag({ content: '.cube { transition-duration: 60s !important }' })

  test('nothing moves on hover, a released button makes a quarter turn', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    await undo.hover()
    expect(await angle(undo)).toBe(0)
    await page.mouse.down()
    // A quarter turn ahead, which looks the same
    await expect.poll(() => angle(undo)).toBe(90)
    await page.mouse.up()
    await expect.poll(() => angle(undo)).toBe(0)
  })

  test('a check box waits for the click and then turns in one go', async ({ page }) => {
    const italic = page.getByRole('checkbox', { name: 'Italic' })
    await italic.hover()
    await page.mouse.down()
    expect(await angle(italic)).toBe(0)
    await page.mouse.up()
    await expect(italic).toBeChecked()
    await expect.poll(() => angle(italic)).toBe(90)
  })

  test('a check box makes a quarter turn and turns back', async ({ page }) => {
    const italic = page.getByRole('checkbox', { name: 'Italic' })
    await italic.focus()
    await page.keyboard.press('Space')
    await expect(italic).toBeChecked()
    await expect.poll(() => angle(italic)).toBe(90)
    await page.keyboard.press('Space')
    await expect(italic).not.toBeChecked()
    await expect.poll(() => angle(italic)).toBe(0)
  })

  test('each choice turns the "on" side of its own radio button to the front', async ({ page }) => {
    const names = ['Align left', 'Center', 'Align right']
    for (const name of ['Center', 'Align right', 'Align left']) {
      await page.getByRole('radio', { name }).click()
      await page.waitForFunction(() => document.getAnimations().length === 0)
      const colors = []
      for (const n of names) colors.push((await front(page.getByRole('radio', { name: n }))).color)
      const other = colors[names.findIndex((n) => n !== name)]
      expect(colors.filter((color) => color !== other)).toEqual([colors[names.indexOf(name)]])
    }
  })

  test('the light angle changes the color of a side', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    const light = page.getByRole('slider', { name: 'Light angle' })
    await light.fill('0')
    expect(brightness(await front(undo))).toBeCloseTo(1)
    await light.fill('60')
    expect(brightness(await front(undo))).toBeCloseTo(0.65)
  })

  test('a turning cube shows a dark front and a lit top', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    await undo.evaluate((el) => {
      el.style.transition = 'none'
      el.style.setProperty('--turn', '40deg')
    })
    const [front, top] = await sides(undo)
    expect(front.tilt).toBe(-40)
    expect(top.tilt).toBe(50)
    expect(brightness(front)).toBeCloseTo(0.42)
    expect(brightness(top)).toBeCloseTo(0.99)
  })

  test('the radio buttons turn together, above the resting cubes', async ({ page }) => {
    const radios = ['Align left', 'Center', 'Align right'].map((name) => page.getByRole('radio', { name }))
    const zIndex = (control) => control.evaluate((el) => Number(getComputedStyle(el).zIndex))

    await slowDown(page)
    await radios[1].click()
    await holdTurn(page, 15000)
    const turned = await angle(radios[1])
    expect(turned).toBeGreaterThan(20)
    expect(turned).toBeLessThan(80)
    for (const radio of radios) {
      expect(await angle(radio)).toBe(turned)
      expect(await zIndex(radio)).toBe(1)
    }
    expect(await zIndex(page.getByRole('checkbox', { name: 'Italic' }))).toBe(0)

    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()))
    expect(await zIndex(radios[0])).toBe(0)
  })
})
