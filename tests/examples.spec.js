import { test, expect } from './fixtures.js'

// Feature checks, so that each test expects what this browser can do
const supports = {
  interestFor: (page) => page.evaluate(() => 'interestForElement' in HTMLButtonElement.prototype),
  htmlInCanvas: (page) => page.evaluate(() => 'drawElementImage' in CanvasRenderingContext2D.prototype),
  focusgroup: (page) => page.evaluate(() => 'focusGroup' in HTMLElement.prototype),
  readingFlow: (page) => page.evaluate(() => CSS.supports('reading-flow', 'flex-visual')),
  webInstall: (page) => page.evaluate(() => 'install' in navigator),
}

test.describe('Buttons, radio groups, tabs and lists', () => {
  test('split button opens its menu right below the toggle', async ({ page }) => {
    await page.goto('components/buttons')
    const toggle = page.locator('#save-toggle')
    const menu = page.locator('#save-options')
    await toggle.click()
    await expect(menu).toBeVisible()
    const t = await toggle.boundingBox()
    const m = await menu.boundingBox()
    // Anchored below the toggle, right edges aligned
    expect(Math.abs(m.y - (t.y + t.height))).toBeLessThan(12)
    expect(Math.abs(m.x + m.width - (t.x + t.width))).toBeLessThan(4)
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
  })

  test('form buttons submit and reset', async ({ page }) => {
    await page.goto('components/buttons')
    const form = page.locator('form.button-row')
    const name = form.locator('input[name="name"]')
    await name.fill('Final')
    await form.getByRole('button', { name: 'Submit' }).click()
    await expect(form.locator('output')).toHaveText('Submitted: Final')
    await form.getByRole('button', { name: 'Reset' }).click()
    await expect(name).toHaveValue('Draft')
  })

  test('toolbar toggle switches on and off', async ({ page }) => {
    await page.goto('components/buttons')
    const toggle = page.getByRole('checkbox', { name: 'Bold', exact: true })
    await toggle.click()
    await expect(toggle).toBeChecked()
    await toggle.click()
    await expect(toggle).not.toBeChecked()
  })

  test('segmented control selects one option at a time', async ({ page }) => {
    await page.goto('components/radio')
    const group = page.locator('.segmented')
    await group.locator('label', { hasText: 'Center' }).click()
    await expect(group.locator('input[value="center"]')).toBeChecked()
    await expect(group.locator('input[value="left"]')).not.toBeChecked()
    await expect(group.getByRole('radio', { name: 'Center' })).toBeChecked()
  })

  test('tab view shows only the chosen page', async ({ page }) => {
    await page.goto('components/tabs')
    const tabs = page.locator('.tab-view')
    const general = tabs.getByText('Restore open files on start')
    const editor = tabs.getByText('Show line numbers')
    await expect(general).toBeVisible()
    await expect(editor).toBeHidden()
    const tabTop = () => tabs.evaluate((el) =>
      el.querySelectorAll('summary')[1].getBoundingClientRect().top - el.getBoundingClientRect().top)
    const before = await tabTop()
    await tabs.locator('summary', { hasText: 'Editor' }).click()
    await expect(editor).toBeVisible()
    await expect(general).toBeHidden()
    // The tab bar stays in place when another tab opens
    expect(await tabTop()).toBe(before)
  })

  test('combo box accepts suggestions and free text', async ({ page }) => {
    await page.goto('components/dropdown')
    const input = page.locator('.combo-box input')
    await expect(input).toHaveAttribute('list', 'font-list')
    expect(await page.locator('#font-list option').count()).toBeGreaterThan(3)
    await input.fill('My Font')
    await expect(input).toHaveValue('My Font')
  })

  test('list box allows several selected items', async ({ page }) => {
    await page.goto('components/lists')
    const select = page.locator('.list-box select')
    await select.selectOption(['Drawing', 'Review'])
    expect(await select.evaluate((el) => [...el.selectedOptions].map((o) => o.value))).toEqual(['Drawing', 'Review'])
  })
})

test.describe('Switch and dropdown', () => {
  test('switch toggles when its label is clicked', async ({ page }) => {
    await page.goto('components/switch')
    const bluetooth = page.locator('label.switch', { hasText: 'Bluetooth' })
    await bluetooth.click()
    await expect(bluetooth.locator('input')).toBeChecked()
  })

  test('custom select keeps its value', async ({ page }) => {
    await page.goto('components/dropdown')
    const select = page.locator('select.custom-select')
    await select.selectOption('busy')
    await expect(select).toHaveValue('busy')
    // Icon names are not part of the option texts
    expect(await select.evaluate((el) => [...el.options].map((o) => o.text))).toEqual(['Online', 'Away', 'Do not disturb'])
  })
})

test.describe('Icons', () => {
  test('all icon techniques render at text size', async ({ page }) => {
    await page.goto('guides/icons')
    for (const selector of ['.icon-demo .font-icon', '.icon-demo svg.icon', '.mask-icon', '.img-icon']) {
      const box = await page.locator(selector).first().boundingBox()
      expect(box.width, selector).toBeGreaterThan(16)
      expect(box.height, selector).toBeGreaterThan(16)
    }
  })

  test('data-icon steps lead from the attribute to the icon', async ({ page }) => {
    await page.goto('guides/icons')
    const content = (step) => page.locator(`.icon-step-${step}`).evaluate((el) => getComputedStyle(el, '::before').content)
    expect(await content(1)).toBe('none')
    expect(await content(2)).toContain('star')
    expect(await content(3)).toContain('star')
    await expect(page.getByRole('button', { name: 'Rate', exact: true })).toHaveCount(3)
  })

  test('names of font icons are not read aloud', async ({ page }) => {
    await page.goto('components/buttons')
    await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeVisible()
    await page.goto('components/tree-view')
    await expect(page.locator('.tree-view')).toMatchAriaSnapshot(`
      - list:
        - listitem: package.json
    `)
  })

  test('svg sprite takes no space and its icons are drawn', async ({ page }) => {
    await page.goto('guides/icons')
    const sprite = await page.locator('.icon-sprite').boundingBox()
    expect(sprite?.height ?? 0).toBe(0)
    const play = await page.getByRole('button', { name: 'Play' }).locator('svg').boundingBox()
    expect(play.width).toBeGreaterThan(16)
  })
})

test.describe('Home', () => {
  test('tiles lead to components, guides and showcases', async ({ page }) => {
    await page.goto('')
    const tiles = page.locator('.VPFeatures a')
    await expect(tiles.locator('.title')).toHaveText(['Components', 'Guides', 'Showcases'])
    await tiles.filter({ hasText: 'Showcases' }).click()
    await expect(page).toHaveURL(/\/showcase\//)
  })

  test('slideshow moves on by itself until it is paused', async ({ page }) => {
    await page.clock.install()
    await page.goto('')
    const slideshow = page.getByRole('region', { name: 'Examples' })
    const link = slideshow.getByRole('link')
    await expect(link).toHaveText(/Squishy Buttons/)
    await expect(slideshow.getByRole('button', { name: 'Pause slideshow' })).toBeVisible()
    await page.clock.runFor(5000)
    await expect(link).toHaveText(/Tree View/)
    await slideshow.getByRole('button', { name: 'Pause slideshow' }).click()
    await page.clock.runFor(20000)
    await expect(link).toHaveText(/Tree View/)
  })

  test('slides are live examples, and using one stops the slideshow', async ({ page }) => {
    await page.goto('')
    const slideshow = page.getByRole('region', { name: 'Examples' })
    await slideshow.getByRole('button', { name: 'Tree View' }).click()
    await expect(slideshow.getByText('Play!')).toBeHidden()
    await expect(slideshow.getByText('main.css')).toBeHidden()
    await slideshow.getByRole('button', { name: 'Play slideshow' }).click()
    await slideshow.getByText('styles').click()
    await expect(slideshow.getByText('main.css')).toBeVisible()
    await expect(slideshow.getByRole('button', { name: 'Play slideshow' })).toBeVisible()
  })

  test('slideshow does not start with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.install()
    await page.goto('')
    await page.clock.runFor(20000)
    await expect(page.getByRole('region', { name: 'Examples' }).getByRole('link')).toHaveText(/Squishy Buttons/)
  })

  test('GitHub link is not hidden in a menu', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 })
    await page.goto('')
    await expect(page.locator('.VPNavBar').getByRole('link', { name: 'github' })).toBeVisible()
    await expect(page.locator('.VPNavBarExtra')).toBeHidden()
  })
})

