/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['sydhgjtsgqyglqulxfvh.supabase.co'],
    unoptimized: process.env.NEXT_STATIC_EXPORT === 'true',
  },
  ...(process.env.NEXT_STATIC_EXPORT === 'true'
    ? {
        // Enable static HTML export when building for offline preview
        output: 'export',
        trailingSlash: true,
        typescript: {
          // Static preview does not strictly require passing TS checks
          ignoreBuildErrors: true,
        },
        eslint: {
          // Linting adds significant time without impacting static snapshot
          ignoreDuringBuilds: true,
        },
      }
    : {}),
}

module.exports = nextConfig
