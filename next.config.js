/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow leaflet images from unpkg
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'unpkg.com' },
      { protocol: 'https', hostname: 'nominatim.openstreetmap.org' },
    ],
  },
  // Transpile leaflet for ESM compatibility
  transpilePackages: ['leaflet', 'react-leaflet'],
}

module.exports = nextConfig