test.describe('Progress, Slider & Meter', () => {
  test('slider updates its output and the progress bar', async ({ page }) => {
    await page.goto('components/slider')
    const zoom = page.locator('input[name="zoom"]')
    await zoom.focus()
    await page.keyboard.press('ArrowRight')
    await expect(page.locator('output[name="percent"]')).toHaveText('125 %')
    expect(await page.locator('form:has([name="zoom"]) progress').evaluate((el) => el.value)).toBe(125)
  })

  test('styled slider passes its position to CSS', async ({ page }) => {
    await page.goto('components/slider')
    const slider = page.locator('input.slider')
    await slider.focus()
    await page.keyboard.press('End')
    await expect(slider).toHaveValue('100')
    expect(await slider.evaluate((el) => el.style.getPropertyValue('--fill'))).toBe('1')
  })

  test('vertical slider stands upright and rises with the up arrow', async ({ page }) => {
    await page.goto('components/slider')
    const music = page.locator('.mixer input').first()
    const box = await music.boundingBox()
    expect(box.height).toBeGreaterThan(box.width * 3)
    await music.focus()
    await page.keyboard.press('ArrowUp')
    await expect(music).toHaveValue('81')
  })

  test('meter shows three values', async ({ page }) => {
    await page.goto('components/progress')
    expect(await page.locator('meter.meter').evaluateAll((els) => els.map((el) => el.value))).toEqual([35, 80, 96])
  })
})

test.describe('Lists, Tables & Trees', () => {
  test('list view moves the selection with the arrow keys', async ({ page }) => {
    await page.goto('components/lists')
    const list = page.locator('.list-view')
    await list.locator('label', { hasText: 'Invoices' }).click()
    await expect(list.locator('input[value="invoices"]')).toBeChecked()
    await page.keyboard.press('ArrowDown')
    await expect(list.locator('input[value="photos"]')).toBeChecked()
  })

  test('details view keeps its header visible while scrolling', async ({ page }) => {
    await page.goto('components/tables')
    const scroller = page.locator('.table-scroll')
    const header = scroller.locator('thead th').nth(1)
    const before = await header.boundingBox()
    await scroller.evaluate((el) => { el.scrollTop = 120 })
    const after = await header.boundingBox()
    expect(Math.abs(after.y - before.y)).toBeLessThan(2)
  })

  test('tree view opens and closes folders', async ({ page }) => {
    await page.goto('components/tree-view')
    const tree = page.locator('.tree-view')
    const mainCss = tree.getByText('main.css')
    await expect(mainCss).toBeHidden()
    await tree.locator('summary', { hasText: 'styles' }).click()
    await expect(mainCss).toBeVisible()
  })

  test('property grid aligns the value column across groups', async ({ page }) => {
    await page.goto('components/property-grid')
    const grid = page.locator('.property-grid')
    const text = await grid.locator('#prop-text').boundingBox()
    const width = await grid.locator('#prop-width').boundingBox()
    expect(Math.abs(text.x - width.x)).toBeLessThan(1)
  })

  test('calculating field swaps formula and result', async ({ page }) => {
    await page.goto('components/property-grid')
    const width = page.locator('#part-width')
    await expect(width).toHaveValue('70.8 mm')
    await expect(page.locator('#part-height')).toHaveValue('33.333 mm')
    await width.click()
    await expect(width).toHaveValue('2 * (10mm + 1in)')
    await width.fill('1ft - 4,8')
    await width.blur()
    await expect(width).toHaveValue('300 mm')
    await expect(width).toHaveAttribute('title', '1ft - 4,8')
    // Enter shows the result without leaving the field
    await width.fill('(1 + 2) * 1cm')
    await width.press('Enter')
    await expect(width).toHaveValue('30 mm')
    await expect(width).toBeFocused()
    // Tab selects the whole formula, so typing replaces it
    await width.press('Tab')
    await expect(page.locator('#part-height')).toHaveValue('100 / 3')
    await page.keyboard.type('4 * 5')
    await expect(page.locator('#part-height')).toHaveValue('4 * 5')
  })

  test('calculating field submits the result while editing and can be reset', async ({ page }) => {
    await page.goto('components/property-grid')
    const form = page.locator('#part-form')
    await expect(page.locator('#part-width')).toHaveValue('70.8 mm')
    await page.locator('#part-width').fill('2 * 5cm')
    await form.evaluate((el) => el.requestSubmit())
    await expect(page.locator('#part-width')).toHaveValue('2 * 5cm')
    await expect(form.locator('output')).toHaveText('{"width":"100 mm","height":"33.333 mm","depth":"12 mm"}')
    await form.evaluate((el) => el.reset())
    await expect(page.locator('#part-width')).toHaveValue('70.8 mm')
  })

  test('calculating field rejects what is not a length', async ({ page }) => {
    await page.goto('components/property-grid')
    const width = page.locator('#part-width')
    const output = page.locator('#part-form output')
    await expect(width).toHaveValue('70.8 mm')
    const message = async (formula) => {
      await width.fill(formula)
      return width.evaluate((el) => el.validationMessage)
    }
    expect(await message('2 * (10mm')).toBe('A closing parenthesis is missing.')
    expect(await message('2 +')).toBe('The formula is not complete.')
    expect(await message('1.234,5')).toContain('not expected')
    expect(await message('5 constructor')).toContain('is not a unit')
    expect(await message('10mm * 10mm')).toBe('The result is not a length.')
    expect(await message('5 / 10mm')).toBe('The result is not a length.')
    expect(await message('10mm * 10mm + 5')).toBe('Only lengths can be added to lengths.')
    expect(await message('5 / (2 - 2)')).toBe('Cannot divide by zero.')
    expect(await message('5 - 10')).toBe('The smallest value is 1 mm.')
    expect(await message('')).not.toBe('')
    expect(await message('-(2 - 3) * 20mm / 4mm')).toBe('')

    // A broken formula stays in the field, is highlighted and blocks the form
    await width.fill('')
    await width.pressSequentially('2 * (10mm')
    await width.blur()
    await expect(width).toHaveValue('2 * (10mm')
    expect(await width.evaluate((el) => el.matches(':user-invalid'))).toBe(true)
    await page.getByRole('button', { name: 'Apply' }).click()
    await expect(output).toHaveText('–')
  })
})

test.describe('Checkbox', () => {
  test('icon toggle swaps its icon when clicked', async ({ page }) => {
    await page.goto('components/checkbox')
    const toggle = page.locator('.icon-toggle').nth(1)
    const opacity = (pseudo) => toggle.evaluate((el, name) => getComputedStyle(el, name).opacity, pseudo)
    expect(await opacity('::before')).toBe('0')
    expect(await opacity('::after')).toBe('1')
    await toggle.click()
    await expect(toggle).toBeChecked()
    await expect.poll(() => opacity('::before')).toBe('1')
    await expect.poll(() => opacity('::after')).toBe('0')
  })

  test('lottie checkbox renders its animation and toggles', async ({ page }) => {
    await page.goto('components/checkbox')
    const box = page.locator('.lottie-checkbox').first()
    await expect(box.locator('.lottie-checkbox__animation svg')).toBeVisible()
    await box.click()
    await expect(box.locator('input')).toBeChecked()
  })

  test('checkbox with ::checkmark stays visible and toggles, with or without support', async ({ page }) => {
    await page.goto('components/checkbox')
    const box = page.locator('.base-checkbox')
    await expect(box).toBeVisible()
    await expect(box).toBeChecked()
    await box.click()
    await expect(box).not.toBeChecked()
  })
})

test.describe('Accent Color', () => {
  test('the picked color recolors every control of the form', async ({ page }) => {
    await page.goto('guides/accent-color')
    const form = page.locator('.accent-demo')
    // Stop the busy indicator, so only the color can change the picture
    await page.addStyleTag({ content: '.accent-demo * { animation: none !important }' })
    const controls = ['Checkbox', 'Radio button', 'Slider', 'Progress bar']
    const shots = () => Promise.all(controls.map((name) => form.getByLabel(name).screenshot()))
    const before = await shots()
    await form.getByLabel('Accent color').fill('#15803d')
    await expect(form).toHaveCSS('accent-color', 'rgb(21, 128, 61)')
    const after = await shots()
    controls.forEach((name, i) => expect(after[i].equals(before[i]), name).toBe(false))
  })

  test('own controls follow the accent color', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'AccentColor does not follow accent-color everywhere yet')
    await page.goto('guides/accent-color')
    const form = page.locator('.accent-own')
    await expect(form.locator('.accent-button')).toHaveCSS('background-color', 'rgb(139, 92, 246)')
    await form.getByLabel('Accent color').fill('#fde047')
    await expect(form.locator('.accent-button')).toHaveCSS('background-color', 'rgb(253, 224, 71)')
    await expect(form.locator('.accent-button')).toHaveCSS('color', 'rgb(0, 0, 0)')
    await expect(form.locator('.accent-chip')).toHaveCSS('background-color', 'rgb(253, 224, 71)')
  })
})

test.describe('Custom Controls', () => {
  test('zoom control steps its value, fires change and stops at the limits', async ({ page }) => {
    await page.goto('components/custom-controls')
    const zoom = page.locator('zoom-control')
    const zoomIn = zoom.getByRole('button', { name: 'Zoom in' })
    await expect(zoom.locator('output')).toHaveText('100 %')
    await zoomIn.click()
    await expect(zoom.locator('output')).toHaveText('125 %')
    await expect(page.locator('#zoom-page')).toHaveCSS('zoom', '1.25')

    // attribute and property are the same value
    await zoom.evaluate((el) => { el.value = 200 })
    await expect(zoom).toHaveAttribute('value', '200')
    await expect(zoomIn).toBeDisabled()
  })

  test('dial gauge follows the slider and reports its high state', async ({ page }) => {
    await page.goto('components/custom-controls')
    const gauge = page.locator('dial-gauge')
    await expect(gauge.locator('text')).toHaveText('60')
    expect(await gauge.evaluate((el) => el.matches(':state(high)'))).toBe(false)
    await page.getByLabel('Temperature', { exact: true }).fill('110')
    await expect(gauge.locator('text')).toHaveText('110')
    expect(await gauge.evaluate((el) => el.matches(':state(high)'))).toBe(true)
  })
})

