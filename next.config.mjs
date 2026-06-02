/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow Cloudinary and Unsplash for future uploads
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
    // Local images from /public are served directly — no config needed
    // unoptimized: false (default) — Next.js optimizes them automatically
  },
};

export default nextConfig;
