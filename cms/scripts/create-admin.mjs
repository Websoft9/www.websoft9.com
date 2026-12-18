#!/usr/bin/env node
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { buildConfig, getPayload } from 'payload'
import { getPlatformProxy } from 'wrangler'
import { collections, localization } from '../src/collections/index.ts'

const email = process.env.ADMIN_EMAIL?.trim()
const password = process.env.ADMIN_PASSWORD

if (!email || !password) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD are required')
  process.exit(1)
}

const proxy = await getPlatformProxy({ remoteBindings: false })
try {
  assert.equal(proxy.env.CMS_ENV, 'dev')
  const config = buildConfig({
    auth: { passwordHashIterations: 100000 },
    collections,
    localization,
    secret: process.env.PAYLOAD_SECRET || randomUUID(),
    db: sqliteD1Adapter({ binding: proxy.env.D1, push: false }),
    typescript: { autoGenerate: false },
  })
  const payload = await getPayload({ config })
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  if (existing.totalDocs > 0) {
    console.log(`Admin user already exists: ${email}`)
  } else {
    await payload.create({
      collection: 'users',
      data: { email, password },
      overrideAccess: true,
    })
    console.log(`Created admin user: ${email}`)
  }
} finally {
  await proxy.dispose()
}
