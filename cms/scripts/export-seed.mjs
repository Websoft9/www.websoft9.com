#!/usr/bin/env node
import { execFileSync } from 'node:child_process'

const output = process.argv[2] || '.wrangler/seed.sql'
const wrangler = './node_modules/.bin/wrangler'

const raw = execFileSync(
  wrangler,
  [
    'd1',
    'execute',
    'D1',
    '--local',
    '--json',
    '--command',
    "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
  ],
  { encoding: 'utf8' },
)
const tables = JSON.parse(raw)[0].results
  .map((row) => row.name)
  .filter((name) => !/^(payload_|users_sessions$)/.test(name))

const args = ['d1', 'export', 'D1', '--local', '--no-schema', '--output', output]
for (const table of tables) args.push('--table', table)
execFileSync(wrangler, args, { stdio: 'inherit' })
console.log(`Exported ${tables.length} content tables to ${output}`)
