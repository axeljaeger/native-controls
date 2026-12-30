import { test, expect } from './fixtures.js'

test.describe('Showcase: cube toolbar', () => {
  // The angle of a cube, read from the matrix that the browser renders
  const cube = (control) => control.locator('xpath=ancestor-or-self::*[contains(@class, "cube")][1]')
  const angle = (control) =>
    cube(control).locator('.cube-body').evaluate((el) => {
      // getComputedStyle includes perspective(), which does not change m22 and m23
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

  // The other tests read computed styles. This one looks at the pixels.
  test('the lit top of a tilted cube is brighter than its front', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Undo' })
    await undo.scrollIntoViewIfNeeded()
    const clip = await undo.boundingBox()
    // Average brightness at the left edge, where no icon is, at a relative height
    const brightness = async (height) => {
      const png = (await page.screenshot({ clip })).toString('base64')
      return page.evaluate(async ({ png, height }) => {
        const image = new Image()
        image.src = `data:image/png;base64,${png}`
        await image.decode()
        const canvas = new OffscreenCanvas(image.width, image.height)
        const context = canvas.getContext('2d')
        context.drawImage(image, 0, 0)
        const [r, g, b] = context.getImageData(image.width * .15, image.height * height, 1, 1).data
        return (r + g + b) / 3
      }, { png, height })
    }

    await undo.hover()
    await page.mouse.down()
    await expect.poll(() => angle(undo)).toBe(40)
    expect(await brightness(.2)).toBeGreaterThan(240)
    expect(await brightness(.8)).toBeLessThan(140)
    await page.mouse.up()
  })
})
