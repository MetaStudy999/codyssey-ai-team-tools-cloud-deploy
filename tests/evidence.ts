import { mkdir } from 'node:fs/promises'
import type { Locator, Page } from '@playwright/test'

export async function capture(target: Page | Locator, filename: string) {
  if (process.env.P03_CAPTURE !== '1') return
  await mkdir('docs/screenshots', { recursive: true })
  await target.screenshot({ path: `docs/screenshots/${filename}.jpg`, type: 'jpeg', quality: 84 })
}
