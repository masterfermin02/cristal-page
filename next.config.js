/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: 'export',
  distDir: '_static',
  // Exporta /plans como plans/index.html para que el hosting estatico
  // lo sirva al abrir o recargar la URL directamente (sin 404).
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'localhost',
        port: '',
        pathname: '/image/upload/**',
      },
    ],
    unoptimized: true,
  },
}
