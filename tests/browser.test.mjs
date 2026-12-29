// Regression tests: the templates, with their workarounds, in Chromium.
import assert from 'node:assert/strict'
import { cpSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { BROWSER, TESTS, audit, prepare, start, summary } from './lib.mjs'

let env
before(async () => { env = await start(prepare('browser')) })
after(async () => { await env?.close() })

async function open(hash, width = 1280) {
  const page = await env.browser.newPage({ viewport: { width, height: 800 } })
  page.errors = []
  page.on('pageerror', (error) => page.errors.push(error.message))
  await page.goto(`${env.url}/app/live.html#${hash}`)
  await page.waitForSelector('h1')
  await page.waitForTimeout(700)
  return page
}

// Findings that come from the packages and cannot be fixed in a template.
const ACCEPTED = {
  'publik@1280': [], 'publik@375': [], 'katalog@375': [], 'dashboard@1280': [],
  'katalog@1280': ['spacing-off-scale×2'],
  'dashboard@375': ['text-too-small×3'],
  'formulir@375': [],
  'error@375': [],
  'loading@375': ['gradient×3'],
}

describe('audit of the templates', () => {
  for (const [key, expected] of Object.entries(ACCEPTED))
    it(key, async () => {
      const [hash, width] = key.split('@')
      const page = await open(hash, Number(width))
      assert.deepEqual(summary(await audit(page)), expected)
      assert.deepEqual(page.errors, [])
      await page.close()
    })
})

describe('keyboard and state', () => {
  for (const width of [1280, 375])
    it(`detail drawer is a dialog and returns focus at ${width}`, async () => {
      const page = await open('dashboard', width)
      const opener = page.getByRole('button', { name: /Lihat detail DS-2026-000123/ })
      await opener.click()
      await page.waitForTimeout(500)
      const inside = () => page.evaluate(() => !!document.querySelector('[role=dialog]')?.contains(document.activeElement) || document.activeElement === document.body)
      assert.equal(await page.getByRole('dialog').count(), 1)
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('Tab')
        assert.ok(await inside(), 'Tab left the dialog')
      }
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
      assert.equal(await page.getByRole('dialog').count(), 0)
      assert.ok(await opener.evaluate((el) => el === document.activeElement), 'focus did not return')
      await page.close()
    })

  it('search keeps every typed character', async () => {
    const page = await open('katalog')
    const input = page.getByLabel('Cari artikel')
    await input.pressSequentially('Contoh: Panduan')
    assert.equal(await input.inputValue(), 'Contoh: Panduan')
    assert.match(await page.getByRole('status').filter({ hasText: 'artikel ditemukan' }).textContent(), /^[1-9]/)
    await page.close()
  })

  it('pagination arrows have names', async () => {
    const page = await open('katalog')
    const names = await page.locator('.ina-pagination__nav-button').evaluateAll((list) => list.map((el) => el.getAttribute('aria-label')))
    assert.ok(names.length > 0 && names.every(Boolean), JSON.stringify(names))
    await page.close()
  })

  it('search clears by keyboard, chips expose state, reset keeps focus', async () => {
    const page = await open('publik', 375)
    const search = page.getByLabel('Cari layanan')
    await search.fill('izin')
    await page.waitForTimeout(600)
    await search.focus()
    // Safari tabs to buttons with Option+Tab unless the user changes that setting.
    await page.keyboard.press(BROWSER === 'webkit' ? 'Alt+Tab' : 'Tab')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(600)
    assert.equal(await search.inputValue(), '')
    const chip = page.getByRole('button', { name: 'Perizinan' })
    assert.equal(await chip.getAttribute('aria-pressed'), 'false')
    await chip.click()
    await page.waitForTimeout(200)
    assert.equal(await chip.getAttribute('aria-pressed'), 'true')
    await search.fill('zzz')
    await page.waitForTimeout(600)
    await page.getByRole('button', { name: 'Hapus filter' }).click()
    await page.waitForTimeout(300)
    assert.ok(await search.evaluate((el) => el === document.activeElement))
    await page.close()
  })

  it('form shows linked errors with enough contrast, then succeeds', async () => {
    const page = await open('formulir', 375)
    const submit = page.getByRole('button', { name: 'Buat akun', exact: true })
    await submit.click()
    await page.waitForTimeout(600)
    assert.equal(await page.evaluate(() => document.activeElement.id), 'field-fullName')
    const linked = await page.locator('input[aria-describedby]').evaluateAll((list) =>
      list.map((el) => el.getAttribute('aria-describedby').split(' ').every((id) => document.getElementById(id))))
    assert.ok(linked.length >= 5 && linked.every(Boolean), JSON.stringify(linked))
    await page.getByLabel('Nama lengkap').fill('Pemohon Contoh')
    await page.locator('.ina-phone-input input').fill('81234567890')
    await page.getByLabel('Email').fill('a@b.go.id')
    for (const i of [0, 1]) await page.locator('input[type=password]').nth(i).fill('rahasia123')
    assert.equal(await page.getByRole('link', { name: 'Ketentuan' }).count(), 1)
    assert.equal(await page.getByText('Buat akun dengan Google').count(), 0)
    await submit.click()
    await page.getByText('Akun berhasil dibuat').waitFor()
    await page.close()
  })
})

