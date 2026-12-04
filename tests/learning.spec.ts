import { expect, test } from '@playwright/test'
import { capture } from './evidence'

test('the eight sections are linked and technical learning works without 3D', async ({ page }) => {
  const errors: string[] = []
  const requests: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && /Content Security Policy/i.test(message.text())) errors.push(message.text())
  })
  page.on('request', request => requests.push(new URL(request.url()).pathname))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await capture(page, '01-home')

  const ids = ['home', 'cloud', 'network', 'container', 'security', 'deployment', 'demo', 'about']
  for (const id of ids) {
    await expect(page.locator(`#${id}`)).toBeAttached()
    const link = page.locator(`header a[href="#${id}"]`).first()
    await expect(link).toBeVisible()
    await link.click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
  }

  for (const id of ['cloud', 'network', 'container', 'security', 'deployment']) {
    const section = page.locator(`#${id}`)
    await expect(section.getByRole('heading', { level: 2 })).toBeVisible()
    await expect(section.getByRole('img').first()).toBeVisible()
    await expect(section.locator('a[href^="https://"]').first()).toBeAttached()
    await expect(section.getByText('이해 확인 질문', { exact: false }).first()).toBeVisible()
  }
  const cloud = page.locator('#cloud')
  await cloud.getByText('이해 확인 질문', { exact: false }).first().click()
  await expect(cloud.getByRole('radio').first()).toBeVisible()
  await cloud.getByRole('radio').first().check()
  await capture(cloud, '02-learning')
  expect(requests.filter(path => /(?:experience|scene|three|r3f|fiber|drei|webgl).*\.(?:m?js|glb|gltf)$/i.test(path))).toEqual([])
  expect(requests).not.toContain('/health')
  expect(errors).toEqual([])
})

for (const width of [390, 768]) {
  test(`learning layout fits ${width}px and retains keyboard navigation`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#cloud')
    await expect(page.locator('#cloud').getByRole('heading', { level: 2 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1)
    await page.keyboard.press('Tab')
    await expect(page.locator(':focus')).toBeVisible()
    if (width === 390) {
      const menu = page.getByRole('button', { name: '메뉴 열기' })
      await menu.focus()
      await page.keyboard.press('Enter')
      await expect(page.getByRole('navigation', { name: '주 메뉴' })).toBeVisible()
      await page.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '네트워크' }).focus()
      await page.keyboard.press('Escape')
      await expect(menu).toBeFocused()
    }
    await page.goto('/#demo')
    await expect(page.getByRole('button', { name: '3D 체험 시작' })).toBeVisible()
    if (width === 390) await capture(page, '09-mobile')
  })
}

test('the simulations show normal steps, pause, recover and reset with zero service calls', async ({ page }) => {
  await page.clock.install()
  await page.goto('/#demo')
  const simulations = page.getByTestId('simulations')
  const calls: string[] = []
  page.on('request', request => {
    if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') calls.push(request.url())
  })
  const select = (scenario: string) => simulations.getByRole('button', { name: new RegExp(scenario) }).click()
  const control = (name: string) => simulations.getByRole('button', { name, exact: true })

  await select('S01')
  await simulations.getByRole('radio', { name: '포트 불일치' }).check()
  await control('시작').click()
  await expect(simulations).toHaveAttribute('data-status', 'running')
  await control('일시정지').click()
  await expect(simulations).toHaveAttribute('data-status', 'paused')
  const pausedStep = await simulations.getAttribute('data-step')
  await page.clock.runFor(1_500)
  await expect(simulations).toHaveAttribute('data-step', pausedStep ?? '')
  await control('재개').click()
  await expect(simulations).toHaveAttribute('data-status', 'error', { timeout: 8_000 })
  await simulations.getByRole('radio', { name: '포트 일치', exact: true }).check()
  await control('재개').click()
  await expect(simulations).toHaveAttribute('data-status', 'complete', { timeout: 8_000 })
  await control('초기화').click()
  await expect(simulations).toHaveAttribute('data-status', 'idle')

  await select('S02')
  for (const option of ['HTTP 80', 'SSH 22']) {
    await simulations.getByRole('radio', { name: option }).check()
    await control('시작').click()
    await expect(simulations).toHaveAttribute('data-status', 'error')
    await capture(simulations, '07-access-control')
    await control('초기화').click()
  }
  await simulations.getByRole('radio', { name: 'HTTPS 443' }).check()
  await control('시작').click()
  await expect(simulations).toHaveAttribute('data-status', 'complete')
  await select('S03')
  await control('시작').click()
  await control('일시정지').click()
  for (let index = 0; index < 5 && await control('다음').isEnabled(); index += 1) {
    await control('다음').click()
  }
  await expect(simulations).toHaveAttribute('data-status', 'complete')
  await capture(simulations, '08-deployment-simulation')
  await control('초기화').click()
  await expect(simulations).toHaveAttribute('data-status', 'idle')
  expect(calls).toEqual([])
})