test.describe('Custom Form Controls', () => {
  test('rating input takes part in submit, reset and validation', async ({ page }) => {
    await page.goto('components/web-components')
    const rating = page.locator('#page-rating')
    const form = page.locator('.rating-form')
    const output = form.locator('output')
    await expect.poll(() => page.evaluate(() => !!customElements.get('rating-input'))).toBe(true)

    // keyboard sets the value, the form submits it
    await rating.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => rating.evaluate((el) => el.value)).toBe('2')
    await form.locator('input[name="comment"]').fill('nice')
    await form.getByRole('button', { name: 'Send' }).click()
    await expect(output).toHaveText('{"rating":"2","comment":"nice"}')

    // reset restores the default
    await form.getByRole('button', { name: 'Reset' }).click()
    await expect.poll(() => rating.evaluate((el) => el.value)).toBe('0')

    // required: an empty rating makes the form invalid
    expect(await rating.evaluate((el) => el.checkValidity())).toBe(false)
    expect(await form.evaluate((el) => el.checkValidity())).toBe(false)
  })

  test('label points at the rating input', async ({ page }) => {
    await page.goto('components/web-components')
    await expect.poll(() => page.evaluate(() => document.querySelector('label[for="page-rating"]').control?.localName)).toBe('rating-input')
  })

  test('a disabled fieldset disables the rating input', async ({ page }) => {
    await page.goto('components/web-components')
    const coffee = page.locator('rating-input[name="coffee"]')
    await expect.poll(() => page.evaluate(() => !!customElements.get('rating-input'))).toBe(true)
    await page.getByLabel('Disable the fieldset').check()
    await coffee.focus()
    await page.keyboard.press('Home')
    expect(await coffee.evaluate((el) => el.value)).toBe('4')
    await page.getByLabel('Disable the fieldset').uncheck()
    await coffee.focus()
    await page.keyboard.press('Home')
    expect(await coffee.evaluate((el) => el.value)).toBe('0')
  })
})

test.describe('Forms & Validation', () => {
  const formWith = (page, field) => page.locator('form.form').filter({ has: page.locator(field) })

  test('form layout aligns fields across groups and submits all values', async ({ page }) => {
    await page.goto('components/forms')
    const host = await page.locator('#server-host').boundingBox()
    const level = await page.locator('#log-level').boundingBox()
    expect(Math.abs(host.x - level.x)).toBeLessThan(1)
    // Enter triggers the default button
    await page.locator('#server-host').fill('example.com')
    await page.locator('#server-host').press('Enter')
    await expect(formWith(page, '#server-host').locator('output'))
      .toHaveText('{"host":"example.com","port":"8080","tls":"on","level":"Warnings","comment":""}')
  })

  test('form layout puts labels above the fields when narrow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 })
    await page.goto('components/forms')
    const label = await page.locator('label[for="server-host"]').boundingBox()
    const field = await page.locator('#server-host').boundingBox()
    expect(field.y).toBeGreaterThanOrEqual(label.y + label.height)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  })

  test('built-in rules block the form until all fields are valid', async ({ page }) => {
    await page.goto('components/forms')
    const form = formWith(page, '#project-name')
    const create = form.getByRole('button', { name: 'Create' })
    await create.click()
    await expect(page.locator('#project-name')).toBeFocused()
    await page.locator('#project-name').fill('Demo')
    await create.click()
    await expect(page.locator('#project-version')).toBeFocused()
    await expect(form.locator('output')).toHaveText('–')
    await page.locator('#project-version').fill('1.0.0')
    await create.click()
    await expect(form.locator('output')).toHaveText('Project created')
  })

  test('fields turn invalid only after the user edited them', async ({ page }) => {
    await page.goto('components/forms')
    const login = page.locator('#user-login')
    const isUserInvalid = () => login.evaluate((el) => el.matches(':user-invalid'))
    expect(await login.evaluate((el) => el.matches(':invalid'))).toBe(true)
    expect(await isUserInvalid()).toBe(false)
    await login.pressSequentially('A')
    await login.blur()
    await expect.poll(isUserInvalid).toBe(true)
    await expect(login).toHaveCSS('border-top-color', 'rgb(220, 38, 38)')
    await login.fill('sam')
    await expect.poll(isUserInvalid).toBe(false)
  })

  test('page range checks both fields together', async ({ page }) => {
    await page.goto('components/forms')
    const form = formWith(page, '#print-from')
    const print = form.getByRole('button', { name: 'Print' })
    await page.locator('#print-from').fill('12')
    await print.click()
    await expect(form.locator('output')).toHaveText('–')
    expect(await page.locator('#print-to').evaluate((el) => el.validationMessage)).toContain('must not be before')
    await page.locator('#print-from').fill('2')
    await print.click()
    await expect(form.locator('output')).toHaveText('Printing pages 2 to 8')
  })

  test('inline errors show own and browser messages', async ({ page }) => {
    await page.goto('components/forms')
    const form = page.locator('#account-form')
    const add = form.getByRole('button', { name: 'Add account' })
    const mailError = page.locator('#account-mail-error')
    await add.click()
    await expect(page.locator('#account-name')).toBeFocused()
    await expect(page.locator('#account-name-error')).toHaveText(/Give the account a name/)
    await expect(mailError).toHaveText(/Enter the address/)
    await expect(page.locator('#account-type-error')).not.toBeEmpty()
    await expect(page.locator('#account-mail')).toHaveCSS('border-top-color', 'rgb(220, 38, 38)')

    // Another rule, another message. It disappears while typing.
    await page.locator('#account-mail').fill('sam')
    await expect(mailError).toHaveText(/not complete/)
    await page.locator('#account-mail').fill('sam@example.com')
    await expect(mailError).toBeHidden()
    await expect(page.locator('#account-mail')).not.toHaveAttribute('aria-invalid')

    await form.getByRole('button', { name: 'Reset' }).click()
    await expect(page.locator('#account-name-error')).toBeHidden()

    await page.locator('#account-name').fill('Work')
    await page.locator('#account-mail').fill('sam@example.com')
    await page.locator('#account-type').selectOption('IMAP')
    await add.click()
    await expect(form.locator('output')).toHaveText('Account added')
  })
})

test.describe('Windows & Panels', () => {
  test('splitter sidebar can be resized with its grip', async ({ page, browserName }) => {
    // The position of the resize grip differs per engine; the drag is only verified in Chromium
    test.skip(browserName !== 'chromium', 'resize grip drag only verified in Chromium')
    await page.goto('components/windows')
    const sidebar = page.locator('.ide__sidebar')
    await sidebar.scrollIntoViewIfNeeded()
    const box = await sidebar.boundingBox()
    await page.mouse.move(box.x + box.width - 3, box.y + box.height - 3)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width + 100, box.y + box.height - 3, { steps: 5 })
    await page.mouse.up()
    expect((await sidebar.boundingBox()).width).toBeGreaterThan(box.width + 50)
  })

  test('dragging the grip on the divider up makes the console taller', async ({ page, browserName }) => {
    // Same as above: the grip drag is only verified in Chromium
    test.skip(browserName !== 'chromium', 'resize grip drag only verified in Chromium')
    await page.goto('components/windows')
    const editor = page.locator('.ide__editor')
    const console = page.locator('.ide__console')
    await editor.scrollIntoViewIfNeeded()
    const box = await editor.boundingBox()
    const consoleBefore = (await console.boundingBox()).height
    // The grip sits right above the console, at the divider
    expect(Math.abs(box.y + box.height - (await console.boundingBox()).y)).toBeLessThan(2)
    await page.mouse.move(box.x + box.width - 3, box.y + box.height - 3)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width - 3, box.y + box.height - 63, { steps: 5 })
    await page.mouse.up()
    expect((await console.boundingBox()).height).toBeGreaterThan(consoleBefore + 40)
  })

  test('tool window opens, moves by its title bar and closes', async ({ page }) => {
    await page.goto('components/windows')
    const win = page.locator('#color-window')
    await page.getByRole('button', { name: 'Show colors' }).click()
    await expect(win).toBeVisible()
    const title = win.locator('.tool-window__title span')
    const before = await win.boundingBox()
    const t = await title.boundingBox()
    await page.mouse.move(t.x + 5, t.y + 5)
    await page.mouse.down()
    await page.mouse.move(t.x + 205, t.y + 85, { steps: 8 })
    await page.mouse.up()
    const after = await win.boundingBox()
    expect(Math.round(after.x - before.x)).toBe(200)
    expect(Math.round(after.y - before.y)).toBe(80)
    await win.getByRole('button', { name: 'Close' }).click()
    await expect(win).toBeHidden()
  })

  test('own window button reflects Document Picture-in-Picture support', async ({ page }) => {
    await page.goto('components/windows')
    const button = page.locator('#clock-window-button')
    const supported = await page.evaluate(() => 'documentPictureInPicture' in window)
    if (supported) await expect(button).toBeEnabled()
    else await expect(button).toBeDisabled()
    await expect(page.locator('#clock-panel output')).not.toHaveText('--:--:--')
  })
})

