import { test, expect } from './fixtures.js'

const pages = [
  '',
  'introduction',
  'resources',
  'components/buttons',
  'components/checkbox',
  'components/switch',
  'components/radio',
  'components/dropdown',
  'components/slider',
  'components/progress',
  'components/lists',
  'components/tables',
  'components/tree-view',
  'components/property-grid',
  'components/tabs',
  'components/custom-controls',
  'components/web-components',
  'components/forms',
  'components/collapsible',
  'components/overlays',
  'components/windows',
  'components/canvas',
  'guides/states',
  'guides/dark-light',
  'guides/accent-color',
  'guides/focus',
  'guides/drag-drop',
  'guides/files',
  'guides/context-menus',
  'guides/icons',
  'guides/layouts',
  'guides/shortcuts',
  'guides/installation',
  'guides/notifications',
  'showcase/item-wheel',
  'showcase/retro-toolbar',
  'showcase/squishy-buttons',
  'showcase/inspector',
  'showcase/cube-toolbar',
]

for (const path of pages) {
  test(`page /${path} loads without errors`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('.VPContent h1').first()).toBeVisible()
    // VitePress builds without an error when an included snippet does not exist
    await expect(page.getByText('Code snippet path not found')).toHaveCount(0)
    await page.waitForLoadState('networkidle')
  })
}
