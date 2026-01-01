/** @type {import('next').NextConfig} */
const nextConfig = {
  // تنظیمات ISR
  experimental: {
    staticGeneration: {
      maxDuration: 300, // 5 minutes for build
    },
  },
  
  // تنظیمات تصاویر
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/media/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/static/**',
      },
      // برای دامنه‌های production (اختیاری)
      {
        protocol: 'https',
        hostname: 'your-production-domain.com',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'your-production-domain.com',
        pathname: '/static/**',
      },
    ],
    // غیرفعال کردن بهینه‌سازی در حالت development برای دیباگ راحت‌تر
    unoptimized: process.env.NODE_ENV === 'development',
  },
  
  // افزایش تایم‌اوت برای تولید صفحات استاتیک
  staticPageGenerationTimeout: 1000,
  
  // فعال کردن لاگ‌های مفید برای دیباگ
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  
  // تنظیمات CORS برای توسعه (اختیاری)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig