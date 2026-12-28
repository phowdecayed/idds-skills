// Shared helpers. Everything generated goes to tests/.work (ignored by git).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import * as playwright from 'playwright-core'
import { createServer } from 'vite'

export const TESTS = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
export const REPO = join(TESTS, '..')
export const WORK = join(TESTS, '.work')
export const AUDIT = readFileSync(join(REPO, 'assets/audit-page.js'), 'utf8')

/** Copies the templates and the harness page to tests/.work/<name>. */
export function prepare(name) {
  const dir = join(WORK, name)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  cpSync(join(REPO, 'templates'), join(dir, 'tpl'), { recursive: true, filter: (from) => !from.endsWith('/preview') })
  cpSync(join(TESTS, 'app'), join(dir, 'app'), { recursive: true })
  writeFileSync(join(dir, 'app/live.css'), themeCss('../tpl'))
  return dir
}

export function themeCss(source) {
  const theme = readFileSync(join(REPO, 'assets/idds-theme.css'), 'utf8')
  return theme.replace("@import 'tailwindcss';", `@import 'tailwindcss' source(none);\n@source '${source}';`)
}

/** BROWSER=firefox or BROWSER=webkit runs the same tests in that engine. */
export const BROWSER = process.env.BROWSER || 'chromium'

/** Vite dev server on a free port plus a browser instance. */
export async function start(root, plugins = [tailwind(), react()]) {
  const server = await createServer({
    root, plugins, configFile: false, logLevel: 'silent',
    cacheDir: join(root, '.vite'), server: { port: 0 },
  })
  await server.listen()
  // An open server would keep the test process alive when the browser cannot start.
  const browser = await playwright[BROWSER].launch({ timeout: 60_000 }).catch(async (error) => {
    await server.close()
    throw error
  })
  return {
    server, browser,
    url: `http://localhost:${server.httpServer.address().port}`,
    close: async () => { await browser.close(); await server.close() },
  }
}

export async function audit(page) {
  await page.addScriptTag({ content: AUDIT })
  return page.evaluate(() => window.IddsAudit())
}

export const summary = (result) => result.findings.map((f) => `${f.rule}×${f.count}`).sort()