test.describe('Collapsible & Accordion', () => {
  test('exclusive accordion keeps only one section open', async ({ page }) => {
    await page.goto('components/collapsible')
    const items = page.locator('details[name="settings"]')
    await expect(items.nth(0)).toHaveAttribute('open', '')
    await items.nth(1).locator('summary').click()
    await expect(items.nth(1)).toHaveAttribute('open', '')
    await expect(items.nth(0)).not.toHaveAttribute('open', '')
  })
})

test.describe('Dialogs & Overlays', () => {
  test('modal dialog returns the pressed button', async ({ page }) => {
    await page.goto('components/overlays')
    await page.getByRole('button', { name: 'Close document…' }).click()
    const dialog = page.locator('#save-dialog')
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: "Don't save" }).click()
    await expect(dialog).toBeHidden()
    await expect(page.locator('#save-result')).toHaveText('discard')
  })

  test('Esc dismisses the modal dialog without a result', async ({ page }) => {
    await page.goto('components/overlays')
    await page.getByRole('button', { name: 'Close document…' }).click()
    await expect(page.locator('#save-dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#save-dialog')).toBeHidden()
    await expect(page.locator('#save-result')).toHaveText('dismissed')
  })

  test('input dialog collects its form data', async ({ page }) => {
    await page.goto('components/overlays')
    await page.getByRole('button', { name: 'Rename…' }).click()
    const dialog = page.locator('#rename-dialog')
    await dialog.getByLabel('New name').fill('report.txt')
    await dialog.getByRole('button', { name: 'Rename' }).click()
    await expect(dialog).toBeHidden()
    await expect(page.locator('#rename-result')).toHaveText('{"filename":"report.txt","encoding":"UTF-8","open":"on"}')
  })

  test('popover opens below its button and closes', async ({ page }) => {
    await page.goto('components/overlays')
    const button = page.getByRole('button', { name: 'Show details' })
    const popover = page.locator('#info-popover')
    await button.click()
    await expect(popover).toBeVisible()
    const b = await button.boundingBox()
    const p = await popover.boundingBox()
    expect(Math.abs(p.y - (b.y + b.height))).toBeLessThan(12)
    await popover.getByRole('button', { name: 'Close' }).click()
    await expect(popover).toBeHidden()
  })

  test('manual popover stays open on outside click', async ({ page }) => {
    await page.goto('components/overlays')
    await page.locator('[popovertarget="saved-toast"][popovertargetaction="show"]').click()
    const toast = page.locator('#saved-toast')
    await expect(toast).toBeVisible()
    await page.locator('h1').click()
    await expect(toast).toBeVisible()
    await toast.getByRole('button', { name: 'Dismiss' }).click()
    await expect(toast).toBeHidden()
  })

  test('tool tip appears on hover where interestfor is supported', async ({ page }) => {
    await page.goto('components/overlays')
    await page.getByRole('button', { name: 'Bold' }).hover()
    const tip = page.locator('#bold-tip')
    if (await supports.interestFor(page)) {
      await expect(tip).toBeVisible()
    } else {
      // Without interestfor the hint never opens; the page says so
      await page.waitForTimeout(1000)
      await expect(tip).toBeHidden()
    }
  })

  test('menu item closes the menu', async ({ page }) => {
    await page.goto('components/overlays')
    await page.getByRole('button', { name: 'File' }).click()
    const menu = page.locator('#file-menu')
    await expect(menu).toBeVisible()
    await menu.getByRole('menuitem', { name: 'New' }).click()
    await expect(menu).toBeHidden()
  })
})

test.describe('Canvas & Overlays', () => {
  test('sketch pad draws with the pointer', async ({ page }) => {
    await page.goto('components/canvas')
    const canvas = page.locator('#sketch-canvas')
    await canvas.scrollIntoViewIfNeeded()
    const box = await canvas.boundingBox()
    await page.mouse.move(box.x + 100, box.y + 150)
    await page.mouse.down()
    await page.mouse.move(box.x + 300, box.y + 200, { steps: 10 })
    await page.mouse.up()
    const painted = await canvas.evaluate((c) =>
      c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((value) => value !== 0))
    expect(painted).toBe(true)
  })

  test('rotated card can be typed into', async ({ page }) => {
    await page.goto('components/canvas')
    test.skip(!(await supports.htmlInCanvas(page)), 'needs HTML-in-Canvas')
    const input = page.locator('.note-card input[name="title"]')
    await input.scrollIntoViewIfNeeded()
    const box = await input.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    await page.keyboard.press('End')
    await page.keyboard.type(' and eggs')
    await expect(input).toHaveValue('Buy milk and eggs')
  })

  test('node menu and rename dialog work from inside the canvas', async ({ page }) => {
    await page.goto('components/canvas')
    test.skip(!(await supports.htmlInCanvas(page)), 'needs HTML-in-Canvas')
    const button = page.locator('.node').nth(1).getByRole('button', { name: 'Node actions' })
    await button.scrollIntoViewIfNeeded()
    const box = await button.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    const menu = page.locator('#node-menu-2')
    await expect(menu).toBeVisible()
    await menu.getByRole('menuitem', { name: 'Rename…' }).click()
    const dialog = page.locator('#node-rename')
    await expect(dialog.getByLabel('Name')).toHaveValue('Blur')
    await dialog.getByLabel('Name').fill('Gaussian blur')
    await page.keyboard.press('Enter')
    await expect(page.locator('.node').nth(1).locator('.node__title')).toHaveText('Gaussian blur')
  })

  test('planet label opens its fact sheet', async ({ page }) => {
    await page.goto('components/canvas')
    test.skip(!(await supports.htmlInCanvas(page)), 'needs HTML-in-Canvas')
    await page.locator('#solar-canvas').scrollIntoViewIfNeeded()
    await page.locator('#solar-pause').click()
    const label = page.locator('.planet-label[popovertarget="planet-earth"]')
    // Wait until three.js has placed the label in the scene
    await expect.poll(() => label.evaluate((el) => el.parentNode.getElementTransform(el).isIdentity)).toBe(false)
    const box = await label.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    await expect(page.locator('#planet-earth')).toBeVisible()
  })

  test('without HTML-in-Canvas, three.js is not loaded', async ({ page }) => {
    const requests = []
    page.on('request', (request) => requests.push(request.url()))
    await page.goto('components/canvas')
    test.skip(await supports.htmlInCanvas(page), 'browser has HTML-in-Canvas')
    await page.waitForLoadState('networkidle')
    expect(requests.filter((url) => url.includes('solar-system'))).toEqual([])
  })
})

test.describe('Moved pages', () => {
  for (const [from, to] of [
    ['buttons-select', 'buttons'],
    ['buttons-select#split-button-with-menu', 'buttons#split-button-with-menu'],
    ['buttons-select#radio-group', 'radio'],
    ['buttons-select#list-box', 'lists#list-box'],
    ['inputs', 'dropdown'],
    ['inputs#switch', 'switch'],
    ['inputs#customizable-select', 'dropdown#customizable-select'],
  ]) {
    test(`/components/${from} redirects to ${to}`, async ({ page }) => {
      await page.goto(`components/${from}`)
      await expect(page).toHaveURL(new RegExp(`/components/${to}$`))
      const hash = to.split('#')[1]
      await expect(page.locator(hash ? `[id="${hash}"]` : '.VPContent h1')).toBeVisible()
    })
  }
})

