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

  test('a button tips while it is pressed and snaps back', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    expect(await angle(undo)).toBe(0)
    await undo.hover()
    await page.mouse.down()
    await expect.poll(() => angle(undo)).toBe(40)
    await page.mouse.up()
    await page.mouse.move(0, 0)
    await expect.poll(() => angle(undo)).toBe(0)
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
  test('a tilted cube shows its lit top above its dark front', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    await undo.hover()
    await page.mouse.down()
    await expect.poll(() => angle(undo)).toBe(40)

    const face = (index) => undo.locator('.cube-body > span').nth(index)
      .evaluate((el) => el.getBoundingClientRect().toJSON())
    const [front, top] = [await face(0), await face(1)]
    const button = await undo.boundingBox()
    // Both faces share an edge
    expect(Math.abs(top.bottom - front.top)).toBeLessThan(1)
    expect(top.height).toBeGreaterThan(10)
    // The cube has not left its place
    expect(top.top).toBeGreaterThan(button.y - button.height / 4)
    expect(front.bottom).toBeLessThan(button.y + button.height * 1.25)

    expect(await shade(undo, 1)).toBeLessThan(0.05)
    expect(await shade(undo, 0)).toBeGreaterThan(0.5)
    await page.mouse.up()
  })

  test('turning cubes are stacked above resting ones', async ({ page }) => {
    const left = page.getByRole('radio', { name: 'Align left' })
    const center = page.getByRole('radio', { name: 'Center' })
    const right = page.getByRole('radio', { name: 'Align right' })
    const zIndex = (control) => cube(control).evaluate((el) => Number(getComputedStyle(el).zIndex))

    // Hold the turn in the middle, where no pointer is on the cubes
    await center.evaluate((el) => {
      el.click()
      getComputedStyle(el.parentElement).zIndex
      for (const animation of document.getAnimations()) {
        animation.pause()
        animation.currentTime = 200
      }
    })
    expect(await zIndex(left)).toBeGreaterThan(100)
    expect(await zIndex(center)).toBeGreaterThan(100)
    expect(await zIndex(right)).toBe(0)

    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()))
    expect(await zIndex(left)).toBe(0)
    expect(await zIndex(center)).toBe(0)
  })
})
