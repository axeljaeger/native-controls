import { test, expect } from './fixtures.js'

const pages = [
  '',
  'introduction',
  'resources',
  'components/buttons-select',
  'components/inputs',
  'components/progress',
  'components/lists',
  'components/checkbox',
  'components/custom-controls',
  'components/web-components',
  'components/collapsible',
  'components/overlays',
  'components/windows',
  'components/canvas',
  'guides/dark-light',
  'guides/focus',
  'guides/drag-drop',
  'guides/icons',
  'guides/layouts',
  'guides/installation',
  'guides/notifications',
  'showcase/item-wheel',
  'showcase/squishy-buttons',
]

for (const path of pages) {
  test(`page /${path} loads without errors`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('.VPContent h1').first()).toBeVisible()
    await page.waitForLoadState('networkidle')
  })
}
