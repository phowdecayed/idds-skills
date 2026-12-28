#!/usr/bin/env node
// Runs assets/audit-page.js at mobile and desktop width, saves screenshots.
// Needs Playwright in the current project: npm i -D playwright && npx playwright install chromium
// Usage: node audit-page.mjs <url> [--out dir] [--dark] [--requirements idds-requirements.md]
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { applyAudit } from './requirements.mjs'

const args = process.argv.slice(2)
const url = args.find((a) => /^(https?|file):/.test(a))
if (!url) {
  console.error('Usage: node audit-page.mjs <http(s)|file URL> [--out dir] [--dark] [--requirements file]')
  process.exit(2)
}
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : 'idds-audit'
const require = createRequire(join(process.cwd(), 'noop.js'))
let chromium
for (const name of ['playwright', 'playwright-core', '@playwright/test']) {
  try {
    ;({ chromium } = require(name))
    break
  } catch {}
}
if (!chromium) {
  console.error('Playwright is not installed here. Use assets/audit-page.js in any browser tool instead.')
  process.exit(2)
}
const script = fileURLToPath(new URL('../assets/audit-page.js', import.meta.url))
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const results = []
for (const [label, width, height] of [['mobile', 375, 812], ['desktop', 1280, 900]]) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto(url, { waitUntil: 'networkidle' })
  if (args.includes('--dark')) await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'))
  await page.addScriptTag({ path: script })
  await page.screenshot({ path: join(out, `${label}.png`), fullPage: true })
  results.push({ label, ...(await page.evaluate(() => window.IddsAudit())) })
  await page.close()
}
await browser.close()
console.log(JSON.stringify(results, null, 2))
if (args.includes('--requirements')) {
  const file = args[args.indexOf('--requirements') + 1]
  const { markdown, problems } = applyAudit(readFileSync(file, 'utf8'), results)
  writeFileSync(file, markdown)
  console.error(problems.join('\n') || `${file}: audit column updated`)
  if (problems.length) process.exitCode = 1
}
