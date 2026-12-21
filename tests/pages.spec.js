import { test, expect } from './fixtures.js'

const pages = [
  '',
  'introduction',
  'components/buttons-select',
  'components/inputs',
  'components/web-components',
  'components/collapsible',
  'components/overlays',
  'components/canvas',
  'guides/dark-light',
  'guides/icons',
]

for (const path of pages) {
  test(`page /${path} loads without errors`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('.VPContent h1').first()).toBeVisible()
    await page.waitForLoadState('networkidle')
  })
}
