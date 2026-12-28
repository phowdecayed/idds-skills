// Does a fresh `claude -p` session invoke the idds skill for each prompt?
// Needs the skill installed and the Claude Code CLI. Costs one model turn or two per prompt.
//   node evals/run.mjs [trigger.json|holdout.json] [text to filter prompts]
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [file = 'trigger.json', filter] = process.argv.slice(2)
const cases = JSON.parse(readFileSync(new URL(file, import.meta.url))).filter((c) => !filter || c.prompt.includes(filter))
// An empty directory, so nothing but the prompt and the skill description can trigger it.
const cwd = mkdtempSync(join(tmpdir(), 'trigger-'))

const run = ({ prompt }) => new Promise((resolve) => {
  const args = ['-p', prompt, '--output-format', 'stream-json', '--verbose', '--no-session-persistence', '--max-turns', '3', '--tools', 'Skill,Read,Glob', '--strict-mcp-config']
  const child = spawn('claude', args, { cwd, stdio: ['ignore', 'pipe', 'ignore'] })
  const skills = []
  let buffer = ''
  let seen = false
  const done = () => { clearTimeout(timer); child.kill(); resolve({ skills, seen }) }
  const timer = setTimeout(done, 180000)
  child.stdout.on('data', (chunk) => {
    buffer += chunk
    const lines = buffer.split('\n')
    buffer = lines.pop()
    for (const line of lines) {
      let message
      try { message = JSON.parse(line) } catch { continue }
      if (message.type === 'assistant') seen = true
      for (const part of message.message?.content ?? []) {
        if (part.type !== 'tool_use' || part.name !== 'Skill') continue
        skills.push(part.input.skill)
        if (part.input.skill === 'idds') return done()
      }
      if (message.type === 'result') return done()
    }
  })
  child.on('close', done)
})

let failed = 0
const queue = [...cases]
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let c; (c = queue.shift()); ) {
    const { skills, seen } = await run(c)
    const triggered = skills.includes('idds')
    const ok = seen && triggered === c.trigger
    if (!ok) failed++
    console.log(`${ok ? 'ok  ' : 'FAIL'} want=${c.trigger ? 'idds' : '-   '} got=${seen ? skills.join(',') || '-' : 'NO RESPONSE'} | ${c.prompt}`)
  }
}))
console.log(`${cases.length - failed}/${cases.length} passed`)
if (failed) process.exitCode = 1
