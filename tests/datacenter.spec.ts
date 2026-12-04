import { devices, expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { capture } from './evidence'

const startName = '3D 체험 시작'
const exitName = '3D 체험 종료'
const { defaultBrowserType: _mobileBrowser, ...mobileDevice } = devices['Pixel 7']
const viewport = (page: Page) => page.getByTestId('viewport-3d')
const datacenter = (page: Page) => page.getByTestId('datacenter')
const marker = (page: Page) => page.getByTestId('camera-marker')
const camera = async (page: Page) => ({
  x: Number(await marker(page).getAttribute('data-position-x')),
  z: Number(await marker(page).getAttribute('data-position-z')),
  heading: Number(await marker(page).getAttribute('data-heading')),
})

async function enter(page: Page) {
  await page.getByRole('button', { name: startName, exact: true }).click()
  await expect(datacenter(page)).toBeVisible({ timeout: 20_000 })
  await expect(viewport(page).locator('canvas')).toBeVisible()
  await expect(viewport(page)).toHaveAttribute('data-ready', 'true')
  await expect(marker(page)).toHaveAttribute('data-position-z', /\d/)
}

test('WebGL renders the six zones and supports tour, picking, server expansion and overview', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const consoleErrors: string[] = []
  page.on('pageerror', error => consoleErrors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  await page.goto('/#demo')
  await enter(page)
  const lab = datacenter(page)
  const stage = viewport(page)
  const canvas = stage.locator('canvas')
  const webgl = await canvas.evaluate((element: HTMLCanvasElement) => element.getContext('webgl2')?.getParameter(WebGL2RenderingContext.VERSION))
  expect(webgl).toMatch(/WebGL 2/)
  expect(await camera(page)).toMatchObject({ x: 0, z: 10 })
  await expect.poll(async () => Number(await stage.getAttribute('data-draw-calls'))).toBeGreaterThan(5)
  const graphics = lab.getByRole('combobox')
  for (const quality of ['low', 'high', 'standard']) {
    await graphics.selectOption(quality)
    await expect(stage).toHaveAttribute('data-quality', quality)
  }
  await lab.getByRole('button', { name: '전체 화면', exact: true }).click()
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.getAttribute('data-testid'))).toBe('datacenter')
  await lab.getByRole('button', { name: '전체 화면 종료', exact: true }).click()
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBe(null)
  await lab.getByRole('button', { name: '전체 조감도', exact: true }).click()
  await expect(lab).toHaveAttribute('data-mode', 'overview')
  await capture(stage, '03-overview')
  const bounds = await canvas.boundingBox()
  if (!bounds) throw new Error('Canvas has no clickable area')
  const planScale = Math.min(bounds.width / 19.2, bounds.height / 25.5)
  await canvas.click({ position: { x: bounds.width / 2 + 3.96 * planScale, y: bounds.height / 2 - 1.5 * planScale } })
  await expect(lab).toHaveAttribute('data-zone', 'Z04')
  await expect(lab).toHaveAttribute('data-mode', 'free')
  await lab.getByRole('button', { name: '가이드 시작', exact: true }).click()
  await expect(lab).toHaveAttribute('data-mode', 'tour')
  await expect(lab).toHaveAttribute('data-zone', 'Z01')
  await expect.poll(() => camera(page)).toMatchObject({ x: -3, z: -8.5 })
  await capture(stage, '04-server-room')

  await expect(lab).toHaveAttribute('data-device', 'server')
  await canvas.click({ position: { x: bounds.width / 2, y: bounds.height / 2 } })
  await expect(lab).toHaveAttribute('data-device', 'server')
  await lab.getByRole('button', { name: '장비 확대', exact: true }).click()
  await expect(lab).toHaveAttribute('data-mode', 'detail')
  await lab.getByRole('button', { name: '서버 분해', exact: true }).click()
  await expect(lab).toHaveAttribute('data-exploded', 'true')
  for (const part of ['CPU', 'GPU', 'RAM', 'SSD', 'PSU', 'NIC']) {
    await expect(lab.getByText(new RegExp(part)).first()).toBeVisible()
  }
  await capture(stage, '05-exploded-server')
  await lab.getByRole('button', { name: '조립 상태로', exact: true }).click()
  await expect(lab).toHaveAttribute('data-exploded', 'false')
  await lab.getByRole('button', { name: '이전 시점으로', exact: true }).click()
  await expect(lab).toHaveAttribute('data-mode', 'tour')
  await expect.poll(() => camera(page)).toMatchObject({ x: -3, z: -8.5 })

  for (const zone of ['Z02', 'Z03', 'Z04', 'Z05', 'Z06']) {
    await lab.getByRole('button', { name: '다음 구역', exact: true }).click()
    await expect(lab).toHaveAttribute('data-zone', zone)
    await expect.poll(async () => Math.abs((await camera(page)).x)).toBe(3)
  }
  await lab.getByRole('button', { name: '시점 초기화', exact: true }).click()
  await expect.poll(() => camera(page)).toMatchObject({ x: 0, z: 10 })
  await page.getByRole('button', { name: exitName, exact: true }).click()
  await expect(lab).toHaveCount(0)
  await expect(page.getByRole('button', { name: startName, exact: true })).toBeFocused()
  expect(consoleErrors).toEqual([])
})

