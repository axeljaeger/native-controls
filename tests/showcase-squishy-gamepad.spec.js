import { test, expect } from './fixtures.js'

test.describe('Showcase: squishy buttons with arrow keys and gamepad', () => {
  const button = (page, name) => page.locator('.party-stage').getByRole('button', { name })

  // No test browser has a gamepad, so replace the API with one that the test controls
  async function connectGamepad(page) {
    await page.evaluate(() => {
      window.pad = {
        connected: true,
        mapping: 'standard',
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 17 }, () => ({ pressed: false })),
      }
      navigator.getGamepads = () => [null, window.pad]
      window.dispatchEvent(new Event('gamepadconnected'))
    })
  }

  // Changes the gamepad and waits until the page has seen it
  const change = (page, state) => page.evaluate(async (state) => {
    if (state.axes) window.pad.axes = state.axes
    if ('connected' in state) window.pad.connected = state.connected
    if ('button' in state) window.pad.buttons[state.button].pressed = state.pressed
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
  }, state)

  const tap = async (page, index) => {
    await change(page, { button: index, pressed: true })
    await change(page, { button: index, pressed: false })
  }

  const [A, UP, DOWN, LEFT, RIGHT] = [0, 12, 13, 14, 15]

  test.beforeEach(async ({ page }) => {
    // Wide enough for all small buttons in one row
    await page.setViewportSize({ width: 1600, height: 900 })
    await page.goto('showcase/squishy-buttons')
  })

  test('arrow keys move in two directions', async ({ page }) => {
    await button(page, 'Teams').focus()
    await page.keyboard.press('ArrowRight')
    await expect(button(page, 'Prizes')).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(button(page, 'Play!')).toBeFocused()
    // Nothing is beside the big button
    await page.keyboard.press('ArrowRight')
    await expect(button(page, 'Play!')).toBeFocused()
  })

  test('up and down do not skip a row on a narrow screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await button(page, 'Play!').focus()
    const tops = []
    for (let i = 0; i < 3; i++) {
      tops.push(await page.evaluate(() => document.activeElement.offsetTop))
      await page.keyboard.press('ArrowDown')
    }
    const rows = await page.locator('.squishy:enabled').evaluateAll((all) =>
      [...new Set(all.map((el) => el.offsetTop))].sort((a, b) => a - b))
    expect(rows.length).toBeGreaterThan(1)
    expect([...new Set(tops)]).toEqual(rows.slice(0, 3))
  })

  test('the menu can be used with a gamepad only', async ({ page }) => {
    await button(page, 'Prizes').evaluate((el) => {
      el.addEventListener('click', () => { el.dataset.clicked = 'true' })
    })
    await connectGamepad(page)

    // The first press selects, it does not start the game
    await tap(page, A)
    await expect(button(page, 'Play!')).toBeFocused()

    await tap(page, DOWN)
    await tap(page, LEFT)
    await tap(page, LEFT)
    await expect(button(page, 'Teams')).toBeFocused()
    await tap(page, RIGHT)
    await expect(button(page, 'Prizes')).toBeFocused()

    // Flat while A is held, clicked on release
    const prizes = button(page, 'Prizes')
    await change(page, { button: A, pressed: true })
    await expect(prizes.locator('span')).toHaveCSS('scale', '1.28 0.5')
    await expect(prizes).not.toHaveAttribute('data-clicked')
    await change(page, { button: A, pressed: false })
    await expect(prizes).toHaveAttribute('data-clicked', 'true')
    await expect(prizes).not.toHaveClass(/pressed/)

    await tap(page, UP)
    await expect(button(page, 'Play!')).toBeFocused()
  })

  test('a held stick repeats, small movements do nothing', async ({ page }) => {
    await connectGamepad(page)
    await button(page, 'Teams').focus()
    await change(page, { axes: [.2, -.1] })
    await expect(button(page, 'Teams')).toBeFocused()
    await change(page, { axes: [.9, .1] })
    await expect(button(page, 'Options')).toBeFocused()
  })

  test('unplugging the gamepad does not click', async ({ page }) => {
    const play = button(page, 'Play!')
    await play.evaluate((el) => {
      el.addEventListener('click', () => { el.dataset.clicked = 'true' })
    })
    await connectGamepad(page)
    await play.focus()
    await change(page, { button: A, pressed: true })
    await expect(play).toHaveClass(/pressed/)
    await change(page, { connected: false })
    await expect(play).not.toHaveClass(/pressed/)
    await expect(play).not.toHaveAttribute('data-clicked')
  })
})