test.describe('Notifications', () => {
  // The real permission prompt and the system's notifications are outside the
  // page. This stand-in records what the examples would show.
  const fakeNotifications = (page, permission) => page.addInitScript((permission) => {
    window.shown = []
    window.Notification = class extends EventTarget {
      static requestPermission = async () => permission
      constructor(title, options) {
        super()
        window.shown.push({ title, ...options })
        window.lastNotification = this
      }
      close() { window.closeCount = (window.closeCount ?? 0) + 1 }
    }
  }, permission)

  test('button sends a notification and reacts to its click', async ({ page }) => {
    await fakeNotifications(page, 'granted')
    await page.goto('guides/notifications')
    await page.locator('#notify-send').click()
    await expect(page.locator('#notify-result')).toHaveText('Sent')
    expect(await page.evaluate(() => window.shown.map((n) => n.title))).toEqual(['Backup finished'])
    await page.evaluate(() => window.lastNotification.dispatchEvent(new Event('click')))
    await expect(page.locator('#notify-result')).toHaveText('You clicked the notification')
  })

  test('blocked notifications are reported in the page', async ({ page }) => {
    await fakeNotifications(page, 'denied')
    await page.goto('guides/notifications')
    await page.locator('#notify-send').click()
    await expect(page.locator('#notify-result')).toHaveText('Notifications are blocked')
    const notify = page.getByLabel('Notify me when it is done')
    await notify.click()
    await expect(notify).not.toBeChecked()
  })

  for (const focused of [true, false]) {
    test(`export ${focused ? 'stays quiet while the page has the focus' : 'notifies a user in another window'}`, async ({ page }) => {
      await fakeNotifications(page, 'granted')
      await page.goto('guides/notifications')
      await page.evaluate((focused) => { document.hasFocus = () => focused }, focused)
      const form = page.locator('#export-task')
      await form.getByRole('checkbox').check()
      await form.getByRole('button').click()
      await expect(form.locator('output')).toHaveText('Export finished', { timeout: 15_000 })
      expect(await page.evaluate(() => window.shown.length)).toBe(focused ? 0 : 1)
      await page.evaluate(() => window.dispatchEvent(new Event('focus')))
      expect(await page.evaluate(() => window.closeCount ?? 0)).toBe(focused ? 0 : 1)
    })
  }

  test('service worker passes the pressed button on to the page', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'Playwright only reaches service workers in Chromium')
    await fakeNotifications(page, 'granted')
    await page.goto('guides/notifications')
    // Headless browsers show no notifications, so record the call instead
    await page.evaluate(() => {
      ServiceWorkerRegistration.prototype.showNotification = async (title, options) => window.shown.push(options)
    })
    const form = page.locator('#reminder')
    const output = form.locator('output')
    await form.locator('input[name="seconds"]').fill('1')
    const started = context.waitForEvent('serviceworker')
    await form.getByRole('button').click()
    const worker = await started
    await expect(output).toHaveText('Reminder shown')
    expect(await page.evaluate(() => window.shown[0].actions.map((a) => a.action))).toEqual(['done', 'snooze'])
    await worker.evaluate(() => handleClick('done', { task: 'water the plants' }))
    await expect(output).toHaveText('Done: water the plants')
  })

  test('deleted files can be restored until the message is gone', async ({ page }) => {
    await page.goto('guides/notifications')
    const items = page.locator('#file-list li:visible')
    const toasts = page.locator('.undo-toast')
    await items.first().getByRole('button').click()
    await items.first().getByRole('button').click()
    await expect(items).toHaveCount(1)
    await expect(toasts).toHaveText([/Invoice.pdf deleted/, /Holiday.jpg deleted/])
    await toasts.first().getByRole('button', { name: 'Undo' }).click()
    await expect(items).toHaveCount(2)
    await expect(toasts).toHaveCount(1)
    // End of the timer, without waiting for it
    await page.mouse.move(0, 0)
    await toasts.evaluate((el) => el.getAnimations()[0].finish())
    await expect(toasts).toHaveCount(0)
    await expect(page.locator('#file-list li')).toHaveCount(2)
  })

  test('messages wait while the pointer is over them', async ({ page }) => {
    await page.goto('guides/notifications')
    await page.locator('#file-list button').first().click()
    const toast = page.locator('.undo-toast')
    const state = () => toast.evaluate((el) => getComputedStyle(el).animationPlayState)
    expect(await state()).toBe('running')
    await toast.hover()
    expect(await state()).toBe('paused')
  })

  test('unread count appears in the title of the tab', async ({ page }) => {
    await page.goto('guides/notifications')
    const title = await page.title()
    await page.locator('#unread').fill('3')
    await expect(page).toHaveTitle(`(3) ${title}`)
    await page.locator('#unread').fill('0')
    await expect(page).toHaveTitle(title)
  })
})

test.describe('Installation', () => {
  test('old address of the chapter redirects to the guide', async ({ page }) => {
    await page.goto('components/installation')
    await expect(page).toHaveURL(/\/guides\/installation$/)
    await expect(page.locator('.VPContent h1')).toContainText('Installation')
  })

  test('manifest is linked and all its images exist in the declared size', async ({ page }) => {
    await page.goto('guides/installation')
    const wrong = await page.evaluate(async () => {
      const url = document.querySelector('link[rel="manifest"]').href
      const manifest = await (await fetch(url)).json()
      const result = []
      for (const image of [...manifest.icons, ...manifest.screenshots]) {
        const img = new Image()
        img.src = new URL(image.src, url)
        await img.decode().catch(() => {})
        const size = `${img.naturalWidth}x${img.naturalHeight}`
        if (size !== image.sizes) result.push(`${image.src}: ${size} instead of ${image.sizes}`)
      }
      return result
    })
    expect(wrong).toEqual([])
  })

  test('install button is only enabled where the browser can install', async ({ page }) => {
    await page.goto('guides/installation')
    const button = page.locator('#install-app')
    if (await supports.webInstall(page)) {
      await expect(button).toBeEnabled()
    } else {
      await expect(button).toBeDisabled()
      await expect(page.locator('#install-result')).toHaveText('Not supported in this browser')
    }
  })

  test('display mode example recognizes the browser tab', async ({ page }) => {
    await page.goto('guides/installation')
    await expect(page.locator('.display-status__tab')).toBeVisible()
    await expect(page.locator('.display-status__app')).toBeHidden()
  })
})

test.describe('Layouts', () => {
  test('automatic margin pushes the last buttons to the right edge', async ({ page }) => {
    await page.goto('guides/layouts')
    const toolbar = page.getByRole('toolbar', { name: 'Document' })
    const bar = await toolbar.boundingBox()
    const last = await toolbar.getByRole('button', { name: 'Settings' }).boundingBox()
    const italic = await toolbar.locator('.toolbar-toggle').last().boundingBox()
    const share = await toolbar.getByRole('button', { name: 'Share' }).boundingBox()
    expect(bar.x + bar.width - (last.x + last.width)).toBeLessThan(12)
    expect(share.x - (italic.x + italic.width)).toBeGreaterThan(100)
  })

  test('arrow keys move inside the toolbar', async ({ page }) => {
    await page.goto('guides/layouts')
    test.skip(!(await supports.focusgroup(page)), 'needs focusgroup')
    const toolbar = page.getByRole('toolbar', { name: 'Document' })
    await toolbar.getByRole('button', { name: 'Undo' }).focus()
    await page.keyboard.press('ArrowRight')
    await expect(toolbar.getByRole('button', { name: 'Redo' })).toBeFocused()
  })

  test('title is in the exact center', async ({ page }) => {
    await page.goto('guides/layouts')
    const bar = await page.locator('.title-toolbar').boundingBox()
    const title = await page.locator('.title-toolbar__title').boundingBox()
    expect(Math.abs(title.x + title.width / 2 - (bar.x + bar.width / 2))).toBeLessThan(1)
  })

  test('labels disappear in a narrow pane but still name the buttons', async ({ page }) => {
    await page.goto('guides/layouts')
    const pane = page.locator('.toolbar-pane')
    const reply = pane.getByRole('button', { name: 'Reply' })
    const wide = (await reply.boundingBox()).width
    await pane.evaluate((el) => { el.style.width = '16rem' })
    await expect.poll(async () => (await reply.boundingBox()).width).toBeLessThan(wide - 20)
  })

  test('welcome page is centered in the window', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 600 })
    // Also while the icon font is missing and the icon is a plain word
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort())
    await page.goto('guides/layouts/demo/welcome')
    const top = await page.locator('.welcome h1').boundingBox()
    const bottom = await page.locator('.welcome__actions').boundingBox()
    // The word stays in one line, or the icon would be higher than the window
    expect(top.height).toBeLessThan(150)
    expect(Math.abs((top.y + bottom.y + bottom.height) / 2 - 300)).toBeLessThan(2)
  })

  test('framed pages fit into a narrow frame', async ({ page }) => {
    await page.setViewportSize({ width: 250, height: 500 })
    // Also while the icon font is missing and icons are plain words
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort())
    for (const name of ['welcome', 'app-shell']) {
      await page.goto(`guides/layouts/demo/${name}`)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(250)
    }
  })

  test('app layout scrolls its content, not the page', async ({ page }) => {
    await page.goto('guides/layouts')
    const frame = page.frameLocator('iframe[title="App layout example"]')
    await page.locator('iframe[title="App layout example"]').scrollIntoViewIfNeeded()
    const content = frame.locator('.app-shell__content')
    const result = await content.evaluate((el) => {
      el.scrollTop = 1000
      const root = document.documentElement
      const status = document.querySelector('.app-shell__status').getBoundingClientRect()
      return {
        contentScrolls: el.scrollTop > 0,
        pageScrolls: root.scrollHeight > root.clientHeight,
        statusAtBottom: Math.abs(status.bottom - innerHeight) < 1,
      }
    })
    expect(result).toEqual({ contentScrolls: true, pageScrolls: false, statusAtBottom: true })
  })
})

