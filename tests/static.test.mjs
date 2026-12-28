// Checks that need no browser.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, copyFileSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { applyAudit } from '../scripts/requirements.mjs'
import { MANUAL_OK, PROBES } from './probes.mjs'
import { BROWSER, REPO, TESTS, WORK, audit, prepare } from './lib.mjs'
import * as playwright from 'playwright-core'
import postcss from 'postcss'
import tailwind3 from 'tailwindcss3'
import { pathToFileURL } from 'node:url'

const read = (file) => readFileSync(join(REPO, file), 'utf8')
const docs = globSync(['*.md', '{rules,patterns,workflows,implementation,checklists,templates,assets}/**/*.md'], { cwd: REPO })
const check = (target) => spawnSync('python3', [join(REPO, 'scripts/check_idds.py'), target], { encoding: 'utf8' })

describe('skill files', () => {
  it('has a description within 1024 characters and a short SKILL.md', () => {
    const skill = read('SKILL.md')
    const description = skill.match(/^description: (.*)$/m)[1]
    assert.ok(description.length <= 1024)
    assert.doesNotMatch(description, /: | #/, 'an unquoted YAML value would be rejected or cut')
    assert.ok(skill.split('\n').length < 500)
  })

  it('has no dead links, paths or imports of missing exports', () => {
    const exports = JSON.parse(read('scripts/idds_exports.json'))
    const bad = []
    for (const file of docs) {
      const text = read(file)
      const base = dirname(join(REPO, file))
      const exists = (path) => existsSync(join(base, path)) || existsSync(join(REPO, path))
      for (const [, url] of text.matchAll(/\]\(([^)#]+)\)/g)) if (!url.startsWith('http') && !exists(url)) bad.push(`${file}: ${url}`)
      for (const [, path] of text.matchAll(/`((?:\.\.\/)?(?:rules|patterns|workflows|implementation|assets|scripts|templates|checklists)\/[\w./-]*|\.\.\/[\w./-]+)`/g))
        if (!exists(path)) bad.push(`${file}: ${path}`)
      for (const [, names, pkg] of text.matchAll(/import\s*\{([^}]*)\}\s*from\s*'@idds\/(react|vue)'/g))
        for (const name of names.split(',').map((n) => n.trim()).filter(Boolean)) if (!exports[pkg].includes(name)) bad.push(`${file}: ${name}`)
    }
    assert.deepEqual(bad, [])
  })

  it('has code snippets and templates the checker accepts', () => {
    const dir = join(TESTS, '.work/snippets')
    rmSync(dir, { recursive: true, force: true })
    mkdirSync(dir, { recursive: true })
    for (const file of docs)
      [...read(file).matchAll(/^```(tsx|jsx|ts|js|vue|svelte|html|css)\n([\s\S]*?)^```/gm)].forEach(([, lang, code], i) =>
        writeFileSync(join(dir, `${file.replace(/[/.]/g, '_')}_${i}.${lang}`), code))
    for (const target of [dir, join(REPO, 'templates')]) {
      const result = check(target)
      assert.match(result.stdout, / 0 error\(s\)/, result.stdout)
    }
  })

  it('checker warns about the non-IDDS fixture', () => {
    const { stdout } = check(join(TESTS, 'fixtures/pengaduan'))
    assert.match(stdout, /raw input without id/)
    assert.match(stdout, /hard-coded color/)
  })

  it('templates type-check', () => {
    const dir = join(prepare('tsc'), 'tpl')
    writeFileSync(join(dir, 'css.d.ts'), "declare module '*.css'\n")
    writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify({
      compilerOptions: { allowJs: true, checkJs: true, noEmit: true, jsx: 'react-jsx', strict: false, noImplicitAny: false, module: 'esnext', moduleResolution: 'bundler', target: 'es2022', skipLibCheck: true, lib: ['es2022', 'dom'] },
      include: ['**/*.js', '**/*.jsx', '**/*.d.ts'],
    }))
    const result = spawnSync(join(TESTS, 'node_modules/.bin/tsc'), ['-p', relative(TESTS, join(dir, 'tsconfig.json'))], { cwd: TESTS, encoding: 'utf8' })
    assert.equal(result.status, 0, result.stdout)
  })

  it('every known gap has a probe, and every probe a row', () => {
    const rows = read('implementation/known-gaps.md').split('\n').filter((l) => /^\| [^|]+ \| (`|manual)/.test(l))
    const listed = rows.flatMap((l) => [...l.split('|')[2].matchAll(/`([^`]+)`/g)].map((m) => m[1]))
    assert.deepEqual([...listed].sort(), Object.keys(PROBES).sort())
    assert.ok(rows.filter((l) => l.split('|')[2].trim() === 'manual').length <= MANUAL_OK)
  })

  it('known-gaps.md names the pinned package versions', () => {
    const pinned = JSON.parse(read('tests/package.json')).dependencies
    for (const name of ['react', 'vue', 'js', 'styles'])
      assert.ok(read('implementation/known-gaps.md').includes(`\`@idds/${name}\` ${pinned[`@idds/${name}`]}`), name)
  })
})

describe('theme generator', () => {
  const cli = (...args) => spawnSync(process.execPath, [join(REPO, 'scripts/brand-theme.mjs'), ...args], { encoding: 'utf8' })

  it('writes a full scale and fails on a contrast miss', () => {
    const result = cli('--primary', '#0f766e', '--name', 'dinas-x')
    for (const step of [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900]) assert.match(result.stdout, new RegExp(`--ina-primary-${step}: #[0-9a-f]{6}`))
    assert.match(result.stderr, /GAGAL/)
    assert.equal(result.status, 1)
  })

  it('passes with the suggested action color and rejects bad input', () => {
    assert.equal(cli('--primary', '#0f766e', '--suggested').status, 0)
    assert.equal(cli('--primary', 'hijau').status, 2)
  })
})

describe('requirement table', () => {
  const table = (...rows) => `# T\n\n| id | part | status |\n|---|---|---|\n${rows.join('\n')}\n`
  const results = [{ findings: [
    { severity: 'serious', rule: 'idds-footer-anatomy', parts: { footer: 1 } },
    { severity: 'moderate', rule: 'text-too-small', parts: { text: 2 } },
  ] }]

  it('reports violations and never writes a pass', () => {
    const { markdown, problems } = applyAudit(table('| `footer` | Footer | terpenuhi |', '| `header` | Header | terpenuhi |'), results)
    assert.match(markdown, /findings: idds-footer-anatomy×1/)
    assert.match(markdown, /check by hand/)
    assert.equal(problems.length, 1)
    assert.match(markdown, /outside the table[\s\S]*text-too-small×2/)
    assert.doesNotMatch(markdown.split('\n').filter((l) => l.startsWith('|')).map((l) => l.split('|')[4]).join(), /terpenuhi|\bmet\b/)
  })

  it('treats any status that does not admit a gap as a claim of met', () => {
    for (const status of ['terpenuhi', '**met**', '✅ Terpenuhi', 'sesuai', 'OK', '`met`'])
      assert.equal(applyAudit(table(`| \`footer\` | Footer | ${status} |`), results).problems.length, 1, status)
    for (const status of ['menyimpang: x', '**Deviates** (x)', 'belum diperiksa', 'not checked', 'tidak berlaku'])
      assert.deepEqual(applyAudit(table(`| \`footer\` | Footer | ${status} |`), results).problems, [], status)
  })

  it('fails when a serious finding has no row', () => {
    const { problems } = applyAudit(table('| `header` | Header | menyimpang |'), results)
    assert.deepEqual(problems, ['no row "footer" for idds-footer-anatomy'])
  })

  it('flags an empty status and is safe to run again', () => {
    const first = applyAudit(table('| `form` | Form |  |'), results)
    assert.deepEqual(first.problems, ['row "form": status is empty', 'no row "footer" for idds-footer-anatomy'])
    assert.equal(applyAudit(first.markdown, results).markdown, first.markdown)
  })

  it('accepts an extra column and refuses a table without ids', () => {
    const migrate = '| id | current state | status |\n|---|---|---|\n| `footer` | a \\| b | menyimpang |\n'
    assert.match(applyAudit(migrate, results).markdown, /a \\\| b \| menyimpang \| findings/)
    assert.equal(applyAudit('| part | status |\n|---|---|\n| x | y |\n', results).problems.length, 1)
  })

  it('build.md gives every row an id', () => {
    const map = read('workflows/build.md').split('| id | Part |')[1].split('\n\n')[0].split('\n').slice(2)
    for (const line of map) assert.match(line, /^\| `[a-z]+` \|/)
  })
})

describe('tailwind v3 config', () => {
  it('generates the IDDS colors, type scale and dark selector', async () => {
    const dir = join(WORK, 'tailwind3')
    mkdirSync(dir, { recursive: true })
    copyFileSync(join(REPO, 'assets/tailwind-v3.config.js'), join(dir, 'tailwind.config.mjs'))
    const { default: config } = await import(pathToFileURL(join(dir, 'tailwind.config.mjs')))
    const raw = '<i class="bg-primary-primary text-content-secondary text-h4 font-sans dark:text-guide-300"></i>'
    const { css } = await postcss([tailwind3({ ...config, content: [{ raw }] })]).process('@tailwind utilities;', { from: undefined })
    assert.match(css, /\.bg-primary-primary\s*\{[^}]*var\(--ina-primary-primary/)
    assert.match(css, /\.text-content-secondary\s*\{[^}]*var\(--ina-/)
    assert.match(css, /\.text-h4\s*\{\s*font-size: 28px;\s*line-height: 36px/)
    assert.match(css, /Inter/)
    assert.match(css, /data-theme="dark"/)
  })
})

describe('theme configurator', () => {
  let browser, page
  const errors = []
  before(async () => {
    browser = await playwright[BROWSER].launch()
    page = await browser.newPage()
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto(pathToFileURL(join(REPO, 'assets/theme-configurator.html')).href)
  })
  after(() => browser.close())

  it('renders the scale and contrast table and has no audit errors of its own', async () => {
    assert.equal(await page.locator('#primaryScale .swatch').count(), 11)
    assert.ok(await page.locator('#contrast tr').count() >= 5)
    const result = await audit(page)
    assert.deepEqual(result.findings.filter((f) => f.rule === 'text-contrast' || /name|label/.test(f.rule)), [])
  })

  it('reports a bad color and recovers', async () => {
    await page.fill('#primary', 'hijau')
    assert.notEqual(await page.locator('#error').textContent(), '')
    assert.equal(await page.getAttribute('#primary', 'aria-invalid'), 'true')
    await page.fill('#primary', '#0f766e')
    assert.equal(await page.locator('#error').textContent(), '')
  })

  it('passes contrast with the suggested color and switches to an official brand', async () => {
    assert.ok(await page.locator('#contrast .fail').count() > 0)
    await page.check('#suggested')
    assert.equal(await page.locator('#contrast .fail').count(), 0)
    await page.selectOption('#preset', 'panrb')
    assert.match(await page.locator('#exports pre').first().textContent(), /tailwind\/css\/panrb\.css/)
    assert.deepEqual(errors, [])
  })
})
