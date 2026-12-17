#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { unstable_readConfig } from 'wrangler'

const envName = process.env.CLOUDFLARE_ENV || 'pro'
const config = unstable_readConfig({ config: 'wrangler.jsonc', env: envName })
const d1 = (config.d1_databases ?? []).find((binding) => binding.binding === 'D1')

if (!d1?.database_id) {
  console.error(`Missing D1 binding "D1" in wrangler.jsonc env "${envName}"`)
  process.exit(1)
}

if (!process.env.CLOUDFLARE_ACCOUNT_ID || !process.env.CLOUDFLARE_API_TOKEN) {
  console.error('Remote D1 migration requires CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN')
  process.exit(1)
}

const result = spawnSync('./node_modules/.bin/payload', ['migrate'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    PAYLOAD_SECRET: 'ignore',
    PAYLOAD_CLOUDFLARE_REMOTE: 'true',
    CLOUDFLARE_ENV: envName,
    CLOUDFLARE_D1_DATABASE_ID: d1.database_id,
  },
})

process.exit(result.status ?? 1)