test.describe('Context Menus', () => {
  const opened = (page) => page.locator('.menu-popup:popover-open')

  test('one menu serves all rows', async ({ page }) => {
    await page.goto('guides/context-menus')
    await page.getByRole('button', { name: 'Actions for Photo.jpg' }).click()
    await opened(page).getByText('Duplicate').click()
    await expect(page.locator('#file-status')).toHaveText('Duplicate: Photo.jpg')
    await expect(opened(page)).toHaveCount(0)
  })

  test('right click opens the menu at the pointer and it stays open', async ({ page }) => {
    await page.goto('guides/context-menus')
    const name = page.locator('.action-list span').nth(2)
    await name.scrollIntoViewIfNeeded()
    const { x, y } = await name.boundingBox()
    await page.mouse.move(x + 10, y + 5)
    await page.mouse.down({ button: 'right' })
    await page.mouse.up({ button: 'right' })
    const menu = page.locator('#file-actions')
    await expect(menu).toBeVisible()
    await page.waitForTimeout(100)
    const box = await menu.boundingBox()
    expect(Math.abs(box.x - x - 10)).toBeLessThan(2)
    expect(Math.abs(box.y - y - 5)).toBeLessThan(2)
    await menu.getByText('Open').click()
    await expect(page.locator('#file-status')).toHaveText('Open: Notes.txt')

    // The button shows the menu at its own place again
    const button = page.getByRole('button', { name: 'Actions for Notes.txt' })
    await button.click()
    expect(Math.abs((await menu.boundingBox()).x - (await button.boundingBox()).x)).toBeLessThan(2)
  })

  test('only files replace the menu of the browser', async ({ page }) => {
    await page.goto('guides/context-menus')
    const replaced = (selector) => page.locator(selector).first().evaluate((element) =>
      !element.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })))
    expect(await replaced('.vp-doc p')).toBe(false)
    expect(await replaced('.action-list span')).toBe(true)
  })

  test('submenus open and close with the arrow keys', async ({ page }) => {
    await page.goto('guides/context-menus')
    await page.getByRole('button', { name: 'Document', exact: true }).click()
    const parent = page.locator('[popovertarget="export-menu"]')
    await parent.focus()
    await page.keyboard.press('ArrowRight')
    await expect(opened(page)).toHaveCount(2)
    await expect(page.locator('#export-menu').getByText('PDF')).toBeFocused()
    await page.keyboard.press('ArrowLeft')
    await expect(opened(page)).toHaveCount(1)
    await expect(parent).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Escape')
    await expect(opened(page)).toHaveCount(1)
    await expect(parent).toBeFocused()
  })

  test('submenus follow the mouse and close all together', async ({ page }) => {
    await page.goto('guides/context-menus')
    await page.getByRole('button', { name: 'Document', exact: true }).click()
    const parent = page.locator('[popovertarget="export-menu"]')
    await parent.hover()
    await expect(page.locator('#export-menu')).toBeVisible()
    await parent.click()
    await expect(page.locator('#export-menu')).toBeVisible()
    await page.locator('#document-menu').getByText('Print').hover()
    await expect(page.locator('#export-menu')).toBeHidden()
    await parent.hover()
    await page.locator('[popovertarget="image-menu"]').hover()
    await page.locator('#image-menu').getByText('PNG').click()
    await expect(opened(page)).toHaveCount(0)
  })

  test('menu bar switches between its menus', async ({ page }) => {
    await page.goto('guides/context-menus')
    const bar = page.locator('#app-menubar')
    const button = (name) => bar.locator('> button', { hasText: name })
    await button('File').focus()
    await page.keyboard.press('ArrowDown')
    await expect(bar.getByText('New')).toBeFocused()
    await page.keyboard.press('ArrowLeft')
    await expect(bar.getByText('Zoom in')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(bar.getByText('New')).toBeFocused()
    await button('Edit').hover()
    await expect(bar.getByText('Undo')).toBeFocused()
    await expect(opened(page)).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(button('Edit')).toBeFocused()
  })
})

test.describe('Drag & Drop', () => {
  // Files cannot be dragged from the desktop in a test: send the events instead
  async function dropFiles(page, selector, files) {
    const data = await page.evaluateHandle((files) => {
      const transfer = new DataTransfer()
      for (const { name, type, content } of files) transfer.items.add(new File([content], name, { type }))
      return transfer
    }, files)
    const accepted = await page.locator(selector).evaluate((target, dataTransfer) => {
      const event = new DragEvent('dragover', { dataTransfer, bubbles: true, cancelable: true })
      return !target.dispatchEvent(event)
    }, data)
    await page.dispatchEvent(selector, 'drop', { dataTransfer: data })
    return accepted
  }

  const svg = { name: 'dot.svg', type: 'image/svg+xml', content: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"/>' }

  test('drop zone previews images and skips other files', async ({ page }) => {
    await page.goto('guides/drag-drop')
    const text = { name: 'notes.txt', type: 'text/plain', content: 'Hello' }
    expect(await dropFiles(page, '#image-drop', [svg, text])).toBe(true)
    await expect(page.locator('#image-list li')).toHaveText(['dot.svg'])
    await expect(page.locator('#image-status')).toHaveText('Added: 1, not an image: 1')
    await expect(page.locator('#image-drop')).not.toHaveClass(/image-drop--over/)
  })

  test('drop zone accepts files from the file dialog', async ({ page }) => {
    await page.goto('guides/drag-drop')
    await page.locator('#image-drop input').setInputFiles({ name: svg.name, mimeType: svg.type, buffer: Buffer.from(svg.content) })
    await expect(page.locator('#image-list li')).toHaveText(['dot.svg'])
  })

  test('files next to the drop zone are ignored, the file input still takes them', async ({ page }) => {
    await page.goto('guides/drag-drop')
    // Accepted by the page, so that the browser does not open the file
    expect(await dropFiles(page, '.VPContent h1', [svg])).toBe(true)
    await expect(page.locator('#image-list li')).toHaveCount(0)
    // Left to the browser
    expect(await dropFiles(page, '.attachments input', [svg])).toBe(false)
  })

  test('list is sorted by dragging', async ({ page }) => {
    await page.goto('guides/drag-drop')
    const items = page.locator('#build-steps .sortable__item')
    const labels = page.locator('#build-steps .sortable__label')
    await items.nth(4).dragTo(items.nth(0), { targetPosition: { x: 60, y: 4 } })
    await expect(labels).toHaveText(['Publish', 'Check code style', 'Compile', 'Run tests', 'Create package'])
    const { height } = await items.nth(4).boundingBox()
    await items.nth(1).dragTo(items.nth(4), { targetPosition: { x: 60, y: height - 4 } })
    await expect(labels).toHaveText(['Publish', 'Compile', 'Run tests', 'Create package', 'Check code style'])
    await expect(page.locator('#build-steps-status')).toHaveText('Check code style: position 5 of 5')
    // No insertion mark is left behind
    await expect(page.locator('[class*="--drop"], .sortable__item--dragged')).toHaveCount(0)
  })

  test('a very short drag leaves no faded item behind', async ({ page }) => {
    await page.goto('guides/drag-drop')
    const faded = await page.locator('#build-steps .sortable__item').first().evaluate(async (item) => {
      const send = (type) => item.dispatchEvent(new DragEvent(type, { bubbles: true, dataTransfer: new DataTransfer() }))
      send('dragstart')
      send('dragend')
      await new Promise((resolve) => setTimeout(resolve, 50))
      return item.classList.contains('sortable__item--dragged')
    })
    expect(faded).toBe(false)
  })

  test('list is sorted with the keyboard and keeps the focus', async ({ page }) => {
    await page.goto('guides/drag-drop')
    const button = page.getByRole('button', { name: 'Move down: Check code style' })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(button).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#build-steps .sortable__label'))
      .toHaveText(['Compile', 'Run tests', 'Check code style', 'Create package', 'Publish'])
  })

  test('file is dragged to the trash and put back', async ({ page }) => {
    await page.goto('guides/drag-drop')
    await page.locator('#file-photo').dragTo(page.locator('#trash'))
    await expect(page.locator('#trash-count')).toHaveText('1')
    await expect(page.locator('#desk-files li')).toHaveCount(3)
    await expect(page.locator('#trash')).not.toHaveClass(/--/)
    await page.locator('#trash').click()
    await page.locator('#trash-content').getByRole('button', { name: 'Put back' }).click()
    await expect(page.locator('#desk-files li')).toHaveCount(4)
    await expect(page.locator('#trash-status')).toHaveText('Photo.jpg put back')
  })

  test('trash rejects other drags', async ({ page }) => {
    // Tall enough to show both: scrolling before the drag starts would grab another element
    await page.setViewportSize({ width: 1280, height: 9000 })
    await page.goto('guides/drag-drop')
    await page.locator('#contact').dragTo(page.locator('#trash'))
    await expect(page.locator('#trash-count')).toHaveText('0')
  })

  test('file is moved, or copied with Ctrl', async ({ page }) => {
    await page.goto('guides/drag-drop')
    const [documents, backup] = [page.locator('.folder').nth(0), page.locator('.folder').nth(1)]
    await documents.locator('li').nth(0).dragTo(backup)
    await expect(documents.locator('.folder__name')).toHaveText(['Letter.docx', 'Plan.pdf'])
    await expect(backup.locator('.folder__name')).toHaveText(['Archive.zip', 'Budget.xlsx'])
    await page.keyboard.down('Control')
    await documents.locator('li').nth(0).dragTo(backup)
    await page.keyboard.up('Control')
    await expect(documents.locator('.folder__name')).toHaveText(['Letter.docx', 'Plan.pdf'])
    await expect(backup.locator('.folder__name')).toHaveText(['Archive.zip', 'Budget.xlsx', 'Letter.docx'])
  })

  test('inspector lists the formats of a drag', async ({ page }) => {
    await page.goto('guides/drag-drop')
    await page.locator('#contact').dragTo(page.locator('#inspector'))
    const inspector = page.locator('#inspector')
    await expect(inspector.locator('dt', { hasText: 'text/plain' })).toBeVisible()
    await expect(inspector.locator('dt', { hasText: 'text/html' })).toBeVisible()
    await expect(inspector.locator('dd').first()).toContainText('ada@example.com')
  })
})

test.describe('Control States', () => {
  test('the list follows the state of the field without a script', async ({ page }) => {
    await page.goto('guides/states')
    const field = page.locator('#state-email')
    const active = () => page.locator('.state-view li').evaluateAll((items) =>
      items.filter((li) => getComputedStyle(li, '::before').content.includes('●')).map((li) => li.textContent))
    expect(await active()).toEqual([':placeholder-shown', ':invalid'])
    await field.focus()
    await page.keyboard.type('ada')
    expect(await active()).toEqual(expect.arrayContaining([':focus', ':invalid']))
    await field.blur()
    expect(await active()).toEqual([':invalid', ':user-invalid'])
    await field.fill('ada@example.com')
    await field.blur()
    expect(await active()).toEqual([':valid', ':user-valid'])
  })

  test('the error state comes from the browser, also for a custom rule', async ({ page }) => {
    await page.goto('guides/states')
    const field = page.locator('#error-name')
    const invalid = () => field.evaluate((el) => el.matches(':user-invalid'))
    expect(await invalid()).toBe(false)
    await page.locator('.error-form button').click()
    expect(await invalid()).toBe(true)
    await field.fill('Demo')
    await field.blur()
    expect(await invalid()).toBe(true)
    await field.fill('Rocket')
    await field.blur()
    expect(await invalid()).toBe(false)
  })

  test('autofilled fields get our own look', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Only Chromium can force the autofill state')
    await page.goto('guides/states')
    const client = await page.context().newCDPSession(page)
    await client.send('DOM.enable')
    await client.send('CSS.enable')
    const { root } = await client.send('DOM.getDocument')
    const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#autofill-name' })
    await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['autofill'] })
    const style = await page.locator('#autofill-name').evaluate((el) => {
      const s = getComputedStyle(el)
      return { shadow: s.boxShadow, text: s.webkitTextFillColor }
    })
    expect(style.shadow).toContain('inset')
    expect(style.text).toBe('rgb(76, 29, 149)')
  })
})

