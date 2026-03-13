/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true,
  },
  transpilePackages: ['three'],
}

module.exports = nextConfig
