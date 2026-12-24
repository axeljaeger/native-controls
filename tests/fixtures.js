import { test as base, expect } from '@playwright/test'

// Collects uncaught exceptions and console errors of the page under test.
// Every test fails if the page threw an error.
export const test = base.extend({
  // The scripts of an example only run once Vue has taken over the page, which
  // can be after the load event. Wait for it, or a test can act too early.
  page: async ({ page }, use) => {
    const goto = page.goto.bind(page)
    page.goto = async (...args) => {
      const response = await goto(...args)
      await page.waitForFunction(() => {
        const app = document.querySelector('#app')
        return !app || app.__vue_app__
      })
      return response
    }
    await use(page)
  },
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