describe('audit on a page that does not use IDDS', () => {
  it('fires the expected rules', async () => {
    const dir = prepare('bad')
    mkdirSync(join(dir, 'bad'))
    cpSync(join(TESTS, 'fixtures/pengaduan'), join(dir, 'bad'), { recursive: true })
    const bad = await start(dir)
    try {
      const page = await bad.browser.newPage({ viewport: { width: 375, height: 800 } })
      await page.goto(`${bad.url}/bad/index.html`, { waitUntil: 'networkidle' })
      await page.waitForSelector('.top')
      const rules = (await audit(page)).findings.map((f) => f.rule)
      for (const rule of ['idds-css-missing', 'field-without-label', 'text-contrast', 'font-not-inter', 'spacing-off-scale', 'html-lang', 'gradient'])
        assert.ok(rules.includes(rule), `${rule} did not fire: ${rules}`)
    } finally {
      await bad.close()
    }
  })
})

describe('audit of unpatched IDDS components', () => {
  it('fires every page rule', async () => {
    const dir = prepare('rules')
    cpSync(join(TESTS, 'fixtures/rules'), join(dir, 'rules'), { recursive: true })
    const env = await start(dir)
    try {
      const page = await env.browser.newPage({ viewport: { width: 1280, height: 800 } })
      await page.goto(`${env.url}/rules/index.html`)
      await page.waitForSelector('.ina-drawer')
      await page.waitForTimeout(700)
      const result = await audit(page)
      const parts = Object.fromEntries(result.findings.map((f) => [f.rule, Object.keys(f.parts)]))
      const expected = {
        'idds-header-logo': 'header', 'idds-footer-anatomy': 'footer', 'idds-chip-wraps': 'chips',
        'idds-card-width': 'cards', 'idds-card-empty-media': 'cards', 'idds-card-media-hidden': 'cards',
        'idds-drawer-not-dialog': 'overlay', 'idds-placeholder': 'footer', 'icon-contrast': null,
      }
      for (const [rule, part] of Object.entries(expected)) if (part) assert.deepEqual(parts[rule], [part], rule)
      const icons = result.findings.find((f) => f.rule === 'icon-contrast')
      assert.equal(icons.count, 2, 'the clear icon and the button with hidden text') 
    } finally {
      await env.close()
    }
  })
})

describe('contrast fixes', () => {
  it('caution title, later steps and primary hover reach 4.5:1', async () => {
    const dir = prepare('contrast')
    cpSync(join(TESTS, 'fixtures/rules'), join(dir, 'rules'), { recursive: true })
    const env = await start(dir)
    try {
      const page = await env.browser.newPage()
      await page.goto(`${env.url}/rules/fixed.html`)
      await page.waitForSelector('.ina-stepper')
      await page.getByRole('button', { name: 'Kirim' }).hover()
      await page.waitForTimeout(600)
      assert.deepEqual(summary(await audit(page)).filter((s) => s.startsWith('text-contrast')), [])
    } finally {
      await env.close()
    }
  })
})

describe('dark mode', () => {
  let env
  before(async () => {
    const dir = prepare('darkmode')
    cpSync(join(TESTS, 'fixtures/gallery'), join(dir, 'gallery'), { recursive: true })
    env = await start(dir)
  })
  after(() => env.close())

  const contrast = async (path, mode, width = 1280) => {
    const page = await env.browser.newPage({ viewport: { width, height: 900 } })
    await page.goto(`${env.url}/${path}`)
    await page.waitForSelector('h1')
    await page.evaluate((theme) => document.documentElement.setAttribute('data-theme', theme), mode)
    await page.waitForTimeout(1200)
    const result = await audit(page)
    await page.close()
    return result.findings.filter((f) => /-contrast$/.test(f.rule)).flatMap((f) => f.examples.map((e) => `${e.element} ${e.detail}`))
  }

  it('common components with the fixes pass contrast in light and dark', async () => {
    assert.deepEqual(await contrast('gallery/index.html', 'light'), [])
    assert.deepEqual(await contrast('gallery/index.html', 'dark'), [])
  })

  for (const hash of ['publik', 'katalog', 'dashboard', 'formulir', 'error']) {
    it(`${hash} template passes contrast in dark mode`, async () => {
      assert.deepEqual(await contrast(`app/live.html#${hash}`, 'dark', 375), [])
    })
  }
})
