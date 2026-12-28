// The same code builds for two hosts. Vercel runs the whole Next.js app.
// Cloudflare gets plain files from `npm run build:cloudflare`, and
// worker/index.ts answers /api there.
const forCloudflare = !!process.env.CLOUDFLARE_BUILD

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Route files are named route.vercel.ts so the Cloudflare build skips them.
  pageExtensions: forCloudflare ? ['tsx', 'jsx'] : ['tsx', 'jsx', 'vercel.ts'],
  ...(forCloudflare && { output: 'export' }),
  experimental: {
    serverComponentsExternalPackages: ['@anthropic-ai/sdk'],
    outputFileTracingIncludes: {
      '/api/check': ['./lib/cfr/**/*.md'],
    },
  },
}

module.exports = nextConfig
