#!/usr/bin/env node
import { pbkdf2Sync, randomBytes } from 'node:crypto'
import { unstable_readConfig } from 'wrangler'

const email = process.env.ADMIN_EMAIL?.trim()
const password = process.env.ADMIN_PASSWORD
const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
const apiToken = process.env.CLOUDFLARE_API_TOKEN

if (!email || !password) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD are required')
  process.exit(1)
}
if (!accountId || !apiToken) {
  console.error('CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required')
  process.exit(1)
}

const envName = process.env.CLOUDFLARE_ENV || 'pro'
const config = unstable_readConfig({ config: 'wrangler.jsonc', env: envName })
const d1 = (config.d1_databases ?? []).find((binding) => binding.binding === 'D1')
if (!d1?.database_id) {
  console.error(`Missing D1 binding "D1" in wrangler.jsonc env "${envName}"`)
  process.exit(1)
}

const salt = randomBytes(32).toString('hex')
const hash = `pbkdf2-sha256-100k-v1:${pbkdf2Sync(password, salt, 100000, 32, 'sha256').toString('hex')}`
const response = await fetch(
  `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${d1.database_id}/query`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sql: 'UPDATE users SET hash = ?, salt = ?, updated_at = ?, login_attempts = 0, lock_until = NULL WHERE email = ? RETURNING id',
      params: [hash, salt, new Date().toISOString(), email],
    }),
  },
)
const body = await response.json()
const rows = Array.isArray(body.result) ? body.result[0]?.results : body.result?.results
if (!response.ok || !body.success || !rows?.length) {
  console.error(JSON.stringify(body, null, 2))
  process.exit(1)
}
console.log(`Updated password hash for ${email}`)
