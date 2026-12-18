#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const output = process.argv[2] || '.wrangler/seed.sql'
const rawOutput = `${output}.raw`
const wrangler = './node_modules/.bin/wrangler'

function query(sql) {
  const raw = execFileSync(
    wrangler,
    ['d1', 'execute', 'D1', '--local', '--json', '--command', sql],
    { encoding: 'utf8' },
  )
  return JSON.parse(raw)[0].results
}

const ignored = /^(payload_|users_sessions$)/
const tables = query(
  "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
)
  .map((row) => row.name)
  .filter((name) => !ignored.test(name))
const deps = new Map(tables.map((name) => [name, new Set()]))

for (const row of query(`
  SELECT m.name AS table_name, p."table" AS ref_table
  FROM sqlite_master m
  JOIN pragma_foreign_key_list(m.name) p
  WHERE m.type = 'table' AND m.name NOT LIKE 'sqlite_%'
`)) {
  if (deps.has(row.table_name) && deps.has(row.ref_table) && row.table_name !== row.ref_table) {
    deps.get(row.table_name).add(row.ref_table)
  }
}

const ordered = []
const remaining = new Set(tables)
while (remaining.size) {
  const ready = [...remaining].filter((table) =>
    [...deps.get(table)].every((dep) => !remaining.has(dep)),
  )
  if (!ready.length) {
    throw new Error(`Circular foreign key dependency: ${[...remaining].sort().join(', ')}`)
  }
  ready.sort()
  for (const table of ready) {
    ordered.push(table)
    remaining.delete(table)
  }
}

const args = ['d1', 'export', 'D1', '--local', '--no-schema', '--output', rawOutput]
for (const table of tables) args.push('--table', table)
execFileSync(wrangler, args, { stdio: 'inherit' })

function splitStatements(sql) {
  const statements = []
  let start = 0
  let inString = false
  for (let i = 0; i < sql.length; i++) {
    if (sql[i] === "'") {
      if (inString && sql[i + 1] === "'") {
        i++
      } else {
        inString = !inString
      }
    } else if (!inString && sql[i] === ';') {
      const statement = sql.slice(start, i + 1).trim()
      if (statement) statements.push(statement)
      start = i + 1
    }
  }
  const tail = sql.slice(start).trim()
  if (tail) statements.push(tail)
  return statements
}

const statements = splitStatements(readFileSync(rawOutput, 'utf8'))
const header = []
const byTable = new Map()
for (const statement of statements) {
  const match = statement.match(/^INSERT INTO "([^"]+)"/)
  if (!match) {
    header.push(statement)
    continue
  }
  const list = byTable.get(match[1]) ?? []
  list.push(statement)
  byTable.set(match[1], list)
}

const reordered = [...header]
for (const table of ordered) {
  const list = byTable.get(table)
  if (list) reordered.push(...list)
  byTable.delete(table)
}
if (byTable.size) {
  throw new Error(`Unexpected tables in seed export: ${[...byTable.keys()].join(', ')}`)
}

writeFileSync(output, `${reordered.join('\n')}\n`, { mode: 0o600 })
rmSync(rawOutput, { force: true })
console.log(`Exported ${ordered.length} content tables in foreign-key order to ${output}`)
