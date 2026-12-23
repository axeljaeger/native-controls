import { test, expect } from './fixtures.js'

test.describe('Showcase: animation inspector', () => {
  const style = (locator, property) =>
    locator.evaluate((el, name) => getComputedStyle(el)[name], property)

  test.beforeEach(async ({ page }) => {
    await page.goto('showcase/inspector')
  })

  test('controls change the object, reset restores it', async ({ page }) => {
    const actor = page.locator('.actor')
    const rotation = page.getByRole('slider', { name: 'Rotation', exact: true })
    const output = page.locator('.scrub-field:has([name="rotation"]) output')

    await rotation.fill('45')
    await expect(output).toHaveText('45')
    expect(await style(actor, 'rotate')).toBe('45deg')

    await page.getByRole('spinbutton', { name: 'X' }).fill('30')
    expect(await style(actor, 'translate')).toMatch(/^30px/)

    await page.locator('.anim-inspector').getByRole('button', { name: 'Reset' }).click()
    await expect(rotation).toHaveValue('0')
    await expect(output).toHaveText('0')
    expect(await style(actor, 'rotate')).toBe('0deg')
    expect(await style(actor, 'translate')).toMatch(/^0px/)
  })

  test('a scrub field can be dragged on its caption', async ({ page }) => {
    const gloss = page.getByRole('slider', { name: 'Gloss' })
    await gloss.scrollIntoViewIfNeeded()
    const { x, y, width, height } = await gloss.boundingBox()
    await page.mouse.move(x + 15, y + height / 2)
    await page.mouse.down()
    await page.mouse.move(x + width - 1, y + height / 2, { steps: 4 })
    await page.mouse.up()
    await expect(gloss).toHaveValue('100')
  })

  test('only properties with a key are animated', async ({ page }) => {
    const actor = page.locator('.actor')
    expect(await style(actor, 'animationName')).toBe('none')

    await page.getByRole('checkbox', { name: 'Play' }).check()
    expect(await style(actor, 'animationName')).toBe('none, none, key-size')

    await page.getByRole('checkbox', { name: 'Animate rotation' }).check()
    expect(await style(actor, 'animationName')).toBe('none, key-rotation, key-size')

    await page.getByRole('combobox', { name: 'Easing' }).selectOption('Stop motion')
    expect(await style(actor, 'animationTimingFunction')).toBe('steps(6)')
  })
})
