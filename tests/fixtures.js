import { test as base, expect } from '@playwright/test'

// Collects uncaught exceptions and console errors of the page under test.
// Every test fails if the page threw an error.
export const test = base.extend({
  errors: async ({ page }, use) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() !== 'error') return
      const text = message.text()
      // Network failures (e.g. the icon font when offline) are not bugs of the examples
      if (/Failed to load resource/.test(text)) return
      errors.push(text)
    })
    await use(errors)
  },
})

test.afterEach(async ({ errors }) => {
  expect(errors).toEqual([])
})

export { expect }
