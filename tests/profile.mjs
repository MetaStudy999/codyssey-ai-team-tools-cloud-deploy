import { chromium, devices } from '@playwright/test'

const origin = process.env.P03_TEST_URL ?? 'http://127.0.0.1:4173'
const hardware = process.env.P03_HARDWARE === '1'
const mobile = process.env.P03_PROFILE_MOBILE === '1'
const cdpEndpoint = process.env.P03_PROFILE_CDP_URL
const quality = process.env.P03_PROFILE_QUALITY ?? (mobile ? '저품질' : '표준')
const seconds = 30
const desktop = { viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 }
const { defaultBrowserType: _kind, ...phone } = devices['Pixel 7']

const browser = cdpEndpoint
  ? await chromium.connectOverCDP(cdpEndpoint, { noDefaults: true, timeout: 10_000 })
  : await chromium.launch({
    executablePath: process.env.P03_CHROMIUM,
    args: hardware ? ['--enable-gpu'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
let page

try {
  const context = cdpEndpoint ? browser.contexts()[0] : await browser.newContext(mobile ? phone : desktop)
  page = await context.newPage()
  if (cdpEndpoint) await page.bringToFront()
  await page.goto(origin + '/#demo', { waitUntil: 'load' })
  const initial = await page.evaluate(() => ({
    navigation: performance.getEntriesByType('navigation')[0].toJSON(),
    assets: performance.getEntriesByType('resource').map(entry => entry.toJSON()),
  }))
  const start = Date.now()
  await page.getByRole('button', { name: '3D 체험 시작', exact: true }).click()
  const stage = page.getByTestId('viewport-3d')
  await page.locator('[data-testid="viewport-3d"][data-ready="true"]').waitFor({ timeout: 25_000 })
  const sceneReadyMs = Date.now() - start
  const lab = page.getByTestId('datacenter')
  await lab.locator('select').selectOption({ label: quality })
  const graphics = await stage.locator('canvas').evaluate(canvas => {
    const gl = canvas.getContext('webgl2')
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    return {
      webgl: gl?.getParameter(gl.VERSION),
      renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER),
      canvas: [canvas.width, canvas.height],
      viewport: [innerWidth, innerHeight],
      dpr: devicePixelRatio,
      userAgent: navigator.userAgent,
    }
  })
  const all = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.toJSON()))
  const initialNames = new Set(initial.assets.map(asset => asset.name))
  const sceneAssets = all.filter(asset => !initialNames.has(asset.name))
  const sumBytes = assets => assets.reduce((total, asset) => total + asset.encodedBodySize, 0)
  if (!graphics.webgl) throw new Error('WebGL 2 is required to record the 3D frame profile')

  await stage.evaluate(element => {
    element.setAttribute('data-measure', '')
    window.cloudLabProfile = { frames: [], segment: '', last: 0 }
    element.addEventListener('cloudlab:frame', ({ detail }) => {
      const measurement = window.cloudLabProfile
      if (!measurement.segment) return
      const time = performance.now()
      if (measurement.last) {
        measurement.frames.push({ ...detail, interval: time - measurement.last, segment: measurement.segment })
      }
      measurement.last = time
    })
  })
  const begin = segment => page.evaluate(segmentName => {
    window.cloudLabProfile.segment = segmentName
    window.cloudLabProfile.last = 0
  }, segment)
  const end = () => begin('')
  const started = Date.now()
  const deadline = started + seconds * 1000
  const remaining = () => Math.max(0, deadline - Date.now())

  async function move(key, milliseconds, label) {
    await stage.focus()
    await begin(label)
    await page.keyboard.down(key)
    try {
      await page.waitForTimeout(Math.min(milliseconds, remaining()))
    } finally {
      await page.keyboard.up(key)
      await end()
    }
  }

  await move('w', 7300, 'free movement')
  await lab.locator('button[data-zone="Z02"]').click()
  await page.waitForFunction(() => Math.abs(Number(document.querySelector('[data-testid="viewport-3d"]')?.getAttribute('data-camera-z')) + 8.5) < .04)
  const simulation = page.getByTestId('simulations')
  const launch = async button => {
    await simulation.getByRole('button', { name: button, exact: true }).click()
    await stage.evaluate(element => element.scrollIntoView({ block: 'center' }))
  }
  await launch('시작')
  await begin('S01 with selected network device')
  await page.waitForTimeout(Math.min(8600, remaining()))
  await end()
  await simulation.getByRole('button', { name: '다시 시작', exact: true }).waitFor({ timeout: 5000 })
  await launch('다시 시작')
  await move('s', 4200, 'S01 and navigation')
  await move('w', remaining(), 'S01 return to device')
  const frames = await page.evaluate(() => window.cloudLabProfile.frames)
  if (frames.length < 30) throw new Error(`Insufficient active R3F frames: ${frames.length}`)

  const summarized = intervals => {
    const sorted = intervals.slice().sort((a, b) => a - b)
    const sum = intervals.reduce((a, b) => a + b, 0)
    return {
      frames: intervals.length,
      activeSeconds: +(sum / 1000).toFixed(2),
      fps: +(intervals.length * 1000 / sum).toFixed(2),
      p95Ms: +sorted[Math.ceil(sorted.length * .95) - 1].toFixed(2),
    }
  }
  const memory = await stage.evaluate(el => ({
    geometries: Number(el.dataset.geometries), textures: Number(el.dataset.textures), lastDrawCalls: Number(el.dataset.drawCalls),
  }))
  await page.getByRole('button', { name: '3D 체험 종료', exact: true }).click()
  await stage.waitFor({ state: 'detached' })
  console.log(JSON.stringify({
    origin, browser: browser.version(), attachedBrowser: Boolean(cdpEndpoint),
    hardwareRequested: !cdpEndpoint && hardware, emulatedMobile: !cdpEndpoint && mobile, graphics, quality,
    initialReadyMs: Math.round(initial.navigation.domContentLoadedEventEnd),
    initialBodyBytes: initial.navigation.encodedBodySize + sumBytes(initial.assets),
    initial3DRequests: initial.assets.filter(asset => /(?:Experience|three)-[\w-]+\./.test(asset.name)).length,
    sceneReadyMs, addedSceneBodyBytes: sumBytes(sceneAssets),
    sceneAssets: sceneAssets.map(asset => ({ path: new URL(asset.name).pathname, encodedBodySize: asset.encodedBodySize })),
    sampleSeconds: (Date.now() - started) / 1000,
    active: summarized(frames.map(frame => frame.interval)),
    segments: [...new Set(frames.map(frame => frame.segment))].map(segment => ({
      segment, ...summarized(frames.filter(frame => frame.segment === segment).map(frame => frame.interval)),
    })),
    memory,
    maxDrawCalls: Math.max(...frames.map(frame => frame.drawCalls)),
  }, null, 2))
} finally {
  try {
    if (cdpEndpoint) await page?.close()
  } finally {
    await browser.close()
  }
}