test('focused keyboard movement stops at facility boundaries', async ({ page }) => {
  await page.goto('/#demo')
  await enter(page)
  const lab = datacenter(page)
  await lab.getByRole('button', { name: '자유 탐색', exact: true }).click()
  const stage = viewport(page)
  await stage.focus()
  await page.keyboard.down('s')
  try {
    await expect.poll(async () => (await camera(page)).z, { timeout: 7_000 }).toBeGreaterThan(11.3)
    await page.waitForTimeout(450)
    expect((await camera(page)).z).toBeLessThanOrEqual(11.76)
  } finally {
    await page.keyboard.up('s')
  }
  const boundary = await camera(page)
  await page.keyboard.down('w')
  try {
    await expect.poll(async () => (await camera(page)).z).toBeLessThan(boundary.z - 0.15)
  } finally {
    await page.keyboard.up('w')
  }
  await page.getByRole('button', { name: exitName, exact: true }).click()
  await expect(lab).toHaveCount(0)
})

test('network simulation renders active 3D packets and pauses demand rendering', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#demo')
  await enter(page)
  const lab = datacenter(page)
  const stage = viewport(page)
  const nav = lab.getByRole('navigation', { name: '데이터센터 구역' })
  await nav.locator('button[data-zone=Z02]').click()
  await expect(lab).toHaveAttribute('data-zone', 'Z02')
  await lab.getByRole('button', { name: 'S01 실습 열기' }).click()
  const simulation = page.getByTestId('simulations')
  await simulation.getByRole('button', { name: '시작', exact: true }).click()
  await expect(simulation).toHaveAttribute('data-status', 'running')
  await stage.scrollIntoViewIfNeeded()
  const frames = async () => Number(await stage.getAttribute('data-frame-count'))
  const started = await frames()
  await expect.poll(frames).toBeGreaterThan(started + 3)
  await capture(stage, '06-network-simulation')
  await simulation.getByRole('button', { name: '일시정지', exact: true }).click()
  await expect(simulation).toHaveAttribute('data-status', 'paused')
  await stage.scrollIntoViewIfNeeded()
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  const stopped = await frames()
  await page.waitForTimeout(450)
  expect((await frames()) - stopped).toBeLessThanOrEqual(1)
})

