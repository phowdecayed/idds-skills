#!/usr/bin/env node
// Usage: node brand-theme.mjs --primary '#0f766e' [--name dinas-x] [--secondary '#...']
//        [--suggested] [--framework react|vue] [--out theme.css]
import { writeFileSync } from 'node:fs'
import '../assets/brand-theme.js'

const args = process.argv.slice(2)
const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
if (!value('--primary')) {
  console.error("Usage: node brand-theme.mjs --primary '#0f766e' [--name x] [--secondary '#...'] [--suggested] [--framework react|vue] [--out file.css]")
  process.exit(2)
}
const { generate, report, toCSS, toSetup } = globalThis.IddsTheme
let theme
try {
  theme = generate({ name: value('--name'), primary: value('--primary'), secondary: value('--secondary') })
} catch (error) {
  console.error(error.message)
  process.exit(2)
}
const suggested = args.includes('--suggested')
const css = toCSS(theme, suggested)
if (value('--out')) writeFileSync(value('--out'), css)
else console.log(css)
console.error(toSetup(theme, value('--framework')))
for (const row of report(theme, suggested)) console.error(`${row.pass ? 'LULUS ' : 'GAGAL '} ${row.ratio}:1 (min ${row.min}) ${row.label}`)
for (const warning of theme.warnings) console.error('PERHATIAN: ' + warning)
process.exit(report(theme, suggested).every((row) => row.pass) ? 0 : 1)
