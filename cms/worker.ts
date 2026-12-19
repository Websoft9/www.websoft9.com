// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- This file exists only after an OpenNext build.
// @ts-ignore OpenNext generates this entry point during the Cloudflare build.
import openNext from './.open-next/worker.js'
import { createHtmlCacheConfig, servePublicHtml } from './src/public-html-cache'

type WorkerEnv = CloudflareEnv & {
  WORKER_VERSION: WorkerVersionMetadata
  PUBLIC_HTML_CACHE_TTL?: string
  PUBLIC_HTML_CACHE_EXCLUDE?: string
}

export default {
  fetch(request, env, ctx) {
    const config = createHtmlCacheConfig(env, env.WORKER_VERSION.id)
    return servePublicHtml(request, config, ctx, () => openNext.fetch(request, env, ctx))
  },
} satisfies ExportedHandler<WorkerEnv>
