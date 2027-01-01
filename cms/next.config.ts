import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

// Draft pages use `page.draft.tsx` and are only routed in development.
// Production builds do not register the draft extension, so these routes are
// not emitted into the build at all.
const pageExtensions = ['js', 'jsx', 'ts', 'tsx']
if (process.env.NODE_ENV === 'development') pageExtensions.push('draft.tsx', 'draft.ts')

const nextConfig: NextConfig = {
  pageExtensions,
  // Keep module resolution inside the standalone CMS despite the repository's yarn.lock.
  turbopack: { root: __dirname },
  // Allow the public development host used for remote preview and local loopback tests.
  allowedDevOrigins: ['cdl.dev.websoft9.cn', '*.dev.websoft9.cn', '127.0.0.1'],
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  // Packages with Cloudflare Workers (workerd) specific code
  serverExternalPackages: ['jose', 'pg-cloudflare'],
  webpack: (webpackConfig: { resolve: { extensionAlias?: Record<string, string[]> } }) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
