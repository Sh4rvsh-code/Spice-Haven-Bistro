/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  // Enable compression
  compress: true,
}

module.exports = nextConfig
