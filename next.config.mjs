/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/final-exam-submission',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
