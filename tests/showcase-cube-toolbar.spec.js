import { test, expect } from './fixtures.js'

test.describe('Showcase: cube toolbar', () => {
  // The angle of a cube, read from the matrix that the browser renders
  const cube = (control) => control.locator('xpath=ancestor-or-self::*[contains(@class, "cube")][1]')
  const angle = (control) =>
    cube(control).locator('.cube-body').evaluate((el) => {
      const m = new DOMMatrix(getComputedStyle(el).transform)
      return (Math.round(Math.atan2(-m.m23, m.m22) * 180 / Math.PI) + 360) % 360
    })
  const shade = (control, face) =>
    cube(control).locator('.cube-body > span').nth(face)
      .evaluate((el) => Number(getComputedStyle(el, '::after').opacity))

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
    // The color of the face that is in front
    const front = (name) => {
      const radio = page.getByRole('radio', { name })
      return cube(radio).evaluate((el) => {
        const faces = [...el.querySelectorAll('.cube-body > span')]
        const { m22, m23 } = new DOMMatrix(getComputedStyle(el.querySelector('.cube-body')).transform)
        const turn = (Math.round(Math.atan2(-m23, m22) * 180 / Math.PI) + 360) % 360
        return getComputedStyle(faces[turn / 90]).color
      })
    }
    for (const name of ['Center', 'Align right', 'Align left']) {
      await page.getByRole('radio', { name }).click()
      await page.waitForFunction(() => document.getAnimations().length === 0)
      const colors = await Promise.all(names.map(front))
      const other = colors[names.findIndex((n) => n !== name)]
      expect(colors.filter((color) => color !== other)).toEqual([colors[names.indexOf(name)]])
    }
  })

  test('the light angle changes the shade of the faces', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    const light = page.getByRole('slider', { name: 'Light angle' })
    await light.fill('0')
    expect(await shade(undo, 0)).toBeCloseTo(0)
    expect(await shade(undo, 1)).toBeCloseTo(0.7)
    await light.fill('60')
    expect(await shade(undo, 0)).toBeCloseTo(0.35)
  })

  // Measured, not compared by pixels: WebKit's screenshots flatten 3D transforms
  test('a turning cube shows its lit top above its dark front', async ({ page }) => {
    const italic = page.getByRole('checkbox', { name: 'Italic' })
    // An even speed, so that the angle follows from the time
    await cube(italic).evaluate((el) => { el.style.transition = '--turn 1s linear' })
    await italic.focus()
    await page.keyboard.press('Space')
    await holdTurn(page, 444)
    expect(await angle(italic)).toBe(40)

    const face = (index) => cube(italic).locator('.cube-body > span').nth(index)
      .evaluate((el) => el.getBoundingClientRect().toJSON())
    const [front, top] = [await face(0), await face(1)]
    const place = await cube(italic).boundingBox()
    // Both faces share an edge
    expect(Math.abs(top.bottom - front.top)).toBeLessThan(1)
    expect(top.height).toBeGreaterThan(10)
    // The cube has not left its place
    expect(top.top).toBeGreaterThan(place.y - place.height / 4)
    expect(front.bottom).toBeLessThan(place.y + place.height * 1.25)

    expect(await shade(italic, 1)).toBeLessThan(0.05)
    expect(await shade(italic, 0)).toBeGreaterThan(0.5)
  })

  test('the radio buttons turn together, above the resting cubes', async ({ page }) => {
    const radios = ['Align left', 'Center', 'Align right'].map((name) => page.getByRole('radio', { name }))
    const zIndex = (control) => cube(control).evaluate((el) => Number(getComputedStyle(el).zIndex))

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
