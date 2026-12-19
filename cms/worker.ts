// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- This file exists only after an OpenNext build.
// @ts-ignore OpenNext generates this entry point during the Cloudflare build.
import openNext from './.open-next/worker.js'
import { servePublicHtml } from './src/public-html-cache'

export default {
  fetch(request, env, ctx) {
    return servePublicHtml(request, env.WORKER_VERSION.id, ctx, () =>
      openNext.fetch(request, env, ctx),
    )
  },
} satisfies ExportedHandler<CloudflareEnv & { WORKER_VERSION: WorkerVersionMetadata }>
