// Regenerates templates/preview: static HTML plus one compiled CSS file.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import tailwind from '@tailwindcss/vite'
import { build, createServer } from 'vite'
import { REPO, prepare, themeCss } from './lib.mjs'

const dir = prepare('preview')
const out = join(REPO, 'templates/preview')
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const fixes = readFileSync(join(REPO, 'templates/shared/idds-fixes.css'), 'utf8')
writeFileSync(join(dir, 'in.css'), themeCss('./tpl') + fixes)
writeFileSync(join(dir, 'entry.js'), "import './in.css'\n")
writeFileSync(join(dir, 'render.jsx'), `
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Dashboard } from './tpl/dashboard/Dashboard.jsx'
import { Formulir } from './tpl/formulir/Formulir.jsx'
import { KatalogArtikel } from './tpl/katalog-artikel/KatalogArtikel.jsx'
import { AppShell } from './tpl/shared/AppShell.jsx'
export const pages = {
  Dashboard: renderToStaticMarkup(<Dashboard logoSrc="../shared/logo-placeholder.svg" />),
  Formulir: renderToStaticMarkup(<Formulir onGoogle={() => {}} />),
  KatalogArtikel: renderToStaticMarkup(<KatalogArtikel logoSrc="../shared/logo-placeholder.svg" imageSrc={n => "../katalog-artikel/images/" + n + ".svg"} />),
  AppShell: renderToStaticMarkup(<AppShell user={{ name: 'Petugas Contoh', role: 'Operator' }}><h1 className="text-h4 font-semibold">Judul halaman</h1></AppShell>),
}
`)

await build({ root: dir, configFile: false, logLevel: 'error', plugins: [tailwind()], build: { outDir: 'dist', rollupOptions: { input: join(dir, 'entry.js') } } })
const css = readdirSync(join(dir, 'dist/assets')).find((f) => f.endsWith('.css'))
copyFileSync(join(dir, 'dist/assets', css), join(out, 'preview.css'))

const server = await createServer({ root: dir, configFile: false, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false } })
const { pages } = await server.ssrLoadModule('/render.jsx')
const version = JSON.parse(readFileSync(join(REPO, 'tests/package.json'), 'utf8')).dependencies['@idds/react']
for (const [name, body] of Object.entries(pages))
  writeFileSync(join(out, `${name}.html`), `<!doctype html>
<!-- Generated from templates/*.jsx by tests/build-preview.mjs. Layout only, no interaction. -->
<html lang="id" data-brand="inagov" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} - pratinjau IDDS</title>
<link rel="stylesheet" href="https://unpkg.com/@idds/react@${version}/dist/index.css">
<link rel="stylesheet" href="preview.css">
</head>
<body class="bg-background-primary">
${body.replace(/<img\b(?![^>]*\ssrc="[^"]+")[^>]*>/g, '')}
</body>
</html>
`)
await server.close()
console.log(`templates/preview: ${Object.keys(pages).length} pages`)