test.describe('Open & Save Files', () => {
  // The dialogs of the operating system cannot be operated in a test. Real file
  // handles from the private file system of the browser take their place.
  const replacePickers = (page) => page.addInitScript(() => {
    const file = async (name, options) =>
      (await navigator.storage.getDirectory()).getFileHandle(name, options)
    window.showOpenFilePicker = async () => [await file('notes.txt')]
    window.showSaveFilePicker = async () => file('copy.txt', { create: true })
  })
  const writeFile = (page, name, text) => page.evaluate(async ([name, text]) => {
    const root = await navigator.storage.getDirectory()
    const stream = await (await root.getFileHandle(name, { create: true })).createWritable()
    await stream.write(text)
    await stream.close()
  }, [name, text])
  const readFile = (page, name) => page.evaluate(async (name) => {
    const root = await navigator.storage.getDirectory()
    return (await (await root.getFileHandle(name)).getFile()).text()
  }, name)
  const control = (page, name) => page.locator(`#text-editor [name="${name}"]`)

  test('file input shows the content of a file', async ({ page }) => {
    await page.goto('guides/files')
    await page.locator('.file-viewer input').setInputFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('Hello') })
    await expect(page.locator('#viewer-text')).toHaveValue('Hello')
  })

  test('editor opens, saves in place and saves as', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'needs the File System Access API')
    await replacePickers(page)
    await page.goto('guides/files')
    await writeFile(page, 'notes.txt', 'one\r\ntwo')
    await control(page, 'open').click()
    await expect(control(page, 'text')).toHaveValue('one\ntwo')
    await expect(control(page, 'title')).toHaveText('notes.txt')

    await control(page, 'text').fill('one\ntwo\nthree')
    await expect(control(page, 'title')).toHaveText('• notes.txt')
    await page.keyboard.press('Control+s')
    await expect(control(page, 'status')).toHaveText('Saved notes.txt')
    await expect(control(page, 'title')).toHaveText('notes.txt')
    // The line ends of the file are kept
    expect(await readFile(page, 'notes.txt')).toBe('one\r\ntwo\r\nthree')

    await control(page, 'save-as').click()
    await expect(control(page, 'title')).toHaveText('copy.txt')
    expect(await readFile(page, 'copy.txt')).toBe('one\r\ntwo\r\nthree')
  })

  test('unsaved changes are only discarded after a question', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'needs the File System Access API')
    await replacePickers(page)
    await page.goto('guides/files')
    await writeFile(page, 'notes.txt', 'from disk')
    await control(page, 'text').fill('draft')
    // The question can appear while click() is still waiting, so answer it in parallel
    const openAnd = (answer) => Promise.all([
      page.waitForEvent('dialog').then((dialog) => dialog[answer]()),
      control(page, 'open').click(),
    ])
    await openAnd('dismiss')
    await expect(control(page, 'text')).toHaveValue('draft')
    await openAnd('accept')
    await expect(control(page, 'text')).toHaveValue('from disk')
  })

  test('recent files survive a reload', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'needs the File System Access API')
    await replacePickers(page)
    await page.goto('guides/files')
    await writeFile(page, 'notes.txt', 'remember me')
    const recent = page.locator('.recent-files ul button')
    await control(page, 'open').click()
    await expect(recent).toHaveText(['notes.txt'])
    // The second command is clicked while the first one is still running, and must not get lost
    await page.locator('#text-editor').evaluate((form) => {
      form.elements.open.click()
      form.elements['save-as'].click()
    })
    // Newest first, and no file twice
    await expect(recent).toHaveText(['copy.txt', 'notes.txt'])

    await page.reload()
    await recent.filter({ hasText: 'notes.txt' }).click()
    await expect(control(page, 'text')).toHaveValue('remember me')
    await page.locator('#recent-clear').click()
    await expect(recent).toHaveCount(0)
    await expect(page.locator('.recent-files__empty')).toBeVisible()
  })

  test('without the pickers, the editor uses a file input and a download', async ({ page }) => {
    await page.addInitScript(() => {
      delete window.showOpenFilePicker
      delete window.showSaveFilePicker
    })
    await page.goto('guides/files')
    await expect(control(page, 'save')).toHaveText('Download')
    await expect(control(page, 'save-as')).toBeHidden()
    const chooser = page.waitForEvent('filechooser')
    await control(page, 'open').click()
    await (await chooser).setFiles({ name: 'list.txt', mimeType: 'text/plain', buffer: Buffer.from('milk') })
    await expect(control(page, 'text')).toHaveValue('milk')
    await control(page, 'text').fill('milk and eggs')
    const download = page.waitForEvent('download')
    await control(page, 'save').click()
    expect((await download).suggestedFilename()).toBe('list.txt')
    await expect(control(page, 'title')).toHaveText('list.txt')
  })
})

