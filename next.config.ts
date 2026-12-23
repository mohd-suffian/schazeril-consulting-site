import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
]

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }],
  },
  // Pages from the V2 demo that are not part of phase 1 (SOW-2026-0001 v2.1).
  async redirects() {
    return [
      { source: '/situation-growth', destination: '/transform#o1', permanent: false },
      { source: '/situation-performance', destination: '/diagnosis', permanent: false },
      { source: '/situation-transformation', destination: '/transform#o2', permanent: false },
      { source: '/situation-decisions', destination: '/transform#o3', permanent: false },
      { source: '/programme-transformation-orchestration-lab', destination: '/transform/capability', permanent: false },
      { source: '/how-we-help', destination: '/transform', permanent: false },
      { source: '/books', destination: '/ideas/books', permanent: false },
      { source: '/podcasts', destination: '/ideas/podcasts', permanent: false },
      { source: '/insights', destination: '/ideas', permanent: false },
    ]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
