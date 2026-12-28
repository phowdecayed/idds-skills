// Writes audit results into the requirement table of workflows/build.md. It only reports
// violations: a row without findings is "check by hand", never "met".
const MARK = ['<!-- idds-audit:start -->', '<!-- idds-audit:end -->']
const NONE = 'no automatic finding, check by hand'
// Anything that does not clearly say otherwise counts as a claim that the row is met.
const NOT_MET = /^(menyimpang|deviat|belum|tidak (diperiksa|terpenuhi|berlaku|sesuai)|not (checked|met|applicable)|n\/a)/i
const plain = (status) => status.replace(/^[^\p{L}\p{N}]+/u, '').replace(/[*_`]/g, '')

const cells = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim())
const row = (list) => `| ${list.join(' | ')} |`

/** @returns {{ markdown: string, problems: string[] }} */
export function applyAudit(markdown, results) {
  // Highest count per rule and part across the viewports.
  const byPart = new Map()
  for (const { findings } of results)
    for (const f of findings)
      for (const [part, count] of Object.entries(f.parts)) {
        const rules = byPart.get(part) ?? byPart.set(part, new Map()).get(part)
        rules.set(f.rule, Math.max(count, rules.get(f.rule) ?? 0))
      }
  const text = (rules) => [...rules].map(([rule, n]) => `${rule}×${n}`).join(', ')

  const start = markdown.indexOf(MARK[0])
  const end = markdown.indexOf(MARK[1])
  const body = start >= 0 && end > start ? markdown.slice(0, start) + markdown.slice(end + MARK[1].length) : markdown
  const lines = body.trimEnd().split('\n')
  const problems = []
  const used = new Set()
  let tables = 0

  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim().startsWith('|') || !/^\|[\s:|-]+\|$/.test(lines[i + 1]?.trim() ?? '')) continue
    const header = cells(lines[i]).map((c) => c.toLowerCase())
    const id = header.indexOf('id')
    const status = header.indexOf('status')
    if (id < 0 || status < 0) continue
    tables++
    let audit = header.indexOf('audit')
    if (audit < 0) {
      audit = header.length
      lines[i] = row([...cells(lines[i]), 'audit'])
      lines[i + 1] = row([...cells(lines[i + 1]), '---'])
    }
    for (i += 2; lines[i]?.trim().startsWith('|'); i++) {
      const c = cells(lines[i])
      const part = (c[id] ?? '').replace(/`/g, '')
      const rules = byPart.get(part)
      used.add(part)
      while (c.length <= audit) c.push('')
      c[audit] = rules ? `findings: ${text(rules)}` : NONE
      if (!c[status]) problems.push(`row "${part}": status is empty`)
      else if (rules && !NOT_MET.test(plain(c[status]))) problems.push(`row "${part}": marked met but has ${text(rules)}`)
      lines[i] = row(c)
    }
    i--
  }
  if (!tables) return { markdown, problems: ['no table with "id" and "status" columns'] }

  const outside = [...byPart].filter(([part]) => !used.has(part))
  const rest = outside.map(([part, rules]) => `- \`${part}\`: ${text(rules)}`)
  // A missing row or a mistyped id must not hide a serious finding.
  const severe = new Set(results.flatMap((r) => r.findings.filter((f) => /critical|serious/.test(f.severity)).map((f) => f.rule)))
  for (const [part, rules] of outside)
    for (const rule of rules.keys()) if (severe.has(rule)) problems.push(`no row "${part}" for ${rule}`)
  const extra = rest.length ? `\n\n${MARK[0]}\n## Audit findings outside the table\n\n${rest.join('\n')}\n${MARK[1]}` : ''
  return { markdown: `${lines.join('\n').trimEnd()}${extra}\n`, problems }
}
