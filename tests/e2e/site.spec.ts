import { expect, test } from '@playwright/test'

const PAGES = [
  { path: '/', title: 'Gilberto Santos | Help your team do 10x more with AI' },
  { path: '/partnership', title: /Gilberto Santos/ },
  { path: '/training', title: 'AI training for companies | Gilberto Santos' },
]

test.beforeEach(async ({ page }) => {
  await page.route(/challenges\.cloudflare\.com/, (route) => route.abort())
})

for (const { path, title } of PAGES) {
  test(`${path} loads with one header, one footer and the contact form`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (r) => {
      if (r.status() >= 400 && new URL(r.url()).hostname === 'localhost') errors.push(`${r.status()} ${r.url()}`)
    })
    const response = await page.goto(path)

    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('body > header')).toHaveCount(1)
    await expect(page.locator('body > footer')).toHaveCount(1)
    await expect(page.locator('#contact form')).toBeVisible()
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      `https://gilbertosantos.com${path === '/' ? '' : path}`,
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    expect(errors).toEqual([])
  })
}

test('the menu opens another page at the top', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Training' }).click()
  await expect(page).toHaveURL('/training')
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
})

test('an unknown address returns 404 with the site header', async ({ page }) => {
  const response = await page.goto('/no-such-page')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found.')
  await expect(page.locator('body > header')).toHaveCount(1)
})

test('the sitemap lists the public pages', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const { path } of PAGES) expect(xml).toContain(`<loc>https://gilbertosantos.com${path === '/' ? '' : path}</loc>`)
})
