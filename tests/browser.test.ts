import { test } from '@playwright/test'

const BASE_URL = process.env.BASE_URL
const USERNAME = process.env.USERNAME
const PASSWORD = process.env.PASSWORD

if (!BASE_URL || !USERNAME || !PASSWORD) {
  throw new Error('Missing credentials: set BASE_URL, USERNAME and PASSWORD in .env')
}

test.use({
  ignoreHTTPSErrors: true,
})

test('test browser', async ({ page }) => {
  await page.goto(BASE_URL!)

  await page.fill('#username', USERNAME!)
  await page.fill('#password', PASSWORD!)
  await page.click('button[type="submit"]')

  await page.pause()
})
