// Re-tests every known gap against the unpatched packages.
//   node gaps.mjs            pinned versions (tests/node_modules)
//   node gaps.mjs --latest   newest @idds/* in a temporary directory; the lockfile is untouched
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { TESTS, start } from './lib.mjs'
import { PROBES } from './probes.mjs'

const latest = process.argv.includes('--latest')
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'))
let base = TESTS
if (latest) {
  base = mkdtempSync(join(tmpdir(), 'idds-gaps-'))
  const pkg = JSON.parse(readFileSync(join(TESTS, 'package.json'), 'utf8'))
  for (const name of Object.keys(pkg.dependencies)) if (name.startsWith('@idds/')) pkg.dependencies[name] = 'latest'
  writeFileSync(join(base, 'package.json'), JSON.stringify(pkg))
  execFileSync('npm', ['install', '--no-audit', '--no-fund'], { cwd: base, stdio: 'inherit' })
}
const version = (name) => JSON.parse(readFileSync(join(base, 'node_modules', name, 'package.json'), 'utf8')).version
console.log(['react', 'vue', 'js', 'styles'].map((n) => `@idds/${n} ${version(`@idds/${n}`)}`).join(' · '))

const work = join(base, '.work-gaps')
rmSync(work, { recursive: true, force: true })
mkdirSync(work, { recursive: true })

const PRELUDE = `
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)]
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const errors = window.errors
window.calls = 0
const rgba = (c) => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data] }
const lum = (c) => c.slice(0, 3).map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, k) => a + v * [0.2126, 0.7152, 0.0722][k], 0)
const over = (top, under) => top.slice(0, 3).map((v, k) => v * (top[3] / 255) + under[k] * (1 - top[3] / 255))
// Contrast of the text of el against its stacked, possibly translucent, backgrounds.
function ratio(el, pseudo) {
  const layers = []
  for (let n = el; n; n = n.parentElement) { const c = rgba(getComputedStyle(n).backgroundColor); if (c[3]) layers.push(c); if (c[3] === 255) break }
  const bg = layers.reverse().reduce((under, c) => over(c, under), [255, 255, 255])
  const [hi, lo] = [lum(over(rgba(getComputedStyle(el, pseudo).color), bg)), lum(bg)].sort((a, b) => b - a)
  return (hi + 0.05) / (lo + 0.05)
}`
const COLLECT = `<script>window.errors=[];addEventListener('error',(e)=>errors.push(String(e.message)));addEventListener('unhandledrejection',(e)=>errors.push(String(e.reason)));const ce=console.error;console.error=(...a)=>{errors.push(a.join(' '));ce(...a)}</script>`

function source({ kind, element, check }, dark) {
  const theme = dark ? `document.documentElement.setAttribute('data-theme', 'dark')\n` : ''
  if (kind === 'react')
    return `import React from 'react'\nimport { createRoot } from 'react-dom/client'\nimport * as I from '@idds/react'\nimport '@idds/react/index.css'\n${theme}I.setBrandTheme('inagov')\nconst h = React.createElement\n${PRELUDE}\ncreateRoot($('#root')).render(${element})\nwindow.check = () => ${check}`
  if (kind === 'vue')
    return `import * as Vue from 'vue'\nimport * as V from '@idds/vue'\nimport '@idds/vue/index.css'\n${theme}const h = Vue.h\n${PRELUDE}\nVue.createApp({ render: ${element} }).mount('#root')\nwindow.check = () => ${check}`
  return `${PRELUDE}\nwindow.check = async () => { ${check} }`
}

const env = await start(work, [])
let fixed = 0
let broken = 0
let failed = 0
for (const [name, probe] of Object.entries(PROBES)) {
  if (only.length && !only.some((o) => name.includes(o))) continue
  const file = name.replace(/\W/g, '_')
  const extra = probe.kind === 'js' ? '<div id="t"></div>' : ''
  const style = probe.css ? `<style>${probe.css}</style>` : ''
  writeFileSync(join(work, `${file}.html`), `<!doctype html><html lang="id" data-brand="inagov"><head><meta charset="utf-8">${COLLECT}${style}</head><body><div id="root"></div>${extra}<script type="module" src="./${file}.js"></script></body></html>`)
  writeFileSync(join(work, `${file}.js`), source(probe, probe.dark))
  const page = await env.browser.newPage({ viewport: probe.viewport ?? { width: 1280, height: 800 } })
  let verdict
  try {
    await page.goto(`${env.url}/${file}.html`, { waitUntil: 'networkidle' })
    await page.waitForFunction('window.check', null, { timeout: 15000 })
    if (probe.kind === 'js') {
      // Added by Playwright: Vite would rewrite the classic bundle.
      await page.addScriptTag({ path: join(base, 'node_modules/@idds/js/dist/index.iife.js') })
      await page.waitForFunction('window.InaUI', null, { timeout: 5000 })
    }
    await page.waitForTimeout(500)
    await probe.act?.(page)
    await page.waitForTimeout(300)
    if (await page.evaluate('window.check()')) { verdict = 'still broken'; broken++ }
    else { verdict = 'FIXED? remove the workaround after checking'; fixed++ }
  } catch (error) {
    verdict = `PROBE FAILED: ${error.message.split('\n')[0]}`
    failed++
  }
  console.log(`${name.padEnd(32)} ${verdict}`)
  await page.close()
}
await env.close()
if (latest) rmSync(base, { recursive: true, force: true })
console.log(`${broken} still broken, ${fixed} fixed, ${failed} probe failures`)
// A newer version that fixes a bug is news, not an error. A probe that cannot run is.
if (failed || (!latest && fixed)) process.exitCode = 1