test.describe('touch exploration', () => {
  test.use(mobileDevice)

  test('mobile movement controls move the real camera without layout overflow', async ({ page }) => {
    await page.goto('/#demo')
    await enter(page)
    const start = await camera(page)
    const control = datacenter(page).getByRole('button', { name: '앞으로', exact: true })
    await control.scrollIntoViewIfNeeded()
    const bounds = await control.boundingBox()
    if (!bounds) throw new Error('Movement control has no touch target')
    const session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart', touchPoints: [{ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }],
    })
    try {
      await expect.poll(async () => (await camera(page)).z).toBeLessThan(start.z - 0.1)
    } finally {
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await session.detach()
    }
    const mobile = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, expected: document.documentElement.clientWidth }))
    expect(mobile.actual).toBeLessThanOrEqual(mobile.expected + 1)
  })
})

test('three sessions release their WebGL contexts and restore focus', async ({ page }) => {
  await page.goto('/#demo')
  for (let iteration = 0; iteration < 3; iteration += 1) {
    await enter(page)
    const context = await viewport(page).locator('canvas').evaluateHandle(
      (canvas: HTMLCanvasElement) => canvas.getContext('webgl2'),
    )
    try {
      expect(await context.evaluate(gl => gl !== null && !gl.isContextLost())).toBe(true)
      await page.getByRole('button', { name: exitName, exact: true }).click()
      await expect(viewport(page)).toHaveCount(0)
      await expect(page.getByRole('button', { name: startName, exact: true })).toBeFocused()
      await expect.poll(() => context.evaluate(gl => gl?.isContextLost()), { timeout: 8_000 }).toBe(true)
    } finally {
      await context.dispose()
    }
  }
})

test('unsupported WebGL preserves the 2D zone map and independent health monitor', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, name: string, ...options: unknown[]) {
        return name === 'webgl2' ? null : Reflect.apply(original, this, [name, ...options])
      },
    })
  })
  if (process.env.P03_NGINX !== '1') {
    await page.route('**/health', route => route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' }))
  }
  await page.goto('/#demo')
  await page.getByRole('button', { name: startName, exact: true }).click()
  await expect(viewport(page).locator('canvas')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: '2D 구역도' })).toBeVisible()
  await expect(page.getByText(/WebGL 2/).filter({ visible: true }).first()).toBeVisible()
  await page.getByRole('button', { name: '서비스 상태 확인' }).click()
  await expect(page.getByTestId('health-monitor')).toHaveAttribute('data-status', 'healthy')
  await page.getByRole('heading', { name: '2D 구역도' }).scrollIntoViewIfNeeded()
  await capture(page, '11-2d-fallback')
})

test('a lost WebGL context falls back and can be re-entered', async ({ page }) => {
  await page.goto('/#demo')
  await enter(page)
  const canvas = viewport(page).locator('canvas')
  const ext = await canvas.evaluate((element: HTMLCanvasElement) => {
    const loss = element.getContext('webgl2')?.getExtension('WEBGL_lose_context')
    loss?.loseContext()
    return Boolean(loss)
  })
  expect(ext).toBe(true)
  await expect(canvas).toHaveCount(0)
  await expect(page.getByRole('heading', { name: '2D 구역도' })).toBeVisible()
  await enter(page)
  await page.getByRole('button', { name: exitName, exact: true }).click()
})

test('a failed 3D bundle preserves the working learning and monitoring shell', async ({ page }) => {
  let blockedModule = false
  await page.route('**/*Experience*.js', route => {
    blockedModule = true
    return route.abort('connectionfailed')
  })
  await page.goto('/#demo')
  await page.getByRole('button', { name: startName, exact: true }).click()
  await expect.poll(() => blockedModule).toBe(true)
  await expect(page.getByRole('alert')).toContainText('3D 모듈')
  await expect(page.getByRole('heading', { name: '2D 구역도' })).toBeVisible()
  await expect(page.getByRole('button', { name: '서비스 상태 확인' })).toBeVisible()
  await expect(page.locator('#cloud').getByRole('heading', { level: 2 })).toBeVisible()
})
