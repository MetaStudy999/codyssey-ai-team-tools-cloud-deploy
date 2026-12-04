import { expect, test } from '@playwright/test'
import { capture } from './evidence'

test('production Nginx serves the app and an exact, uncached health endpoint', async ({ page, request }) => {
  test.skip(process.env.P03_NGINX !== '1', 'Requires the production Nginx origin via P03_TEST_URL')
  const home = await request.get('/')
  expect(home.status()).toBe(200)
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'")
  expect(home.headers()['x-content-type-options']).toBe('nosniff')
  expect(home.headers()['cache-control']).toBe('no-cache')
  const scriptURL = (await home.text()).match(/src="(\/assets\/[^"]+\.js)"/)?.[1]
  if (!scriptURL) throw new Error('The built page did not reference a bundled script')
  const script = await request.get(scriptURL)
  expect(script.status()).toBe(200)
  expect(script.headers()['content-type']).toMatch(/javascript/)
  expect(script.headers()['cache-control']).toBe('public, max-age=31536000, immutable')

  const health = await request.get('/health')
  expect(health.status()).toBe(200)
  expect(health.headers()['content-type']).toMatch(/^text\/plain(?:;|$)/)
  expect(health.headers()['cache-control']).toBe('no-store')
  expect(await health.text()).toBe('OK')
  expect((await request.get('/health/')).status()).toBe(404)
  expect((await request.post('/health')).status()).toBe(405)
  expect((await request.get('/assets/missing-test.js')).status()).toBe(404)
  expect((await request.get('/.vite/manifest.json')).status()).toBe(404)

  await page.goto('/#demo')
  const monitor = page.getByTestId('health-monitor')
  const requests: string[] = []
  page.on('request', request => {
    if (new URL(request.url()).pathname === '/health') requests.push(request.method())
  })
  await expect(monitor).toHaveAttribute('data-status', 'idle')
  expect(requests).toEqual([])
  await page.getByRole('button', { name: '서비스 상태 확인' }).click()
  await expect(monitor).toHaveAttribute('data-status', 'healthy')
  await expect(monitor).toContainText('200')
  await expect(monitor).toContainText('OK')
  await expect(monitor).toContainText(/\d+(?:\.\d+)?\s*ms/)
  expect(requests).toEqual(['GET'])
  await capture(monitor, '10-live-monitor')
})

test('monitor blocks duplicate clicks and exposes the actual outcome', async ({ page }) => {
  let requests = 0
  let release!: () => void
  const response = new Promise<void>(resolve => { release = resolve })
  await page.route('**/health', async route => {
    requests += 1
    expect(route.request().method()).toBe('GET')
    await response
    await route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' })
  })
  await page.goto('/#demo')
  const monitor = page.getByTestId('health-monitor')
  const button = page.getByRole('button', { name: '서비스 상태 확인' })
  await expect(monitor).toHaveAttribute('data-status', 'idle')
  expect(requests).toBe(0)
  await button.click()
  await expect(monitor).toHaveAttribute('data-status', 'loading')
  await expect(button).toBeDisabled()
  await button.dispatchEvent('click')
  release()
  await expect(monitor).toHaveAttribute('data-status', 'healthy')
  expect(requests).toBe(1)
  await button.click()
  await expect(monitor).toHaveAttribute('data-status', 'healthy')
  expect(requests).toBe(2)
})

const failureCases = [
  { name: 'HTTP error', error: 'http', status: 503, body: 'offline' },
  { name: 'unexpected body', error: 'body', status: 200, body: 'invalid' },
  { name: 'connection failure', error: 'network' },
  { name: 'timeout', error: 'timeout' },
] as const

for (const scenario of failureCases) {
  test(`monitor distinguishes ${scenario.name}`, async ({ page }) => {
    await page.route('**/health', async route => {
      if ('status' in scenario) {
        await route.fulfill({ status: scenario.status, contentType: 'text/plain', body: scenario.body })
      } else if (scenario.error === 'network') {
        await route.abort('connectionfailed')
      }
    })
    await page.goto('/#demo')
    const monitor = page.getByTestId('health-monitor')
    const start = Date.now()
    await page.getByRole('button', { name: '서비스 상태 확인' }).click()
    await expect(monitor).toHaveAttribute('data-status', 'error', { timeout: 13_000 })
    await expect(monitor).toHaveAttribute('data-error', scenario.error)
    if ('body' in scenario) await expect(monitor).not.toContainText(scenario.body)
    if (scenario.error === 'timeout') expect(Date.now() - start).toBeGreaterThanOrEqual(9_800)
  })
}
