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

  test('nothing moves on hover, a released button makes half a turn', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    await undo.hover()
    expect(await angle(undo)).toBe(0)
    await page.mouse.down()
    // Half a turn back, which looks the same
    await expect.poll(() => angle(undo)).toBe(180)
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

  test('a radio button keeps turning in the same direction', async ({ page }) => {
    const left = page.getByRole('radio', { name: 'Align left' })
    const center = page.getByRole('radio', { name: 'Center' })
    expect(await angle(left)).toBe(90)
    await center.click()
    await expect(center).toBeChecked()
    await page.mouse.move(0, 0)
    await expect.poll(() => angle(left)).toBe(180)
    await expect.poll(() => angle(center)).toBe(90)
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
    await cube(italic).evaluate((el) => { el.style.transition = '--cube-on 1s linear' })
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

  test('two radio buttons turn in sync and above the resting ones', async ({ page }) => {
    const left = page.getByRole('radio', { name: 'Align left' })
    const center = page.getByRole('radio', { name: 'Center' })
    const right = page.getByRole('radio', { name: 'Align right' })
    const zIndex = (control) => cube(control).evaluate((el) => Number(getComputedStyle(el).zIndex))

    await slowDown(page)
    await center.click()
    await holdTurn(page, 15000)
    const turned = await angle(center)
    expect(turned).toBeGreaterThan(20)
    expect(turned).toBeLessThan(80)
    expect(await angle(left)).toBe(turned + 90)
    expect(await zIndex(left)).toBe(2)
    expect(await zIndex(center)).toBe(2)
    expect(await zIndex(right)).toBe(0)

    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()))
    expect(await zIndex(left)).toBe(0)
    expect(await zIndex(center)).toBe(0)
  })
})
