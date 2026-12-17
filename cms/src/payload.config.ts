import path from 'path'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import type { PayloadLogger } from 'payload'
import { fileURLToPath } from 'url'
import { CloudflareContext, getCloudflareContext } from '@opennextjs/cloudflare'
import { GetPlatformProxyOptions } from 'wrangler'
import { r2Storage } from '@payloadcms/storage-r2'

import { createRemoteD1Binding } from './cloudflareD1Http'
import { Catalogs } from './collections/Catalogs'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { Resources } from './collections/Resources'
import { Services } from './collections/Services'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isProduction = process.env.NODE_ENV === 'production'

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      fn(JSON.stringify({ level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg }))
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as unknown as PayloadLogger

// In the deployed Worker, and in preview, OpenNext provides the bindings. Anywhere else, like
// `next dev`, `payload build` and the Payload CLI, they come from wrangler.
const isWorkerd = typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers'
const useRemoteD1Http = !isWorkerd && process.env.PAYLOAD_CLOUDFLARE_REMOTE === 'true'

const cloudflare = useRemoteD1Http
  ? null
  : isWorkerd
    ? await getCloudflareContext({ async: true })
    : await getCloudflareContextFromWrangler()

const d1Binding = useRemoteD1Http ? createRemoteD1Binding() : cloudflare!.env.D1

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' | Websoft9 CMS',
    },
  },
  // Workers cap PBKDF2 at 100,000 iterations
  auth: {
    passwordHashIterations: 100000,
  },
  collections: [Users, Media, Catalogs, Products, Services, Resources],
  editor: lexicalEditor(),
  localization: {
    locales: [
      { label: 'English', code: 'en-US' },
      { label: '简体中文', code: 'zh-CN' },
    ],
    defaultLocale: 'en-US',
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({ binding: d1Binding }),
  logger: isProduction ? cloudflareLogger : undefined,
  storage: [
    r2Storage({
      bucket: cloudflare?.env.R2 as R2Bucket,
      collections: { media: true },
    }),
  ],
})

// Adapted from @opennextjs/cloudflare cloudflare-context.
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        environment: process.env.CLOUDFLARE_ENV,
        // Local bindings by default, even for those marked remote in wrangler.jsonc. Set
        // PAYLOAD_CLOUDFLARE_REMOTE=true to use the remote ones, e.g. to migrate the deployed D1.
        remoteBindings: process.env.PAYLOAD_CLOUDFLARE_REMOTE === 'true',
      } satisfies GetPlatformProxyOptions),
  )
}