test.describe('Tab Focus', () => {
  // Presses the keys one after the other and checks the focused element after each one
  const walk = async (page, scope, steps) => {
    for (const [key, name] of steps) {
      await page.keyboard.press(key)
      await expect(scope.getByLabel(name, { exact: true }), `${key} moves to ${name}`).toBeFocused()
    }
  }

  test('inert panel can only be focused when it is switched on', async ({ page }) => {
    await page.goto('guides/focus')
    const address = page.locator('#proxy-settings input[name="proxy"]')
    await address.evaluate((el) => el.focus())
    await expect(address).not.toBeFocused()
    await page.getByRole('checkbox', { name: 'Use a proxy server' }).check()
    await address.focus()
    await expect(address).toBeFocused()
  })

  test('nested toolbar group keeps the role of its fieldset', async ({ page }) => {
    await page.goto('guides/focus')
    await expect(page.getByRole('group', { name: 'Text style' })).toHaveCount(2)
  })

  test('tab follows the visual order', async ({ page }) => {
    await page.goto('guides/focus')
    test.skip(!(await supports.readingFlow(page)), 'needs reading-flow')
    const demo = page.locator('.flow-demo')
    await demo.getByRole('button', { name: 'Help' }).focus()
    await page.keyboard.press('Tab')
    await expect(demo.getByRole('button', { name: 'Cancel' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(demo.getByRole('button', { name: 'OK' })).toBeFocused()
  })

  test('toolbar is one tab stop and remembers its position', async ({ page }) => {
    await page.goto('guides/focus')
    test.skip(!(await supports.focusgroup(page)), 'needs focusgroup')
    const bar = page.locator('.focus-toolbar[aria-label="File"]')
    await bar.getByLabel('New').focus()
    await walk(page, bar, [['ArrowRight', 'Open'], ['End', 'Print'], ['Home', 'New'], ['ArrowRight', 'Open']])
    await page.keyboard.press('Tab')
    await expect(bar.locator(':focus')).toHaveCount(0)
    await walk(page, bar, [['Shift+Tab', 'Open']])
  })

  test('nested group is skipped by the arrow keys and is its own tab stop', async ({ page }) => {
    await page.goto('guides/focus')
    test.skip(!(await supports.focusgroup(page)), 'needs focusgroup')
    const bar = page.locator('.focus-toolbar[aria-label="Editor"]')
    await bar.getByLabel('Undo').focus()
    await walk(page, bar, [['ArrowRight', 'Redo'], ['ArrowRight', 'Insert link'], ['Home', 'Undo']])
    await walk(page, bar, [['Tab', 'Bold'], ['ArrowRight', 'Italic'], ['ArrowRight', 'Underline'], ['ArrowRight', 'Underline'], ['Tab', 'Insert link']])
    await page.keyboard.press('Tab')
    await expect(bar.locator(':focus')).toHaveCount(0)
  })

  test('nested group with tabindex is a stop for the arrow keys', async ({ page }) => {
    await page.goto('guides/focus')
    test.skip(!(await supports.focusgroup(page)), 'needs focusgroup')
    const bar = page.locator('.focus-toolbar[aria-label="Editor with group stop"]')
    await bar.getByLabel('Redo').focus()
    await walk(page, bar, [['ArrowRight', 'Text style'], ['ArrowRight', 'Insert link'], ['ArrowLeft', 'Text style'], ['Tab', 'Bold'], ['ArrowRight', 'Italic']])
  })

  test('toggle in the nested group switches on and off', async ({ page }) => {
    await page.goto('guides/focus')
    const bold = page.locator('.focus-toolbar[aria-label="Editor"]').getByLabel('Bold')
    await bold.click()
    await expect(bold).toHaveAttribute('aria-pressed', 'true')
    await bold.click()
    await expect(bold).toHaveAttribute('aria-pressed', 'false')
  })

  test('arrow keys pass over the search field, tab reaches it', async ({ page }) => {
    await page.goto('guides/focus')
    test.skip(!(await supports.focusgroup(page)), 'needs focusgroup')
    const bar = page.locator('.focus-toolbar[aria-label="Mail"]')
    await bar.getByLabel('Archive').focus()
    await walk(page, bar, [['ArrowRight', 'Refresh'], ['ArrowLeft', 'Archive'], ['Tab', 'Search mail'], ['Tab', 'Refresh']])
  })

  test('menu bar opens a menu with its own arrow keys', async ({ page }) => {
    await page.goto('guides/focus')
    const bar = page.locator('.focus-menubar')
    const edit = bar.locator('[popovertarget="focus-menu-edit"]').first()
    const menu = page.locator('#focus-menu-edit')
    const item = (name) => menu.getByText(name, { exact: true })
    await edit.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toBeVisible()
    await expect(item('Cut')).toBeFocused()
    if (await supports.focusgroup(page)) {
      await page.keyboard.press('ArrowDown')
      await expect(item('Copy')).toBeFocused()
    }
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(edit).toBeFocused()
    if (await supports.focusgroup(page)) {
      await page.keyboard.press('ArrowRight')
      await expect(bar.locator('[popovertarget="focus-menu-view"]').first()).toBeFocused()
    }
  })
})

test.describe('Showcase', () => {
  test('item wheel keeps its value', async ({ page }) => {
    await page.goto('showcase/item-wheel')
    const select = page.locator('select.item-wheel')
    await select.selectOption('map')
    await expect(select).toHaveValue('map')
  })

  // Browsers without the needed features show a normal select
  const showsWheel = (page) => page.evaluate(() =>
    CSS.supports('(appearance: base-select) and (rotate: calc(1deg * sibling-index()))'))

  test('item wheel opens around its button', async ({ page }) => {
    // Without the animation, the slices are in place at once
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('showcase/item-wheel')
    test.skip(!await showsWheel(page), 'shows a normal select')
    const select = page.locator('select.item-wheel')
    const firstOption = select.locator('option').first()
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const { x, y, width, height } = await select.boundingBox()
    const center = { x: x + width / 2, y: y + height / 2 }

    // The third of eight slices points to the right
    await page.mouse.click(center.x, center.y)
    await expect(firstOption).toBeVisible()
    await page.mouse.click(center.x + 100, center.y)
    await expect(select).toHaveValue('storm')
    await expect(firstOption).toBeHidden()
  })

  test('item wheel is used with the keyboard', async ({ page }) => {
    await page.goto('showcase/item-wheel')
    test.skip(!await showsWheel(page), 'shows a normal select')
    const select = page.locator('select.item-wheel')
    const firstOption = select.locator('option').first()
    await select.press('Space')
    await expect(firstOption).toBeVisible()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(select).toHaveValue('ice')
    await expect(firstOption).toBeHidden()
  })

  test('item wheel has no square shadow', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('showcase/item-wheel')
    test.skip(!await showsWheel(page), 'shows a normal select')
    const select = page.locator('select.item-wheel')
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const { x, y, width, height } = await select.boundingBox()

    // The popup is a square of 288 pixels. Its lower right corner is outside
    // of the wheel, so it has to look the same with the wheel open.
    const clip = { x: x + width / 2 + 134, y: y + height / 2 + 134, width: 20, height: 20 }
    const closed = await page.screenshot({ clip })
    await select.click()
    await expect(select.locator('option').first()).toBeVisible()
    const open = await page.screenshot({ clip })
    expect(open.equals(closed)).toBe(true)
  })

  test('item wheel is animated while it closes', async ({ page }) => {
    await page.goto('showcase/item-wheel')
    test.skip(!await showsWheel(page), 'shows a normal select')
    // Slow enough to look at the wheel on its way out
    await page.addStyleTag({ content: `
      .item-wheel::picker(select), .item-wheel::after { transition-duration: 3s !important }
    ` })
    const select = page.locator('select.item-wheel')
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const { x, y, width, height } = await select.boundingBox()
    // Left of the button and its glow, on the wheel
    const clip = { x: x - 90, y: y + height / 2 - 20, width: 40, height: 40 }
    const look = () => page.screenshot({ clip })

    const closed = await look()
    await page.mouse.click(x + width / 2, y + height / 2)
    await page.waitForTimeout(3200)
    await page.keyboard.press('Escape')
    await expect.poll(() => select.evaluate((el) => el.matches(':open'))).toBe(false)
    expect((await look()).equals(closed)).toBe(false)
    await expect.poll(async () => (await look()).equals(closed)).toBe(true)
  })

  test('retro toolbar formats the page and New resets it', async ({ page }) => {
    await page.goto('showcase/retro-toolbar')
    const toolbar = page.locator('.retro-window')
    const text = toolbar.getByRole('textbox', { name: 'Document' })
    const original = await text.inputValue()

    await toolbar.getByRole('checkbox', { name: 'Bold' }).click()
    await toolbar.getByRole('radio', { name: 'Center' }).click()
    await toolbar.locator('[name="font"]').selectOption('mono')
    await toolbar.locator('[name="size"]').selectOption('18')
    await text.fill('Changed')
    await expect(text).toHaveCSS('font-weight', '700')
    await expect(text).toHaveCSS('text-align', 'center')
    await expect(text).toHaveCSS('font-family', /Courier New/)
    await expect(text).toHaveCSS('font-size', '24px')

    await toolbar.getByRole('button', { name: 'New' }).click()
    await expect(text).toHaveValue(original)
    await expect(text).toHaveCSS('font-weight', '400')
    await expect(text).toHaveCSS('font-size', '16px')
    await expect(toolbar.getByRole('radio', { name: 'Align left' })).toBeChecked()
  })

  test('retro toolbar toggles with the keyboard', async ({ page }) => {
    await page.goto('showcase/retro-toolbar')
    const italic = page.locator('.retro-window').getByRole('checkbox', { name: 'Italic' })
    await italic.press('Space')
    await expect(italic).toBeChecked()
    await expect(page.locator('.retro-page')).toHaveCSS('font-style', 'italic')
  })

  test('squishy buttons do not lose a click at their upper edge', async ({ page }) => {
    await page.goto('showcase/squishy-buttons')
    const button = page.getByRole('button', { name: 'Play!' })
    await button.evaluate((el) => {
      el.scrollIntoView({ block: 'center' })
      el.addEventListener('click', () => { el.dataset.clicked = 'true' })
    })
    const body = button.locator('span')
    const before = await button.boundingBox()
    await page.mouse.move(before.x + before.width / 2, before.y + 4)
    await page.mouse.down()

    // The soft body goes flat and wide, the button keeps its size
    await expect.poll(async () => (await body.boundingBox()).height)
      .toBeLessThan(before.height * .55)
    expect((await body.boundingBox()).width).toBeGreaterThan(before.width * 1.2)
    expect(await button.boundingBox()).toEqual(before)

    await page.mouse.up()
    await expect(button).toHaveAttribute('data-clicked', 'true')
  })

  test('squishy buttons stay in place with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('showcase/squishy-buttons')
    const button = page.getByRole('button', { name: 'Teams' })
    await button.hover()
    await page.mouse.down()
    await expect(button.locator('span')).toHaveCSS('scale', 'none')
    await page.mouse.up()
  })
})
